# microSHIFT existing-data review — 9 December 2026

This review fills 28 existing null technical-document links and two existing front-derailleur capacity values. It also updates one weight to the newest dated manufacturer figure. No records, IDs, memberships, specification keys or schema fields are added.

## Manufacturer reference

The [manufacturer-hosted 2025 Drivetrain catalogue](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf) was downloaded and reviewed directly. Page references below are PDF spreads, with printed page numbers stated separately. The exact model and, for cassettes, the tooth-range configuration were checked in the official download. Existing archived manufacturer citations remain in each record.

| Official PDF spread | Existing records receiving a technical-document link                                                                                                            |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 6 / printed 8       | RD-M6205GM-B; SL-M9605-R; SL-M9605-ER; CS-EH104 11–48T                                                                                                          |
| 11 / printed 17–18  | RD-M665M; RD-M66M; RD-M665L; RD-M66L; SL-M850-R; SL-M851-R; SL-M851-2; CS-H113 11–40T, 11–42T and 11–46T; CS-EH113 11–42T and 11–46T; CS-G113 11–42T and 11–46T |
| 12 / printed 19–20  | SL-M759; SL-M859; CS-G100 11–36T; CS-H103A 11–42T; CS-H103 11–40T; CS-EH103 11–40T and 11–42T; CS-H092 11–32T, 11–34T and 11–36T                                |

The new primary links point to these exact spreads in the manufacturer-hosted PDF. Model identities, weighed configurations and specifications for these 28 records remain unchanged. In particular, the catalogue still gives contradictory XLE 10 and XLE 11 weights for RD-M665M and RD-M66M, so their weights remain unknown.

## Front-derailleur references

| Model                                                   | Existing field filled                       | Source                                                                                                                                |
| ------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| [FD-M462B](../data/components/microshift-fd-m462b.json) | Maximum front chainring difference: **14T** | PDF spread 12 / printed 20, exact band-mounted model, 34.9 mm clamp                                                                   |
| [FD-M30](../data/components/microshift-fd-m30.json)     | Maximum front chainring difference: **20T** | PDF spread 13 / printed 22, exact triple band-mounted model, 34.9 mm clamp; also confirmed in the directory on spread 38 / printed 72 |

These are explicit manufacturer capacity figures, not calculations from chainring options. The FD-M462B figure is not transferred to the distinct direct-mount FD-M462D.

The same FD-M30 row lists **146 g**, replacing **145 g** in the 2016–2017 catalogue for the same 3×8, 34.9 mm band-mounted configuration. The weight description names both dated publications and their figures, and retains both citations, following the [weight precedence rule](weights-guidelines.md#recording-a-weight). Its primary technical document remains unchanged.

## Verification

A before/after audit requires identical record and specification key sets, preserved source-array prefixes, and unchanged values outside the reviewed document links, two capacities and FD-M30 weight/description. Catalogue validation, documentation checks and existing automated suites cover the generated catalogue and static API. Public modification dates and sitemap `lastmod` remain derived from Git history. Deployment remains manual.
