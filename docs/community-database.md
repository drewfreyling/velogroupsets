# Community database and caching

This audit covers the implemented Google sign-in, sessions, photo galleries, uploads, reports, moderation and scheduled cleanup. Curated catalogue pages and `/api/v1/*.json` remain static assets without D1 queries. Production activation runs these migrations with submissions disabled.

## Public caching

Approved image responses have five-minute browser freshness (`public, max-age=300, must-revalidate`). Public gallery pages and configuration have one minute (`public, max-age=60, must-revalidate`). The gallery explicitly permits normal HTTP caching for these public fetches; the API client otherwise defaults to `cache: 'no-store'`.

A fresh browser hit avoids both Worker execution and database calls. No additional Worker Cache API or zone-wide cache rule is introduced. Every network image request still performs one primary-key approval lookup and fetches from the scanned image CDN. A HEAD request forwards HEAD to that CDN instead of downloading the JPEG. Public responses contain no session cookies or private account details, including when requested with a session cookie; gallery metadata includes the public contributor name. Private responses, errors and writes remain `no-store`.

Removal hides the D1 record before object deletion and CDN purge. Subsequent network image requests fail immediately, including when purge must retry. Browser images can remain reusable for up to five minutes and gallery metadata for one minute; CDN purge cannot revoke already cached browser bytes. No immutable, stale-while-revalidate or stale-if-error policy extends these windows. Replacing image bytes requires a new object key.

## Query changes

| Operation                 | Change and effect                                                                                                                                                                                                                                   |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Google account upsert     | `RETURNING id,disabled` replaces an upsert followed by a user lookup: two statements become one. Existing disabled-account and verified-subject checks remain.                                                                                      |
| Public gallery pagination | A `(created_at,id)` row-value seek uses the existing component/status/time/ID index, with 25 rows fetched for a 24-photo page and cursor. Equal timestamps retain deterministic ordering. The contributor join uses the user primary key.           |
| Image delivery            | Select only the public key for an approved ID. Private preview fields are selected only for an authenticated preview. Missing image-domain configuration fails before a database read.                                                              |
| Report submission         | The insert checks approval and both quotas atomically after Turnstile. The success path changes from two statements to one. A rejected insert performs a lookup only to distinguish a hidden/missing photo from a quota rejection.                  |
| Owner removal             | An owner-qualified `UPDATE ... RETURNING` combines ownership checking, hiding and retrieval of cleanup keys in one statement instead of a read and update.                                                                                          |
| Evidence hold             | `UPDATE ... RETURNING evidence_key` reserves and returns the shared evidence key in one statement instead of two, preserving concurrent hold behaviour.                                                                                             |
| Moderator queues          | Two bounded SELECTs run in one D1 batch instead of separate round trips. This saves a round trip, not billed SQL rows.                                                                                                                              |
| Cleanup reconciliation    | One indexed join replaces a queue read followed by an approval lookup for each object. Already queued removals no longer insert themselves into the queue again. Removing a still-approved key from the cleanup queue rechecks approval atomically. |

Session reads already use the token primary key and user primary key. Owner photo lists already use the user/time/ID index and a 50-row limit. These remain fresh. Upload and report limits remain atomic SQL writes with indexed account/day and site/day counts; cached counts would permit concurrent requests to exceed quotas. State changes surrounding R2 writes/deletes and CDN purge retain their durable ordering and retry records.

## Index migration and checks

[Migration 0002](../db/migrations/0002_community_read_indexes.sql) replaces the generic moderation and preservation status indexes with partial indexes for:

- Pending/blocked photos in creation order, without sorting unrelated statuses.
- Processing photos by `COALESCE(reviewed_at,created_at)` for abandoned-publication recovery.
- Unpreserved pending/failed/processing photos in expiry order.
- Approved public keys used by cleanup reconciliation.
- Active or legally preserved photo records used by the exact storage-ceiling count, excluding historical removed/expired records.

These indexes add storage and write maintenance to reduce rows scanned and sorting. Exact counts still scan the relevant indexed entries; they are not constant-time counters. No production cost or latency saving is claimed from local tests. Statement/round-trip reductions and billed-row reductions are distinct.

The integration test runtime applies all numbered migrations in order. Tests run `EXPLAIN QUERY PLAN` against SQL captured from the real handlers, checking seek, queue, cleanup and quota index use without temporary sort trees. Synthetic integration tests also cover cache headers, GET/HEAD delivery, pagination with tied timestamps, private/error responses, approval changes during reporting, failed purge retries and concurrent evidence holds. Browser tests check the fetch cache modes used by galleries and account pages.

The migration is applied by the existing manual community-enabled deployment workflow before publishing Worker code. This change does not apply a remote migration, deploy code or enable production uploads. Existing D1 databases must receive the migration at deployment to obtain the index improvements.
