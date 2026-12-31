# Original XTR and Deore XT ten-speed weights

Reviewed on **22 December 2026** against Shimano's original 2012 Trade-Sales Manual, specification handbook and exact assembly drawings. This pass fills three existing unknown weights and adds five separately identified cage or mounting configurations. Existing IDs, model numbers, primary documents and previously known weights are preserved. No fields or schemas are introduced.

## Weight references

| Model and actual reference | Weight | Catalogue change                                   | Manufacturer weight source                                                                                                                                        |
| -------------------------- | -----: | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RD-M980, SGS               |  177 g | Fill the existing SGS reference                    | [2012 manual, PDF/printed page 31](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=31) |
| RD-M980-GS                 |  175 g | Add the separately published GS model              | Same page                                                                                                                                                         |
| RD-M985-GS                 |  208 g | Add the original Shadow RD+ GS model               | Same page                                                                                                                                                         |
| RD-M985-SGS                |  210 g | Add the original Shadow RD+ SGS model              | Same page                                                                                                                                                         |
| SL-M980                    |  196 g | Fill the existing original band-clamp control pair | Same page                                                                                                                                                         |
| SL-M980-I                  |  162 g | Add the original I-spec control pair               | Same page                                                                                                                                                         |
| RD-M780, SGS               |  234 g | Fill the existing SGS reference                    | [2012 manual, PDF/printed page 43](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=43) |
| RD-M780-GS                 |  230 g | Add the separately published GS model              | Same page                                                                                                                                                         |

The manual prints distinct GS and SGS masses. Existing unsuffixed RD-M980 and RD-M780 records already select SGS in their specifications; their IDs and model numbers remain unchanged. No overlapping SGS records are added. The new GS records retain the manufacturer's cage suffix, rather than presenting the lighter figure as a weight for either cage.

## Assemblies and control pairs

The original factory drawings confirm the exact model and assembly scope:

- [RD-M980, EV-3085B](https://si.shimano.com/en/pdfs/ev/RD-M980-3085/EV-RD-M980-3085B.pdf).
- [RD-M780, EV-3180A](https://si.shimano.com/en/pdfs/ev/RD-M780-3180/EV-RD-M780-3180A.pdf).
- [RD-M985, EV-3156A](https://si.shimano.com/en/pdfs/ev/RD-M985-3156/EV-RD-M985-3156A.pdf), with separate GS/SGS plates and its stabilizer assembly.
- [SL-M980, EV-3083](https://si.shimano.com/en/pdfs/ev/SL-M980-3083/EV-SL-M980-3083.pdf), listing complete right and left lever units.
- [SL-M980-I, EV-3084](https://si.shimano.com/en/pdfs/ev/SL-M980-I-3084/EV-SL-M980-I-3084.pdf), explicitly headed **SL-M980-I (Ispec)** and listing complete right and left lever units.

The original [2012 specification handbook, PDF page 15 / printed page 14](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=15), dated 1 February 2011, identifies both controls as complete front/rear sets: selectable two- or three-speed front shifting and ten-speed rear shifting. Its I-spec row distinguishes the mounts. The manual's per-model set figures are accepted as pair weights under the [control-set rule](weights-guidelines.md#shifters); neither figure is doubled or calculated from another model. Cable/housing inclusion is unspecified and stays explicit in the descriptions.

The existing SL-M980-A and SL-M980-B-I records retain their separately sourced later-revision weights. The original SL-M980-I is not renamed or assigned the mass of either later revision.

## Limits, memberships and publication scope

The [2012 specification handbook, PDF page 2 / printed page 1](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=2) separates every reviewed derailleur by cage. All six reviewed cage configurations are ten-speed, with a 36T maximum sprocket, 11T minimum sprocket and 18T maximum front difference. GS total capacity is 35T. SGS capacity is 41T for RD-M980/RD-M985 and 43T for RD-M780. Existing limits are preserved; the new records use their own columns.

The manual's XTR section identifies the original RD-M980, RD-M985 and SL-M980/SL-M980-I models together on page 31. Its Deore XT section identifies RD-M780 on page 43. These manufacturer range entries support membership in the existing XTR M980 and Deore XT M780 groupsets; compatibility alone is not used to assign membership.

The later [2014 XTR page 20](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2014_Bicycle_Components_usa.pdf#page=20) describes **RD-M981/RD-M986**, while [Deore XT page 34](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2014_Bicycle_Components_usa.pdf#page=34) describes **RD-M781/RD-M786**. Their masses are for different manufacturer revisions and do not override the original models. Existing later-revision records remain unchanged.

The neighbouring 2012 crank figures explicitly include the bottom bracket: FC-M780 is 860 g at 175 mm and FC-M785 is 810 g at 175 mm. They are not used as crankset-only weights or subjected to an assumed bottom-bracket deduction.

## Verification

Baseline comparisons restrict existing-record edits to the three weights, their descriptions, supporting sources and the original SL-M980's sourced control configuration. All other existing data remains byte-for-byte unchanged. Checks cover catalogue relationships and weight rules, unit tests, documentation links, unchanged field names and generated component/API/search/groupset/sitemap output. Catalogue dates continue to come from Git history. Browser tests retain their functionality focus.
