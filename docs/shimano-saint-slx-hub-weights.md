# Shimano Saint and SLX hub weights

Reviewed on **30 December 2026**. Four missing hub models gain manufacturer-listed weights using existing fields. Earlier data remains unchanged. Totals become **367 groupsets and 3,246 components**.

| Component                                          | Weight reference                                                        | Weight | Manufacturer source                                                                                                                                                      |
| -------------------------------------------------- | ----------------------------------------------------------------------- | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [FH-M815](../data/components/shimano-fh-m815.json) | Saint rear, 150 mm, 12 mm fitting; without axle or QR                   |  367 g | [2009 dealer manual, PDF/printed p. 208](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=208) |
| [FH-M810](../data/components/shimano-fh-m810.json) | Saint rear, 135 mm; selected 12 mm reference, without axle or QR        |  355 g | [2009 dealer manual, PDF/printed p. 208](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=208) |
| [HB-M810](../data/components/shimano-hb-m810.json) | Saint front, 20 mm / 110 mm; without QR, lockring inclusion unspecified |  225 g | [2009 dealer manual, PDF/printed p. 208](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=208) |
| [HB-M667](../data/components/shimano-hb-m667.json) | SLX front, 20 mm / 110 mm; without QR or lockring                       |  225 g | [2009 dealer manual, PDF/printed p. 209](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=209) |

## Manufacturer axle exclusions

The rear-hub rows explicitly say **“w/o axle”**. FH-M810's 355 g row additionally selects **12 mm**. The shared FH/HB weight footnote says **without QR**. These qualify under the existing [manufacturer hub-exclusion convention](weights-guidelines.md#hubs), which accepts an axle-excluded figure with an applicable without-QR footnote.

The original axle wording stays in each rear hub's `weight_description` and `weight_exclusions`. It is not reinterpreted as removal of only a skewer. The numeric figures are copied unchanged, with no axle, skewer or hardware estimate added back. Rotor-lockring inclusion and the weighed drilling are unspecified. FH-M810 has one canonical record using the published 12 mm reference; its mass is not transferred to the alternative 10 mm assembly.

The [2010 specification archive, dated 11 January 2009, PDF p. 61 / printed p. 119](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=61) corroborates the rear hubs' 150 mm / 135 mm widths, axle configurations and Center Lock fittings. The factory drawings identify the actual assemblies independently from their weight exclusions:

- [FH-M815, EV-2826A](https://si.shimano.com/en/pdfs/ev/FH-M815-2826/EV-FH-M815-2826A.pdf).
- [FH-M810, EV-2825A](https://si.shimano.com/en/pdfs/ev/FH-M810-2825/EV-FH-M810-2825A.pdf), with separately identified 10 mm and 12 mm axle assemblies.

## Front hubs and lockrings

HB-M810's row supplies **225 g** under the without-QR footnote. Its rotor-lockring inclusion remains unspecified, so the record omits an unsupported inclusion flag. HB-M667's row explicitly says **“w/o Lockring”** as well as qualifying under the without-QR footnote; its `includes_rotor_lockring` is false. The separate 10.5 g lockring footnote is not added or deducted.

The [2010 archive, PDF p. 70 / printed p. 137](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=70) identifies Saint HB-M810, while [PDF p. 71 / printed p. 138](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=71) identifies SLX HB-M667. Both use 20 mm fork through axles, 110 mm over-locknut widths and Center Lock rotors. The fork supplies the external through axle; the front hubs retain their complete internal factory axle assemblies:

- [HB-M810, EV-2824B](https://si.shimano.com/en/pdfs/ev/HB-M810-2824/EV-HB-M810-2824B.pdf).
- [HB-M667, EV-2821B](https://si.shimano.com/en/pdfs/ev/HB-M667-2821/EV-HB-M667-2821B.pdf).

The listed 32/36-hole options do not select a weighed drilling. Manufacturer series tables and exact factory model identities establish membership in Saint M810 and SLX M660, independently from rotor compatibility. Existing model records, weights, primary documents, source lists and schemas are preserved. Validation covers the new model identities, reference configurations, static API, search, comparison, the two parent inventories and Git-derived sitemap dates.
