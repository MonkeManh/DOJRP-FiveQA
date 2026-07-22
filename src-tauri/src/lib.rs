use tauri::{Emitter, Manager};
use tauri_plugin_deep_link::DeepLinkExt;

const DEEP_LINK_SCHEME: &str = "fiveqa";
const DEEP_LINK_EVENT: &str = "deep-link-urls";

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, args, _cwd| {
            if let Some(url) = args.iter().find(|arg| arg.starts_with(DEEP_LINK_SCHEME)) {
                if let Some(window) = app.get_webview_window("main") {
                    let _ = window.set_focus();
                }
                let _ = app.emit(DEEP_LINK_EVENT, vec![url.clone()]);
            }
        }))
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_deep_link::init())
        .setup(|app| {
            // Registering the scheme is only required for the OS to route
            // fiveqa:// URLs to this app at all. Installers do this
            // automatically for bundled/installed builds; in dev, the app
            // isn't installed, so register it manually.
            #[cfg(debug_assertions)]
            {
                app.deep_link().register(DEEP_LINK_SCHEME)?;
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
