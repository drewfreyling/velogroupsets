# Existing-field catalogue review — 7 December 2026

This pass fills **four unknown control-pair weights and four unknown rear-derailleur limits in five existing records**. It only fills existing values and updates existing descriptions/source lists. No top-level or specification keys, records, schemas, application code or API fields are added. Stable identities, memberships, primary documents, existing positive weights and non-null specifications are preserved.

## Control-pair weights

| Existing model                                                | Weight | Reference                                                                                                         |
| ------------------------------------------------------------- | -----: | ----------------------------------------------------------------------------------------------------------------- |
| [EP00-RE10CG](../data/components/campagnolo-ep00-re10cg.json) |  342 g | Complete ten-speed Record Ergopower pair; composite body and levers, ball bearings and light-alloy hardware       |
| [EP00-CH10CG](../data/components/campagnolo-ep00-ch10cg.json) |  365 g | Complete ten-speed Chorus Ergopower pair; composite body, anodized levers, ball bearings and light-alloy hardware |
| [ST-9000](../data/components/shimano-st-9000.json)            |  365 g | Complete Dura-Ace Dual Control Lever pair, 2×11 speeds                                                            |
| [ST-7970](../data/components/shimano-st-7970.json)            |  255 g | Complete Dura-Ace Di2 Dual Control Lever pair, 2×10 speeds; explicitly labelled Pair                              |

The original [Campagnolo 2001 product catalogue, Record spread 33](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2001_Campagnolo%20product%20catalogue.pdf#page=33) and [Chorus spread 34](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2001_Campagnolo%20product%20catalogue.pdf#page=34) explicitly label their Ergopower rows **9s–10s**. The existing 2000 complete-control plates identify the EP00 ten-speed sets; the matching [2001 Record plate, PDF page 31](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202001.pdf#page=31) and [Chorus plate, PDF page 32](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202001.pdf#page=32) retain those EP00 ten-speed families while identifying the nine-speed controls separately as EP01. No figures are transferred to the older EC-09 nine-speed assemblies. The weight rows do not establish cable/casing inclusion; that limitation stays in the descriptions.

Shimano's [2013 Trade Sales Support Manual, PDF page 104 / printed page 106](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2013_Trade_Sales_Support_Manual.pdf#page=104) gives ST-9000's 365 g per-model figure. Its [September 2012 exploded view](https://si.shimano.com/en/pdfs/ev/ST-9000-3331/EV-ST-9000-3331.pdf) identifies the right and left complete assemblies. This supports the existing pair record under the [manufacturer control-set rule](weights-guidelines.md#shifters); no doubling or side-weight calculation is involved. The later ST-9001 page is a different model and is not used as the source for ST-9000.

The [2012 Trade Sales Support Manual, PDF and printed page 127](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=127) explicitly lists **ST-7970: 255 g (Pair)**. Adjacent ST-7971 time-trial and SW-7971 bar-end figures belong to different controls. Cable/accessory inclusion is not stated in the ST-7970 weight row; no inferred accessory mass is added or subtracted.

## Daytona ten-speed limits

The already cited [2001 Daytona table, PDF spread 35](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2001_Campagnolo%20product%20catalogue.pdf#page=35), gives all four limits for the standard ten-speed rear derailleur. The [matching complete-assembly plate, PDF page 23](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202001.pdf#page=23), identifies it as [RD01-DA210](../data/components/campagnolo-rd01-da210.json).

| Existing field                   | Filled value |
| -------------------------------- | -----------: |
| `total_capacity_teeth`           |          30T |
| `maximum_sprocket_teeth`         |          29T |
| `minimum_sprocket_teeth`         |          11T |
| `maximum_front_difference_teeth` |          14T |

Its existing 223 g weight and source citations are unchanged. The separate triple row has 37T capacity and 22T front difference; those values are not substituted for the standard ten-speed model. The older RD00-DA209 record is also unchanged.

## Validation and scope

The field audit compares all five changed records with their parent versions: top-level/specification key sets and source prefixes must match, and only existing null specification values may be filled. Schemas, application/API code and all other records remain unchanged. Generated component pages, search weights, canonical JSON and comparisons retain these configurations; public modification dates and sitemap `lastmod` remain Git-derived. Deployment remains manual.
