ALTER TABLE cms_documents ADD COLUMN previous_content TEXT;
ALTER TABLE cms_documents ADD COLUMN updated_at TEXT;

CREATE TABLE cms_sessions (
  token_hash TEXT PRIMARY KEY,
  expires_at INTEGER NOT NULL
);
CREATE INDEX cms_sessions_expiry ON cms_sessions (expires_at);

CREATE TABLE cms_login_limits (
  address_hash TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX cms_login_limits_expiry ON cms_login_limits (expires_at);
