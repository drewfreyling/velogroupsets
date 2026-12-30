# SENSAH source review — 12 December 2026

The [19 December mounting follow-up](shimano-sensah-front-mount-followup.md#sensah-ignite-mount-identified) identifies IGNITE's braze-on mount from its manufacturer-linked photo and encodes the existing SRX pair's drop-bar/left brake-only reference. Weights and unpublished limits remain unknown.

The [19 December follow-up](shimano-sensah-specifications-2026-12-19.md#sensah-controls-and-derailleur-profiles) fills six control-design, brake-lever material and rear-derailleur profile values from the existing original manufacturer captures. It preserves weights, model references and unresolved limits. The initial inventory review below remains a historical snapshot.

The initial SENSAH inventory adds **six ranges and seventeen component references**, including **seven configuration-specific rear-derailleur weights**. It uses the existing manufacturer, groupset and component formats; no fields, component types, category values or schemas are introduced.

| Manufacturer range                                             | Category | Documented reference year | Components |
| -------------------------------------------------------------- | -------- | ------------------------: | ---------: |
| [EMPIRE 11S](../data/groupsets/sensah-empire-11s.json)         | Road     |                      2019 |          2 |
| [EMPIRE PRO 12S](../data/groupsets/sensah-empire-pro-12s.json) | Road     |                      2019 |          2 |
| [SENSAH R7](../data/groupsets/sensah-r7.json)                  | Road     |                      2020 |          2 |
| [IGNITE 9S](../data/groupsets/sensah-ignite-9s.json)           | Road     |                      2020 |          4 |
| [REFLEX 8S](../data/groupsets/sensah-reflex-8s.json)           | Road     |                      2020 |          4 |
| [SRX PRO 11S](../data/groupsets/sensah-srx-pro-11s.json)       | Gravel   |            2023 reference |          3 |

These are sourced starting inventories, not complete groupsets. The existing minimum of two sourced components per groupset is preserved. QUANTUM and CRX-PRO findings below remain research notes because only one fully qualified component record was established for each. Compatibility with another brand does not add that brand's components to SENSAH inventories.

## Manufacturer provenance and dates

The [archived official corporate website](https://web.archive.org/web/20260519010437/https://www.sensahsmart.com/) identifies **Sensah Smart Sports Equipment Co., Ltd.**, its Guangdong company name and both **SENSAH** and **SENTYEH** house brands. Its own product index links the imported families. The manufacturer entry uses the verified historical official domain **sensahsmart.com**, rather than the parked sensah.com domain.

The [19 August 2022 capture of the original product index](https://web.archive.org/web/20220819065200/https://www.sensahsmart.com/cpjs) displays manufacturer listing dates of **9 April 2020** for QUANTUM, R7, IGNITE, REFLEX and CRX-PRO. The [14 April 2026 capture](https://web.archive.org/web/20260414174007/https://www.sensahsmart.com/cpjs) displays **2 March 2019** for EMPIRE and **6 November 2019** for EMPIRE PRO. These are the manufacturer's listing dates, not dates inferred from the archive capture or a retailer's launch claim.

The earlier SRX PRO manufacturer page is preserved in **August 2023**. Its `start_year: 2023` records reviewed evidence that the range was already available by then; its generation note expressly says that the first commercial release date is not established. The capture is not represented as a publication date. Later manufacturer breadcrumbs explicitly classify SRX PRO as **Gravel Series**; the earlier umbrella label **Road bike series** does not override that specific classification.

All model numbers retain the manufacturer's actual product designations, such as **EMPIRE 11S RD** or **SENSAH R7 SL**. No unpublished SKU, SS/GS cage code, material suffix or revision number is invented. Internal IDs/slugs distinguish the material and cassette-reference configurations; those qualifiers are not asserted to be manufacturer part codes.

## Qualified weights and rear limits

| Component reference                                                                | Weight | Manufacturer's largest-sprocket reference | Other sourced configuration                                        |
| ---------------------------------------------------------------------------------- | -----: | ----------------------------------------: | ------------------------------------------------------------------ |
| [SENSAH R7 RD](../data/components/sensah-r7-rd.json)                               |  230 g |                               32T maximum | Seven speeds; medium steel guide plates                            |
| [IGNITE 9S RD, plastic](../data/components/sensah-ignite-9s-rd-plastic.json)       |  230 g |                               32T maximum | Plastic body                                                       |
| [IGNITE 9S RD, aluminium](../data/components/sensah-ignite-9s-rd-aluminum.json)    |  260 g |                               32T maximum | Aluminium body                                                     |
| [REFLEX 8S RD, plastic](../data/components/sensah-reflex-8s-rd-plastic.json)       |  230 g |                               32T maximum | Plastic body; medium cage                                          |
| [REFLEX 8S RD, aluminium](../data/components/sensah-reflex-8s-rd-aluminum.json)    |  260 g |                               32T maximum | Aluminium body; medium cage                                        |
| [SRX PRO 11S RD, 46T reference](../data/components/sensah-srx-pro-11s-rd-46t.json) |  318 g |           Advertised 46T cassette support | Earlier manufacturer entry; 1:1 technology; adjustable stabilizer  |
| [SRX PRO 11S RD, 50T reference](../data/components/sensah-srx-pro-11s-rd-50t.json) |  355 g |                               50T maximum | Aluminium long guide plates; 1:1 technology; adjustable stabilizer |

Each record cites its exact archived manufacturer product page. The older SRX PRO page loads its substantive HTML through a manufacturer-hosted static JavaScript file. The corresponding archived file was decoded as a string literal for review, without executing its code, and is cited alongside the original page.

The **318 g / 46T** and **355 g / 50T** SRX PRO entries are distinct references. Their similar names and differing capture dates do not establish identical hardware or justify replacing one mass with the other. Capture dates are not publication dates for the newest-dated-weight rule. Likewise, the plastic/aluminium IGNITE and REFLEX figures are not averaged or assigned universally to both body materials.

Where the manufacturer says “compatible with 46T cassette”, the existing largest-sprocket field retains that expressly advertised reference, with the wording preserved in `capacity_notes`. No assertion is made about larger, smaller or otherwise unlisted cassette combinations. Total capacities, minimum sprockets and front chainring differences remain null wherever not published. No 1× capacity or minimum sprocket is calculated from the range's name.

## Controls, front derailleurs and unresolved references

Four imported control references represent the left/right configurations documented or illustrated by the manufacturer: R7, IGNITE, REFLEX and SRX PRO. The 1× SRX PRO reference includes the left brake-only unit and the right shift/brake control; it is not turned into a fictitious pair of rear shifters.

Their digital product pages give **230 g**, but do not establish whether that figure weighs one control or the complete reference pair. The manufacturer illustrations establish the two units' identities, not the weighed unit count. No complete-pair assembly row, matching side figures or “each”/“per lever” statement was established. These figures remain in descriptions for review, while canonical `weight_g` stays null. The existing catalogue-set rule is unchanged: a per-model figure tied to a verified left/right set can be used without requiring the weight row to repeat the word “pair”; an unidentified weighed reference is not doubled or silently assigned to that set.

EMPIRE and EMPIRE PRO speeds come from their explicit manufacturer index entries. Their unavailable detail pages are not used as if reviewed. The index-linked manufacturer photographs establish pictured braze-on front-derailleur mounts. The REFLEX photograph also shows a braze-on mount. IGNITE's mount remains unknown because the reviewed text does not identify it and its photograph was unavailable. All four front-derailleur weights and their independent capacity limits remain null.

The material-specific IGNITE entry does not explicitly identify its cage length. A separate older IGNITE page says “middle cage”, but its reference is not silently transferred to both later body configurations.

## Additional verified research awaiting a complete inventory

- [QUANTUM SL, original manufacturer page](https://web.archive.org/web/20240612143028/https://www.sensahsmart.com/productinfo/55986.html): ten-speed road controls, an unqualified **320 g** figure and **4700 road RD compatibility**. The manufacturer illustrates both controls, but the weighed reference remains unresolved. No matching SENSAH rear derailleur was established; a compatible Shimano unit is not imported as a SENSAH component.
- [CRX-PRO 11S RD, original manufacturer page](https://web.archive.org/web/20230806151240/https://www.sensahsmart.com/productinfo/57201.html), with its [archived manufacturer-hosted page body](https://web.archive.org/web/20230806180325/https://nwzimg.wezhan.cn/pubsf/10138/10138146/cdn-static-pages/productinfo/pc/57201_zh-cn.html.Body.js?version=20230610093448): **318 g**, explicit eleven-speed **52T cassette support**, **1:1 technology** and an **adjustable stabilizer**.
- [CRX-PRO 11S SL, original manufacturer page](https://web.archive.org/web/20240612154700/https://www.sensahsmart.com/productinfo/57216.html): **136 g**, two-direction release and an aluminium downshift lever. A documented single right-hand 1× configuration or a complete pair reference was not established. Neither a fictitious left counterpart nor an unsupported 1× configuration is introduced to satisfy the inventory minimum.

## Source availability and boundaries

The live official site and PDF download endpoints returned HTTP 503 during this review. Its archived document index lists 2023/2023–2024 catalogues, 2019 road/MTB manuals and SENTYEH hydraulic documents, but their PDF contents were not retrieved or treated as reviewed evidence. Product pages, their original static bodies and directly referenced manufacturer-hosted photographs supplied the imported facts. No retailer specifications were used, and no product photographs or HTML bodies are committed to the repository.

RX12, RX/MX/M8X/M9X, additional SRX/HRD families and folding-bike listings were also found. They are deferred here where dates, control configurations, variant mapping or a matching current category were unresolved. No new folding category, conditional-specification field or speculative complete inventory is introduced.

Matching primary technical-document fields remain explicitly null. Archived original manufacturer pages are sources; this import does not extend any primary-document archive exception. The field audit permits only existing schema/entity/specification names and verifies that all older catalogue records remain unchanged. Validation, generated JSON/search, manufacturer/group navigation, desktop/mobile comparisons, Git-derived modification dates and sitemap entries, and production read-only checks cover delivery. Deployment remains manual.
