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
  ms INTEGER,
  source_text TEXT,          -- transcripción con marcas [m:ss] (para el chat con el vídeo)
  author TEXT,               -- canal de YouTube o web de origen
  input_hash TEXT,           -- sha256 del texto pegado (caché de textos repetidos)
  opts TEXT,                 -- "largo|nivel", por defecto normal|normal
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  dislikes INTEGER DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_summaries_created ON summaries(created_at);
CREATE INDEX IF NOT EXISTS idx_sum_src ON summaries(source_url);
CREATE INDEX IF NOT EXISTS idx_sum_hash ON summaries(input_hash);
CREATE TABLE IF NOT EXISTS usage (
  day TEXT NOT NULL,
  k TEXT NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, k)
);
-- Vídeos o webs que fallaron (panel de admin)
CREATE TABLE IF NOT EXISTS fails (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT, kind TEXT, source TEXT, detail TEXT, device TEXT);
-- Resultados extra cacheados: tarjetas de repaso, traducciones, planes maestros
CREATE TABLE IF NOT EXISTS extras (k TEXT PRIMARY KEY, created_at TEXT, json TEXT);
-- Un evento por dispositivo y día (retención D1/D7)
CREATE TABLE IF NOT EXISTS events (day TEXT NOT NULL, device TEXT NOT NULL, ev TEXT NOT NULL, PRIMARY KEY (day, device, ev));
-- SEO (v5): página-artículo por resumen público
ALTER TABLE summaries ADD COLUMN slug TEXT;          -- /es/resumen/:slug  /en/summary/:slug
ALTER TABLE summaries ADD COLUMN article_json TEXT;  -- artículo tipo resumen de libro
ALTER TABLE summaries ADD COLUMN topic TEXT;         -- tema (productivity, money, business...)
ALTER TABLE summaries ADD COLUMN score REAL;         -- nota Linkveo 0-100 (5 criterios de 0 a 20)
ALTER TABLE summaries ADD COLUMN score_json TEXT;    -- desglose + veredicto
ALTER TABLE summaries ADD COLUMN rank_cat TEXT;      -- biz | grow | other
CREATE INDEX IF NOT EXISTS idx_rank ON summaries(rank_cat, lang, score);
CREATE UNIQUE INDEX IF NOT EXISTS idx_sum_slug ON summaries(slug);
CREATE INDEX IF NOT EXISTS idx_sum_topic ON summaries(topic, lang);
