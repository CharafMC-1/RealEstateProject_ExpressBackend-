-- Apply once to an existing database with the original customer table.
-- Existing customers must have a password set before they can log in.
ALTER TABLE customer ADD COLUMN IF NOT EXISTS password_hash TEXT;
ALTER TABLE customer ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'CUSTOMER';
