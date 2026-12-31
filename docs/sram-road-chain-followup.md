# SRAM road and Eagle 70 chain follow-up — 12 December 2026

Five missing chains add one component to each of five existing groupsets. Two have manufacturer-published weight references; three remain explicitly unknown. One existing Apex rear-derailleur limit is filled. The chain records use exactly the existing CN-EAGL-GX-A1 template, and the Apex record preserves every existing key. No fields, types, schemas, application code or other older catalogue records change.

| Manufacturer model and source                                      | Existing catalogue reference          |                                   Weight | Weight-reference length |
| ------------------------------------------------------------------ | ------------------------------------- | ---------------------------------------: | ----------------------- |
| [CN-TTYP-70-A1](https://www.sram.com/en/sram/models/cn-ttyp-70-a1) | Eagle 70 Transmission                 | 270 g, manufacturer engineering estimate | 114 links               |
| [CN-RED-E1](https://www.sram.com/en/sram/models/cn-red-e1)         | RED AXS E1, twelve-speed road         |                                    249 g | 114 links               |
| [CN-FRC-E1](https://www.sram.com/en/sram/models/cn-frc-e1)         | Force AXS E1, twelve-speed road       |                          Not yet sourced | Unknown                 |
| [CN-RIV-E1](https://www.sram.com/en/sram/models/cn-riv-e1)         | Rival AXS E1, twelve-speed road       |                          Not yet sourced | Unknown                 |
| [CN-APX-D1](https://www.sram.com/en/sram/models/cn-apx-d1)         | Apex XPLR D1, mechanical twelve-speed |                          Not yet sourced | Unknown                 |

## Source identity and range membership

Each original manufacturer page explicitly identifies the model ID, named range and twelve-speed compatibility. The [2025 Force AXS product-line FAQ](https://support.sram.com/hc/en-us/articles/36351108594331-What-parts-are-available-with-the-Force-AXS-product-line-When-will-they-be-available) expressly includes the Force chain in both the range and aftermarket groupset, with availability from 17 June 2025. The [matching Rival FAQ](https://support.sram.com/hc/en-us/articles/36350045647515-What-parts-are-available-with-the-Rival-AXS-product-line-When-will-they-be-available) names the Rival chain in that same dated generation. RED's manufacturer page links the corresponding E1 RED AXS rear/front derailleurs, controls and cranksets under “More from the series”. Eagle 70 and Apex pages name their actual chains; the [Apex Flattop FAQ](https://support.sram.com/hc/en-us/articles/16420585268507-Will-an-Apex-Flattop-road-chain-work-on-a-SRAM-Eagle-drivetrain) also distinguishes Apex's road chain from Eagle.

The E1 RED, Force and Rival pages approve both **12-speed road and 13-speed XPLR**. These entries retain **twelve-speed road references** in the existing scalar `rear_speeds` field, while their descriptions preserve the additional manufacturer approval. Twelve is not presented as exclusive compatibility. No array field, new speed field, duplicate identity or speculative membership is introduced. The other existing road/XPLR/AXS inventories do not gain memberships merely because they can use one of these chains.

## Weight qualifications

SRAM labels Eagle 70's figure **“Engineering Estimate 114 Links”**. That wording stays in the description: it is a manufacturer reference claim, not a contributor measurement or a calculation performed for this catalogue. Its 126/128-link supply options are separate. The supplied chain includes a PowerLock, but the manufacturer does not state whether its 114-link estimate includes it.

RED E1's page gives **249 g**, explicitly **“114 link”**, separately from its 126-link supply option. The page does not identify connector inclusion or whether the numerical reference uses the Silver or Rainbow finish; these limits remain stated. No older-generation RED mass is transferred or replaced.

Force E1, Rival E1 and Apex D1 publish no weight or weight-reference length in their reviewed specification tables. Both `weight_g` and `specifications.link_count` therefore remain null. Apex's supplied **120 links**, and Force/Rival's listed retail lengths, are not substituted for a weighed reference. No retailer weights or deductions are adopted. Road Flattop, conventional Eagle and T-Type Transmission chains remain separate models; membership does not imply interchangeability.

## Apex XPLR mechanical smallest sprocket

The [official cassette FAQ](https://support.sram.com/hc/en-us/articles/16420151386651-What-cassette-sizes-are-compatible-with-Apex-rear-derailleurs) explicitly separates the mechanical Apex XPLR derailleur from its AXS and Eagle counterparts. Its mechanical sentence supports **11–44T and 10–44T cassettes only**. That fills [RD-APX-1-D1](../data/components/sram-rd-apx-1-d1.json)'s existing `minimum_sprocket_teeth` with **10T**. The existing 44T largest-sprocket limit remains unchanged. Neither the AXS version's 10–36T cassette nor the Eagle version's 50/52T cassettes is assigned to this mechanical XPLR model. Total capacity and maximum front chainring difference remain unknown.

## Validation

All pages were reviewed on 12 December 2026; retrieval dates are not publication dates. No existing dated weight is replaced. Field audits verify exact chain-template keys, unchanged older records except the single sourced Apex null and appended citation, and untouched schemas. Catalogue validation/tests, generated API/search/pages, desktop/mobile filters/comparisons, Git-derived dates/sitemap and production read-only checks cover delivery. Deployment remains manual.
