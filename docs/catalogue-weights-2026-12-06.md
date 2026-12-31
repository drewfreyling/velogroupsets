# Catalogue weight follow-up — 6 December 2026

This pass fills **21 existing unknown weights** and adds **six previously missing weighted Shimano models**. It applies the owner's updated rules for catalogue shifter sets and dated manufacturer publications. Existing positive weights, model identities, memberships, technical documents and specification fields remain unchanged.

## Updated source rules

The [weight guidelines](weights-guidelines.md) and [repository instructions](../AGENTS.md) now accept a catalogue's per-model mass for its documented left/right shifter set. The weight row does not also need to say “pair”. An explicit manufacturer “each” or “per lever” shifter figure may be doubled, with `weight_method: "Twice manufacturer per-lever weight"`, `per_lever_weight_g`, the multiplication and a Pair basis retained. Python validation checks the type, pair basis, method, finite positive input and arithmetic, and rejects applying this calculation to brake levers, pedals or single right-hand 1× controls. The existing separate-side addition method remains valid.

For an identical model and configuration, the newest dated manufacturer publication takes precedence. Older figures and editions remain in `weight_description` and source citations. Retrieval/crawl dates are not publication dates. Undated manufacturer pages, retailer listings and reviews never override a dated manufacturer publication. Same-publication contradictions and unresolved weighed configurations remain unknown. None of these changes permits transferring weights between models, revisions or mounts.

## Existing records filled

| Model                                                          | Weight | Reference basis       |
| -------------------------------------------------------------- | -----: | --------------------- |
| [CS-EG106](../data/components/microshift-cs-eg106-11-48.json)  |  417 g | Dated publication     |
| [CS-EG116](../data/components/microshift-cs-eg116-11-50.json)  |  497 g | Dated publication     |
| [CS-H114](../data/components/microshift-cs-h114-11-50.json)    |  664 g | Dated publication     |
| [CS-H093A](../data/components/microshift-cs-h093a-11-42.json)  |  440 g | Dated publication     |
| [RD-M6195L](../data/components/microshift-rd-m6195l.json)      |  388 g | Dated publication     |
| [RD-M619L](../data/components/microshift-rd-m619l.json)        |  318 g | Dated publication     |
| [SL-M9195-R](../data/components/microshift-sl-m9195-r.json)    |  120 g | Dated publication     |
| [CS-HG90](../data/components/shimano-cs-hg90-7-i.json)         |  325 g | Dated publication     |
| [L-284](../data/components/shimano-l-284.json)                 |   75 g | Catalogue shifter set |
| [LA-110](../data/components/shimano-la-110.json)               |   57 g | Catalogue shifter set |
| [LB-630](../data/components/shimano-lb-630.json)               |   58 g | Catalogue shifter set |
| [SL-6100](../data/components/shimano-sl-6100.json)             |   88 g | Catalogue shifter set |
| [SL-QB11](../data/components/shimano-sl-qb11.json)             |   88 g | Catalogue shifter set |
| [SL-6200](../data/components/shimano-sl-6200.json)             |   58 g | Catalogue shifter set |
| [SL-6207-BA](../data/components/shimano-sl-6207-ba.json)       |   63 g | Catalogue shifter set |
| [SL-6208-6FCAI](../data/components/shimano-sl-6208-6fcai.json) |   69 g | Catalogue shifter set |
| [SL-M730](../data/components/shimano-sl-m730.json)             |  191 g | Catalogue shifter set |
| [SL-MT60](../data/components/shimano-sl-mt60.json)             |  210 g | Catalogue shifter set |
| [SL-AT12](../data/components/shimano-sl-at12.json)             |   94 g | Catalogue shifter set |
| [SL-AT22](../data/components/shimano-sl-at22.json)             |   85 g | Catalogue shifter set |
| [SL-AT23](../data/components/shimano-sl-at23.json)             | 46.8 g | Catalogue shifter set |

The microSHIFT references use the [2026 catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), a dated manufacturer publication whose file is identified as 261105 and whose PDF metadata gives 5 November 2026. PDF spreads **7–8** establish CS-H114, CS-EG116 and CS-EG106. PDF spread **10**, printed pp. 15–16, establishes the ADVENT controls, long-cage derailleurs and CS-H093A. The exact speed counts, tooth ranges, clutch distinctions and single-right-hand shifter basis remain unchanged.

RD-M6195L selects **388 g** and RD-M619L **318 g**; their older 2021 figures of **384/314 g** and matching 2025 figures of **388/318 g** remain explicit. SL-M9195-R selects **120 g for one right-hand control**, retaining the 2021 **119 g** and 2025 **120 g** references. It is not converted into a pair. CS-H093A selects **440 g** from 2026, corroborated by 2021/2025, while its undated **488 g** web figure remains cited. The three ADVENT MX cassettes select **417/497/664 g** over their undated **436/485/650 g** web figures. Cassette lockring inclusion follows the owner's convention without a separate deduction or verification step.

CS-HG90's [1991 dealer reference, PDF p. 55 / printed p. 52](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1991_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=55) supplies **325 g** for the seven-speed I-group 13–23T sprockets/spacers, taking precedence over **286 g** in the older 1990 manual (published August 1989). Both citations and dates remain visible.

The thirteen Shimano control references are documented two-lever sets, not masses inferred from an isolated right control. Their source editions and exact mounts are identified in each record. SL-6200's **58 g band-type** mass is not transferred to braze-on SL-6210; SL-6207-BA's **63 g** is not assigned to another mount; SL-6208's **69 g** selects the FCAI / 5 mm braze-on reference. SL-AT22 and SL-AT23 retain their separately published **85 g band / 46.8 g braze-on** figures. These are catalogue-set references, so no doubling or calculation fields are added to them.

## Previously missing weighted models

| Model                                              | Weight |
| -------------------------------------------------- | -----: |
| [HP-M900](../data/components/shimano-hp-m900.json) |  119 g |
| [HP-M901](../data/components/shimano-hp-m901.json) |  136 g |
| [HP-M902](../data/components/shimano-hp-m902.json) |  167 g |
| [SP-M910](../data/components/shimano-sp-m910.json) |  215 g |
| [SP-M900](../data/components/shimano-sp-m900.json) |  270 g |
| [SP-M730](../data/components/shimano-sp-m730.json) |  296 g |

All six come from the [1997 dealer sales/support manual, PDF/printed p. 34](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1997_Shimano_Dealer_Sales_Support_Manual.pdf#page=34). The continuous range columns on [p. 32](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1997_Shimano_Dealer_Sales_Support_Manual.pdf#page=32) identify the XTR M950 and Deore XT M739 offerings. The catalogue is the manufacturer-hosted technical reference; no guessed service-document link or equivalence with a similarly numbered model is introduced.

HP-M900, HP-M901 and HP-M902 retain their distinct one-inch, 1 1/8-inch and 1 1/4-inch references and **34.3/34.3/40.3 mm** stack heights. They are explicitly non-cartridge designs in this table. No particular thread pitch or crown-race variant is invented for their weights.

SP-M910's **215 g** reference is **330 mm long and aluminum**. SP-M900's **270 g** and SP-M730's **296 g** references are **330 mm chromoly-steel** posts. All three are one-bolt, easy-adjust designs; the two XTR posts have the table's special Easton tubing designation. Available shaft diameters remain separate from the unspecified weighed diameter. The SP-M730 360 mm / 27.2 mm footnote is not used to infer a diameter for its weighed 330 mm reference.

## Unresolved references retained

- RD-M665M and RD-M66M still have contradictory figures in the same 2025 publication, without distinct weighed configurations. The recency rule does not select between those rows.
- CS-HG70 I-group still has contradictory 286/325 g figures within the 1991 manual. The resolved CS-HG90 weight is not copied to it.
- FD-T492B's newest dated catalogue gives 159 g and takes precedence over the undated 149 g figure, but weighed reducer inclusion remains unresolved. Its weight stays null with an updated explanation. The same actual-configuration requirement remains for FD-M622-B/FD-M622G-B and cranksets without documented BB exclusion.
- SRAM indexed search results suggested additional figures that were absent from the live exact-model specifications. None was added from a search snippet, another model revision or a guessed battery mass.

Public modification dates remain generated from Git history and feed sitemap `lastmod`. See the [catalogue contract](catalogue.md), [comparison guide](comparison.md) and [earlier shifter-pair review](shifter-pair-weight-review.md).
