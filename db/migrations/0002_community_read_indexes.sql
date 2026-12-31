-- Ordered review and cleanup queues avoid scanning/sorting unrelated photo states.
DROP INDEX IF EXISTS moderation_queue;
DROP INDEX IF EXISTS preserved_photos;
CREATE INDEX photos_review_queue ON photos(created_at,id)
  WHERE status IN ('pending','blocked');
CREATE INDEX photos_processing_age ON photos(COALESCE(reviewed_at,created_at),id)
  WHERE status='processing';
CREATE INDEX photos_unpublished_expiry ON photos(created_at,id)
  WHERE legal_hold=0 AND status IN ('pending','failed','processing');
-- The orphan reconciliation joins only currently approved public keys.
CREATE INDEX photos_approved_key ON photos(public_key) WHERE status='approved';
-- Exact storage accounting scans active/preserved entries, not the full photo history.
CREATE INDEX photos_storage_quota ON photos(status,legal_hold)
  WHERE status IN ('processing','pending','approved','blocked') OR legal_hold=1;
