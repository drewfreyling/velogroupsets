# Shimano GRX crank details and weight editions

Reviewed on **25 December 2026** from original Shimano specification tables. This pass fills **48 absent specification entries across eight existing crank records** and selects three newer dated RX600 weights. Existing field names, schemas, identities, memberships, reference crank lengths and chainrings are preserved.

## Reference weights

The [2025–2026 specification handbook v3.5, dated 15 April 2026, PDF p. 118 / printed p. 115](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=118) explicitly labels its weight row **170 mm, without bottom bracket**. The exact RX600 model columns print:

| Model                                                      | Reference chainring teeth | Selected weight | Earlier 2020 / 2021 figure |
| ---------------------------------------------------------- | ------------------------- | --------------- | -------------------------- |
| [FC-RX600-1](../data/components/shimano-fc-rx600-1.json)   | 40T                       | **754 g**       | 743 g                      |
| [FC-RX600-10](../data/components/shimano-fc-rx600-10.json) | 46/30T                    | **821 g**       | 810 g                      |
| [FC-RX600-11](../data/components/shimano-fc-rx600-11.json) | 46/30T                    | **817 g**       | 806 g                      |

The older [2020 Trade Sales Support Manual, PDF/printed p. 369](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2020_TRADE_SALES_SUPPORT_MANUAL.pdf#page=369) and [2021 manual, PDF/printed p. 291](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=291) were reviewed again. Both explicitly identify the same 170 mm, bottom-bracket-excluded references and print the earlier figures above. The newer dated manufacturer figures become canonical; their descriptions retain both older editions and figures, and all citations remain intact.

The existing [FC-RX600 family record](../data/components/shimano-fc-rx600.json) already references the 11-speed double at 817 g. Its weight remains unchanged, and its description now names the dated selected source and the earlier 2021 806 g reference. No model records are merged or added.

## Construction, materials and fitting

Each of the eight records gains six existing-field entries: crankset construction, aluminum crank arms, anodized arm finish, aluminum chainrings, manufacturer-recommended bottom brackets and explicit absence of a chain guard.

| Records                                                                                                                                                                                                                                | Published construction | Recommended threaded / press-fit cups |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ------------------------------------- |
| FC-RX600-1, FC-RX600-10, FC-RX600-11 and the existing FC-RX600 reference                                                                                                                                                               | 2-piece                | BB-RS501 / BB-RS500-PB                |
| [FC-RX810-1](../data/components/shimano-fc-rx810-1.json), [FC-RX810-2](../data/components/shimano-fc-rx810-2.json), [FC-RX820-1](../data/components/shimano-fc-rx820-1.json), [FC-RX820-2](../data/components/shimano-fc-rx820-2.json) | HOLLOWTECH II          | SM-BBR60 / SM-BB72                    |

The [same handbook, PDF p. 117 / printed p. 114](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=117) provides exact RX810 and RX820 columns. Its HOLLOWTECH II row is affirmative for these models; the separate 2-PIECE CRANKSET row is affirmative for RX600 on p. 118. Those manufacturer classifications are retained separately. All selected columns explicitly list aluminum for each fitted chainring, including both rings of each double.

The **SM-BB72** recommendation is recorded exactly as abbreviated in this table; no unprinted suffix is invented. The later RX600 threaded recommendation is BB-RS501, whereas the 2020/2021 tables recommend BB-RS500. These are current compatibility references, not newly inferred groupset memberships or parts included in a crankset weight.

The no-guard configuration is affirmative in each exact column. It does not establish a weight for another guard, crank length or chainring combination. The selected RX810/RX820 weights and all existing gearing options remain unchanged.

## Preserved references and checks

All eight records already cite their exact handbook page, so those sources are reused without duplicate entries. The three records with newly selected weights move their primary document to the dated current table; their older primary URLs remain in source history. The family reference retains its factory drawing.

Existing BCDs, lengths, chainrings, speed references and chainlines are preserved. In particular, earlier double-crank tables print **46.9 mm** where the current table prints **47 mm**; this pass does not replace the existing geometry reference or infer an installation adjustment. RX600 and RX810 retain their earlier chain-family references rather than silently replacing them with newer LINKGLIDE wording.

The complete baseline audit permits only 48 specification additions, three weight changes, four weight-description updates and three primary-document changes. Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. Generated checks cover HTML/API/search weights and configurations, comparison values, source links, existing inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
