# Shimano Saint M800-generation weight follow-up

Reviewed on **20 December 2026** using the original 2006 and 2008 Trade Sales/Trade Support Manuals and the 2008 specification handbook. This adds **nine sourced weights**: one existing RD-M800 SS reference and eight weighted new models. A ninth new model, FH-M806, has an unresolved weight. RD-M800-GS also remains unweighted after a same-publication conflict was visually confirmed. Existing positive weights, component identities, memberships and primary documents are preserved; all fields and schemas are reused.

## Accepted weights

| Model | Weight | Reference | Manufacturer publication |
| --- | ---: | --- | --- |
| [RD-M800-SS](../data/components/shimano-rd-m800-ss.json) | 359 g | SS, nine speeds, hub-axle mount, single front chainring | [2006 PDF/printed p. 186](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=186), repeated on p. 87 |
| [RD-M801-SS](../data/components/shimano-rd-m801-ss.json) | 338 g | SS, nine speeds, hub-axle mount, single front chainring | [2008 PDF/printed p. 71](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=71) |
| [RD-M801-GS](../data/components/shimano-rd-m801-gs.json) | 348 g | GS, nine speeds, hub-axle mount | Same page |
| [RD-M801-SGS](../data/components/shimano-rd-m801-sgs.json) | 374 g | SGS, nine speeds, hub-axle mount | Same page |
| [RD-M806-SS](../data/components/shimano-rd-m806-ss.json) | 329 g | SS, nine speeds, hub-axle mount, single front chainring | Same page |
| [RD-M806-GS](../data/components/shimano-rd-m806-gs.json) | 339 g | GS, nine speeds, hub-axle mount | Same page |
| [RD-M806-SGS](../data/components/shimano-rd-m806-sgs.json) | 365 g | SGS, nine speeds, hub-axle mount | Same page |
| [HB-M801](../data/components/shimano-hb-m801.json) | 265 g | 110 mm O.L.D., 20 mm fork through axle, oversized Center Lock front hub | 2008 p. 71 and [p. 194](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=194) agree |
| [FH-M801](../data/components/shimano-fh-m801.json) | 465 g | 135 mm O.L.D., 10 mm axle mounting, eight/nine-speed rear freehub, axle and QR excluded | Same two pages agree |

These are manufacturer-listed figures, not contributor measurements. The model and cage rows are separate; no weight is transferred between RD-M801 and RD-M806 or between their SS/GS/SGS variants. The existing canonical `shimano-rd-m800` record already represents the older SGS reference at 395 g and remains intact, without a duplicate SGS record.

## Inventory and derailleur limits

The [2008 Saint range page, PDF/printed p. 69](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=69) names the M800/M805-generation cranksets alongside RD-M801/RD-M806, FH-M801/FH-M806 and HB-M801. It establishes later inventory within the existing Saint generation. The groupset's 2003 start year is preserved; the later manual does not establish that every component was launch equipment.

The original [2008 specification handbook p. 2](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=2) lists RD-M806 SS/GS; [p. 3](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=3) lists its SGS and all three RD-M801 cages. Both pages are dated **12 February 2007**, independently of the archive's 2008 title. Every exact column specifies nine speeds, a **34T** maximum and **11T** minimum sprocket. Capacities are **29T SS / 33T GS / 45T SGS**. GS has **10T** maximum front difference, SGS **22T**, and SS explicitly says **front single use** without a numeric front-difference value. The SS records therefore use `front_speeds: 1` and an explicit null numeric difference rather than an inferred zero.

The 2006 p. 186 table also specifies **10T for RD-M800 GS** and its SS footnote says **front single use**. These correct the two existing unqualified 22T entries: RD-M800-GS becomes 10T; RD-M800-SS uses a null numeric difference and the explicit single-front reference. Other existing gearing limits are preserved. The shared cage tooltip remains unchanged; these notes describe particular manufacturer configurations, not universal SS/GS definitions.

## Hub assembly boundaries

The 2008 p. 194 footnote says **“Average Weight of FH/HB: without QR (QR weight)”**. FH-M801's **465 g (w/o axle)** is accepted unchanged under the [hub guidelines](weights-guidelines.md#hubs), preserving both axle and QR exclusions. HB-M801's 265 g is for the 20 mm fork-axle hub; the [matching handbook p. 73](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=73) says its axle is supplied with the front suspension fork. The new rear hubs' configurations come from their exact columns on [handbook p. 63](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=63). Available 32/36-hole options do not identify a weighed drilling, and unspecified rotor-lockring inclusion stays unspecified. All hubs retain `weight_excludes_skewers: true`.

### FH-M800 weighed drilling

The [2006 product page, PDF/printed p. 87](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=87) explicitly prints **“Weight: 32H 482g (w/o axle)”** for FH-M800. Its existing 482 g is retained and now identifies **`spoke_holes: 32`**. The broader 32/36-hole options, axle/QR exclusions, primary document and prior specifications remain intact. No excluded hardware mass is added or deducted.

## Same-publication conflicts remain unresolved

| Model | Conflicting references | Catalogue treatment |
| --- | --- | --- |
| [RD-M800-GS](../data/components/shimano-rd-m800-gs.json) | **2006 p. 87: 368 g**; **same manual p. 186: 369 g**, explicitly GS | Existing weight stays null; both references are cited and described. Its independently specified 10T front difference is recorded. |
| [FH-M806](../data/components/shimano-fh-m806.json) | **2008 p. 71: 495 g**; **same manual p. 194: 459 g**, both without axle | New model has null weight, with the conflict, 150 mm O.L.D., 12 mm axle mounting and eight/nine-speed application recorded. |

The figures and exact columns were visually checked in rendered scans, beyond their OCR text. No distinct weighed configuration resolves either conflict, so neither value is chosen or averaged. An apparent transposition is not grounds to silently correct the publication. This follows the [dated-publication rule](weights-guidelines.md#recording-a-weight); known dimensions and identities remain useful while the weight is unresolved.

## Verification

Baseline comparisons verify the nine new identities, the one filled null weight, retained existing positive weights, source prefixes and existing memberships, plus the explicitly sourced RD-M800 front references and FH-M800 drilling. Catalogue/schema tests, documentation checks, static API/search/pages, Git-derived sitemap dates and the existing CI functionality suite cover these changes. No new fields, schemas, application code or per-model Playwright assertions are introduced.
