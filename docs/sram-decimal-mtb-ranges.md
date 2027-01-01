# SRAM 4.0 and 5.0 mountain-bike ranges

Reviewed on **31 December 2026**. Adds **two missing MTB groupsets**, **five component records** and **three qualified weights**, using existing fields. SRAM 4.0 has three listed references; SRAM 5.0 has two. All earlier catalogue data files are preserved. Totals become **eight manufacturers, 374 groupsets and 3,291 components**.

## Range names, dates and source editions

| Range                                                           | Recorded availability reference | Inventory                                                                                               |
| --------------------------------------------------------------- | ------------------------------: | ------------------------------------------------------------------------------------------------------- |
| [SRAM 4.0 eight-speed](../data/groupsets/sram-4-0-8-speed.json) |                        **2002** | Long-cage rear derailleur; indexed 3×8 4.0 Pro twist pair; later indexed 3×8 4.0 Uni-Lever trigger pair |
| [SRAM 5.0 eight-speed](../data/groupsets/sram-5-0-8-speed.json) |                        **2002** | Long-cage rear derailleur; factory-renamed PG-850 eight-speed cassette                                  |

The original [Technical News 2003, publication 2008 E](https://nuxx.net/files/bicycle/sram/Technical_News_MY03_E.PDF#page=2) explicitly states **Released April 2002**. Its [rear-derailleur table, PDF p. 15 / printed p. 13](https://nuxx.net/files/bicycle/sram/Technical_News_MY03_E.PDF#page=15) names 4.0 and 5.0 separately. The recorded year establishes availability in that dated publication, not an exact first retail introduction or a 2003 release inferred from the cover.

The [Technical News 2004 imprint, publication 2009 E](https://nuxx.net/files/bicycle/sram/Technical_News_MY04_E.PDF#page=2) says **Released March 2003**. Its [PDF p. 15 / printed p. 13](https://nuxx.net/files/bicycle/sram/Technical_News_MY04_E.PDF#page=15) repeats the exact 4.0 and 5.0 derailleur weights, limits and construction references. These newer dated component references are retained. Later documented controls/cassette references do not imply that every listed part was available at the range's earliest recorded date.

These decimal-named ranges remain separate from the existing SX 4, SX 5, X-4, X-5 and 3.0 records. No unverified hardware renaming or equivalence is imposed between those families. The original manufacturer PDFs were reviewed from the nuxx.net archive, including visual checks of table columns. Matching manufacturer-hosted technical-document URLs were not established, so all five new records use explicit `technical_document: null` and retain the original publications in `sources`.

## Rear derailleurs

| Reference                                                                      |    Weight | Selected rear speeds | Other documented rear options | Total capacity | Largest / smallest sprocket | Maximum front difference |
| ------------------------------------------------------------------------------ | --------: | -------------------: | ----------------------------- | -------------: | --------------------------- | -----------------------: |
| [4.0 Long](../data/components/sram-4-0-2003-8-speed-long-rear-derailleur.json) | **285 g** |                    8 | 7 / 9                         |        **45T** | **34T / 11T**               |                  **22T** |
| [5.0 Long](../data/components/sram-5-0-2003-8-speed-long-rear-derailleur.json) | **320 g** |                    8 | None in the exact column      |        **45T** | **34T / 11T**               |                  **22T** |

Both use SRAM **1:1 actuation**, steel parallelogram springs, aluminum upper knuckles, Grilon composite outer links, E-coated steel inner links/outer cages, Grilon inner cages and steel hanger bolts. The exact 5.0 column specifies hardened bushings; 4.0 specifies bushings without that qualification. The April 2002 and March 2003 publications agree on the selected weights. Cages retain the manufacturer's **Long** label; no Shimano SS/GS code is assigned and the adjacent 3.0's 275 g is not transferred.

## Complete control references

The [4.0 Pro table, PDF p. 22 / printed p. 20](https://nuxx.net/files/bicycle/sram/Technical_News_MY03_E.PDF#page=22) supplies an indexed triple-front control and eight-speed rear 1:1 control, each with **N/A** weight. These form the selected left/right twist pair. Its **86 mm** length is per control. The separately listed micro-adjust front and seven-speed rear are different configurations. In particular, the printed **58 g** belongs only to the seven-speed rear control and cannot supply an eight-speed pair weight.

The [New Technical Specifications 2005 imprint](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_MY05.pdf#page=2) explicitly says **Released February 2004**, publication **2010 E**. Its [trigger table, PDF p. 26 / printed p. 24](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_MY05.pdf#page=26), identifies the new **4.0 Uni-Lever** indexed triple-front and eight-/seven-speed rear controls. The selected reference is the **3×8 pair**. Both 4.0 weight cells and its length cell say **N/A**. The neighboring Rocket **262 g**, Attack **260 g** and **26 mm** figures belong to different columns; none is transferred to 4.0. Later SX 4 figures are not treated as 4.0 figures.

Both records use `weight_basis: "Pair"` even while unknown, and retain exact descriptive left/right source-column references without inventing numerical assembly codes. Generic front-derailleur compatibility and rear-control compatibility lists do not establish another range's component membership.

## Factory-renamed 5.0 cassette

The [March 2003 table, PDF p. 27 / printed p. 25](https://nuxx.net/files/bicycle/sram/Technical_News_MY04_E.PDF#page=27), explicitly labels **PG 850 (formerly 5.0)**. That manufacturer statement establishes the historical family association independently of generic eight-speed compatibility. One canonical **[PG-850](../data/components/sram-pg-850.json)** record holds the documented gearing options.

The selected weight is **280 g** for the **eight-sprocket 11–32T** MTB configuration, with **11–12–14–16–18–21–26–32T** progression, SAPH 440 steel sprockets, forged-steel lockring, steel/zinc-coated retaining screws and Ni-Chrome finish. The [March 2007 MY2008 Rev. A table, PDF p. 37 / printed p. 35](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_RoadMTB_MY08_RevA.pdf#page=37), supplies the selected dated reference and agrees with the March 2003 and [February 2005 table, PDF p. 31 / printed p. 29](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_MY06.pdf#page=31), on 280 g at 11–32T. The 2005 book describes the finish more generally as chrome plated; the selected 2007 column explicitly says Ni-Chrome plated. The 11–30T, 11–28T, 12–26T and 12–23T alternatives retain their own configurations; they do not inherit the 11–32T weight. Lockring inclusion follows the existing cassette convention, with no hardware subtraction.

## Remaining inventory gaps and verification

These are sourced starter inventories. A matching 5.0 control pair, and range-specific front derailleurs, chains, cranks and brakes, still need direct evidence. The [Capreo/original SRAM follow-up](capreo-sram-decimal-ranges.md) now adds the named 7.0 and 9.0 ranges with exact rear-cage references and factory-associated cassette models. Matching original control sets remain pending. The later X.7/X.9 tables do not establish identity with those decimal-named models.

Validate the existing schema and relationships, all four RD limits, complete-pair unknowns, source links and unchanged earlier records. Check the generated HTML, static API, search, comparisons, manufacturer ordering and Git-derived sitemap dates. Keep catalogue facts out of Playwright tests and website deployment manual.
