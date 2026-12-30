# Shimano road-caliper details and weight bases

Reviewed on **24 December 2026** against original manufacturer tables and brochures. This pass adds **63 missing specification entries across seven existing caliper models**, expands six existing option lists, corrects one control flag and fills two published weights with explicitly inferred pair bases. Existing field names, canonical model records and schemas are preserved.

| Model                                              | Missing specification entries filled | Weight reference after review  |
| -------------------------------------------------- | -----------------------------------: | ------------------------------ |
| [BR-7800](../data/components/shimano-br-7800.json) |                                   13 | Existing 314 g pair, unchanged |
| [BR-6600](../data/components/shimano-br-6600.json) |                                   13 | Existing 330 g pair, unchanged |
| [BR-5600](../data/components/shimano-br-5600.json) |                                   13 | Existing 359 g pair, unchanged |
| [BR-R600](../data/components/shimano-br-r600.json) |                                   14 | Existing 380 g pair, unchanged |
| [BR-7900](../data/components/shimano-br-7900.json) |                                    4 | **293 g; pair basis inferred** |
| [BR-6700](../data/components/shimano-br-6700.json) |                                    4 | **317 g; pair basis inferred** |
| [BR-5700](../data/components/shimano-br-5700.json) |                                    2 | Existing 358 g pair, unchanged |

## Published figures with inferred pair bases

The owner clarified that an unlabelled manufacturer's caliper weight can reasonably be interpreted using the same manufacturer's adjacent generations. The numeric weight remains the manufacturer's figure; the inference concerns whether it covers the front/rear pair. The [weight guidelines](weights-guidelines.md#brake-calipers) and repository instructions now document that distinction. These two records use existing `weight_method: "Manufacturer-listed figure; pair basis inferred"`, `weight_basis: "Pair"` and identifying descriptions. Neither source is described as explicitly labelling its weight per pair.

| Model   |                                                                                                                                            Published figure used unchanged | Previous-generation manufacturer F&R reference                                                                                                                                                  | Following-generation manufacturer pair reference                                                                                                                        |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BR-7900 | **293 g** — [2012 TSS, PDF/printed p. 125](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=125) | BR-7800 **314 g F&R** — [2005 TSS, PDF p. 176 / printed p. 188](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=176) | BR-9000 **297 g/pair** — [2013–2014 v1.8, PDF p. 89 / printed p. 86](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=89) |
| BR-6700 | **317 g** — [2012 TSS, PDF/printed p. 135](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=135) | BR-6600 **330 g F&R** — same 2005 table                                                                                                                                                         | BR-6800 **335 g/pair** — same 2013–2014 table                                                                                                                           |

Those manufacturer pair references support the interpretation of 293 g and 317 g as complete front/rear sets in the same product tiers. The 2012 Ultegra brochure additionally illustrates both calipers together. The [1 February 2011 specification table, PDF p. 100 / printed p. 99](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=100) identifies the exact complete factory configurations, standard **R55C3 shoes** and mounting-nut/bolt options. Both weight records include the factory shoes and mounting bolts; the weighed finish and fixing-nut length remain unspecified.

The [older 2009 TSS brochure, PDF/printed p. 125](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=125) lists **293.3 g** for BR-7900. Its value and edition remain in the description and sources; the later 2012 publication's **293 g** is selected under the existing dated-publication rule. No neighbour's mass is copied, no interpolation is performed and no front/rear figures are added together.

## Earlier-generation controls and materials

The [2006 specification table, dated 14 March 2005, PDF/printed p. 107](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=107) supplies exact BR-7800, BR-6600, BR-5600 and BR-R600 columns. All four have aluminum cartridge holders, C-arms, Y-arms and gates. BR-7800, BR-6600 and BR-R600 have aluminum QR levers; BR-5600's is **zinc**. Only BR-7800 has a positive titanium cable-fixing-bolt flag.

The same table distinguishes tyre-guide bumpers and spring adjustment: BR-7800 and BR-6600 have both; BR-5600 has neither; BR-R600 has bumpers but no spring adjustment and no shoe-angle adjustment. The records retain those exact model-specific flags and pad options. BR-R600's existing 47–57 mm reach and R55C+1 shoe reference remain unchanged; the table adds its dual-pivot type and **10.5/12.5/18 mm** assembly-nut options.

For BR-7800, BR-6600 and BR-5600, that table lists **27 mm** as the longest assembly-nut option. The [2008 table, dated 12 February 2007, PDF/printed p. 115](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=115) instead prints **25 mm**; the BR-6600-S/G columns are explicitly finish variants. Existing `pivot_nut_note` records the editions separately. No unconditional option list or actual weighed nut length is selected from these differing references.

## Later options and the BR-5700 correction

The exact BR-7900 and regular BR-6700 columns in the 2012 table establish **NEW SUPER SLR** lever compatibility, add a **32 mm** assembly-nut option and name **R55C3 for carbon rims**. Their older manufacturer-documented **R55C for carbon rims** option remains alongside the later entry; no old source or option is removed.

The [2013–2014 table v1.8, dated 25 October 2013, PDF p. 89 / printed p. 86](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=89) independently supplies BR-5700's NEW SUPER SLR compatibility, **28 mm** maximum tyre, R55C3 carbon-pad option and **32 mm** assembly-nut choice. It explicitly marks **no tyre-guide bumpers**, matching the originally cited [2011 table, PDF/printed p. 90](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=90). The previous `true` flag was a transcription error and is corrected to `false`. Its independently sourced **358 g/pair**, standard R55C3 pads, hardware inclusions and unknown weighed finish/nut length remain unchanged.

## Verification

A baseline audit limits data changes to these seven existing records: 63 previously absent entries, seven existing option/control updates, seventeen appended citations and the two new weights/descriptions. All other weights, identities, memberships, primary documents, previous source citations and unaffected data files are preserved. No new fields, models, aliases or schemas are introduced.

Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. The committed-history build verifies HTML, static API/search values, explicit inferred-basis descriptions, groupset inventories and UTC Git-derived sitemap dates. Existing browser tests remain focused on functionality.
