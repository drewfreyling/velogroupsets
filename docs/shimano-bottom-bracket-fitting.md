# Shimano bottom-bracket fitting and bearing details

Reviewed on **24 December 2026** against original manufacturer service sheets, exploded views and model-specific specification matrices. This pass fills **50 missing specification entries across nine existing records**, using established fields and unchanged schemas. All existing weight numbers and descriptions remain unchanged, including four explicitly unknown external-cup weights.

| Record                                                                             | Entries filled | Existing weight, unchanged |
| ---------------------------------------------------------------------------------- | -------------: | -------------------------: |
| [SM-FC7800](../data/components/shimano-sm-fc7800.json)                             |              7 |            Not yet sourced |
| [SM-FC7801](../data/components/shimano-sm-fc7801.json)                             |              6 |            Not yet sourced |
| [SM-BB7900](../data/components/shimano-sm-bb7900.json)                             |              6 |            Not yet sourced |
| [SM-FC5600](../data/components/shimano-sm-fc5600.json)                             |              6 |            Not yet sourced |
| [BB-7700](../data/components/shimano-bb-7700.json)                                 |              4 |                      173 g |
| [BB-7703](../data/components/shimano-bb-7703.json)                                 |              5 |                      217 g |
| [BB-6500](../data/components/shimano-bb-6500.json)                                 |              6 |                    221.5 g |
| [BB-5500 double reference](../data/components/shimano-bb-5500.json)                |              4 |                      250 g |
| [BB-5500 118.5 mm triple reference](../data/components/shimano-bb-5500-118-5.json) |              6 |                      259 g |

## External-cup fitting

The [January 2009 SI-0076A-002 service sheet](https://si.shimano.com/en/pdfs/si/0076A/SI-0076A-002-ENG.pdf) explicitly names **SM-BB7900, SM-FC7801 and SM-FC7800**. Its specification table pairs **68 mm shells with 1.37 × 24 TPI English/BSA threads**, and **70 mm shells with M36 × 24 TPI Italian threads**. The installation section identifies the external left/right adapters, inner cover and **TL-FC32/36** tools. Existing `assembly_options` preserves the shell/thread pairings; the widths and thread standards are not an arbitrary cross-product.

The [2008 specification matrix, PDF/printed page 122, dated 12 February 2007](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=122) explicitly identifies the Hollowtech II configurations and the individual SM-FC7800 and SM-FC5600 columns. Its applicable-crank rows supply **FC-7800/7803** for SM-FC7800 and **FC-5600/5603/5650** for SM-FC5600. These are documented reference models, not inferred groupset memberships or an expanded compatibility list from the shared service sheet. The [FC-5600/5603 SI-1GE0C-002 instructions](https://si.shimano.com/en/pdfs/si/1GE0C/SI-1GE0C-002-ENG.pdf) independently establish SM-FC5600's shell/thread fit and **TL-FC32** adapter installation.

SM-FC7800 and SM-FC7801 now use the model-named SI-0076A-002 as their primary technical document. Their earlier crankset drawings remain in sources. No standalone cup weight is stated in the reviewed fitting material, so all four null weights remain null. Crankset/spindle properties from the combined matrices are not assigned to the external cups, and no combined assembly weight is used as a cup weight.

## Octalink assemblies and service tools

The [November 2007 SI-1TG0H-001 instructions](https://si.shimano.com/en/pdfs/si/1TG0H/SI-1TG0H-001-ENG.pdf) specify separate **BB-7700 109.5 mm** and **BB-7703 118.5 mm** references with paired 68 mm English/BSA and 70 mm Italian shells. Their installation sections distinguish **TL-UN74-S plus TL-FC31** for BB-7700's adjustable bearing-cone assembly from **TL-UN74-S** for BB-7703.

The [BB-7700 factory view EV-1657B](https://si.shimano.com/en/pdfs/ev/BB-7700-1657/EV-BB-7700-1657B.pdf) explicitly names both ball retainers and needle bearings. These named parts and the service sheet's adjustment procedure establish its bearing fields. Its cartridge classification is not inferred from a matrix dash. The 2008 matrix's exact BB-7703 column establishes its cartridge type and hollow spindle. No new actual spindle length is selected for BB-7700's existing weight reference merely because a length appears in an availability table.

## Conditional spindle, shell and chainline options

The [July 1997 FC-6500/6503 and BB-6500 SI-16T0B sheet](https://si.shimano.com/en/pdfs/si/16T0B/SI-16T0B-000-ENG.pdf) explicitly distinguishes:

- **109.5 mm double:** 43.5 mm chainline; 68 mm English/BSA or 70 mm Italian shells.
- **118.5 mm triple:** 45 mm chainline; **68 or 73 mm English/BSA shells** in this dated sheet.

The record preserves those exact dated combinations and references **FC-6500/6503**. A 70 mm Italian triple or 73 mm double configuration is not fabricated. Broader availability does not select a weighed spindle; the existing 221.5 g reference, 68 mm shell and 1998 reference-edition metadata remain unchanged.

The [March 1998 FC-5500/5503 and BB-5500 SI-16V0A instructions](https://si.shimano.com/en/pdfs/si/16V0A/SI-16V0A-000-00-ENG.pdf) explicitly pair **109.5 mm double / 43.5 mm chainline** and **118.5 mm triple / 45 mm chainline** with 68 mm English/BSA or 70 mm Italian shells. They identify **TL-UN74-S** installation. The [2006 matrix, PDF/printed page 113, dated 14 March 2005](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=113) independently marks cartridge construction and hollow spindles in the separate double/triple BB-5500 columns. The two existing physical weight references remain separate, and the triple record's availability stays tied to its actual 118.5 mm spindle.

## Verification

A baseline audit limits edits to these nine records and exactly 50 previously absent specification entries. Every existing weight, weight description, identity, membership, reference dimension and source citation is preserved; only the two primary document links are deliberately updated to the directly named service sheet, with the old links retained in sources. All other data files, schemas and consolidated cranksets remain unchanged. No fitting option is promoted to an unverified weighed configuration, and no new fields or estimated masses are introduced.

Local catalogue validation, catalogue unit tests, documentation checks and the changed-file hook run before committing. The committed-history build verifies generated component HTML, static API/search data, group links and UTC Git-derived sitemap dates. Existing browser tests remain focused on functionality.
