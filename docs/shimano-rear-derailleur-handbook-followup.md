# Shimano rear-derailleur handbook follow-up

Reviewed on **1 December 2026**. This batch adds **45 specification values across nine existing records**, including **18 previously unknown core limits**, and adds **two manufacturer-named STX Special Edition cage variants**. The SGS variant has a qualified **266 g** manufacturer weight. There are now **2,400 component records**.

The original manufacturer tables were visually checked by model column, cage, gearing configuration and page. Existing IDs, memberships, technical documents and known weights are preserved. No source maximum is calculated from a supplied cassette or crankset.

## Shared and cage-specific limits

| Existing record                                            | Newly sourced information                                                                                         | Manufacturer table                                                                                                                                                                                                   |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [RD-M9050-GS](../data/components/shimano-rd-m9050-gs.json) | 33T capacity; 40T largest sprocket; 11T smallest sprocket; 10T front difference; Di2 cross-chain restriction note | [2014–2015 handbook, PDF p. 189 / printed p. 186](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=189)                                                                |
| [RD-MC20](../data/components/shimano-rd-mc20.json)         | SGS, eight speeds; 39T capacity, 30T largest, 11T smallest, 20T front difference                                  | [2005 handbook, PDF/printed p. 6](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=6)                                                                                                |
| [RD-M430](../data/components/shimano-rd-m430.json)         | SGS, nine speeds; 45T capacity, 34T largest, 11T smallest, 22T front difference; minimum largest sprocket 28T     | [2011 handbook, PDF/printed p. 3](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=3) and [p. 4](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=4) |
| [RD-6770-SS](../data/components/shimano-rd-6770-ss.json)   | 28T largest, 11T smallest; minimum largest sprocket 23T                                                           | [2014–2015 handbook, PDF p. 193 / printed p. 190](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=193)                                                                |
| [RD-R8150](../data/components/shimano-rd-r8150.json)       | 34T largest; minimum largest sprocket 30T                                                                         | [2025–2026 handbook v3.5, PDF p. 128 / printed p. 125](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=128)                                                           |
| [RD-RX815](../data/components/shimano-rd-rx815.json)       | Eleven speeds; 34T largest; minimum largest sprocket 30T                                                          | [2025–2026 handbook v3.5, PDF p. 102 / printed p. 99](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=102)                                                            |

The two 2011 RD-M430 columns cover **L black** and **S silver** versions with identical limits; L/S are finish suffixes, not cage codes. The two 2005 RD-MC20 finish columns also agree on their SGS limits.

The RD-M9050-GS values are explicitly the **2014–2015 GS reference**, with the manufacturer's note that Di2 limits cross-chain combinations to prevent a loose chain. They are not copied from the SGS column or silently mixed with later editions. Its existing 289 g reference is preserved.

The minimum-largest-sprocket fields describe the smaller end of the permitted **largest sprocket** range. They do not replace the smallest sprocket. For example, RD-R8150's 30–34T largest-sprocket range is distinct from its already-recorded 11T smallest sprocket.

## RD-4601-GS double and triple references

The [2014–2015 handbook, PDF p. 121 / printed p. 118](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=121) prints separate columns for the same [RD-4601-GS](../data/components/shimano-rd-4601-gs.json):

| Configuration | Total capacity | Largest sprocket | Maximum front difference | Smallest sprocket |
| ------------- | -------------: | ---------------: | -----------------------: | ----------------: |
| Front double  |            40T |              30T |                      22T |               11T |
| Front triple  |            37T |              32T |                      16T |               11T |

The shared 11T smallest sprocket is filled. The other three generic limits remain null because the record does not select a front configuration. The six conditional values are recorded under explicit `front_double_*` and `front_triple_*` specification keys, with a configuration note. The 40T capacity, 32T sprocket and 22T front difference must not be presented as one manufacturer's configuration. No weight is given in this table.

## ZEE modes

The [2014–2015 handbook, PDF p. 24 / printed p. 21](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=24) identifies [RD-M640](../data/components/shimano-rd-m640.json) as **ten-speed, single front chainring** and gives **36T freeride** versus **28T downhill** largest sprockets. Both explicit mode limits are added, with the unselected generic largest sprocket left null. The table says “Single” rather than giving a numeric front difference, so that canonical numeric field remains null. The existing SS cage, 25T capacity, 11T smallest sprocket and 275 g weight are preserved.

## STX Special Edition rear derailleurs

The original [1994 dealer manual, PDF/printed p. 26](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1994_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=26) explicitly names both variants and associates them with STX Special Edition:

| Added model                                                      | Speeds | Total capacity | Largest sprocket | Smallest sprocket | Maximum front difference | Weight          |
| ---------------------------------------------------------------- | -----: | -------------: | ---------------: | ----------------: | -----------------------: | --------------- |
| [RD-MC31-CH-GS](../data/components/shimano-rd-mc31-ch-gs.json)   |      7 |            35T |              28T |               11T |                      18T | Not yet sourced |
| [RD-MC31-CH-SGS](../data/components/shimano-rd-mc31-ch-sgs.json) |      7 |            38T |              32T |               11T |                      20T | 266 g           |

These model suffixes are printed by Shimano. The 266 g figure explicitly belongs to SGS and is not assigned to GS. The exact dealer table is the primary technical document for both new records. Their Chromica finish and STX Special Edition membership come from the same table.

The existing [RD-MC31-CH general record](../data/components/shimano-rd-mc31-ch.json) keeps its ID, URL and null weight. It gains the common seven-speed/11T-smallest facts and an explanation of the separate cage references. No general capacity or largest sprocket is selected from the alternatives.

## Remaining gaps

No missing weight is inferred from a service drawing, another cage or a different model. The manufacturer tables reviewed here do not establish qualified RD-MC20, RD-M430 or RD-4601-GS weights. Dashes in the GRX single-chainring front-difference cells are not converted to numeric zero. The previous catalogue audits retain the other unresolved models and source conflicts.
