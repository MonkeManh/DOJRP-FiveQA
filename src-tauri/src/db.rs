use tauri_plugin_sql::{Migration, MigrationKind};

// Resolves to a file in the app's data dir (via Tauri's path resolver), not
// the working directory — same file regardless of where the app is
// launched from.
pub const DB_URL: &str = "sqlite:fiveqa.db";

// The plugin tracks which versions have already run, so entries only ever
// get appended, never edited once shipped.
pub fn migrations() -> Vec<Migration> {
    vec![Migration {
        version: 1,
        description: "create calls table",
        sql: include_str!("../migrations/0001_create_calls.sql"),
        kind: MigrationKind::Up,
    }]
}
