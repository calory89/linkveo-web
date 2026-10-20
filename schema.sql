CREATE TABLE IF NOT EXISTS summaries (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  lang TEXT,
  focus TEXT,
  source_url TEXT,
  title TEXT,
  input_chars INTEGER,
  result_json TEXT NOT NULL,
  is_admin INTEGER DEFAULT 0,
  ip_hash TEXT,
  device TEXT,
  model TEXT,
  in_tokens INTEGER,
  out_tokens INTEGER,
  cost_usd REAL,
  ms INTEGER
);
-- Si la tabla ya existía (v1/v2):
-- ALTER TABLE summaries ADD COLUMN in_tokens INTEGER;
-- ALTER TABLE summaries ADD COLUMN out_tokens INTEGER;
-- ALTER TABLE summaries ADD COLUMN cost_usd REAL;
-- ALTER TABLE summaries ADD COLUMN ms INTEGER;
CREATE INDEX IF NOT EXISTS idx_summaries_created ON summaries(created_at);
CREATE TABLE IF NOT EXISTS usage (
  day TEXT NOT NULL,
  k TEXT NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, k)
);
