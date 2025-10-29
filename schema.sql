-- CREATE DATABASE IF NOT EXISTS country_cache;
-- USE country_cache;

-- CREATE TABLE IF NOT EXISTS countries (
--   id INT AUTO_INCREMENT PRIMARY KEY,
--   name VARCHAR(255) NOT NULL,
--   capital VARCHAR(255),
--   region VARCHAR(255),
--   population BIGINT NOT NULL,
--   currency_code VARCHAR(10),
--   exchange_rate DOUBLE,
--   estimated_gdp DOUBLE,
--   flag_url VARCHAR(500),
--   last_refreshed_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--   UNIQUE KEY unique_name (name)
-- );

-- CREATE TABLE IF NOT EXISTS metadata (
--   id INT PRIMARY KEY DEFAULT 1,
--   last_refreshed_at DATETIME NULL,
--   total_countries INT DEFAULT 0
-- );

-- INSERT INTO metadata (id, last_refreshed_at, total_countries)
-- SELECT 1, NULL, 0
-- WHERE NOT EXISTS (SELECT * FROM metadata WHERE id = 1);


-- Create database (run only if you have rights to create one)
-- CREATE DATABASE country_cache;

-- Switch database (Aiven often restricts this, you may need to connect directly to 'defaultdb')
-- \c country_cache

CREATE TABLE IF NOT EXISTS countries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  capital VARCHAR(255),
  region VARCHAR(255),
  population BIGINT NOT NULL,
  currency_code VARCHAR(10),
  exchange_rate DOUBLE PRECISION,
  estimated_gdp DOUBLE PRECISION,
  flag_url VARCHAR(500),
  last_refreshed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS metadata (
  id INT PRIMARY KEY DEFAULT 1,
  last_refreshed_at TIMESTAMP NULL,
  total_countries INT DEFAULT 0
);

INSERT INTO metadata (id, last_refreshed_at, total_countries)
VALUES (1, NULL, 0)
ON CONFLICT (id) DO NOTHING;
