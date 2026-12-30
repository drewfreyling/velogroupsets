# Original SRAM X7 ten-speed weights

The later [2013/2014 follow-up](sram-x9-x7-type2-weight-followup.md) resolves the original X9 medium-cage and trigger-pair references from the 2013 book, and fills the separate X9/X7 Type 2 weights. The unresolved discussion below records the evidence available at this initial review.

Reviewed on **29 December 2026**. Fills **two previously unknown weights**, adds **two sourced 36T rear-sprocket limits**, and documents unresolved X9 weight references across **four existing component records**. No records or schema fields are added. Catalogue totals remain **eight manufacturers, 361 groupsets and 3,195 components**.

| Existing reference                                                       | Qualified weight | Actual configuration                                            |
| ------------------------------------------------------------------------ | ---------------: | --------------------------------------------------------------- |
| [RD-X7-A1](../data/components/sram-x7-10-speed-rear-derailleur.json)     |            239 g | Original non-clutch ten-speed assembly, **long 3K-carbon cage** |
| [X7 Trigger pair](../data/components/sram-x7-10-speed-trigger-pair.json) |   232 g per pair | Complete left/right Exact Actuation control set, **2×10**       |

## Manufacturer evidence

The original **[2011 SRAM Product Collections](https://www.bikecatalogs.com/download/4132)** scan was downloaded during the preceding review. The relevant original product pages and technical-table columns were visually checked, supplementing OCR research leads. PDF page numbers identify the actual archived positions, without assuming a fixed offset from printed numbering.

The [X7 rear-derailleur plate, PDF 127](https://www.bikecatalogs.com/download/4132#page=127), explicitly names the **ten-speed carbon long cage**, gives **239 g**, identifies **3K carbon** and states **36T cassette compatibility**. The [X7 technical table, PDF 136](https://www.bikecatalogs.com/download/4132#page=136), repeats **239 g (10-speed carbon long cage)**. This is an exact configuration reference, not an unassigned family weight or a nine-speed mass.

The existing original [2020 SRAM Spare Parts Catalog Rev J, PDF/printed 53](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf#page=53), explicitly maps **RD-X7-A1** to the **2011–2013 X7 2×10/3×10** assembly. Its original non-clutch service group is separate from the [Type 2 group on page 52](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf#page=52). The selected weight is not assigned to aluminum or shorter cages, nine-speed derailleurs or later Type 2 revisions.

The [2011 X7 trigger column, PDF 136](https://www.bikecatalogs.com/download/4132#page=136), gives **232 g (2×10)** and catalogs front/rear controls together. Under the existing [catalogue-set rule](weights-guidelines.md#shifters), the model figure is the complete left/right pair reference. It is not doubled or summed from unlabelled sides. The [2020 service grouping, PDF/printed 74](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf#page=74), independently identifies the original X7 ten-speed trigger family, separate from the following nine-speed page.

The pair's `front_speeds: 2` identifies the weighed reference; its already documented `available_front_speeds: [2, 3]` remains intact. The 232 g figure is not asserted for the separately offered triple-front configuration. Cable/clamp inclusion in the weighing is not separately defined.

## X9 figures retained as unresolved

The [X9 product plate, PDF 119](https://www.bikecatalogs.com/download/4132#page=119), gives **204 g for the medium carbon/alloy ten-speed rear cage**, while the [PDF 136 family table](https://www.bikecatalogs.com/download/4132#page=136) gives **225 g** beside unselected short/medium/long and carbon/aluminum choices. The table does not identify which configuration was weighed. Both manufacturer references now supplement the older secondary launch lead; no generic family figure is assigned to a guessed cage or material.

The same X9 plate gives **232 g (2×10)** for the trigger controls; the family table gives **230 g** beside combined **2×10/3×10** options without selecting the weight configuration. The source does not establish whether these differ by configuration or are inconsistent. Both X9 canonical weights therefore stay null, with the numerical references and their exact locations recorded. No averaging or inferred two-gram hardware adjustment is made.

X9's [PDF 136 compatibility row](https://www.bikecatalogs.com/download/4132#page=136) independently states **up to a 36-tooth sprocket** for the ten-speed Exact Actuation family, so that limit is filled even while its weight remains unknown. X7's separate 36T limit comes directly from its own PDF 127 caption. Total capacity, smallest sprocket and maximum front difference remain unknown in both records; none is calculated from cassette spreads.

## Preserved data and checks

Both new weights refer to existing component identities and keep their primary manufacturer-hosted technical documents, original citations and memberships. Only sourced reference-configuration fields are added. The new 2011 product pages are supplementary citations; no technical-document archive allowlist changes.

A baseline archive comparison verifies exactly two null-to-known weights and two null-to-36T limits, with two X9 weight explanations expanded and every other catalogue record unchanged. All earlier known weights are preserved. Validation covers catalogue schemas/relationships, the existing unit tests, documentation links, a clean committed build and generated HTML/API/search/comparison/sitemap output. Browser tests remain focused on functionality, and website deployment remains manual.
