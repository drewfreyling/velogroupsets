-- Existing sessions have no verified version and must sign in again.
ALTER TABLE sessions ADD COLUMN policy_version TEXT;
