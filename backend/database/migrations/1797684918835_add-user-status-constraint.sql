-- Up Migration

ALTER TABLE users
ALTER COLUMN status SET NOT NULL;

ALTER TABLE users
ADD CONSTRAINT users_status_check
CHECK (status IN ('pending', 'active', 'suspended', 'deactivated', 'banned', 'deleted'))

-- Down Migration

ALTER TABLE users
DROP CONSTRAINT users_status_check;

ALTER TABLE users
ALTER COLUMN status DROP NOT NULL;