-- Keep unresolved reports in stable order even when timestamps match.
CREATE INDEX reports_queue_seek ON reports(resolved_at,created_at,id);
DROP INDEX IF EXISTS reports_queue;
