# Campagnolo front-derailleur limits and Shimano specification follow-up

The original **1 December 2026** review added **68 specification values across 28 existing records**, including **23 Campagnolo maximum front chainring differences** and the requested **FD-7900 front/rear speed counts** plus **FD-3400 gearing and mounting options**. The [3 December follow-up](#3-december-technical-manual-and-weight-follow-up) resolves four more capacities and fills four existing weight gaps. Subsequent reviews, including the [9 December brochure follow-up](#9-december-original-brochure-follow-up), bring Campagnolo front-derailleur coverage to **31 sourced canonical limits and nine unresolved records**, out of 40.

Original manufacturer specification pages were checked by group, mount, STD/S2/EPS variant and publication edition. Existing IDs, memberships, primary technical documents, weights and weight configurations are preserved. Existing capacity fields remain in the public API alongside the canonical maximum; no field is renamed or removed. No capacity is calculated from supplied crankset rings.

## 2017 doubles

The following original 2017 product-catalogue rows explicitly give **16T capacity**. They match the existing assembly identities documented in the spare-parts sources already attached to each record. Where the row explicitly says double, the missing front-speed count is also filled with **2**. Chorus EPS retains its existing speed metadata: its row says “all chainring combinations”, so no new front-speed count is assigned from that wording.

| Existing records                                                                                                                                                                          | Selected manufacturer table                                                                                                                                                                                                                          |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [FD15-SR2B](../data/components/campagnolo-fd15-sr2b.json), [FD15-SR2BS2](../data/components/campagnolo-fd15-sr2bs2.json), [FD15-SR2BEPS](../data/components/campagnolo-fd15-sr2beps.json) | [2017 product catalogue, PDF p. 35 / printed pp. 114–115](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=35): separate mechanical STD, S2 and EPS rows                        |
| [FD15-RE2B](../data/components/campagnolo-fd15-re2b.json), [FD15-RE2BS2](../data/components/campagnolo-fd15-re2bs2.json), [FD15-RE2BEPS](../data/components/campagnolo-fd15-re2beps.json) | [2017 product catalogue, PDF p. 36 / printed pp. 116–117](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=36): separate Record mechanical, S2 and EPS rows                     |
| [FD15-CH2B](../data/components/campagnolo-fd15-ch2b.json), [FD15-CH2BS2](../data/components/campagnolo-fd15-ch2bs2.json), [FD15-CH2BEPS](../data/components/campagnolo-fd15-ch2beps.json) | [2017 product catalogue, PDF p. 37 / printed pp. 118–119](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=37): separate Chorus mechanical, S2 and EPS rows                     |
| [FD11-VLB2B](../data/components/campagnolo-fd11-vlb2b.json), [FD11-VLB2C2](../data/components/campagnolo-fd11-vlb2c2.json), [FD11-VLB2C5](../data/components/campagnolo-fd11-vlb2c5.json) | [2017 product catalogue, PDF p. 38 / printed p. 121](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=38): Veloce STD/CT braze-on and 32/35 mm clamp options share 16T capacity |
| [FD17-POB2B](../data/components/campagnolo-fd17-pob2b.json)                                                                                                                               | Same [2017 PDF p. 38 / printed p. 120](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=38): Potenza double, 16T capacity and 34T minimum chainring                             |

These are publication-specific references. They do not assert undocumented revisions or replace existing model identities with a current family. The Veloce mount options do not establish which configuration underlies the unqualified 98 g figure; its three records keep null weights.

## Earlier doubles and triples

| Existing record                                                 | Maximum difference | Other additions                                                 | Original manufacturer source                                                                                                                                                     |
| --------------------------------------------------------------- | -----------------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [FD-31SRE](../data/components/campagnolo-fd-31sre.json)         |                15T | Existing double configuration retained                          | 1997 Technical Specifications V2, PDF p. 15 / printed p. 13                                                                                                                      |
| [FD-21SCH](../data/components/campagnolo-fd-21sch.json)         |                15T | Existing double configuration retained                          | Same exact-model braze-on double table                                                                                                                                           |
| [FD-31SVL](../data/components/campagnolo-fd-31svl.json)         |                15T | Existing double configuration retained                          | Same exact-model braze-on double table                                                                                                                                           |
| [FD-11SRA3](../data/components/campagnolo-fd-11sra3.json)       |                22T | Existing triple configuration retained                          | 1997 Technical Specifications V2, PDF p. 17 / printed p. 15                                                                                                                      |
| [FD7-CO3B](../data/components/campagnolo-fd7-co3b.json)         |                22T | Triple; 53T maximum and 30T minimum chainring                   | [2008 product catalogue, PDF p. 23 / printed p. 60](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2008_Campagnolo%20product%20catalogue.pdf#page=23)    |
| [FD11-AT2B](../data/components/campagnolo-fd11-at2b.json)       |                16T | Double; 55T maximum and 34T minimum chainring                   | [2013 product catalogue, PDF p. 133 / printed p. 208](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2013_Campagnolo%20product%20catalogue.pdf#page=133) |
| [FD13-AT2BEPS](../data/components/campagnolo-fd13-at2beps.json) |                16T | 34T minimum chainring; existing double and 55T maximum retained | [2013 product catalogue, PDF p. 125 / printed p. 200](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2013_Campagnolo%20product%20catalogue.pdf#page=125) |

The 1997 original is `1997CampagnoloTechnicalSpecificationsV2.pdf` inside the existing [Prestacycle/CampyBike archive bundle](https://mail.prestacycle.co.uk/campybike/downloads/Campagnolo_1994_1999s.zip). Its table names the exact model codes. FD-31SVL also appears in a separate triple row with different figures; the existing **double** record is not changed into that triple. The Avanti double row prints FDI11SAV, which is not silently equated to the existing FDI01SAV identity.

The 2008 Comp Triple's 22T value is explicitly printed as capacity. The separately printed largest and smallest chainrings are independent limits, not a claim that every combination of those extrema is supported. Its 98 g figure remains withheld because the braze-on/clamp reference is not selected by the table. Athena EPS likewise keeps its unknown weight and existing clamp-kit qualification.

## Twelve-speed mechanical assemblies

The manufacturer-hosted [mechanical twelve-speed front-derailleur technical manual, Rev. 01 / August 2019, PDF p. 1](https://www.campagnolo.com/on/demandware.static/-/Library-Sites-campagnoloLibrary/default/dw7613ee2f/pdf/035_2396_Technical%20manual%20-%20front%20derailleur%20for%20dual%20mechanical%20units_12s%20-%20Campagnolo_Rev01_08_19_ENG.pdf#page=1) explicitly names **Super Record, Record and Chorus** together in its specification table. All have **16T capacity** and a **55T maximum chainring**. Both fields are added to:

- [FD19-SR12B](../data/components/campagnolo-fd19-sr12b.json)
- [FD19-RE12B](../data/components/campagnolo-fd19-re12b.json)
- [FD20-CH12B](../data/components/campagnolo-fd20-ch12b.json)

These mechanical limits are not transferred to EPS or Wireless assemblies. Their existing known weights and primary product links remain unchanged.

## 2013 triple discrepancy

The [2013 product catalogue, PDF p. 137 / printed p. 212](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2013_Campagnolo%20product%20catalogue.pdf#page=137) identifies Athena 11x3, Centaur 10x3 and Veloce 10x3 front derailleurs. It supplies **three front speeds**, **52T maximum chainring** and **30T minimum chainring** for [FD13-ATB3B](../data/components/campagnolo-fd13-atb3b.json), [FD13-CEB3B](../data/components/campagnolo-fd13-ceb3b.json) and [FD13-VLB3B](../data/components/campagnolo-fd13-vlb3b.json).

The same page prints **16T capacity** beside triple cranksets including 50/39/30T and 52/39/30T options. That is internally inconsistent, so the first review kept their canonical maxima null. The [technical-manual follow-up](#3-december-technical-manual-and-weight-follow-up) now supplies an explicit **22T** reference for both ten-speed and eleven-speed Power-Torque triples. No replacement limit is calculated from crankset tooth counts. The 101 g catalogue figures still do not identify a weighed mount and remain withheld.

## Shimano FD-7900

The exact FD-7900-F column in the [2011 Shimano handbook, PDF/printed p. 79](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=79) identifies **double front chainrings and ten rear speeds**. [FD-7900](../data/components/shimano-fd-7900.json) now records `front_speeds: 2` and `rear_speeds: 10`, plus the same table's **43.5 mm chainline** and **56T maximum chainring**. Its existing braze-on mount, 16T maximum front difference and 67 g weight remain unchanged.

## Shimano FD-3400

The exact FD-3400-B/F columns in the [2011 Shimano handbook, PDF/printed p. 84](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=84) identify **double front chainrings, nine rear speeds**, **clamp and braze-on mounts**, a **43.5 mm chainline** and a **53T maximum chainring**. The original review filled [FD-3400](../data/components/shimano-fd-3400.json)'s missing front-speed count and both available mount types. Its available-clamp-diameter fields and availability note were subsequently [removed at the owner's request](front-derailleur-chainlines.md#available-clamp-diameters-removed). No single mount is selected for a record that covers both B and F versions.

Its weight stays null: the [2008 TSS, PDF p. 201](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=201) and [2009 TSS, PDF p. 217](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=217) both leave the Sora FD-3400 weight cells blank. The weight description now records that evidence. Adjacent R440/2200 or older 3300/4400 figures are not substitutes. A mount-specific manufacturer figure or contributor measurement is still needed.

## 3 December technical-manual and weight follow-up

The manufacturer **Front Derailleur 10/11×3** technical manual, **Rev. 01 / November 2013**, page 1, explicitly specifies **22T capacity and 52T maximum chainring** in both its ten-speed and eleven-speed triple rows. Its compatibility table identifies the Power-Torque triple systems, matching the Athena 11-speed and Centaur/Veloce 10-speed assemblies already identified by their original spare-parts sources.

| Existing record                                             | Capacity | Manufacturer technical manual                                                                                                                                                                                                           |
| ----------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [FD13-ATB3B](../data/components/campagnolo-fd13-atb3b.json) | 22T      | [10/11×3 manual, p. 1](https://media.campagnolo.com/seecommerce/original/C-FD-ATHENA-BLACK-11S-TM2EN#page=1)                                                                                                                            |
| [FD13-CEB3B](../data/components/campagnolo-fd13-ceb3b.json) | 22T      | Same manual's ten-speed Power-Torque triple row                                                                                                                                                                                         |
| [FD13-VLB3B](../data/components/campagnolo-fd13-vlb3b.json) | 22T      | [Manufacturer's Veloce copy of the 10/11×3 manual, p. 1](https://media.campagnolo.com/seecommerce/original/C-FD-VELOCE-BLACK-10S-TM2EN#page=1)                                                                                          |
| [FD18-CEB2B](../data/components/campagnolo-fd18-ceb2b.json) | 16T      | [Current-range eleven-speed manual, Rev. 04 / August 2017, p. 1](https://media.campagnolo.com/seecommerce/original/C-FD-CENTAUR-BLACK-11S-TM1EN#page=1): explicitly includes Centaur 11 from the 2018 range and a 55T maximum chainring |

The earlier product-catalogue citations remain attached to the triple records, with an updated note explaining the discrepancy and the selected technical-manual reference. Their weights remain unknown. Centaur's existing 103 g braze-on weight is unchanged. These limits are not transferred to unrelated EPS or Wireless systems.

Four existing records gain manufacturer-listed weights:

| Existing record                                                 | Weight and actual reference                                       | Manufacturer source                                                                                                                                                                                                                                                                                                                |
| --------------------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [FD23-SR12WRL](../data/components/campagnolo-fd23-sr12wrl.json) | 160 g; original twelve-speed Wireless braze-on front derailleur   | [Original Super Record Wireless product page](https://www.campagnolo.com/gb-en/super-record-wireless-front-derailleur/CFDSUPERRECORDWRLDB12S.html); original assembly code corroborated by the [manufacturer configuration chart, p. 1](https://media.campagnolo.com/seecommerce/original/C-CL-SUPER-RECORD-WRL-DB-12S-GC1#page=1) |
| [CS23-SR12](../data/components/campagnolo-cs23-sr12.json)       | 210 g; complete twelve-speed **10–25T** cassette, N3W body        | [Original Super Record twelve-speed Wireless sprockets page](https://www.campagnolo.com/gb-en/super-record-12-speed-wireless-sprockets/CCSSUPERRECORDWRLDB12S.html), explicitly labelled 210 g (10–25)                                                                                                                             |
| [OC12-SRG](../data/components/campagnolo-oc12-srg.json)         | 43 g; Super Record Ultra-Torque threaded cup set, **BSA / 68 mm** | [2022 catalogue, PDF spread 82 / printed pp. 162–163](https://www.campagnolo.com/on/demandware.static/-/Library-Sites-campagnoloLibrary/default/dw12beb808/pdf/035_2482_Campagnolo-catalogue-6-2022-ENG.pdf#page=82), weight-reference column explicitly selects BSA                                                               |
| [OC12-REG](../data/components/campagnolo-oc12-reg.json)         | 45 g; Record Ultra-Torque threaded cup set, **BSA / 68 mm**       | [2022 catalogue, PDF spread 85 / printed pp. 168–169](https://www.campagnolo.com/on/demandware.static/-/Library-Sites-campagnoloLibrary/default/dw12beb808/pdf/035_2482_Campagnolo-catalogue-6-2022-ENG.pdf#page=85), BSA weight reference and grade-specific OC12-SRG / OC12-REG code lookup                                      |

The Wireless front-derailleur weight page does **not** state battery inclusion. That uncertainty is explicit in the record; no battery mass is added or deducted. The configuration chart's delivery contents are not treated as evidence of the weight's battery basis. The separate Super Record S 130 g reference is unchanged. Cassette lockring inclusion follows the established convention, and the 210 g reference is not copied to another tooth range. The two cup weights are not assigned to their Italian-thread counterparts; these are Ultra-Torque cup sets, not square-taper spindle assemblies.

Source review on 3 December 2026 used live manufacturer product pages and the downloaded original 2022 catalogue, including visual checks of its weight-reference and model-code tables. The capacity manuals' complete first-page specification and compatibility tables were reviewed in indexed manufacturer PDF content; direct downloads from those media endpoints returned HTTP 503 here. The citations retain the original manufacturer URLs. No facts from unseen manual pages are adopted.

## 9 December original-brochure follow-up

The original [November 1987 Croce d’Aune brochure, scan 5](https://www.disraeligears.co.uk/site/campagnolo_-_croce_daune_november_1987_version_scan_5.html) explicitly states **“Front changer capacity = (D − C) = 18”**, with D and C identifying the two front chainrings. The [April 1989 Athena brochure, scan 5](https://www.disraeligears.co.uk/site/campagnolo_-_athena_scan_5.html) gives the same explicit **18T** front-changer capacity alongside its front-derailleur description.

The model mapping comes from the existing parts references: [Croce d’Aune scan 11](https://www.disraeligears.co.uk/site/campagnolo_-_croce_daune_november_1987_version_scan_11.html) and [Athena scan 9](https://www.disraeligears.co.uk/site/campagnolo_-_athena_scan_9.html) list **C022** as the fixed 28.5 mm clamp and **C023** as the adjustable 28–33 mm clamp. Both are already shared between those two groupsets in the catalogue.

| Existing record                                 | Existing field filled                    |
| ----------------------------------------------- | ---------------------------------------- |
| [C022](../data/components/campagnolo-c022.json) | `maximum_front_difference_teeth`: **18** |
| [C023](../data/components/campagnolo-c023.json) | `maximum_front_difference_teeth`: **18** |

The capacity is read directly from the manufacturer’s front-changer row, not calculated from chainring options. It is not copied into the independent rear-derailleur front-difference field. The brochures’ original scans were visually reviewed and their archive pages retrieved on 9 December 2026; both editions are retained as citations. Existing weights, mounts, clamp dimensions, memberships and technical-document links remain unchanged, with no fields or schema changes.

The 1982 Olympic catalogue’s printed page 9 gives different recommended adjacent-chainring differentials for touring, road racing and criterium racing. It does not establish a single unconditional limit for the older Nuovo Record and Nuovo Gran Sport records, so those maxima remain unknown.

## Remaining Campagnolo limits

The nine unresolved models retain null canonical maxima:

`0104007`, `1005/2`, `3600/NT`, `FD02-SR13WRL`, `FD03-RE13WRL`, `FD19-SR12BEPS`, `FD23-SR12WRL`, `FDI01SAV`, `FDSRS-2WL`.
