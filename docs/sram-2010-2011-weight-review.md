# SRAM 2010–2011 product-catalogue weights

Reviewed on **29 December 2026** against newly retrieved original **[2010 Product Collections](https://www.bikecatalogs.com/download/4129)** and **[2011 Product Collections](https://www.bikecatalogs.com/download/4132)** scans. This fills **seven missing weights**, corrects **two older-design references**, withdraws **two incorrectly matched older weights**, and clarifies two existing references. All changes affect **13 existing components**; no records or schema fields are added. Catalogue totals remain **eight manufacturers, 361 groupsets and 3,195 components**.

The earlier [MY2008 review](sram-nine-speed-weight-references.md) matched family names, capacities and construction details across publications. The newly reviewed product pages explicitly identify redesigned 2010 X9/X7 chassis, showing that those checks did not establish the same assembly. The corrections below replace that earlier source choice. Older figures, dates and citations remain in the affected records.

## Seven previously unknown weights

| Reference                                                                                                    |         Weight | Manufacturer evidence                                                   |
| ------------------------------------------------------------------------------------------------------------ | -------------: | ----------------------------------------------------------------------- |
| [X.0 nine-speed trigger pair](../data/components/sram-x0-2010-9-speed-trigger-control-pair.json)             | 225 g per pair | 2010 PDF 77 and explicit pair row on PDF 80                             |
| [X-9 nine-speed trigger pair](../data/components/sram-x9-2010-9-speed-trigger-control-pair.json)             | 240 g per pair | 2010 PDF 78 and explicit pair row on PDF 80                             |
| [X-7 nine-speed trigger pair](../data/components/sram-x7-2010-9-speed-trigger-control-pair.json)             | 261 g per pair | 2010 PDF 79 and explicit pair row on PDF 80                             |
| [X.0 indexed nine-speed twist pair](../data/components/sram-x0-2010-9-speed-indexed-twist-control-pair.json) | 195 g per pair | 2010 PDF 77 and 80                                                      |
| [X-9 indexed nine-speed twist pair](../data/components/sram-x9-2010-9-speed-indexed-twist-control-pair.json) | 195 g per pair | 2010 PDF 78 and 80                                                      |
| [X-7 indexed nine-speed twist pair](../data/components/sram-x7-2010-9-speed-indexed-twist-control-pair.json) | 195 g per pair | 2010 PDF 79 and 80                                                      |
| [X-5 medium-cage rear derailleur](../data/components/sram-x5-2010-9-speed-medium-rear-derailleur.json)       |          290 g | 2011 PDF 137 explicitly labels Long/Medium; corroborated by 2010 PDF 80 |

All six control figures are **explicit manufacturer pair totals**. They are not doubled or calculated from side figures. The existing indexed triple-front/nine-speed rear references remain intact, including the separate Shorty twist controls and trigger sets. Cable/housing inclusion in the weighing is not separately established. X-7's source identifies the 2010 lower-profile trigger and removable clamp; an earlier control configuration is not substituted.

## Corrected dated references

| Reference                                                                         | Current weight | Earlier figure retained in history        | Basis                                                                                                               |
| --------------------------------------------------------------------------------- | -------------: | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| [X-9 Medium](../data/components/sram-x9-2010-9-speed-medium-rear-derailleur.json) |          204 g | 225 g, MY2008 Rev. A, released March 2007 | Both the exact Medium caption on 2010 PDF 78 and the middle entry on PDF 80 agree at 204 g for the new slim chassis |
| [X-5 Long](../data/components/sram-x5-2010-9-speed-long-rear-derailleur.json)     |          299 g | 309 g, MY2008 Rev. A, released March 2007 | 2011 PDF 137 explicitly gives 299 g Long / 290 g Medium; 2010 PDF 80 agrees                                         |

[X-5's trigger pair](../data/components/sram-x5-2010-9-speed-trigger-control-pair.json) remains **260 g**. The new 2010/2011 tables explicitly say **per pair**, directly confirming the basis that the earlier review inferred from the older catalogue-set presentation. Both dated references and the unchanged figure remain documented.

## Same-publication cage conflicts

The 2010 summary table on [PDF page 80](https://www.bikecatalogs.com/download/4129#page=80) has a common **WEIGHT: L/M/S** header, but its X9/X7 ordering conflicts with the detailed, explicitly labelled cage captions:

| Reference         | Detailed plate                                | Summary under L/M/S       | Current treatment                                                                                                                                   |
| ----------------- | --------------------------------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| X-9 Long / Short  | PDF 78: Long 215 g, Medium 204 g, Short 195 g | PDF 80: 195 / 204 / 215 g | Long remains unresolved; the previously attached 230 g belongs to an older chassis and is withdrawn. Medium's 204 g is consistent in both locations |
| X-7 Long / Medium | PDF 79: Long 235 g, Medium 225 g              | PDF 80: 225 / 235 g       | Both remain unresolved. The previously attached 275 g Long figure belongs to an older chassis and is withdrawn                                      |

No disputed order is silently repaired, no conflicting values are averaged, and no older-chassis figure substitutes for the redesigned assembly. This follows the existing [same-publication conflict rule](weights-guidelines.md#recording-a-weight). X-7 Medium stays null, with an updated explanation and exact source citations.

The X.0 rear-derailleur pages are further research leads: the product catalogue and existing technical-manual reference differ on the inner-cage alloy grade. Those three weights remain unchanged pending an exact configuration review. No aluminium/cage variant or later ten-speed model is silently equated with another.

## Publication and generation boundaries

Both PDFs are original manufacturer product-catalogue scans preserved by Bike Catalogs. The 2010 table explicitly calls itself **The entire 2010 SRAM MTB Line-up**. PDF page numbers above identify the actual archived scan positions; they are not calculated from printed page numbers. The archive's catalogue editions are not used to change groupset introduction years.

The 2011 X9/X7 tables on PDF 136 were also checked. X9's adjacent figures describe ten-speed equipment; X7's 232 g control reference explicitly selects **2×10**, not the existing **3×9** pair. Those figures do not override the qualified nine-speed weights. X5's PDF 137 table independently identifies its eight/nine-speed system and explicitly labels its cage and pair-weight references.

The manufacturer-hosted 2010 technical manual remains the primary `technical_document` for all affected records. The new product pages are appended to `sources`; earlier citations and existing capacities/materials are preserved. No technical-document archive permission or catalogue contract changes.

## Verification

A baseline archive comparison verifies seven null-to-known weights, two positive-weight corrections, two positive-to-null withdrawals and two reference-only changes, with every other curated record unchanged. IDs, slugs, memberships, existing specification values and primary documents are preserved. Validation covers catalogue schemas/relationships, existing unit tests, documentation links, a clean committed build, generated HTML/API/search/comparison output and Git-derived sitemap dates. Browser tests remain focused on functionality; website deployment remains manual.
