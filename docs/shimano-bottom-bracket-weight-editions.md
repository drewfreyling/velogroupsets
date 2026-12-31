# Shimano bottom-bracket weights and dated editions

Reviewed on **25 December 2026** from original Shimano publications. This pass adds the missing [SM-BB71-41B](../data/components/shimano-sm-bb71-41b.json), fills SM-BB4600's unknown weight, selects three newer dated averages and adds **25 fitting, material, bearing and crank-reference entries across thirteen models**. Existing field names and schemas are unchanged.

| Model                                                      | Selected weight | Publication and previous reference                                                            |
| ---------------------------------------------------------- | --------------- | --------------------------------------------------------------------------------------------- |
| [SM-BB71-41B](../data/components/shimano-sm-bb71-41b.json) | **71 g**        | New road press-fit record; 15 April 2026 handbook                                             |
| [SM-BB4600](../data/components/shimano-sm-bb4600.json)     | **96 g**        | Previously unknown; 5 December 2014 handbook                                                  |
| [SM-BB72-41B](../data/components/shimano-sm-bb72-41b.json) | **69 g**        | 15 April 2026 handbook; older **63 g** in the 5 December 2014 handbook and 2016 USA catalogue |
| [BB-MT800](../data/components/shimano-bb-mt800.json)       | **83 g**        | 15 April 2026 handbook; older **82.1 g** in the 2017 TSS manual                               |
| [BB-MT800-PA](../data/components/shimano-bb-mt800-pa.json) | **69 g**        | 15 April 2026 handbook; older **68.2 g** in the 2017 TSS manual                               |

## Exact weight sources

The [2025–2026 specification handbook v3.5, PDF p. 171 / printed p. 168](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=171) is explicitly dated **15 April 2026**. Its road table lists SM-BB71-41B at 71 g and SM-BB72-41B at 69 g, both for 86.5 mm press-fit shells with resin adapters. Its [MTB table, PDF p. 61 / printed p. 58](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=61), gives BB-MT800 at 83 g and BB-MT800-PA at 69 g. Threaded 68/73 mm and press-fit 89.5/92 mm availability remains distinct; no unique weighed shell width is inferred.

The [2014–2015 handbook v2.0, dated 5 December 2014, PDF p. 132 / printed p. 129](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=132), directly lists **SM-BB4600 at 96 g**, with painted aluminum adapters and 68/70 mm shell options. Its actual fitting pairings remain those in the existing manufacturer service instructions. The earlier 2013–2014 table's blank cells do not prevent using this later published figure.

These are manufacturer-listed model averages. Older figures and their publication dates remain in `weight_description`, with all source entries retained. The three superseded weight references now point their primary technical-document links to the newer handbook. Existing square-taper and crankset weights are unchanged; no bottom-bracket mass is deducted from a crankset in this pass. See the [weight guidelines](weights-guidelines.md).

## SM-BB71-41B identity and memberships

The [2012–2013 Ultegra 6700 line-up, PDF p. 28 / printed p. 26](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Line-up_chart_all_v017_public_en.pdf#page=28), and [Di2 6770 line-up, PDF p. 46 / printed p. 44](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Line-up_chart_all_v017_public_en.pdf#page=46), explicitly list SM-BB71-41B as the press-fit option. Both share one canonical record. The [2021 Original Parts catalogue, PDF p. 28 / printed pp. 52–53](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_ORIGINAL_PARTS_Catalog.pdf#page=28), independently identifies the complete 86.5 mm road unit.

The [2013–2014 crank table, PDF p. 99 / printed p. 96](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=99), also recommends it for FC-4603 and FC-3503. Those compatibility references are recorded without inferring extra groupset memberships. Existing SM-BB71-41A and SM-BB71-41C MTB identities and their different shell widths remain separate.

## Missing bearing and fitting details

The exact positive “Small ball bearing” flags are recorded using existing `bearing_type: "Small ball bearings"` for BB-R9100, SM-BB92-41B, SM-BB72-41B, SM-BBR60, SM-BB93, SM-BB94-41A, BB-MT800, BB-MT800-PA and BB-MT800-PC from their current handbook columns, and SM-BB9000 from the 2014 handbook. No bearing diameter or corresponding negative classification is invented.

The 2014 SM-BB9000 column supplies threaded external-cup construction, 68/70 mm availability and anodized aluminum adapters. The SM-BB4600 column supplies painted aluminum adapters. The 2021 Original Parts catalogue explicitly pairs **68 mm BSA** and **70 mm Italian** units for BB-R9100, SM-BBR60 and BB-RS500; existing `assembly_options` retains those pairings. BB-R9100 also gains its missing thread-standard list.

## Verification boundary

The baseline audit permits one new model, one previously unknown weight, three dated weight selections, three primary-link updates, 25 existing-field entries and ten appended citations. Prior identities, memberships, specifications, unrelated weights and source history are preserved. Catalogue/schema validation, catalogue unit tests, the changed-file hook and documentation checks cover the data edit; generated HTML/API/search checks cover weights, configuration notes, source links, affected inventories and UTC Git-derived sitemap dates. Browser tests remain focused on functionality.
