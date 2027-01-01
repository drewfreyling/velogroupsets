# Shimano Nexave C600, C500 and T300

Reviewed on **1 January 2027**. Adds three missing Shimano ranges, **32 component records** and **seven memberships across four existing components**. The new inventories have **42 references across 36 distinct components**. Totals become **eight manufacturers, 395 groupsets and 3,493 components**. Existing schema files and specification fields are unchanged.

## Dated ranges and classification

The original [2004–2005 Shimano line-up chart](https://productinfo.shimano.com/pdfs/product/archive/2005_LINE-UP_CHART.pdf#page=1) states **issued 1 March 2004**, updated **13 May 2004**. Its [index, PDF page 2](https://productinfo.shimano.com/pdfs/product/archive/2005_LINE-UP_CHART.pdf#page=2), lists these named Nexave ranges under **Comfort**, separately from Mountain Bike and Road Bike. Their recorded `start_year: 2004` establishes availability in that dated publication, not an exact first introduction year.

| Range                                                     | Factory configuration                                                         | Line-up PDF / printed page                                                                     | Component references |
| --------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------: |
| [Nexave C600](../data/groupsets/shimano-nexave-c600.json) | 2×9 HG, SPCM front shifting and Linear Action rear derailleur                 | [13 / 12](https://productinfo.shimano.com/pdfs/product/archive/2005_LINE-UP_CHART.pdf#page=13) |                   13 |
| [Nexave C500](../data/groupsets/shimano-nexave-c500.json) | 3×8 original LinkGlide, separate SPCM3 and conventional front-shifting builds | [15 / 14](https://productinfo.shimano.com/pdfs/product/archive/2005_LINE-UP_CHART.pdf#page=15) |                   15 |
| [Nexave T300](../data/groupsets/shimano-nexave-t300.json) | 3×7 HG, low-normal rear shifting                                              | [16 / 15](https://productinfo.shimano.com/pdfs/product/archive/2005_LINE-UP_CHART.pdf#page=16) |                   14 |

The existing **Road** category covers their urban/comfort role, following [Alfine](shimano-alfine.md), [Capreo](capreo-sram-decimal-ranges.md) and [Themis](campagnolo-xenon-pista-themis.md). The generation descriptions preserve **Comfort** as Shimano's actual classification. No category is added and these ranges are not represented as factory road-racing groups.

The line-up plates and selected specification columns were checked against the original factory PDFs. All three manufacturer-hosted archive URLs were confirmed available. Specifications come from the [1 March 2004 handbook archived as 2005_SPECIFICATION](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf) and the [12 February 2007 handbook archived as 2008_SPECIFICATION](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf). The filenames are not treated as publication dates.

## Rear and front derailleurs

| Rear derailleur                                    | Published cage label | Rear speeds | Total capacity | Largest / smallest sprocket | Maximum front difference | Source                                                                                                     |
| -------------------------------------------------- | -------------------- | ----------: | -------------: | --------------------------- | -----------------------: | ---------------------------------------------------------------------------------------------------------- |
| [RD-C600](../data/components/shimano-rd-c600.json) | Smart                |           9 |            35T | 34T / 11T                   |                      12T | [2004 handbook p. 5](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=5)   |
| [RD-C505](../data/components/shimano-rd-c505.json) | Smart                |           8 |            44T | 33T / 11T                   |                      22T | [2007 handbook p. 85](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=85) |
| [RD-T300](../data/components/shimano-rd-t300.json) | MGS                  |           7 |            43T | 34T / 11T                   |                      20T | [2007 handbook p. 85](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=85) |

The exact RD-C600 column gives a **32–34T largest-sprocket range**, retained as the lower and upper limits. Smart and MGS remain the manufacturer's labels; they are not translated into SS/GS/SGS. All three exact columns identify low-normal springs. The RD-C505's **Only for C505** qualification is retained. The T300's 20T rear-derailleur front-difference limit is not replaced with the standard crankset's 18T difference.

Six front-derailleur identities retain their actual configurations:

| Model   | Front / selected rear speeds | Mount reference                            | Maximum chainring / difference | Chainline                                |
| ------- | ---------------------------- | ------------------------------------------ | ------------------------------ | ---------------------------------------- |
| FD-C600 | 2 / 9                        | E-type BB mount, SPCM2                     | 46T / 12T                      | 52.5 mm                                  |
| FD-C505 | 3 / 8                        | E-type BB mount, SPCM3                     | 46T / 22T                      | 50 mm                                    |
| FD-C510 | 3 / 8                        | Clamp, top swing, dual pull                | 46T / 22T                      | 50 mm                                    |
| FD-C511 | 3 / 8                        | Clamp, conventional alternative, dual pull | 46T / 22T                      | 50 mm                                    |
| FD-T300 | 3 / 7                        | Clamp                                      | 42T / 18T                      | 47.5 mm reference; 50 mm also documented |
| FD-T301 | 3 / 7                        | Clamp; alternative FC-T303 build           | 48T / 20T                      | 47.5 mm                                  |

Sources are the [2007 FD table, p. 86](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=86), and the original [2004 FD-C511, p. 12](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=12) / [FD-C510, p. 13](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=13) columns. Both T300-family front derailleurs explicitly support seven/eight rear speeds. Published top-to-middle minimum differences remain separate from total front capacity. E-type uses the existing `mounting_type_detail` field, following other unweighed E-type references; it is not relabelled Direct mount or Braze-on. Available clamp-diameter lists are not imported and weighed clamp sizes are not invented.

## Cranks and complete controls

The [2007 crank table, p. 89](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=89), supplies **FC-C600 46/34T, 112 mm BCD** and **FC-C505 46/34/24T, 100/64 mm BCD**, each in 170/175 mm arms. The original [2004 table, p. 59](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=59), independently identifies **FC-C510 46/34/24T, 100/64 mm BCD**, also 170/175 mm. All use 170 mm as the catalogue reference, without claiming an actual weighing.

FC-C505 and FC-C510 remain separate because they are **different manufacturer model codes and physical SPCM/conventional-shifting assemblies**, despite identical tooth counts. The [T300 crank table, p. 90](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=90), explicitly identifies **FC-T300-S 42/34/24T** and **FC-T303 48/38/28T** as separate manufacturer models, both 170 mm with **riveted** rings. Riveted mounting uses `chainring_mount`; no numeric BCD is invented. Gearing-only component duplicates are not introduced.

The controls are complete left/right sets:

- C600: **SL-C600-L / SL-C600-R**, 2×9 Tap-Fire.
- C500 SPCM3: **ST-C505 (L) / ST-C503-A (R)**, 3×8 shifting/brake pair.
- C500 conventional FD: **ST-C503-A left/right pair**, 3×8.
- T300: **ST-T300-S left/right pair**, 3×7.

The exact C500 sides are shown in the original line-up. The [2004 SL-C600 column, p. 20](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=20), and [2007 ST table, p. 87](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=87), supply the operation references. The integrated controls are not duplicated as standalone brake levers; separate BL-C600 and BL-T400 lever-pair records describe the actual standalone options. Every control and standalone lever uses the existing Pair basis while unweighed.

## Cassettes, hubs and shared components

The [2004 cassette table, p. 89](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=89), gives the two C600 **11–34T, nine-speed, au-group** CS-HG70-9 / CS-HG50-9 configurations. Their complete progression is **11–13–15–17–20–23–26–30–34T**. Existing differently geared cassette weight references are unchanged.

The same table identifies C500's **CS-LG50**, eight-speed **11–13–15–17–21–25–29–33T**, group **bb**. This is the period Nexave **LinkGlide** system using a Super Narrow HG nine-speed chain; its historical designation does not establish compatibility with modern LINKGLIDE/CUES. The [next table, p. 90](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=90), identifies T300's exact **CS-HG50-I**, seven-speed **11–13–15–18–22–26–34T**, group **at**. It is not silently equated with the older CS-HG50 whose gearing group is called I.

HB-C500 and FH-C500 each have one new identity shared by the C600/C500 V-brake branches. HB-T300 and FH-T300 identify T300's rim-brake hubs. Published model-specific dimensions are retained, while hole counts are not arbitrarily selected and no skewer-inclusive mass is imported. New BR-C600 has shared C600/C500 membership, and BR-T300 stays distinct; each rim-caliper model represents a front/rear pair. The separate roller brakes and mechanical-disc assemblies are not assigned these identities.

Four existing models gain seven sourced memberships:

- **CN-HG73** → C600.
- **CN-HG53** → C500, explicitly using the existing nine-speed-chain reference in the original eight-speed LinkGlide build.
- **PD-M324** → all three ranges as an explicit line-up option.
- **BB-UN25** → C500 and T300. Its descriptive name becomes the general “UN25 bottom bracket”; the earlier Capreo reference configuration, unknown weight, sources and identity remain intact.

Their existing weights and specifications are unchanged. New **CN-HG50** belongs to T300, with no assumed weighed chain length. New **BB-UN25-K** remains separate from BB-UN25; the original FC-C600 column specifies 117.5 mm. The source notes retain later BB-UN26/BB-UN26-K recommendations without treating the different model codes as interchangeable or overwriting the earlier build.

## Unknown weights and remaining gaps

**The initial import left all 32 new weights null.** The [January chain follow-up](chain-weight-references-2027-01.md) subsequently fills CN-HG50 at **335 g for 114 links** from the original 2008 trade manual; the other 31 stay unknown. The line-up/specification sources reviewed for this import identify assemblies and configurations without supplying qualified numeric masses for them. No weight is transferred from another model/gearing, no pedal pair is inferred from an isolated pedal, and no hub hardware adjustment or BB subtraction is guessed. The existing known weights on shared chains and pedals remain unchanged. BB-UN25-K has explicit `technical_document: null` because the reviewed sources establish its recommendation/dimensions rather than a matching dedicated technical specification; other new records link the actual manufacturer model tables.

These inventories cover the documented V-brake branches and front-shifting alternatives. Mechanical-disc calipers/rotors, roller-brake equipment, optional dynamo hubs, guards, electronics and the separate Nexave C530 Intego / C810 systems remain follow-up work. Hub roller brakes and non-component accessories are not forced into an unsupported component type.

Validation covers formatting, the current schema/relationships and unit tests, documentation links, exact baseline preservation apart from the four documented shared records, and a strict committed-input build. Generated HTML/API/search/comparison records, unknowns, BCDs, manufacturer ordering and Git-derived sitemap dates are checked outside Playwright. Deployment remains manual.
