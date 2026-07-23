use std::time::{Duration, Instant};

use tauri::{AppHandle, Emitter, Manager};
use tiny_http::{Header, Response, Server};

// Discord's OAuth2 client rejects any redirect_uri that isn't http(s) — no
// custom URI schemes, unlike some other providers. This port must match
// exactly what's registered as a redirect URI in the Discord application's
// OAuth2 settings (Discord doesn't implement the RFC 8252 "any loopback
// port" exception, so it has to be a fixed value, not OS-assigned) and
// lib/discord.ts's DISCORD_REDIRECT_URI.
pub const OAUTH_CALLBACK_PORT: u16 = 53791;
const OAUTH_TIMEOUT: Duration = Duration::from_secs(300);
pub const OAUTH_CALLBACK_EVENT: &str = "discord-oauth-callback";

// Implicit grant puts the access token in the URL fragment, which browsers
// never send to the server. This page's only job is to read
// `location.hash` client-side and turn it into a real query string via a
// second request, which the server below can actually read.
const CALLBACK_HTML: &str = r#"<!doctype html>
<html>
<body>
<script>location.replace('/complete?' + location.hash.slice(1))</script>
Redirecting…
</body>
</html>"#;

// window.close() is only honored by browsers when the tab was opened via
// window.open() from script, or when its session history has a single
// entry. Neither holds here: the OS opened this tab directly (not via
// script), and Discord's own redirect to /callback already adds a second
// history entry before this page's script runs. That's a spec-level rule,
// not something a page can work around — so this doesn't attempt close()
// at all. "Return to the app" is instead handled server-side by focusing
// the main window once /complete is hit (see below).
const COMPLETE_HTML: &str = r#"<!doctype html>
<html>
<title>FiveQA Authentication</title>
<body>
You're signed in — you can close this tab and return to FiveQA.
</body>
</html>"#;

fn html_response(body: &str) -> Response<std::io::Cursor<Vec<u8>>> {
    Response::from_string(body).with_header(
        Header::from_bytes(&b"Content-Type"[..], &b"text/html; charset=utf-8"[..]).unwrap(),
    )
}

// One-shot: binds, waits for the single callback request carrying the
// token, forwards it to the frontend, then shuts down. Never held open
// longer than OAUTH_TIMEOUT so an abandoned sign-in doesn't pin the port.
#[tauri::command]
pub fn start_discord_oauth_listener(app: AppHandle) -> Result<(), String> {
    let server = Server::http(("127.0.0.1", OAUTH_CALLBACK_PORT))
        .map_err(|err| format!("Couldn't start local sign-in server: {err}"))?;

    std::thread::spawn(move || {
        let deadline = Instant::now() + OAUTH_TIMEOUT;

        loop {
            let remaining = deadline.saturating_duration_since(Instant::now());
            if remaining.is_zero() {
                let _ = app.emit(OAUTH_CALLBACK_EVENT, Option::<String>::None);
                return;
            }

            let request = match server.recv_timeout(remaining) {
                Ok(Some(request)) => request,
                Ok(None) => continue,
                Err(_) => {
                    let _ = app.emit(OAUTH_CALLBACK_EVENT, Option::<String>::None);
                    return;
                }
            };

            let url = request.url().to_string();
            if let Some(query) = url.strip_prefix("/complete?") {
                let _ = request.respond(html_response(COMPLETE_HTML));
                let _ = app.emit(OAUTH_CALLBACK_EVENT, Some(query.to_string()));
                // Closing the browser tab isn't reliably scriptable (see
                // COMPLETE_HTML), so bring the app window to the front
                // ourselves — that's the part of "return to FiveQA" we can
                // actually guarantee.
                if let Some(window) = app.get_webview_window("main") {
                    let _ = window.unminimize();
                    let _ = window.set_focus();
                }
                return;
            } else if url.starts_with("/callback") {
                let _ = request.respond(html_response(CALLBACK_HTML));
            } else {
                let _ = request.respond(html_response("Not found").with_status_code(404));
            }
        }
    });

    Ok(())
}
