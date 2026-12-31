# Shimano road crank and GRX follow-up

Reviewed on **25 December 2026** from original manufacturer specification tables and service documents. This pass fills **48 absent specifications across five existing models** and corrects RD-RX810's imported weight. Existing fields, canonical identities, memberships and schemas are preserved.

| Model                                                | Added information                                                                                    | Weight after review |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------- |
| [FC-4600](../data/components/shimano-fc-4600.json)   | 12 reference, construction, material, spider and fitting entries; 170 mm, 52/39T reference           | Not yet sourced     |
| [FC-4650](../data/components/shimano-fc-4650.json)   | 12 reference, construction, material, spider and fitting entries; 170 mm, 50/34T reference           | Not yet sourced     |
| [FC-3550](../data/components/shimano-fc-3550.json)   | 11 reference, construction, material, spider and fitting entries; preferred 170 mm, 50/34T reference | Not yet sourced     |
| [BB-MT500](../data/components/shimano-bb-mt500.json) | 5 interface, shell-width, adapter and spacer entries                                                 | Not yet sourced     |
| [RD-RX810](../data/components/shimano-rd-rx810.json) | 8 minimum-largest-sprocket, construction, chain, adjuster, material and pulley entries               | **255 g**           |

## Crank configurations, materials and fitting

The already-cited [2014–2015 handbook v2.0, dated 5 December 2014, PDF p. 128 / printed p. 125](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=128) supplies each exact model column. FC-4600 has 52/39T rings; FC-4650 has 50/34T; FC-3550 offers 46/34T and 50/34T. Each gains one **170 mm** reference using the existing model record and options. FC-3550 selects the preferred 50/34T combination while retaining its 46/34T option.

All three use five-arm spiders and two-piece construction. FC-4600/4650 have anodized aluminum arms and aluminum rings. FC-3550 has painted aluminum arms, an aluminum outer ring and a steel inner ring. These exact material differences are retained.

The table recommends **SM-BB4600** threaded cups and **SM-BB71-41B** press-fit cups for each crank. The [separate bottom-bracket table, PDF p. 132 / printed p. 129](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=132) identifies the HOLLOWTECH II cup interface; crank construction is recorded separately. [SI-1MG0A-001](https://si.shimano.com/en/pdfs/si/1MG0A/SI-1MG0A-001-ENG.pdf) additionally supplies FC-4600/4650's BC 9/16 inch × 20 TPI pedal threads. No unreviewed pedal-thread value is transferred to FC-3550.

Each crank's `includes_bottom_bracket: false` identifies its crankset-only reference. Their manufacturer weight cells are dashed, so weights remain explicit nulls. The known SM-BB4600 cup weight is not deducted without a published matching combined assembly weight.

## BB-MT500 fitting

The [2025–2026 handbook v3.5, dated 15 April 2026, PDF p. 61 / printed p. 58](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=61), explicitly identifies BB-MT500's HOLLOWTECH II interface, **68/73 mm** shell options, anodized aluminum adapters and resin spacer. Its existing threaded classification is retained. Its mass is dashed, matching the previously reviewed 2021 Entry catalogue's lack of a standalone figure; no available shell width is selected as a weighed reference.

## RD-RX810 correction and missing specifications

The record previously stored **295 g**, but its own linked [2021 Trade Sales Support Manual, PDF/printed p. 290](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=290) explicitly prints **255 g** for RD-RX810. The exact original PDF was retrieved and the model/weight column reviewed again. The [current handbook v3.5 dated 15 April 2026, PDF p. 112 / printed p. 109](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=112) independently agrees at 255 g. The catalogue value is corrected; 295 g was an import transcription error rather than an older published figure in those sources.

The current exact RD-RX810 column also supplies **30T minimum largest sprocket**, SHIMANO SHADOW RD+ construction, LINKGLIDE / HG 11-speed chain compatibility, a cable adjuster, aluminum bracket and cage plates, and **13T guide/tension pulleys**. The lower largest-sprocket limit is separate from its existing **34T maximum largest sprocket** and **11T smallest sprocket**. Existing **40T total capacity**, **17T front difference**, replacement-pulley code and explicit unknown cage code remain unchanged. Adjacent RX810-LE and RX812 columns retain separate identities.

## Verification boundary

The baseline audit permits 48 previously absent existing-field entries, seven appended citations, reference descriptions on the five reviewed models, one corrected weight and RD-RX810's primary link moving to the current handbook. All other data, existing specification values, memberships and source history are preserved. Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. Generated checks cover HTML/API/search values, reference configurations, source links, comparison identities, affected inventories and UTC Git-derived sitemap dates. Browser tests remain focused on functionality.
