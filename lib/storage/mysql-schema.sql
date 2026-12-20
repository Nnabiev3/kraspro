CREATE TABLE IF NOT EXISTS kraspro_cms_documents (
  id VARCHAR(191) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
  content LONGTEXT NOT NULL,
  previous_content LONGTEXT,
  revision INT UNSIGNED NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS kraspro_cms_sessions (
  token_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
  expires_at BIGINT UNSIGNED NOT NULL,
  INDEX session_expiry (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS kraspro_cms_login_attempts (
  client VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
  window_id BIGINT UNSIGNED NOT NULL,
  attempts SMALLINT UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS kraspro_cms_media (
  id CHAR(32) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  content_type VARCHAR(32) CHARACTER SET ascii NOT NULL,
  etag VARCHAR(66) CHARACTER SET ascii NOT NULL,
  content MEDIUMBLOB NOT NULL,
  created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  INDEX media_created (created_at, id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS kraspro_cms_write_lock (
  id TINYINT PRIMARY KEY
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS kraspro_quote_limits (
  bucket CHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
  window_id BIGINT UNSIGNED NOT NULL,
  attempts SMALLINT UNSIGNED NOT NULL,
  INDEX quote_expiry (window_id)
) ENGINE=InnoDB;
