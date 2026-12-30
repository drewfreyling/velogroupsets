# Shimano Dura-Ace control and Saint hub weights

Reviewed on **20 December 2026** against original manufacturer catalogues and Shimano-hosted assembly drawings. This pass fills **four existing unknown shifter-pair weights**, adds **one distinct weighted Saint hub**, and documents an older SL-M700 reference without changing its selected 212 g. It reuses the current schema; existing identities, memberships, primary documents, specifications and source prefixes are preserved.

## Added weights

| Model                                              | Weight | Reference configuration                                                                                   | Manufacturer publication                                                                                                                                                  |
| -------------------------------------------------- | -----: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [SL-7200](../data/components/shimano-sl-7200.json) |   57 g | Complete left/right friction downtube pair, band mount, 1⅛-inch / 28.575 mm clamp                         | [June 1984 catalogue, PDF p. 53 / printed p. 52](https://drive.google.com/file/d/1sLOMGjcPBzkKLw70IicwaOOS7qI4zAAn/view)                                                  |
| [SL-7700](../data/components/shimano-sl-7700.json) |   76 g | Complete left/right braze-on downtube pair, nine-speed rear, double/triple front                          | [2009 TSS, PDF/printed p. 217](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=217)            |
| [SL-7800](../data/components/shimano-sl-7800.json) |   76 g | Complete left/right braze-on downtube pair, ten-speed rear, double/triple front                           | [2008 Trade Support Manual, PDF/printed p. 200](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=200) |
| [SL-BS78](../data/components/shimano-sl-bs78.json) |  178 g | Complete left/right bar-end pair, ten-speed rear, double/triple front                                     | Same 2008 page                                                                                                                                                            |
| [FH-M805](../data/components/shimano-fh-m805.json) |  526 g | Saint rear freehub, 150 mm O.L.D., 12 mm through axle, eight/nine speeds; axle and quick release excluded | [2006 TSS, PDF/printed p. 186](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=186)            |

## Shifter set references

The [shifter guidelines](weights-guidelines.md#shifters) accept a manufacturer's per-model weight for a model documented as a complete left/right set. The June 1984 page pictures SL-7200's band-mounted pair and lists separate front and rear levers in its exploded assembly. Its **57 g** reference agrees with [April 1982 PDF p. 45 / printed p. 42](https://drive.google.com/file/d/17QiI_JPy9NX1NiRCOWtYQDXxmGbQAJ5N/view). The braze-on SL-7210 and SL-7220 remain unweighted; neither inherits the band assembly's figure.

Shimano's manufacturer-hosted [SL-7700](https://si.shimano.com/en/pdfs/ev/SL-7700-1663/EV-SL-7700-1663.pdf), [SL-7800](https://si.shimano.com/en/pdfs/ev/SL-7800-2281/EV-SL-7800-2281A.pdf) and [SL-BS78](https://si.shimano.com/en/pdfs/ev/SL-BS78-2282/EV-SL-BS78-2282.pdf) assembly drawings each identify both front and rear lever assemblies under the exact model code. The dated trade tables give their model-level weights and front/rear speed references. These are directly used pair figures, not twice an unlabelled individual-side weight or sums of unrelated controls. Cable and housing inclusion is unspecified.

The [2006 TSS, PDF/printed p. 192](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=192) repeats **76 g SL-7800** and **178 g SL-BS78**, matching 2008. The 2009 table instead labels its ten-speed columns SL-7900 and SL-BS79 with blank weights; those different model codes do not replace the SL-7800/SL-BS78 figures. Later inspected SL-7700 columns in the 2017, 2018, 2020 and 2025–2026 handbooks have blank weight cells, so they do not supply a competing dated weight. The selected 76 g is the explicit 2009 reference.

## Saint FH-M805

The 2006 specification spread places **FH-M805** in the **Saint** columns separately from FH-M800, with 150 mm O.L.D., a 12 mm axle, eight/nine-speed freehub use and 32/36-hole options. The [Saint product page, PDF/printed p. 87](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=87) explicitly identifies its 12 mm through axle and 150 mm spacing. This supports membership in the existing Saint M800 generation independently of inferred compatibility.

The weight cell reads **“526g (w/o axle)”**, and its four-star footnote states **“Average Weight of FH/HB: without QR (QR weight)”**. Together these qualify under the [clarified hub policy](weights-guidelines.md#hubs). The record retains both exclusions, uses the figure unchanged and keeps `weight_excludes_skewers: true`. The weighed drilling and lockring inclusion are unspecified. FH-M800's separately sourced 482 g is unchanged; no weight is transferred between the two models or adjusted for axle mass. The manufacturer-hosted trade table is the new hub's technical document.

## SL-M700 dated figures

The June 1984 page explicitly gives **214 g per pair** for SL-M700 with 22.2 mm clamps. The [August 1986 catalogue, PDF p. 15](https://drive.google.com/file/d/1xB-btuu8aJkkBD1JzsDKX5ki0wtZ1U9_/view) explicitly gives **212 g per pair** for that model and clamp. Following the newest-dated-publication rule, the canonical weight stays **212 g** and its description names the older **214 g / June 1984** reference. No averaging or unproven explanation for the difference is introduced.

## Verification

Baseline comparisons check that only the four previously null weights are filled, the one new hub is added and SL-M700's reference history is clarified. Prior specifications, source prefixes, memberships and all existing positive weights remain intact. Catalogue/schema tests, documentation checks, static API/search/page generation, Git-derived sitemap dates and the existing CI functionality checks cover the additions. No schemas, new fields, application code or per-model Playwright assertions are added.
