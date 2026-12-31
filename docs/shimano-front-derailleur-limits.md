# Shimano front derailleur chainring limits

Reviewed on **30 November 2026**. All **250 Shimano front derailleurs** now include the canonical `maximum_front_difference_teeth` field. **217** have a sourced unconditional limit, **22** retain distinct Biopace/round-chainring limits and **11** remain explicitly unknown. The original handbook pass supplied **119 newly sourced Shimano limits**, alongside existing capacity figures; the linked service-instruction follow-up adds nine more.

The [service-instruction follow-up](shimano-front-derailleur-service-followup.md) adds nine further sourced limits and related mounting/gearing details. The original handbook batch below supplied 119 newly sourced limits.

## Meaning and presentation

The maximum is the tooth difference between the largest and smallest front chainrings. Shimano front-derailleur tables call it **Capacity** or **Total capacity**. It is separate from largest-chainring size and minimum top-to-middle tooth difference. No limit is calculated from a list of available crankset options.

Component pages and comparisons use **Maximum front chainring difference**, with tooth units and explicit unknowns. Existing capacity keys remain in public API records; they are not renamed or removed. Other manufacturers receive the same required field with explicit nulls unless a maximum was already recorded. Their existing capacity fields remain unchanged; this pass does not reinterpret those sources. The later [Campagnolo source review](campagnolo-front-derailleur-limits.md) validates and fills 23 of those manufacturer limits. This is an additive v1 change. Existing identities, memberships, weights, weight configurations and primary technical documents are preserved.

## Profile-specific and edition-specific references

The 22 older Shimano references with separate Biopace and round-chainring limits keep a null unconditional maximum and their original profile-specific fields. The website displays both labelled limits, such as **24T (Biopace); 26T (round chainrings)**, without choosing 26T for every configuration.

FD-6703-F and FD-6703-B use the **22T triple reference** in the [2012–2013 handbook, PDF p. 124](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=124), corroborated by the 2010/2011 tables. The [2017–2018 table, PDF p. 163](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=163) prints a conflicting 16T for both triple columns. Both records disclose that discrepancy; no double limit is substituted.

Some other limits differ between handbook editions: early FD-7800/FD-6600 tables list 15T while later tables list 16T; FD-M785-E2 appears as 12T in 2012–2013 and 14T in later editions; early FD-A050/FD-2200/FD-3300 tables also differ from later references. The selected numerical reference retains its exact edition/page below; this does not assert an undocumented hardware revision. Existing already-recorded limits are not overwritten.

## Manufacturer table review

The original manufacturer PDFs were read directly, with model-column and capacity-row strips visually checked. Only explicit positive tooth counts were accepted. Mount/finish variants are matched to their documented columns; generic family records use a shared value only where the named mount/band variants agree in the selected edition. Minimum top-to-middle values, blank cells and unresolved alternatives are not promoted to maxima. Existing `reference_model` identities are respected.

The following table records every additional handbook citation used in this pass, including corroboration of previously sourced capacities. Older sourced capacity fields retain their existing citations.

| Record                                                         | Maximum | Selected manufacturer table                                                                                                   |
| -------------------------------------------------------------- | ------: | ----------------------------------------------------------------------------------------------------------------------------- |
| [FD-2200](../data/components/shimano-fd-2200.json)             |     16T | [2009, PDF p. 101](https://productinfo.shimano.com/pdfs/product/archive/2009_SPECIFICATION.pdf#page=101)                      |
| [FD-2300](../data/components/shimano-fd-2300.json)             |     16T | [2013, PDF p. 128](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=128) |
| [FD-2400-F](../data/components/shimano-fd-2400-f.json)         |     16T | [2017, PDF p. 169](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=169)        |
| [FD-3300](../data/components/shimano-fd-3300.json)             |     16T | [2008, PDF p. 105](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=105)                      |
| [FD-3400](../data/components/shimano-fd-3400.json)             |     16T | [2011, PDF p. 84](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=84)                        |
| [FD-3500-F](../data/components/shimano-fd-3500-f.json)         |     16T | [2017, PDF p. 168](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=168)        |
| [FD-4400](../data/components/shimano-fd-4400.json)             |     15T | [2006, PDF p. 97](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=97)                        |
| [FD-4500](../data/components/shimano-fd-4500.json)             |     16T | [2011, PDF p. 82](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=82)                        |
| [FD-4600-B](../data/components/shimano-fd-4600-b.json)         |     16T | [2017, PDF p. 166](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=166)        |
| [FD-4600-F](../data/components/shimano-fd-4600-f.json)         |     16T | [2017, PDF p. 166](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=166)        |
| [FD-4603-B](../data/components/shimano-fd-4603-b.json)         |     20T | [2017, PDF p. 167](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=167)        |
| [FD-4603-F](../data/components/shimano-fd-4603-f.json)         |     20T | [2017, PDF p. 167](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=167)        |
| [FD-4700-F](../data/components/shimano-fd-4700-f.json)         |     16T | [2025, PDF p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162)        |
| [FD-5600-F](../data/components/shimano-fd-5600-f.json)         |     16T | [2008, PDF p. 100](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=100)                      |
| [FD-5603-F](../data/components/shimano-fd-5603-f.json)         |     20T | [2008, PDF p. 100](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=100)                      |
| [FD-5700-B](../data/components/shimano-fd-5700-b.json)         |     16T | [2017, PDF p. 165](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=165)        |
| [FD-5700-F](../data/components/shimano-fd-5700-f.json)         |     16T | [2025, PDF p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162)        |
| [FD-5703-B](../data/components/shimano-fd-5703-b.json)         |     20T | [2017, PDF p. 165](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=165)        |
| [FD-5703-F](../data/components/shimano-fd-5703-f.json)         |     20T | [2025, PDF p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162)        |
| [FD-5800-F](../data/components/shimano-fd-5800-f.json)         |     16T | [2017, PDF p. 165](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=165)        |
| [FD-6600-F](../data/components/shimano-fd-6600-f.json)         |     16T | [2006, PDF p. 94](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=94)                        |
| [FD-6600-G-F](../data/components/shimano-fd-6600-g-f.json)     |     16T | [2006, PDF p. 94](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=94)                        |
| [FD-6603-F](../data/components/shimano-fd-6603-f.json)         |     22T | [2006, PDF p. 95](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=95)                        |
| [FD-6603-G-F](../data/components/shimano-fd-6603-g-f.json)     |     22T | [2006, PDF p. 95](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=95)                        |
| [FD-6700-B](../data/components/shimano-fd-6700-b.json)         |     16T | [2017, PDF p. 163](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=163)        |
| [FD-6700-F](../data/components/shimano-fd-6700-f.json)         |     16T | [2017, PDF p. 163](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=163)        |
| [FD-6703-B](../data/components/shimano-fd-6703-b.json)         |     22T | [2013, PDF p. 124](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=124) |
| [FD-6703-F](../data/components/shimano-fd-6703-f.json)         |     22T | [2013, PDF p. 124](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=124) |
| [FD-6770-F](../data/components/shimano-fd-6770-f.json)         |     16T | [2017, PDF p. 237](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=237)        |
| [FD-6800-B](../data/components/shimano-fd-6800-b.json)         |     16T | [2025, PDF p. 161](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=161)        |
| [FD-6800-F](../data/components/shimano-fd-6800-f.json)         |     16T | [2025, PDF p. 161](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=161)        |
| [FD-6870](../data/components/shimano-fd-6870.json)             |     16T | [2025, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130)        |
| [FD-7703](../data/components/shimano-fd-7703.json)             |     23T | [2005, PDF p. 100](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=100)                      |
| [FD-7800](../data/components/shimano-fd-7800.json)             |     16T | [2008, PDF p. 99](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=99)                        |
| [FD-7803](../data/components/shimano-fd-7803.json)             |     22T | [2008, PDF p. 99](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=99)                        |
| [FD-7900](../data/components/shimano-fd-7900.json)             |     16T | [2011, PDF p. 79](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=79)                        |
| [FD-9000](../data/components/shimano-fd-9000.json)             |     16T | [2025, PDF p. 160](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=160)        |
| [FD-9070](../data/components/shimano-fd-9070.json)             |     16T | [2014, PDF p. 193](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=193)        |
| [FD-A050](../data/components/shimano-fd-a050.json)             |     16T | [2017, PDF p. 169](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=169)        |
| [FD-A070](../data/components/shimano-fd-a070.json)             |     16T | [2013, PDF p. 129](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=129) |
| [FD-M2000](../data/components/shimano-fd-m2000.json)           |     18T | [2025, PDF p. 222](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=222)        |
| [FD-M3000](../data/components/shimano-fd-m3000.json)           |     18T | [2025, PDF p. 222](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=222)        |
| [FD-M310](../data/components/shimano-fd-m310.json)             |     20T | [2025, PDF p. 224](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=224)        |
| [FD-M3100](../data/components/shimano-fd-m3100.json)           |     18T | [2025, PDF p. 221](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=221)        |
| [FD-M330](../data/components/shimano-fd-m330.json)             |     20T | [2010, PDF p. 13](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=13)                        |
| [FD-M360](../data/components/shimano-fd-m360.json)             |     20T | [2014, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=38)          |
| [FD-M370](../data/components/shimano-fd-m370.json)             |     22T | [2025, PDF p. 223](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=223)        |
| [FD-M390](../data/components/shimano-fd-m390.json)             |     22T | [2014, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=38)          |
| [FD-M4000](../data/components/shimano-fd-m4000.json)           |     18T | [2017, PDF p. 50](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=50)          |
| [FD-M410](../data/components/shimano-fd-m410.json)             |     20T | [2006, PDF p. 12](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=12)                        |
| [FD-M4100-D](../data/components/shimano-fd-m4100-d.json)       |     10T | [2025, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=38)          |
| [FD-M430](../data/components/shimano-fd-m430.json)             |     22T | [2013, PDF p. 21](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=21)   |
| [FD-M510](../data/components/shimano-fd-m510.json)             |     22T | [2006, PDF p. 12](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=12)                        |
| [FD-M5100-D](../data/components/shimano-fd-m5100-d.json)       |     10T | [2025, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=38)          |
| [FD-M511](../data/components/shimano-fd-m511.json)             |     22T | [2006, PDF p. 11](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=11)                        |
| [FD-M530](../data/components/shimano-fd-m530.json)             |     22T | [2009, PDF p. 12](https://productinfo.shimano.com/pdfs/product/archive/2009_SPECIFICATION.pdf#page=12)                        |
| [FD-M570](../data/components/shimano-fd-m570.json)             |     22T | [2005, PDF p. 11](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=11)                        |
| [FD-M570-E](../data/components/shimano-fd-m570-e.json)         |     22T | [2005, PDF p. 11](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=11)                        |
| [FD-M571](../data/components/shimano-fd-m571.json)             |     22T | [2005, PDF p. 11](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=11)                        |
| [FD-M580](../data/components/shimano-fd-m580.json)             |     22T | [2005, PDF p. 10](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=10)                        |
| [FD-M590](../data/components/shimano-fd-m590.json)             |     22T | [2013, PDF p. 21](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=21)   |
| [FD-M600](../data/components/shimano-fd-m600.json)             |     22T | [2008, PDF p. 9](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=9)                          |
| [FD-M6000-D](../data/components/shimano-fd-m6000-d.json)       |     18T | [2025, PDF p. 37](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=37)          |
| [FD-M6000-E](../data/components/shimano-fd-m6000-e.json)       |     18T | [2025, PDF p. 37](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=37)          |
| [FD-M6020-D](../data/components/shimano-fd-m6020-d.json)       |     10T | [2017, PDF p. 46](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=46)          |
| [FD-M6020-E](../data/components/shimano-fd-m6020-e.json)       |     10T | [2017, PDF p. 46](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=46)          |
| [FD-M611-D](../data/components/shimano-fd-m611-d.json)         |     18T | [2025, PDF p. 40](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=40)          |
| [FD-M616-D](../data/components/shimano-fd-m616-d.json)         |     14T | [2025, PDF p. 41](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=41)          |
| [FD-M660](../data/components/shimano-fd-m660.json)             |     22T | [2025, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=36)          |
| [FD-M661](../data/components/shimano-fd-m661.json)             |     22T | [2025, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=36)          |
| [FD-M661-D](../data/components/shimano-fd-m661-d.json)         |     22T | [2017, PDF p. 44](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=44)          |
| [FD-M671-A-D](../data/components/shimano-fd-m671-a-d.json)     |     18T | [2014, PDF p. 34](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=34)          |
| [FD-M676-D](../data/components/shimano-fd-m676-d.json)         |     14T | [2014, PDF p. 35](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=35)          |
| [FD-M7000-10-D](../data/components/shimano-fd-m7000-10-d.json) |     18T | [2017, PDF p. 42](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=42)          |
| [FD-M7000-10-H](../data/components/shimano-fd-m7000-10-h.json) |     18T | [2017, PDF p. 41](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=41)          |
| [FD-M7000-10-L](../data/components/shimano-fd-m7000-10-l.json) |     18T | [2017, PDF p. 41](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=41)          |
| [FD-M7005-10-D](../data/components/shimano-fd-m7005-10-d.json) |     18T | [2017, PDF p. 42](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=42)          |
| [FD-M7005-10-H](../data/components/shimano-fd-m7005-10-h.json) |     18T | [2017, PDF p. 42](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=42)          |
| [FD-M7005-10-L](../data/components/shimano-fd-m7005-10-l.json) |     18T | [2017, PDF p. 42](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=42)          |
| [FD-M7020](../data/components/shimano-fd-m7020.json)           |     10T | [2017, PDF p. 43](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=43)          |
| [FD-M7020-11-D](../data/components/shimano-fd-m7020-11-d.json) |     10T | [2017, PDF p. 43](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=43)          |
| [FD-M7020-11-L](../data/components/shimano-fd-m7020-11-l.json) |     10T | [2017, PDF p. 43](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=43)          |
| [FD-M7025-11-D](../data/components/shimano-fd-m7025-11-d.json) |     10T | [2025, PDF p. 34](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=34)          |
| [FD-M7025-11-H](../data/components/shimano-fd-m7025-11-h.json) |     10T | [2025, PDF p. 34](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=34)          |
| [FD-M7025-11-L](../data/components/shimano-fd-m7025-11-l.json) |     10T | [2025, PDF p. 34](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=34)          |
| [FD-M7100-D](../data/components/shimano-fd-m7100-d.json)       |     10T | [2025, PDF p. 34](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=34)          |
| [FD-M7100-M](../data/components/shimano-fd-m7100-m.json)       |     10T | [2025, PDF p. 34](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=34)          |
| [FD-M750](../data/components/shimano-fd-m750.json)             |     22T | [2008, PDF p. 8](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=8)                          |
| [FD-M750-E](../data/components/shimano-fd-m750-e.json)         |     22T | [2008, PDF p. 9](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=9)                          |
| [FD-M751](../data/components/shimano-fd-m751.json)             |     22T | [2008, PDF p. 8](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=8)                          |
| [FD-M760](../data/components/shimano-fd-m760.json)             |     22T | [2005, PDF p. 9](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=9)                          |
| [FD-M760-E](../data/components/shimano-fd-m760-e.json)         |     22T | [2005, PDF p. 9](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=9)                          |
| [FD-M770](../data/components/shimano-fd-m770.json)             |     22T | [2025, PDF p. 35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=35)          |
| [FD-M771](../data/components/shimano-fd-m771.json)             |     22T | [2025, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=36)          |
| [FD-M771-D](../data/components/shimano-fd-m771-d.json)         |     22T | [2025, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=36)          |
| [FD-M772A](../data/components/shimano-fd-m772a.json)           |     22T | [2025, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=36)          |
| [FD-M773](../data/components/shimano-fd-m773.json)             |     22T | [2017, PDF p. 41](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=41)          |
| [FD-M780](../data/components/shimano-fd-m780.json)             |     18T | [2013, PDF p. 13](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=13)   |
| [FD-M781-A-D](../data/components/shimano-fd-m781-a-d.json)     |     18T | [2014, PDF p. 32](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=32)          |
| [FD-M785](../data/components/shimano-fd-m785.json)             |     14T | [2025, PDF p. 35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=35)          |
| [FD-M785-E2](../data/components/shimano-fd-m785-e2.json)       |     14T | [2025, PDF p. 35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=35)          |
| [FD-M786](../data/components/shimano-fd-m786.json)             |     14T | [2025, PDF p. 35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=35)          |
| [FD-M786-D](../data/components/shimano-fd-m786-d.json)         |     14T | [2025, PDF p. 35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=35)          |
| [FD-M8000-D](../data/components/shimano-fd-m8000-d.json)       |     18T | [2017, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=38)          |
| [FD-M8000-H](../data/components/shimano-fd-m8000-h.json)       |     18T | [2017, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=38)          |
| [FD-M8000-L](../data/components/shimano-fd-m8000-l.json)       |     18T | [2017, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=38)          |
| [FD-M8020-D](../data/components/shimano-fd-m8020-d.json)       |     10T | [2017, PDF p. 39](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=39)          |
| [FD-M8020-H](../data/components/shimano-fd-m8020-h.json)       |     10T | [2017, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=38)          |
| [FD-M8020-L](../data/components/shimano-fd-m8020-l.json)       |     10T | [2017, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=38)          |
| [FD-M8025-D](../data/components/shimano-fd-m8025-d.json)       |     10T | [2017, PDF p. 39](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=39)          |
| [FD-M8025-H](../data/components/shimano-fd-m8025-h.json)       |     10T | [2017, PDF p. 39](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=39)          |
| [FD-M8025-L](../data/components/shimano-fd-m8025-l.json)       |     10T | [2017, PDF p. 39](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=39)          |
| [FD-M8070](../data/components/shimano-fd-m8070.json)           |     10T | [2025, PDF p. 11](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=11)          |
| [FD-M8100-D](../data/components/shimano-fd-m8100-d.json)       |     10T | [2025, PDF p. 33](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=33)          |
| [FD-M8100-M](../data/components/shimano-fd-m8100-m.json)       |     10T | [2025, PDF p. 33](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=33)          |
| [FD-M9000-D](../data/components/shimano-fd-m9000-d.json)       |     18T | [2017, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=36)          |
| [FD-M9000-H](../data/components/shimano-fd-m9000-h.json)       |     18T | [2017, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=36)          |
| [FD-M9000-L](../data/components/shimano-fd-m9000-l.json)       |     18T | [2017, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=36)          |
| [FD-M9020-D](../data/components/shimano-fd-m9020-d.json)       |     10T | [2017, PDF p. 37](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=37)          |
| [FD-M9020-H](../data/components/shimano-fd-m9020-h.json)       |     10T | [2017, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=36)          |
| [FD-M9020-L](../data/components/shimano-fd-m9020-l.json)       |     10T | [2017, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=36)          |
| [FD-M9025-D](../data/components/shimano-fd-m9025-d.json)       |     10T | [2017, PDF p. 37](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=37)          |
| [FD-M9025-H](../data/components/shimano-fd-m9025-h.json)       |     10T | [2017, PDF p. 37](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=37)          |
| [FD-M9025-L](../data/components/shimano-fd-m9025-l.json)       |     10T | [2017, PDF p. 37](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=37)          |
| [FD-M9050](../data/components/shimano-fd-m9050.json)           |     18T | [2017, PDF p. 227](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=227)        |
| [FD-M9100-D](../data/components/shimano-fd-m9100-d.json)       |     10T | [2025, PDF p. 33](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=33)          |
| [FD-M9100-M](../data/components/shimano-fd-m9100-m.json)       |     10T | [2025, PDF p. 33](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=33)          |
| [FD-M960](../data/components/shimano-fd-m960.json)             |     22T | [2006, PDF p. 8](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=8)                          |
| [FD-M961](../data/components/shimano-fd-m961.json)             |     22T | [2006, PDF p. 8](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=8)                          |
| [FD-M970](../data/components/shimano-fd-m970.json)             |     22T | [2010, PDF p. 7](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=7)                          |
| [FD-M980](../data/components/shimano-fd-m980.json)             |     18T | [2014, PDF p. 30](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=30)          |
| [FD-M981-D](../data/components/shimano-fd-m981-d.json)         |     18T | [2014, PDF p. 30](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=30)          |
| [FD-M986-D](../data/components/shimano-fd-m986-d.json)         |     14T | [2014, PDF p. 31](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=31)          |
| [FD-R2000-F](../data/components/shimano-fd-r2000-f.json)       |     16T | [2025, PDF p. 164](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=164)        |
| [FD-R3000-F](../data/components/shimano-fd-r3000-f.json)       |     16T | [2025, PDF p. 163](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=163)        |
| [FD-R4000-F](../data/components/shimano-fd-r4000-f.json)       |     16T | [2025, PDF p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162)        |
| [FD-R7000-F](../data/components/shimano-fd-r7000-f.json)       |     16T | [2025, PDF p. 161](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=161)        |
| [FD-R7100-F](../data/components/shimano-fd-r7100-f.json)       |     16T | [2025, PDF p. 161](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=161)        |
| [FD-R7150](../data/components/shimano-fd-r7150.json)           |     16T | [2025, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130)        |
| [FD-R8000-F](../data/components/shimano-fd-r8000-f.json)       |     16T | [2025, PDF p. 160](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=160)        |
| [FD-R8050](../data/components/shimano-fd-r8050.json)           |     16T | [2017, PDF p. 237](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=237)        |
| [FD-R8150](../data/components/shimano-fd-r8150.json)           |     16T | [2025, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130)        |
| [FD-R9100](../data/components/shimano-fd-r9100.json)           |     16T | [2025, PDF p. 160](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=160)        |
| [FD-R9150](../data/components/shimano-fd-r9150.json)           |     16T | [2025, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130)        |
| [FD-R9250](../data/components/shimano-fd-r9250.json)           |     16T | [2025, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130)        |
| [FD-RX400-F](../data/components/shimano-fd-rx400-f.json)       |     16T | [2025, PDF p. 114](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=114)        |
| [FD-RX810-F](../data/components/shimano-fd-rx810-f.json)       |     17T | [2025, PDF p. 114](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=114)        |
| [FD-RX815](../data/components/shimano-fd-rx815.json)           |     17T | [2025, PDF p. 103](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=103)        |
| [FD-RX815-F](../data/components/shimano-fd-rx815-f.json)       |     17T | [2025, PDF p. 103](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=103)        |
| [FD-RX820](../data/components/shimano-fd-rx820.json)           |     17T | [2025, PDF p. 114](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=114)        |
| [FD-RX825](../data/components/shimano-fd-rx825.json)           |     17T | [2025, PDF p. 103](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=103)        |
| [FD-U6030-F](../data/components/shimano-fd-u6030-f.json)       |     16T | [2025, PDF p. 219](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=219)        |

The [vintage dealer-table follow-up](shimano-vintage-front-capacities.md) fills eight more front-capacity gaps: six profile-specific references and two unconditional limits. It also adds the FC-MC31-CH reference weight.

## Remaining gaps

The 11 unresolved Shimano models retain `null`; their existing records and source references remain available.

`E-304`, `FD-A250`, `FD-A416`, `FD-A451`, `FD-AT20`, `FD-CT10-C`, `FD-CT50`, `FD-M730`, `FD-M732`, `FD-MT60`, `FD-MT62`.
