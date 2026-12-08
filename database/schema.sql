-- Schema JobTracker, Etapa 10
-- Rulează automat la prima pornire a containerului de MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml)

-- Fără această linie, diacriticele se pot salva greșit
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS jobtracker
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE jobtracker;

DROP TABLE IF EXISTS aplicatii;
DROP TABLE IF EXISTS domenii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- A doua tabelă: domeniul jobului (rolul tabelei "categorii" din ghid)
CREATE TABLE domenii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

-- Tabela entității: aplicațiile la joburi
CREATE TABLE aplicatii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  domeniu_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  intervievat BOOLEAN NOT NULL DEFAULT FALSE,
  modLucru ENUM('hibrid', 'remote', 'birou') NOT NULL DEFAULT 'hibrid',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_aplicatii_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_aplicatii_domeniu
    FOREIGN KEY (domeniu_id) REFERENCES domenii (id) ON DELETE SET NULL,
  INDEX idx_aplicatii_user (user_id)
);

-- Date inițiale
INSERT INTO domenii (nume) VALUES ('IT'), ('Marketing'), ('Inginerie');

-- Etapa 10: utilizator demo; autentificarea vine în Etapa 11 (parola nu este folosită încă)
INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Utilizator Demo', 'demo@jobtracker.local', 'not-set-until-s11');

INSERT INTO aplicatii (user_id, domeniu_id, titlu, intervievat, modLucru) VALUES
  (1, 1, 'Frontend Developer la UiPath', FALSE, 'hibrid'),
  (1, 1, 'Backend Developer la Bitdefender', TRUE, 'remote'),
  (1, 1, 'Fullstack Developer la Adobe', FALSE, 'birou'),
  (1, 1, 'React Developer la eMAG', FALSE, 'hibrid'),
  (1, NULL, 'Software Engineer la Google', TRUE, 'birou'),
  (1, 2, 'Specialist marketing digital la Bolt', FALSE, 'remote'),
  (1, 3, 'Inginer proiectant CAD la Dacia', FALSE, 'birou');
