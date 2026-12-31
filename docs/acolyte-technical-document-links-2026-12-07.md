# Acolyte technical-document links — 7 December 2026

This pass fills **nine existing `technical_document: null` values** in the Acolyte inventory. It introduces no fields, records, model identities or schema changes, and makes no new weight or compatibility claims.

## Manufacturer reference

Every changed record already cites the [official microSHIFT 2025 Drivetrain catalogue](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf) in `sources`. The [original source review](catalogue-review-2026-11-21.md#microshift-2025-catalogue) identifies that publication in the manufacturer's catalogue index and documents its archived original. The [Acolyte review](mtb-catalogue-followup-2026-11-22.md#manufacturer-publications-reviewed) establishes the exact models and configurations from its specification tables.

The existing manufacturer-hosted citation is reused verbatim as the primary technical-document object. Archived table citations remain supplemental sources; no archive URL is promoted to a primary technical-document link. No manufacturer URL is invented from a model number.

The reviewed archive and official download are not assumed to be byte-identical. The official link deliberately has no added PDF page fragment; precise archived table locations remain in each record's existing sources. This change selects an already-cited reference rather than claiming a new direct-download or PDF-content review.

## Existing records filled

| Model / reference                                                  | Type            |
| ------------------------------------------------------------------ | --------------- |
| [SL-M6180-R](../data/components/microshift-sl-m6180-r.json)        | shifters        |
| [SL-M6280-R](../data/components/microshift-sl-m6280-r.json)        | shifters        |
| [SL-M6285-R](../data/components/microshift-sl-m6285-r.json)        | shifters        |
| [RD-M5180M-B](../data/components/microshift-rd-m5180m-b.json)      | rear-derailleur |
| [SL-M6185-ER](../data/components/microshift-sl-m6185-er.json)      | shifters        |
| [RD-M5185M-B](../data/components/microshift-rd-m5185m-b.json)      | rear-derailleur |
| [SL-M6285-ER](../data/components/microshift-sl-m6285-er.json)      | shifters        |
| [CS-H083 11–42T](../data/components/microshift-cs-h083-11-42.json) | cassette        |
| [CS-H083 12–42T](../data/components/microshift-cs-h083-12-42.json) | cassette        |

Both Ver.2 rear derailleur identities remain distinct from the original RD-M5185M SpringLock model. The five shifters retain their single right-hand 1×8 configurations; the two CS-H083 cassettes retain their separate 11–42T and 12–42T references. All weights, descriptions, specifications, memberships, IDs and source arrays are unchanged.

## Validation

The edit audit requires identical top-level and specification key sets and rejects changes to any existing value except the null technical-document field. Each replacement must equal an existing manufacturer-hosted source citation. Schemas, application/API code and tooling remain unchanged.

Existing CI checks validate catalogue relationships, document hosts, the static API, generated pages, desktop/mobile behaviour and the production build. Public modification dates and sitemap `lastmod` remain Git-derived. Deployment remains manual.
