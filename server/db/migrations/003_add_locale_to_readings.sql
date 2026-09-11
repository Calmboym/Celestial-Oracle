-- Migration 003: Add locale column to readings table with default 'fa'
ALTER TABLE readings
ADD COLUMN IF NOT EXISTS locale VARCHAR(10) NOT NULL DEFAULT 'fa';

CREATE INDEX IF NOT EXISTS idx_readings_locale ON readings(locale);
