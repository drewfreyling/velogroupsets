# Vintage Shimano front-capacity and STX crankset review

Reviewed on **30 November 2026**. This batch fills eight front-derailleur capacity gaps and one crankset weight, across nine existing records. It adds **23 specification values** without changing identities, memberships or primary technical documents. Shimano front-derailleur coverage is now **217 unconditional limits, 22 profile-specific references and 11 unresolved models** out of 250 records.

The original manufacturer dealer tables were visually inspected, including the model labels, capacity rows and weighed configurations. Citations link to the exact PDF pages. Available crankset gearing is never used to infer a derailleur's capacity.

## Biopace and round-chainring limits

All six records below explicitly list **24T for Biopace HP** and **26T for round chainrings**. Their unconditional `maximum_front_difference_teeth` stays null. The shared display presents both labelled figures; existing weight and mounting references stay unchanged.

| Record                                                                  | Manufacturer table                                                                                                                                                                                         |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [FD-M735](../data/components/shimano-fd-m735.json)                      | [1990 dealer manual, PDF p. 41 / printed p. 38](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1990_Dealer_Product_Manual.pdf#page=41)                                  |
| [FD-M650](../data/components/shimano-fd-m650.json)                      | [1990 dealer manual, PDF p. 47 / printed p. 44](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1990_Dealer_Product_Manual.pdf#page=47)                                  |
| [FD-M550](../data/components/shimano-fd-m550.json)                      | [1990 dealer manual, PDF p. 51 / printed p. 48](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1990_Dealer_Product_Manual.pdf#page=51)                                  |
| [FD-M301](../data/components/shimano-fd-m301.json)                      | [1992 dealer manual, PDF p. 35 / printed p. 32](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1992_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=35) |
| [FD-AT10](../data/components/shimano-fd-at10.json)                      | [1993 dealer manual, PDF/printed p. 34](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1993_Shimano_Bicycle_System_Component_Dealer_Product_Manuall.pdf#page=34)        |
| [FD-AT11, 1993 Altus A10](../data/components/shimano-fd-at11-1993.json) | Same explicitly shared 1993 front-derailleur row; not the earlier reused road code                                                                                                                         |

The 1992 row names FD-M300-B, FD-M300 and pull-top FD-M301 together. Its capacity applies to that shared row, while its **135 g band-type** figure is not transferred to FD-M301. Similarly, the 1993 **138 g FD-AT10 band-type** figure does not identify which of the distinct band options was weighed, and does not establish an FD-AT11 weight. Both weights remain unknown.

## STX front limits

| Record                                                     | Maximum top-to-low difference | Minimum top-to-middle difference | Top gear | Manufacturer table                                                                                                                                                                                 |
| ---------------------------------------------------------- | ----------------------------: | -------------------------------: | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [FD-MC30](../data/components/shimano-fd-mc30.json)         |                           22T |                               8T | 42T only | [1994 dealer manual, PDF/printed p. 29](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1994_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=29) |
| [FD-MC31-CHT](../data/components/shimano-fd-mc31-cht.json) |                           22T |                               8T | 42T only | [1994 dealer manual, PDF/printed p. 26](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1994_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=26) |

The Special Edition table names FD-MC31-CH and explicitly includes its top-route option. The existing manufacturer exploded view identifies that option as FD-MC31-CHT. The table's shared gearing limits are recorded; its **127 g bottom-route** weight is not transferred to CHT. MC30 also retains a null weight because its available band sizes do not select a weighed clamp configuration.

## FC-MC31-CH weight

The same [1994 Special Edition table, p. 26](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1994_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=26) lists [FC-MC31-CH](../data/components/shimano-fc-mc31-ch.json) at **780 g with 170 mm arms**. The sole gearing is **42/34/24T**; its **95/58 mm BCD** was already recorded. The separately listed BB-UN51 is excluded. No subtraction or estimate is needed. The available 175 mm crank is not the selected weight reference.

## Still unresolved

FD-CT10-C is absent from the dealer table's named FD-CT10 row, so that row's capacity is not assigned to the C variant. The 1987 FD-M730 and FD-MT60 tables also distinguish AL/HS and chainring profiles; a generic unconditional maximum is not selected from those alternatives. See the [current front-derailleur gap list](shimano-front-derailleur-limits.md#remaining-gaps).
