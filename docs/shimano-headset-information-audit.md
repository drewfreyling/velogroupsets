# Shimano headset information audit

Reviewed on 5 December 2026 against all **30 Shimano headset records**. This pass adds **311 specification fields** and two manufacturer-listed weights, using original Shimano assembly drawings, specification handbooks and dealer catalogues. Existing identities, memberships, primary technical documents, source prefixes, specification values and all 24 previously known weights are preserved.

## New weight references

The [1997 dealer sales/support manual, PDF/printed p. 34](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1997_Shimano_Dealer_Sales_Support_Manual.pdf#page=34) lists complete cartridge headsets at **161 g for HP-M564** and **190 g for HP-MC31**, both identified as 1 1/8-inch models.

That summary table prints 24 TPI for the larger steerer models, whereas the detailed [1995 geometry table, PDF/printed p. 73](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1995_Shimano_Dealer_Sales_Support_Manual.pdf#page=73) specifies 26 TPI for HP-M564 and HP-MC31, agreeing with their existing 1994 references. The new figures are explicitly labelled as 1997 model weights with an unresolved weighed thread pitch. The earlier 26 TPI specification is not overwritten or silently selected as the weight reference. This discrepancy is recorded in both weight descriptions and `weight_reference_note` fields, visible in detail pages, comparisons and API records.

**Four weights remain unknown:** HP-7100, HP-7500, HP-A450 and HP-R501. No neighbouring model's weight or assumed deduction supplies those gaps.

## Specifications and source boundaries

- **Original assembly drawings:** HP-1050, HP-1055, HP-5000, HP-6200, HP-6207, HP-6400, HP-7200, HP-7400, HP-7600, HP-A450, HP-M730, HP-MT60 and HP-R500 retain their exact manufacturer documents and gain retained-ball bearing references, thread alternatives and separately identified English/JIS race dimensions. The smaller 5/32-inch balls are not substituted for the 3/16-inch references on HP-6200, HP-6207, HP-7200 and HP-7400. The early three drawings specify a 26.36 mm English crown race; it is not rounded to the 26.4 mm figure on later models. The HP-7410 drawing separately establishes two cartridge units with eighteen 5/32-inch balls each.
- **Road cartridge materials:** the [2005 specification handbook, PDF/printed p. 131](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=131) supplies sealed cartridge bearings, 37.6 mm stack, English/JIS choices and materials/finishes for HP-7410, HP-6500 and both HP-5501 finish columns. The HP-5501-S/L shared construction fields do not select a weighed finish or create new identities. The lower stem cone is aluminum on HP-7410 and painted steel on HP-6500/HP-5501.
- **Cartridge geometry:** the [1995 manual, p. 73](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1995_Shimano_Dealer_Sales_Support_Manual.pdf#page=73) identifies separate upper/lower heights, race fits and rubber/resin bearing-unit seals for HP-7410, HP-6500, HP-M740/741/742, HP-M563/564 and HP-MC30/31. French options are added only to the road models for which that table actually lists them, with their 1995 edition identified. No French option is inferred for an MTB model. A BC one-inch thread alone does not distinguish an English race fit from a JIS fit.
- **MTB construction:** the [1997 manual, p. 34](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1997_Shimano_Dealer_Sales_Support_Manual.pdf#page=34) identifies aluminum versus steel locknuts, rubber versus resin locknut seals, stainless lock washers, and model-specific cone/cup materials. Locknut seals and cartridge-unit seals are separate features: LX uses a rubber locknut seal with resin bearing-unit seals. The existing 147 g HP-M563 and 115 g HP-M740 references retain their earlier editions rather than adopting the later 146 g and 116 g figures.
- **Deore DX:** the [1990 dealer product manual, PDF p. 47 / printed p. 44](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1990_Dealer_Product_Manual.pdf#page=47) distinguishes HP-M650's English/JIS/French choices from HP-M651's 1 1/8-inch, 26 TPI thread and 34/30 mm race dimensions. Both gain the listed upper/lower heights, black finish and sealed mechanism. Neither is assigned a cartridge design without evidence.
- **Exage:** the [1993 dealer manual, PDF/printed p. 31](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1993_Shimano_Bicycle_System_Component_Dealer_Product_Manuall.pdf#page=31) gives HP-R500/HP-R501 resin/steel cups, pearl-bright steel locknuts and sealing. Its shared height reference and explicit larger thread/race row fill HP-R501's geometry, while its weight stays unknown. HP-1055's 21.2/15 mm heights are made explicit from the existing [1990 reference, p. 24](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_24.html); a later cartridge model's heights are not substituted.
- **Earlier names and assemblies:** the [June 1978 catalogue, PDF p. 9](https://vintagecannondale.com/cannondale/shimano/shimano78.pdf#page=9) and [PDF p. 11](https://vintagecannondale.com/cannondale/shimano/shimano78.pdf#page=11) supply UA-110 and UB-100 materials, finishes, retained bearings and labyrinth seals without equating them with later HP codes. The [April 1982 catalogue](https://drive.google.com/file/d/17QiI_JPy9NX1NiRCOWtYQDXxmGbQAJ5N/view), PDF pp. 27, 52 and 64 / printed pp. 24, 49 and 61, supplies HP-7500, HP-7200 and HP-7100 construction details. HP-7500's own drawing identifies loose 5/32-inch balls; HP-7100 has retainers. No missing numeric thread pitch is inferred from the named English/French alternatives.

Available thread/race variants remain separate from weighed configurations. No headset compatibility is inferred from a shared dimension. Historical stack-height keys and existing scalar fields remain unchanged for API compatibility; the added English/JIS fields identify their own source variants. Public modification dates continue to come from Git history.

## Existing records updated

| Model                                              | New specification fields | Weight change               |
| -------------------------------------------------- | -----------------------: | --------------------------- |
| [HP-1050](../data/components/shimano-hp-1050.json) |                        8 | Existing reference retained |
| [HP-1055](../data/components/shimano-hp-1055.json) |                       10 | Existing reference retained |
| [HP-5000](../data/components/shimano-hp-5000.json) |                        7 | Existing reference retained |
| [HP-5501](../data/components/shimano-hp-5501.json) |                       11 | Existing reference retained |
| [HP-6200](../data/components/shimano-hp-6200.json) |                        7 | Existing reference retained |
| [HP-6207](../data/components/shimano-hp-6207.json) |                        7 | Existing reference retained |
| [HP-6400](../data/components/shimano-hp-6400.json) |                        8 | Existing reference retained |
| [HP-6500](../data/components/shimano-hp-6500.json) |                       19 | Existing reference retained |
| [HP-7100](../data/components/shimano-hp-7100.json) |                        4 | Existing reference retained |
| [HP-7200](../data/components/shimano-hp-7200.json) |                       13 | Existing reference retained |
| [HP-7400](../data/components/shimano-hp-7400.json) |                        8 | Existing reference retained |
| [HP-7410](../data/components/shimano-hp-7410.json) |                       24 | Existing reference retained |
| [HP-7500](../data/components/shimano-hp-7500.json) |                        5 | Existing reference retained |
| [HP-7600](../data/components/shimano-hp-7600.json) |                        8 | Existing reference retained |
| [HP-A450](../data/components/shimano-hp-a450.json) |                        8 | Existing reference retained |
| [HP-M563](../data/components/shimano-hp-m563.json) |                       16 | Existing reference retained |
| [HP-M564](../data/components/shimano-hp-m564.json) |                       12 | 161 g                       |
| [HP-M650](../data/components/shimano-hp-m650.json) |                       10 | Existing reference retained |
| [HP-M651](../data/components/shimano-hp-m651.json) |                        8 | Existing reference retained |
| [HP-M730](../data/components/shimano-hp-m730.json) |                        7 | Existing reference retained |
| [HP-M740](../data/components/shimano-hp-m740.json) |                       16 | Existing reference retained |
| [HP-M741](../data/components/shimano-hp-m741.json) |                       11 | Existing reference retained |
| [HP-M742](../data/components/shimano-hp-m742.json) |                       11 | Existing reference retained |
| [HP-MC30](../data/components/shimano-hp-mc30.json) |                       15 | Existing reference retained |
| [HP-MC31](../data/components/shimano-hp-mc31.json) |                       12 | 190 g                       |
| [HP-MT60](../data/components/shimano-hp-mt60.json) |                        7 | Existing reference retained |
| [HP-R500](../data/components/shimano-hp-r500.json) |                       13 | Existing reference retained |
| [HP-R501](../data/components/shimano-hp-r501.json) |                       10 | Existing reference retained |
| [UA-110](../data/components/shimano-ua-110.json)   |                        7 | Existing reference retained |
| [UB-100](../data/components/shimano-ub-100.json)   |                        9 | Existing reference retained |

See the [catalogue contract](catalogue.md), [weight guidelines](weights-guidelines.md), [earlier 1994 headset review](shimano-headsets-pedals-1994.md) and [comparison guide](comparison.md).
