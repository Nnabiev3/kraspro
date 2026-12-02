CREATE TABLE cms_media (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  size INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  deleting INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX cms_media_created ON cms_media (created_at DESC, id DESC);
