# Shimano Tiagra 4500 triple components

Reviewed on **24 December 2026** from original manufacturer line-ups, specification tables and service instructions. The missing **FD-4503** front derailleur and **FC-4503** crankset gain one canonical record each, with 28 specification entries using existing fields. Existing data and schemas are unchanged.

The [2008 Tiagra line-up, PDF p. 24 / printed p. 23](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=24) explicitly places both models in the triple drivetrain with ST-4500, RD-4500-GS and the already-catalogued SM-FC4500 cup unit. Membership is sourced independently from compatibility.

| Model                                              | Documented reference                                                                                                                    | Weight          |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| [FD-4503](../data/components/shimano-fd-4503.json) | 3×9-speed, 20T front difference/capacity, 50T maximum chainring, 45 mm chainline, clamp/braze-on mounting alternatives                  | Not yet sourced |
| [FC-4503](../data/components/shimano-fc-4503.json) | 50/39/30T triple, 130/74 mm BCDs, 165/170/175 mm arm choices, 45 mm chainline, two-piece solid construction and SM-FC4500 external cups | Not yet sourced |

## Front derailleur

The [2008 specification handbook, PDF/printed p. 103, dated 12 February 2007](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=103) gives separate FD-4503-B and FD-4503-F columns. Both share nine rear speeds, triple Front SIS operation, conventional links, **20T capacity**, a **50T top chainring**, **45 mm chainline**, **63–66° chainstay angle** and a steel chain guide. Their shared facts are recorded on FD-4503; `available_mount_types` distinguishes clamp and braze-on options without selecting a weighed assembly or publishing clamp-size inventories.

The [2008 Trade Support Manual, PDF/printed p. 201](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=201) confirms the exact triple model and leaves its weight cell blank. Double-specific FD-4500 limits and neighbouring model weights are not transferred. The required `maximum_front_difference_teeth` is 20; established `capacity_teeth` retains the same published total.

## Crankset

[SI-1H60A-001](https://si.shimano.com/en/pdfs/si/1H60A/SI-1H60A-001-ENG.pdf) explicitly identifies FC-4503's **50/39/30T** gearing, **130/74 mm** bolt circles, **165/170/175 mm** arms, **45 mm** chainline, **CN-HG53** chain and **BC 9/16 inch × 20 TPI** pedal threads. A 170 mm crankset-only reference is selected, with an unknown weight.

The [2008 handbook, PDF/printed p. 120](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=120) supplies the exact nine-speed FC-4503 column, two-piece solid construction, anodized aluminum arms, aluminum outer/middle chainrings and steel inner ring. Its [bottom-bracket page, p. 123](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=123), explicitly names FC-4503 against the SM-FC4500 HOLLOWTECH II cup interface. The interface field describes the external cups; the crank construction is separately identified as solid.

The [2008 Trade Support Manual, PDF/printed p. 203](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=203) corroborates gearing, BCD and the cup-unit model but supplies no numeric crankset-only weight. No assumed SM-FC4500 mass is deducted. This distinct triple model is separate from FC-4500; no gearing-only duplicate or invented model suffix is introduced.

## Verification

The change adds only these two component records, their eight source citations and this review/index link. Existing records, weights, identities, fields and schemas are preserved. Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks; after committing, verify the two generated pages/API/search entries, Tiagra inventory and UTC Git-derived sitemap dates. Browser tests remain focused on functionality.
