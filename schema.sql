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

-- v7 social: cuentas, seguir, feed, invitaciones
CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, handle TEXT UNIQUE NOT NULL, name TEXT, email TEXT, bio TEXT, created_at TEXT, plan TEXT DEFAULT 'free', is_admin INTEGER DEFAULT 0, autoshare INTEGER DEFAULT 1, ref_by TEXT, token TEXT UNIQUE, lang TEXT);
CREATE TABLE IF NOT EXISTS user_devices (device TEXT PRIMARY KEY, user_id TEXT NOT NULL, created_at TEXT);
CREATE INDEX IF NOT EXISTS idx_ud_user ON user_devices(user_id);
CREATE TABLE IF NOT EXISTS follows (follower TEXT NOT NULL, followee TEXT NOT NULL, created_at TEXT, PRIMARY KEY (follower, followee));
CREATE INDEX IF NOT EXISTS idx_follows_ee ON follows(followee);
CREATE TABLE IF NOT EXISTS acts (user_id TEXT NOT NULL, summary_id TEXT NOT NULL, created_at TEXT, shared INTEGER DEFAULT 1, PRIMARY KEY (user_id, summary_id));
CREATE INDEX IF NOT EXISTS idx_acts_feed ON acts(shared, created_at);
ALTER TABLE users ADD COLUMN email_verified INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN pro_pending INTEGER DEFAULT 0;
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE TABLE IF NOT EXISTS email_tokens (token TEXT PRIMARY KEY, user_id TEXT NOT NULL, kind TEXT, created_at TEXT, used_at TEXT);

-- v8 Linkveo Vídeos (app en "/"): hoteles de OpenStreetMap, vídeos en R2 (bucket linkveo-videos, binding VIDEOS)
CREATE TABLE IF NOT EXISTS lv_hotels (id TEXT PRIMARY KEY, name TEXT NOT NULL, lat REAL NOT NULL, lng REAL NOT NULL, kind TEXT, stars REAL, city TEXT, country TEXT, web TEXT, tile TEXT, updated_at TEXT);
CREATE INDEX IF NOT EXISTS idx_lvh_ll ON lv_hotels(lat, lng);
CREATE INDEX IF NOT EXISTS idx_lvh_tile ON lv_hotels(tile);
CREATE TABLE IF NOT EXISTS lv_tiles (tile TEXT PRIMARY KEY, fetched_at TEXT, n INTEGER);
CREATE TABLE IF NOT EXISTS lv_videos (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, hotel_id TEXT NOT NULL, r2_key TEXT NOT NULL, thumb_key TEXT, mime TEXT, bytes INTEGER, dur REAL, lat REAL, lng REAL, acc REAL, dist REAL, rec_at TEXT, created_at TEXT, zones TEXT, status TEXT DEFAULT 'live', verified INTEGER DEFAULT 1, first INTEGER DEFAULT 0, views INTEGER DEFAULT 0, clicks INTEGER DEFAULT 0, bookings INTEGER DEFAULT 0);
CREATE INDEX IF NOT EXISTS idx_lvv_hotel ON lv_videos(hotel_id, status);
CREATE INDEX IF NOT EXISTS idx_lvv_user ON lv_videos(user_id, status);
CREATE INDEX IF NOT EXISTS idx_lvv_created ON lv_videos(status, created_at);
CREATE TABLE IF NOT EXISTS lv_creators (user_id TEXT PRIMARY KEY, adult INTEGER DEFAULT 0, payout TEXT, agreed_at TEXT, created_at TEXT);
CREATE TABLE IF NOT EXISTS lv_bookings (id INTEGER PRIMARY KEY AUTOINCREMENT, video_id TEXT NOT NULL, amount REAL, currency TEXT, created_at TEXT, note TEXT);
CREATE TABLE IF NOT EXISTS lv_leads (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT, name TEXT, email TEXT, hotel TEXT, city TEXT, msg TEXT);
ALTER TABLE lv_hotels ADD COLUMN src TEXT DEFAULT 's';
-- v8.2: hoteles muy buscados, me gusta, duplicados
ALTER TABLE lv_hotels ADD COLUMN views INTEGER DEFAULT 0;
ALTER TABLE lv_videos ADD COLUMN sha TEXT;
ALTER TABLE lv_videos ADD COLUMN hot INTEGER DEFAULT 0;
ALTER TABLE lv_videos ADD COLUMN likes INTEGER DEFAULT 0;
CREATE INDEX IF NOT EXISTS idx_lvv_sha ON lv_videos(sha);
CREATE TABLE IF NOT EXISTS lv_likes (video_id TEXT NOT NULL, device TEXT NOT NULL, created_at TEXT, PRIMARY KEY (video_id, device));
-- v8.3: más categorías de sitios (no solo hoteles)
ALTER TABLE lv_hotels ADD COLUMN cat TEXT DEFAULT 'hotel';
CREATE INDEX IF NOT EXISTS idx_lvh_cat ON lv_hotels(cat);
CREATE TABLE IF NOT EXISTS lv_tiles2 (tile TEXT PRIMARY KEY, fetched_at TEXT, n INTEGER);
-- v8.4: ficha enriquecida (horario, teléfono, Wikipedia, foto) y enlace exacto de Booking
ALTER TABLE lv_hotels ADD COLUMN ex TEXT;
ALTER TABLE lv_hotels ADD COLUMN bk TEXT;
-- v8.9: comisiones reales de CJ (API Commission Detail) atribuidas por sid
CREATE TABLE IF NOT EXISTS lv_cj (commission_id TEXT PRIMARY KEY, sid TEXT, video_id TEXT, hotel_id TEXT, advertiser TEXT, sale_usd REAL, comm_usd REAL, status TEXT, posted_at TEXT, synced_at TEXT);
CREATE INDEX IF NOT EXISTS idx_lvcj_video ON lv_cj(video_id);
-- v9.0: cuadrículas con la consulta ligera ya hecha (hoteles, museos…), para cargar rápido
CREATE TABLE IF NOT EXISTS lv_tiles3 (tile TEXT PRIMARY KEY, fetched_at TEXT, n INTEGER);
