# Missing groupsets — 26 December 2026

The [30 December SX 5 / SX 4 follow-up](sram-sx4-sx5-mtb-ranges.md) adds both missing historical SRAM MTB ranges with seven component configurations and four qualified weights. The reference year follows the manufacturer's February 2005 publication date, rather than the manual's 2006 marketing-model-year title. Later X5/X4 identities and all earlier catalogue data are preserved.

The [29 December nine-speed SRAM follow-up](sram-nine-speed-mtb.md) adds X0, X9, X7 and X5 with 16 component references and all four required limits for nine cage-specific rear derailleurs. The [Campagnolo tandem follow-up](campagnolo-tandem-1991.md) also adds both documented seven-speed tandem groups. Their dated reference editions, unresolved weights and remaining inventory gaps are explicit.

The [29 December Record OR/Icarus follow-up](campagnolo-record-or-icarus.md) adds two eight-speed MTB ranges from the original brochure printed in November 1991, with 35 complete-model references and eight shared records. The two range inventories contain 22 and 21 listed models; weights remain unknown and source ambiguities are documented.

The [27 December Campagnolo MTB follow-up](campagnolo-mtb-1991.md) adds Olympus, Centaur MTB and Euclid from the original January 1991 English catalogue, with ten component records. It also identifies later Record OR/Icarus and two period tandem groups as further review leads. Reference years and unresolved numerical assembly identities are documented explicitly.

The [27 December X9/X7/X5 follow-up](sram-x9-x7-x5.md) closes three further ten-speed SRAM gaps with 17 new component records and five manufacturer-listed weights. X7's starter inventory covers the three assemblies verified in the manufacturer service catalogue; its other component memberships still need review.

The [Shimano range follow-up](shimano-wireless-mtb-grx-ranges.md) closes the six modern Shimano gaps below with sourced inventories, 34 new components and 21 qualified weights. The [flat-bar/gravel follow-up](flatbar-cues-essa-and-ekar-ranges.md) adds CUES U8000/U6000/U4000, ESSA U2000, Ekar and Ekar GT. The [SRAM pre-Eagle follow-up](sram-pre-eagle-mtb.md) adds XX1, X01, X1, GX and NX eleven-speed plus EX1 eight-speed, with 32 new components and 19 weights. The [XX/X0/X01 DH review](sram-xx-x0-and-x01-dh.md) adds three further generations, 19 components and 13 weights. The original audit below preserves its baseline inventory and source boundaries; entries described as missing refer to that baseline unless a follow-up is noted.

Compared with the curated data at commit `1eafd68adfcad486ea8a0ca6d26cdec12fe0d770`: **319 groupsets, 2,969 components and seven manufacturers**. This is a review of the publications and manufacturer listings below, rather than a claim to have checked every historical groupset. A missing range is different from an existing range with missing components.

| Manufacturer | Existing groupsets | Main gaps found                                                                      |
| ------------ | -----------------: | ------------------------------------------------------------------------------------ |
| Shimano      |                160 | Three newer Di2 MTB generations and three GRX ranges/generations                     |
| Campagnolo   |                 61 | Ekar, Ekar GT, older MTB ranges, early Xenon and Record Pista                        |
| SRAM         |                 42 | Pre-Eagle MTB ranges and X01 DH                                                      |
| L-TWOO       |                 25 | eR7, ETX, AX13, GRT13 and GR5                                                        |
| SENSAH       |                  6 | QUANTUM and CRX-PRO; complete component inventories still need review                |
| microSHIFT   |                 22 | No additional named family established by the reviewed 2026 contents page            |
| WHEELTOP     |                  3 | No additional named shifting family established by the reviewed 2026 catalogue index |

No catalogue records, fields or categories are added by this audit. New records still need a sourced reference year, classification, model identity and component memberships. Publication availability is not automatically the first launch year, and general compatibility does not establish membership.

## First priority: Shimano MTB and gravel

The original [2025–2026 Shimano line-up chart, version 3.3, updated 15 April 2026](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf) lists these systems. None has a matching groupset record in the reviewed inventory.

| Missing range or generation          | Category |                                                                                                  PDF page | Explicit component leads                                                       |
| ------------------------------------ | -------- | --------------------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------ |
| XTR M9200 Di2                        | MTB      |      [5](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=5) | SW-M9250 controls, RD-M9250, FC-M9200 / FC-M9220, CS-M9200-12                  |
| Deore XT M8200 Di2                   | MTB      |      [9](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=9) | M8200 range chart and its documented controls, derailleur, cranks and brakes   |
| Deore M6200 Di2                      | MTB      |    [23](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=23) | SW-M6250 controls and explicitly listed shared FC-M6100 / M6120 / M6130 cranks |
| GRX RX610 mechanical                 | Gravel   | [34–35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=34) | ST-RX610 controls and FC-RX610-1 / FC-RX610-2 cranks; 1× and 2× options        |
| GRX RX717 Di2                        | Gravel   |    [33](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=33) | RD-RX717-SGS and the chart's 1×12-speed configuration                          |
| GRX RX827 wireless 1× Di2 generation | Gravel   |    [30](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=30) | RD-RX827-SGS, RX825 controls and explicitly listed shared parts                |

The RX827 chart is headed **RX820/RX825 1×12-speed, Di2**; RX827 identifies its distinct wireless rear-derailleur generation, not a claim that every component carries that code. Existing [RX825](../data/groupsets/shimano-grx-di2-rx825.json) and [RX820](../data/groupsets/shimano-grx-rx820.json) generation notes already distinguish this later system. Existing [FC-M8200](../data/components/shimano-fc-m8200.json) belongs to the documented mechanical M8100 option chart; its presence does not mean that the M8200 Di2 groupset has been catalogued.

Do not add the RX810 Limited Edition as a separate groupset solely for its finish. The reviewed chart's shared components should gain sourced memberships rather than duplicate component identities.

## Campagnolo gravel and historical ranges

**Ekar 1×13** and **Ekar GT 1×13** are both missing. The original [2022 Campagnolo catalogue](https://www.campagnolo.com/on/demandware.static/-/Library-Sites-campagnoloLibrary/default/dw12beb808/pdf/035_2482_Campagnolo-catalogue-6-2022-ENG.pdf#page=5), PDF pages 5–10 and the table on page 80, identifies Ekar's controls, rear derailleur, crankset, bottom bracket, cassettes, chain and brakes. The current [manufacturer Ekar GT groupset page](https://www.campagnolo.com/gb-en/ekar-gt-groupset/), retrieved on 26 December, independently establishes the GT range. These are gravel additions, not memberships of a road Record groupset.

The [original 1991 Campagnolo catalogue preserved by Bike Catalogs](https://www.bikecatalogs.com/download/2341) was retrieved and its following pages visually reviewed on 26 December:

| Missing range                        | Category | PDF page | Boundary to preserve                                                                                                |
| ------------------------------------ | -------- | -------: | ------------------------------------------------------------------------------------------------------------------- |
| Earlier Xenon seven-speed generation | Road     |        2 | Existing Xenon nine- and ten-speed records do not represent this generation                                         |
| Record Pista                         | Track    |        7 | The publication also identifies Keirin/NJS equipment; retain real hardware distinctions within the documented range |
| Olympus                              | MTB      |        9 | Separate named range                                                                                                |
| Centaur MTB                          | MTB      |       10 | Distinct from the existing Centaur road groupsets                                                                   |
| Euclid                               | MTB      |       11 | Separate named range                                                                                                |

Page 8 also establishes **Themis**, explicitly described as a touring/city/hybrid range. The [Xenon/Pista/Themis follow-up](campagnolo-xenon-pista-themis.md) now adds all three with populated inventories, using Road for Themis's touring/city role and Track for Pista. The [MTB follow-up](campagnolo-mtb-1991.md) provides dated family-reference inventories for the three MTB ranges under the existing catalogue contract. Earlier first introduction years and exact numerical component codes remain research gaps.

## SRAM before Eagle

Every existing SRAM MTB groupset in the reviewed inventory is an Eagle or Transmission generation. Earlier systems are missing:

- **XX1 and X01 eleven-speed**, **X1**, and **GX ten-/eleven-speed**: original [2016 SRAM catalogue](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf), PDF/printed pages 74–86 and specification tables 140–144.
- **X01 DH**: the same original catalogue, pages 78–79 and table 141; a distinct downhill system, not an Eagle cage variant.
- **XX ten-speed, pre-Eagle X0 and X5**: the same catalogue, pages 90–94 and tables 145–146.
- **X9, X7, X4 and X3**: the manufacturer-hosted [2010 SRAM Technical Manual](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf#page=40), pages 40–43, names their rear derailleurs; pages 52–59 document further controls. Complete range memberships and generation boundaries still need review.

The 2016 file is an original manufacturer publication hosted by an archive, not a claim that the archive authored its specifications. Existing Eagle records must remain separate from their earlier namesakes. The technical manual's component headings establish research leads, not complete build kits or launch years.

## L-TWOO and SENSAH

The original manufacturer navigation and product listings preserved during the [6 December L-TWOO review](wheeltop-ltwoo.md#l-twoo) establish these missing ranges. They were compared with the current inventory on 26 December; this is not a claim that the dynamic product API was retrieved again today.

| Range | Manufacturer listing                                                | Reviewed component leads / remaining work                                                      |
| ----- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| eR7   | [Road families](https://www.ltwoo.com/en/road)                      | Named in manufacturer navigation; component inventory and dated availability still need review |
| ETX   | [ETX](https://www.ltwoo.com/en/seriesItem?series=ETX&typeId=82)     | SW-ET1203 controller and RD-ET1202 derailleur                                                  |
| AX13  | [AX13](https://www.ltwoo.com/en/seriesItem?series=AX13&typeId=82)   | SL-A1306-R control and RD-A1310-L derailleur                                                   |
| GRT13 | [GRT13](https://www.ltwoo.com/en/seriesItem?series=GRT13&typeId=82) | RD-GR1311-L-A / RD-GR1310-L-A; exact control pairing needs review                              |
| GR5   | [GR5](https://www.ltwoo.com/en/seriesItem?series=GR5&typeId=82)     | ST-GR0909 and ST-GR0905 control sides, RD-GR0910-L                                             |

The existing [SENSAH source review](sensah.md#additional-verified-research-awaiting-a-complete-inventory) already establishes two further missing named ranges from archived original manufacturer pages:

- **QUANTUM** ten-speed road controls: [original manufacturer page](https://web.archive.org/web/20240612143028/https://www.sensahsmart.com/productinfo/55986.html). A matching SENSAH rear derailleur was not established; Shimano compatibility does not supply one.
- **CRX-PRO** eleven-speed MTB: [rear derailleur](https://web.archive.org/web/20230806151240/https://www.sensahsmart.com/productinfo/57201.html) and [control](https://web.archive.org/web/20240612154700/https://www.sensahsmart.com/productinfo/57216.html). The control's documented right-hand 1× or pair reference still needs confirmation.

SENSAH's live homepage returned HTTP 503 again on 26 December. Other manufacturer-index names remain leads in the earlier review; retailer names are not treated as verified additional generations.

## Coverage boundaries and next sources

The original [microSHIFT 2026 catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), contents on PDF page 2, does not establish an additional missing named family beyond current ADVENT MX/X/ADVENT, Acolyte, Estes, MarvoLT, Mezzo, Sword/Sword Black, Centos and R-series coverage. **Super Short** needs a configuration/membership review within the existing ranges before assuming another groupset identity. This check does not establish complete component inventories.

The previously unavailable [WHEELTOP 2026 general catalogue](https://www.wheeltopgroup.com/Content/upload/pdf/2022689233/2026-WheelTop-Product-Catalogue.pdf) was successfully retrieved on 26 December. PDF pages 6–8 distinguish named EDS shifting systems from carbon cranksets, general road/MTB/gravel cranks and non-group parts. The named TX, GeX and OX systems already have groupset records. The additional component tables are useful follow-up sources; section names such as “ROAD” and “MTB” are not new groupset names. The exact mechanical code/revision memberships still need review.

Shimano's 2025–2026 chart also documents flat-bar **CUES U8000/U6000/U4000**, **U6060 automatic shifting** and further Tourney equipment beyond the current drop-bar/road records. These are additional coverage gaps, but the chart places them under **Lifestyle Active**. Review their category and family boundaries rather than treating every handlebar option as a new MTB groupset. BMX DXR and internal-gear/e-bike-only systems also need a deliberate scope decision; this audit does not introduce new categories.

The linked follow-ups now cover the modern Shimano systems, flat-bar Shimano ranges, Ekar/Ekar GT, earlier SRAM ranges, historical Campagnolo MTB and tandem groups, and SX 5/SX 4. [X4/X3](sram-x4-x3-mtb.md), [ten-speed X01 DH](sram-30-x01-dh-ten-speed.md) and [original Xenon/Record Pista/Themis](campagnolo-xenon-pista-themis.md) also have sourced inventories. Further missing-family priorities include the L-TWOO/SENSAH leads above, whose dates and complete-model references still need review. Earlier nine-speed SRAM, X7 ten-speed and historical Campagnolo inventories also need expansion. Follow the existing [catalogue contract](catalogue.md) and [weight guidelines](weights-guidelines.md); a missing weight must not block a documented component identity, and an unqualified figure must not become a canonical weight.
