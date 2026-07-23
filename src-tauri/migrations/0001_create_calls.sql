CREATE TABLE IF NOT EXISTS calls (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    run_number TEXT NOT NULL UNIQUE,
    year INTEGER NOT NULL,
    sequence INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'active',
    service TEXT NOT NULL,
    location TEXT NOT NULL,
    loc_name TEXT,
    municipality TEXT,
    municipality_type TEXT,
    data TEXT NOT NULL,
    uploaded INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE (year, sequence)
);

CREATE INDEX IF NOT EXISTS idx_calls_run_number ON calls (run_number);
