# Shimano 2008 rear derailleur weights

Reviewed on **29 November 2026**. Three previously unknown weights are filled from the original Shimano dealer manual. The cited scan pages were checked visually, including model columns and cage labels. Stable identities, existing positive weights and primary technical documents are preserved.

| Component                                                  | Reference configuration                                       | Weight | Manufacturer evidence                                                                                                                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------- | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [RD-M972-GS](../data/components/shimano-rd-m972-gs.json)   | XTR nine-speed Shimano Shadow, GS cage, 2008 weight reference |  180 g | [2008 Trade Support Manual, PDF/printed page 65](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=65) |
| [RD-M972-SGS](../data/components/shimano-rd-m972-sgs.json) | XTR nine-speed Shimano Shadow, SGS cage                       |  182 g | Same page                                                                                                                                                                 |
| [RD-M530](../data/components/shimano-rd-m530.json)         | Deore nine-speed, SGS cage, low-normal spring                 |  316 g | [2008 manual, PDF/printed page 195](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=195)             |

## Model and cage distinctions

Page 65 explicitly assigns **180 g GS / 182 g SGS** to RD-M972, above a separate RD-M970/RD-M971 section. The RD-M972 weight cells on specification page 194 are blank; the product page supplies the exact-model, exact-cage figures. These weights resolve the [earlier 2009 review](shimano-2009.md#derailleur-variants) without transferring another derailleur's mass.

There is a publication difference in RD-M972-GS capacity: the 2008 product page and specification table list **33T**, while the existing record cites **35T** from the 2009 manual. The weight description identifies the **2008** reference and preserves the independently sourced **2009** limits. It does not claim that the earlier publication specifies 35T or that the published mass measures a documented later revision. The SGS capacity remains 45T in both publications.

Page 195 places **316 g** specifically under **RD-M530-SGS**, with low-normal spring, nine rear speeds, **45T total capacity**, **34T largest sprocket**, **11T smallest sprocket** and **22T maximum front difference**. These limits fill the existing record's null fields. Its stable `shimano-rd-m530` identity, model number and manufacturer exploded-view link remain unchanged; the reference configuration now explicitly selects SGS.

## Remaining blanks

The adjacent **RD-M531-SGS** weight cell is blank, so it retains an unknown weight. Page 194 supplies **225 g GS** for RD-M770 but no SGS weight; that does not fill the existing SGS reference. Page 193's **SL-M580** and **SL-M530** shift-lever-set weight cells are also blank. Their neighbouring integrated-control weights are not assigned to the separate shifters. These distinctions follow the [weight guidelines](weights-guidelines.md).
