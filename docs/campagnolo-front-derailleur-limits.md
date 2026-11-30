# Campagnolo front-derailleur limits and Shimano specification follow-up

Reviewed on **1 December 2026**. This pass adds **68 specification values across 28 existing records**, including **23 Campagnolo maximum front chainring differences** and the requested **FD-7900 front/rear speed counts** plus **FD-3400 gearing and mounting options**. Campagnolo front-derailleur coverage is now **23 sourced canonical limits and 17 unresolved records**, out of 40.

Original manufacturer specification pages were checked by group, mount, STD/S2/EPS variant and publication edition. Existing IDs, memberships, primary technical documents, weights and weight configurations are preserved. Existing capacity fields remain in the public API alongside the canonical maximum; no field is renamed or removed. No capacity is calculated from supplied crankset rings.

## 2017 doubles

The following original 2017 product-catalogue rows explicitly give **16T capacity**. They match the existing assembly identities documented in the spare-parts sources already attached to each record. Where the row explicitly says double, the missing front-speed count is also filled with **2**. Chorus EPS retains its existing speed metadata: its row says “all chainring combinations”, so no new front-speed count is assigned from that wording.

| Existing records | Selected manufacturer table |
| --- | --- |
| [FD15-SR2B](../data/components/campagnolo-fd15-sr2b.json), [FD15-SR2BS2](../data/components/campagnolo-fd15-sr2bs2.json), [FD15-SR2BEPS](../data/components/campagnolo-fd15-sr2beps.json) | [2017 product catalogue, PDF p. 35 / printed pp. 114–115](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=35): separate mechanical STD, S2 and EPS rows |
| [FD15-RE2B](../data/components/campagnolo-fd15-re2b.json), [FD15-RE2BS2](../data/components/campagnolo-fd15-re2bs2.json), [FD15-RE2BEPS](../data/components/campagnolo-fd15-re2beps.json) | [2017 product catalogue, PDF p. 36 / printed pp. 116–117](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=36): separate Record mechanical, S2 and EPS rows |
| [FD15-CH2B](../data/components/campagnolo-fd15-ch2b.json), [FD15-CH2BS2](../data/components/campagnolo-fd15-ch2bs2.json), [FD15-CH2BEPS](../data/components/campagnolo-fd15-ch2beps.json) | [2017 product catalogue, PDF p. 37 / printed pp. 118–119](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=37): separate Chorus mechanical, S2 and EPS rows |
| [FD11-VLB2B](../data/components/campagnolo-fd11-vlb2b.json), [FD11-VLB2C2](../data/components/campagnolo-fd11-vlb2c2.json), [FD11-VLB2C5](../data/components/campagnolo-fd11-vlb2c5.json) | [2017 product catalogue, PDF p. 38 / printed p. 121](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=38): Veloce STD/CT braze-on and 32/35 mm clamp options share 16T capacity |
| [FD17-POB2B](../data/components/campagnolo-fd17-pob2b.json) | Same [2017 PDF p. 38 / printed p. 120](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=38): Potenza double, 16T capacity and 34T minimum chainring |

These are publication-specific references. They do not assert undocumented revisions or replace existing model identities with a current family. The Veloce mount options do not establish which configuration underlies the unqualified 98 g figure; its three records keep null weights.

## Earlier doubles and triples

| Existing record | Maximum difference | Other additions | Original manufacturer source |
| --- | ---: | --- | --- |
| [FD-31SRE](../data/components/campagnolo-fd-31sre.json) | 15T | Existing double configuration retained | 1997 Technical Specifications V2, PDF p. 15 / printed p. 13 |
| [FD-21SCH](../data/components/campagnolo-fd-21sch.json) | 15T | Existing double configuration retained | Same exact-model braze-on double table |
| [FD-31SVL](../data/components/campagnolo-fd-31svl.json) | 15T | Existing double configuration retained | Same exact-model braze-on double table |
| [FD-11SRA3](../data/components/campagnolo-fd-11sra3.json) | 22T | Existing triple configuration retained | 1997 Technical Specifications V2, PDF p. 17 / printed p. 15 |
| [FD7-CO3B](../data/components/campagnolo-fd7-co3b.json) | 22T | Triple; 53T maximum and 30T minimum chainring | [2008 product catalogue, PDF p. 23 / printed p. 60](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2008_Campagnolo%20product%20catalogue.pdf#page=23) |
| [FD11-AT2B](../data/components/campagnolo-fd11-at2b.json) | 16T | Double; 55T maximum and 34T minimum chainring | [2013 product catalogue, PDF p. 133 / printed p. 208](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2013_Campagnolo%20product%20catalogue.pdf#page=133) |
| [FD13-AT2BEPS](../data/components/campagnolo-fd13-at2beps.json) | 16T | 34T minimum chainring; existing double and 55T maximum retained | [2013 product catalogue, PDF p. 125 / printed p. 200](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2013_Campagnolo%20product%20catalogue.pdf#page=125) |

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

The same page prints **16T capacity** beside triple cranksets including 50/39/30T and 52/39/30T options. That is internally inconsistent. Their canonical maxima stay null with an explicit source note; neither 20T nor 22T is calculated as a replacement. Another manufacturer specification is needed to resolve the capacity. The 101 g figures do not identify a weighed mount and remain withheld.

## Shimano FD-7900

The exact FD-7900-F column in the [2011 Shimano handbook, PDF/printed p. 79](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=79) identifies **double front chainrings and ten rear speeds**. [FD-7900](../data/components/shimano-fd-7900.json) now records `front_speeds: 2` and `rear_speeds: 10`, plus the same table's **43.5 mm chainline** and **56T maximum chainring**. Its existing braze-on mount, 16T maximum front difference and 67 g weight remain unchanged.

## Shimano FD-3400

The exact FD-3400-B/F columns in the [2011 Shimano handbook, PDF/printed p. 84](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=84) identify **double front chainrings, nine rear speeds**, **clamp and braze-on mounts**, a **43.5 mm chainline** and a **53T maximum chainring**. [FD-3400](../data/components/shimano-fd-3400.json) gains the missing front-speed count, both available mount types and the **28.6/31.8/34.9 mm** clamp options, retaining the manufacturer's multi-clamp-band footnote for 28.6 mm. No single mount is selected for a record that covers both B and F versions.

Its weight stays null: the [2008 TSS, PDF p. 201](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=201) and [2009 TSS, PDF p. 217](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=217) both leave the Sora FD-3400 weight cells blank. The weight description now records that evidence. Adjacent R440/2200 or older 3300/4400 figures are not substitutes. A mount-specific manufacturer figure or contributor measurement is still needed.

## Remaining Campagnolo limits

The 17 unresolved models retain null canonical maxima:

`0104007`, `1005/2`, `3600/NT`, `C022`, `C023`, `FD-11SMI`, `FD-41SVL`, `FD02-SR13WRL`, `FD03-RE13WRL`, `FD13-ATB3B`, `FD13-CEB3B`, `FD13-VLB3B`, `FD18-CEB2B`, `FD19-SR12BEPS`, `FD23-SR12WRL`, `FDI01SAV`, `FDSRS-2WL`.
