# Shimano 105 5700 hubs and HP-5500 check

Reviewed on **26 December 2026**. Adds the missing **HB-5700** front hub and **FH-5700** rear freehub to [105 5700](../data/groupsets/shimano-105-5700.json), using existing fields and component types. The group retains its 2010 introduction year. No existing component or schema is changed.

| Model                                              | Reference details                                                                                                 | Weight                         |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| [HB-5700](../data/components/shimano-hb-5700.json) | Front; 100 mm O.L.D.; 108 mm axle; 32/36H options; 38 mm flange PCD; 71.6 mm flange distance                      | Not yet sourced without skewer |
| [FH-5700](../data/components/shimano-fh-5700.json) | Rear; 130 mm O.L.D.; 141 mm axle; 32/36H options; 45 mm flange PCD; 57.9 mm flange distance; 8/9/10-speed freehub | Not yet sourced without skewer |

## Manufacturer evidence

The [2012 Trade-Sales Manual, PDF/printed page 139](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=139) names both hubs in the SHIMANO 105 range. Its [page 143](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=143) describes their cup-and-cone bearings, labyrinth/contact seals and 8/9/10-speed freehub compatibility. This establishes membership independently of generic cassette compatibility.

The 2013–2014 specification handbook, version 1.8 dated **25 October 2013**, has the exact **FH-5700-S/L** column on [PDF page 107 / printed page 104](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=107) and **HB-5700-S/L** on [PDF page 110 / printed page 107](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=110). Those original rendered columns confirm drilling options, axle and flange dimensions. They are the primary linked technical references.

The [2011 handbook's rear table, page 97](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=97) and [front table, page 98](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=98), both dated 1 February 2010, identify steel axles, aluminum anodized shells, CBN cone races, aluminum QR levers and labyrinth/contact sealing. The rear freehub body is steel. One canonical record per model covers the manufacturer's S/L references; colour options and drilling choices do not create duplicate hub identities.

## Weight boundary

The 2012 product page lists **158 g for HB-5700-L** and **353 g for FH-5700-L**. The 2013–2014 handbook repeats those figures in its model-average rows. Neither reviewed weight row specifies a quick-release exclusion, nor supplies separate skewer weights. The pictured skewers do not resolve the weighing configuration.

Both canonical weights therefore remain explicit null under the [hub weight guidelines](weights-guidelines.md#hubs), with `weight_excludes_skewers: true` describing the required reference. The source figures and uncertainty remain in `weight_description`; no skewer mass is estimated or deducted and no drilling is selected from the options.

## HP-5500 is already present

[HP-5500](../data/components/shimano-hp-5500.json) was added on **25 December 2026** and already belongs to **105 5500**, with a manufacturer-listed **109 g** complete-headset reference, **1 inch × 24 TPI** thread and **37.6 mm** stack height. The [original chain/headset review](shimano-105-5500-chain-headset.md) documents its exact 2001 specification column. Its existing record, weight and membership are preserved; it is not duplicated or added to the 5700 generation without evidence.

The generated 5500 page, component page, search index and static API are checked for this existing headset alongside the new 5700 hub routes. Catalogue validation, existing unit tests and the clean committed build cover the additions, including source links, comparison values and Git-derived sitemap modification dates. Deployment remains manual.
