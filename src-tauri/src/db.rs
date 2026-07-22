use tauri_plugin_sql::Migration;

// Resolves to a file in the app's data dir (via Tauri's path resolver), not
// the working directory — same file regardless of where the app is
// launched from.
pub const DB_URL: &str = "sqlite:fiveqa.db";

// Add migrations here as the schema is defined, e.g.:
//
// Migration {
//     version: 1,
//     description: "create clients table",
//     sql: include_str!("../migrations/0001_create_clients.sql"),
//     kind: MigrationKind::Up,
// }
//
// The plugin tracks which versions have already run, so entries only ever
// get appended, never edited once shipped.
pub fn migrations() -> Vec<Migration> {
    vec![]
}
