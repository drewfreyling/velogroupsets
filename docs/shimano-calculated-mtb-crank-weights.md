# Calculated Shimano MTB crankset weights

Reviewed on **29 November 2026** against Shimano's original [2009 Trade Sales Support Manual](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf). This pass fills two existing crankset weights and adds the manufacturer-documented SLX FC-M665 double crankset, using the [approved calculated crankset method](weights-guidelines.md#cranksets).

The tables mark each selected crank figure with **“Total weight including BB”** and name the corresponding **SM-BB70** bottom bracket. Its **93 g including spacers** appears separately in the same model column. Each result subtracts that matching published figure; no other bottom-bracket model or assumed accessory mass is used.

| Model                                              | Reference configuration                     | Manufacturer total including BB | Matching BB | Calculated crankset weight | PDF / printed page                                                                                                                    |
| -------------------------------------------------- | ------------------------------------------- | ------------------------------- | ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| [FC-M770](../data/components/shimano-fc-m770.json) | 175 mm, 44/32/22T, no chain guard           | 853 g                           | 93 g        | **760 g**                  | [204](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=204) |
| [FC-M660](../data/components/shimano-fc-m660.json) | 175 mm, 44/32/22T, no chain guard           | 889 g                           | 93 g        | **796 g**                  | [205](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=205) |
| [FC-M665](../data/components/shimano-fc-m665.json) | 175 mm, 36/22T, factory bash guard included | 999 g                           | 93 g        | **906 g**                  | Same page                                                                                                                             |

The selected figures retain their actual **175 mm** reference length. They are not converted to the preferred 170 mm contribution length. All exclude the BB and its spacers; FC-M665 still includes its documented bash guard. Each record retains `weight_method`, `assembly_weight_g`, `bottom_bracket_weight_g`, the BB model, actual crank length and every chainring tooth count, with the arithmetic visible in `weight_description`. The results are calculated values, not direct manufacturer-published crankset-only claims or contributor measurements.

FC-M665 belongs to the explicitly labelled SLX column and uses the manufacturer's actual model number. It is distinct from FC-M660's triple configurations. Its primary document links directly to the manufacturer-hosted manual page that establishes its model, specifications and weight reference; no unverified exploded-view URL is invented.

## Limits retained

- The FC-M660 **48/36/26T** column has 923 g without a chain guard and 976 g with one, but does not independently identify the weighed arm length. This review does not borrow 175 mm from the neighbouring 44/32/22T column or import either result.
- FC-M970's 770 g combined reference names SM-BB90, whose separate weight is blank in this table. It is not reduced by SM-BB70's 93 g figure.
- Saint columns name SM-BB80 but also lack a separate BB weight in this edition. A weight from a later edition is not silently substituted.

The comparison tool reads these stored results and their source notes; it performs no weight arithmetic or normalisation. See the [original 2009 review](shimano-2009.md) and [weight guidelines](weights-guidelines.md).
