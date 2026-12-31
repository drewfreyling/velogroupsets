# Shimano road cup weights and triple cranksets

Reviewed on **25 December 2026** from original manufacturer publications. Four missing models gain **41 specification entries** using existing fields, including two published bottom-bracket weights. Existing records and schemas are unchanged.

| Model                                                  | Documented reference                                                                      | Weight                        |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------- | ----------------------------- |
| [SM-BB6700](../data/components/shimano-sm-bb6700.json) | Threaded HOLLOWTECH II cups, 68 mm BC 1.37 / 70 mm M36 options; Ultegra 6700 and Di2 6770 | **89 g** manufacturer average |
| [SM-BB5700](../data/components/shimano-sm-bb5700.json) | Threaded HOLLOWTECH II cups, 68 mm BC 1.37 / 70 mm M36 options; 105 5700                  | **89 g** manufacturer average |
| [FC-4603](../data/components/shimano-fc-4603.json)     | Tiagra 3×10-speed, 50/39/30T, **130/92 mm BCDs**, 45 mm chainline                         | Not yet sourced               |
| [FC-3503](../data/components/shimano-fc-3503.json)     | Sora 3×9-speed, 50/39/30T, **130/74 mm BCDs**, 45 mm chainline                            | Not yet sourced               |

## Published bottom-bracket averages

The [2013–2014 specification handbook v1.8, dated 25 October 2013, PDF p. 101 / printed p. 98](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=101) explicitly lists **89 g** in each model's own average-weight cell. Both are standard threaded external cup assemblies with documented **68 mm BC 1.37** and **70 mm M36** options. The publication does not identify which shell/thread option supplies either weight; the descriptions preserve that limitation. Paired `assembly_options` retain the two actual fitting combinations.

The same page independently names FC-6700/6703/6750/CX70 for SM-BB6700 and FC-5700/5703/5750 for SM-BB5700. Its separate SM-BB4600 cells are blank; the [subsequent edition review](shimano-bottom-bracket-weight-editions.md) fills that model at 96 g from the later handbook dated 5 December 2014.

Membership comes from the [2012–2013 Ultegra 6700 line-up, PDF p. 28 / printed p. 26](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Line-up_chart_all_v017_public_en.pdf#page=28), the [Di2 6770 line-up, PDF p. 46 / printed p. 44](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Line-up_chart_all_v017_public_en.pdf#page=46), and the [105 5700 line-up, PDF p. 29 / printed p. 27](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Line-up_chart_all_v017_public_en.pdf#page=29). Mechanical and Di2 Ultegra share one canonical SM-BB6700 record; compatibility alone does not add other memberships.

## Distinct triple crank models

The [2013–2014 handbook, PDF p. 99 / printed p. 96](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=99) gives both models' gearing, rear speeds, BCDs, chainlines, arm options, chain references and two-piece construction. It recommends **SM-BB4600** threaded cups or **SM-BB71-41B** press-fit cups for each crank. The HOLLOWTECH II interface field describes the external-cup interface; crank construction is recorded separately.

The [Tiagra 4600 line-up, PDF p. 30 / printed p. 28](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Line-up_chart_all_v017_public_en.pdf#page=30), independently lists FC-4603 in its triple drivetrain. [SI-1MG0A-001](https://si.shimano.com/en/pdfs/si/1MG0A/SI-1MG0A-001-ENG.pdf) corroborates its **130/92 mm** bolt circles, 45 mm chainline and BC 9/16 inch × 20 TPI pedal threads. The later handbook lists **165/170/172.5/175 mm** arms; the earlier service sheet lists **165/170/175 mm**. The selected reference remains 170 mm.

The [Sora 3500 triple line-up, PDF p. 31 / printed p. 29](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Line-up_chart_all_v017_public_en.pdf#page=31), independently names FC-3503 with 50/39/30T rings, CN-HG53 and SM-BB4600. Its handbook column specifies **130/74 mm** BCDs and **165/170/175 mm** arms. Its nine-speed chain reference is retained separately from FC-4603's ten-speed CN-5600 reference.

Both crankset weight cells are dashed. Each record selects a 170 mm, 50/39/30T crankset-only reference with `includes_bottom_bracket: false` and an explicit null weight. Their distinct manufacturer model numbers and BCDs are preserved; no gearing-only duplicates or estimated deductions are introduced.

## Verification boundary

The baseline audit permits four new models, 41 existing-field specifications, two new 89 g weight references and twelve source citations, preserving every prior record, weight, identity, membership and schema. Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. After committing, verify the new HTML/API/search entries, five groupset inventories, BCD distinctions, canonical comparison identities and UTC Git-derived sitemap dates. Browser tests remain focused on functionality.
