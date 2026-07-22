import Database from '@tauri-apps/plugin-sql'

// Must match DB_URL in src-tauri/src/db.rs — the plugin resolves this to a
// file in the app's data dir, and migrations registered there run once on
// first load.
const DB_URL = 'sqlite:fiveqa.db'

let db: Promise<Database> | null = null

// Reuses a single connection across callers instead of opening one per
// query — plugin-sql pools internally, but there's no reason to pay the
// load() round trip more than once per session.
export function getDb(): Promise<Database> {
	if (!db) db = Database.load(DB_URL)
	return db
}
