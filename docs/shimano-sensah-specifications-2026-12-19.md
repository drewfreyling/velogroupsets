# Shimano and SENSAH specification follow-up — 19 December 2026

This review fills **14 missing specification values across eight existing records**, using existing property names and schemas. It preserves every weight, identity, groupset membership, primary technical document and previously recorded specification.

## Shimano rear derailleurs

The exact-model specification pages on Shimano's official product-information site were retrieved on 19 December. Their embedded specification data were decoded as data without executing page scripts. Attribute names were matched to the exact model's values, including the distinction between **Low sprocket / Min.** and **Top sprocket / Min.**.

| Existing model                                               | Minimum supported largest sprocket | Compatible chain               | Other newly recorded specification          |
| ------------------------------------------------------------ | ---------------------------------: | ------------------------------ | ------------------------------------------- |
| [RD-M5100-SGS](../data/components/shimano-rd-m5100-sgs.json) |                                51T | LINKGLIDE, HG 11-speed         | SHIMANO SHADOW RD+                          |
| [RD-M5120-SGS](../data/components/shimano-rd-m5120-sgs.json) |                                42T | HG-X11 11-speed, HG-X 10-speed | SHIMANO SHADOW RD+                          |
| [RD-M6100-SGS](../data/components/shimano-rd-m6100-sgs.json) |                                51T | HG 12-speed                    | Existing SHIMANO SHADOW RD+ value preserved |

Sources: [RD-M5100-SGS](https://productinfo.shimano.com/en/product/RD-M5100-SGS), [RD-M5120-SGS](https://productinfo.shimano.com/en/product/RD-M5120-SGS), [RD-M6100-SGS](https://productinfo.shimano.com/en/product/RD-M6100-SGS).

These add `minimum_largest_sprocket_teeth`, `compatible_chain` and, where missing, `derailleur_technology`. The manufacturer's affirmative SHIMANO SHADOW RD+ row supplies the construction label; a blank or dash is not converted into an invented feature. The pages are undated, and retrieval dates are not represented as publication dates.

The minimum largest-sprocket value describes the cassette's largest cog, not its smallest cog. Existing 11T/10T smallest-sprocket limits, total capacities and front-chainring differences remain unchanged. RD-M5120-SGS retains its selected **2×10/11-speed, 42T maximum** configuration. The separately qualified 46T single-chainring allowance is not combined with its double-chainring limits. Chain compatibility does not create additional groupset memberships.

All three current **Average weight (g)** rows contain a dash. Their canonical weights remain null; no retailer figure or expected weight is substituted. Existing dated manual references remain intact.

## SENSAH controls and derailleur profiles

The original manufacturer pages and static page body retained by the [initial SENSAH source review](sensah.md) were reviewed again on 19 December. These are the original captures retrieved on 12 December, not newly retrieved live pages or newly dated publications.

| Existing component                                                                 | Newly recorded specification                         | Exact manufacturer evidence                                                                                                                                                                      |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [IGNITE SL](../data/components/sensah-ignite-sl.json)                              | Integrated shift/brake control                       | Original product 3149119 describes integrated shifting/braking and Three-in-one technology                                                                                                       |
| [REFLEX SL](../data/components/sensah-reflex-sl.json)                              | Integrated shift/brake control                       | Original product 3149349 gives the same explicit design description for this model                                                                                                               |
| [SRX PRO 11S SL](../data/components/sensah-srx-pro-11s-sl.json)                    | Integrated shift/brake control; aluminum brake lever | Original product 3159328 describes integrated controls; its Chinese product-parameter text **铝刹把变把** identifies an aluminum brake/shift lever, alongside the English “Forged Lever” wording |
| [SRX PRO 11S RD, 46T reference](../data/components/sensah-srx-pro-11s-rd-46t.json) | Low-profile design                                   | Original manufacturer-hosted product 1260812 static body explicitly says “Innovative Lower profile design”                                                                                       |
| [SRX PRO 11S RD, 50T reference](../data/components/sensah-srx-pro-11s-rd-50t.json) | Low-profile design                                   | Original product 3149390 independently gives the same design statement                                                                                                                           |

These reuse `control_type`, `brake_lever_material` and `profile`. Material comes from the manufacturer's words, not a judgment from a photograph. The profile is a design description, not an inferred Shimano technology, cage code or capacity rating. Both 318 g / 46T and 355 g / 50T derailleur references remain distinct.

The control weights remain null: their manufacturer pages' **230 g** figures still do not establish the weighed unit count. The added design and material details do not qualify that mass as a pair weight or permit doubling it. Existing pair configurations, the SRX left brake-only/right shift-brake identity, unknown derailleur limits and null primary technical documents remain unchanged.

The live SENSAH home, document index and tested download endpoint returned **HTTP 503** during this follow-up. No missing PDF contents, unavailable EMPIRE detail page or unreviewed IGNITE mount photograph is treated as evidence. Archived capture dates are not publication dates, and no archive exception for primary technical documents is introduced.

## Verification

A Git-baseline comparison verifies all fourteen additions, existing property names, appended source citations and preservation of all prior data. Catalogue validation, Python tests and generated API/search/page/sitemap checks cover the records, unknown weights and unchanged conditional limits. Existing CI browser suites cover functionality. No per-model Playwright assertions are added. Deployment remains manual.
