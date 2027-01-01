# Chains

The [1 January 2027 weight review](chain-weight-references-2027-01.md) fills CN-HG50 at **335 g**, Force E1 CN-FRC-E1 at **244 g** and Rival E1 CN-RIV-E1 at **248 g**, all at their explicitly published **114-link** reference lengths. It preserves current memberships and distinguishes the E1 figures from older D2/D1 chains.

The [25 December 105 5500 review](shimano-105-5500-chain-headset.md) adds the missing **CN-HG72**, explicitly listed in Shimano's 2001 105 lineup at **304 g for 116 links**. Its reference length is retained without conversion to 114 links; joining-pin inclusion remains unspecified.

The [21 December Campagnolo 1999 review](campagnolo-1999-cassette-chain-weights.md#chains) adds CN-19RE and CN-09VL at 300 g and CN-11AV at 330 g, each at the manufacturer’s explicit 114-link reference length. Memberships follow the exact group tables.

Reviewed on **7 December 2026**. `chain` is an additive component type with the UI label **Chains**, ordered after cassettes in the [type schema](../data/schemas/component-type.schema.json). Groupset navigation, catalogue and comparison filters, static pages, search and the generated v1 API/OpenAPI specification use that shared taxonomy. Existing component IDs, types and API paths are preserved.

## Weight reference

Known chain weights require positive integer `specifications.link_count` and `rear_speeds`. The link count identifies the weighed reference, not every supplied length. Unknown weights remain null; unknown link counts and speeds may be omitted or null. Descriptions retain the actual model, reference length, speeds and any established connector inclusion. Do not scale weights or infer the weight of a joining link. See the [weight guidelines](weights-guidelines.md#chains).

## Initial records and sources

Nine chains cover twelve existing Shimano and SRAM groupsets. These are sourced starter inventories; other groupsets and manufacturers still need chain records. A missing entry does not establish that a chain was never offered. Compatibility alone is not evidence of groupset membership, and cross-manufacturer compatibility is not stored as membership.

| Model          | Speeds | Weight at 114 links | Documented groupsets          |
| -------------- | -----: | ------------------: | ----------------------------- |
| CN-M9100       |     12 |               242 g | XTR M9100                     |
| CN-M8100       |     12 |               252 g | Deore XT M8100                |
| CN-M7100       |     12 |               252 g | SLX M7100                     |
| CN-M6100       |     12 |               252 g | Deore M6100                   |
| CN-HG901-11    |     11 |               247 g | Dura-Ace R9100, XTR M9000     |
| CN-HG701-11    |     11 |               257 g | Ultegra R8000, Deore XT M8000 |
| CN-HG601-11    |     11 |               257 g | 105 R7000, Deore M5100        |
| CN-EAGL-XX1-A1 |     12 |               239 g | SRAM XX1 Eagle                |
| CN-EAGL-GX-A1  |     12 |               244 g | SRAM GX Eagle                 |

Shimano's [2025–2026 specifications v3.5, dated 15 April 2026, PDF page 277 / printed 274](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=277) explicitly bases every listed weight on 114 links. The [2021 Original Parts catalogue, PDF page 4](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_ORIGINAL_PARTS_Catalog.pdf#page=4) associates the four twelve-speed chains with their exact series. Its blank CN-M6100 weight is not used; the newer specification table supplies 252 g.

The [2021 Trade Sales Support Manual](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf) lists the eleven-speed chains in their groupset lineups: PDF page 29 for XTR M9000-series and Deore XT M8000-series Di2, page 34 for Deore M5100, page 129 for Dura-Ace R9100, page 138 for Ultegra R8000 and page 142 for 105 R7000. These memberships share one record for each chain rather than duplicating it by discipline or shifting system.

The official SRAM [XX1 Eagle](https://www.sram.com/en/sram/models/cn-eagl-xx1-a1) and [GX Eagle](https://www.sram.com/en/sram/models/cn-eagl-gx-a1) specifications distinguish **114-link weight references** from **126-link supplied lengths**. The weights and descriptions retain that distinction. Neither SRAM's weight rows nor the cited Shimano weight table explicitly establish whether the joining link is included; that inclusion stays unspecified.

## 11 December Shimano coverage follow-up

Six missing Shimano chain models are added using the existing chain record format. That batch brought the catalogue to **15 chain records**, including **13 Shimano models**. No field, type, schema, application or API contract is introduced or changed. All six references use **114 links**; all previous component records are unchanged.

| Model                                              | Speeds | Manufacturer reference weight | Documented groupsets              |
| -------------------------------------------------- | -----: | ----------------------------: | --------------------------------- |
| [CN-6701](../data/components/shimano-cn-6701.json) |     10 |                         267 g | Ultegra 6700, double              |
| [CN-6600](../data/components/shimano-cn-6600.json) |     10 |                         273 g | Ultegra 6600; Ultegra 6700 triple |
| [CN-HG93](../data/components/shimano-cn-hg93.json) |      9 |                         299 g | Deore XT M770; Saint M800         |
| [CN-HG53](../data/components/shimano-cn-hg53.json) |      9 |                         299 g | Sora 3400; Deore M530             |
| [CN-HG95](../data/components/shimano-cn-hg95.json) |     10 |                         273 g | Saint M820; Zee M640              |
| [CN-HG54](../data/components/shimano-cn-hg54.json) |     10 |                         273 g | Deore M4100                       |

The shared [2025–2026 manufacturer specification table, PDF p. 277 / printed p. 274](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=277) supplies every weight and explicitly labels the reference **114 links**. The model columns and weight row were visually checked. It identifies CN-6701 as the double ten-speed reference and CN-6600 as the triple ten-speed reference. Joining-link inclusion is unspecified; no connector mass is assumed or subtracted.

Membership is sourced separately from exact manufacturer component pages and lineups:

- [2008 trade manual, PDF p. 69](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=69): Saint M800/M805/M806 and CN-HG93; [p. 73](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=73): Deore XT M770 and CN-HG93.
- The same [2008 manual, p. 87](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=87) lists CN-HG53 and CN-HG73 separately with Deore M530; [p. 143](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=143) lists CN-HG53 with Sora 3400. CN-HG73 is not treated as the same model.
- The [2008 Ultegra page, p. 135](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=135), identifies CN-6600 in the 6600/6603 offering. The [2012 Ultegra page, p. 135](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=135), explicitly assigns CN-6701 to FC-6700/6750 doubles and CN-6600 to FC-6703 triples.
- [2021 trade manual, p. 34](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=34): CN-HG54 with the Deore ten-speed M4100 offering; [p. 45](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=45): CN-HG95 with Saint M820; [p. 49](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=49): CN-HG95 with Zee M640.

These are ten manufacturer-documented memberships across nine existing groupsets. Compatibility charts alone are not used as membership evidence. Shared chains retain one identity across their documented groupsets.

The weight descriptions distinguish the selected modern reference from historical cataloguing. CN-HG93's 2025–2026 reference has SIL-TEC pin-link plates; its 2008 membership does not establish that every period version had that finish or mass. The 2008 CN-6600 figure is **280 g at 116 links**, while the selected newer reference is **273 g at 114 links**. These are different length references, not a conflict for an identical configuration; no proportional conversion is performed. The 2012 CN-6701 figure is explicitly **267 g at 114 links**, corroborating the selected reference.

A field audit checks that every new record uses exactly the same top-level keys and two specification keys as the existing CN-HG601-11 record. Existing records and all schemas remain unchanged. Catalogue validation, the catalogue/API tests, generated pages, source-qualified comparisons, desktop/mobile chain browsing and the production read-only suite verify delivery. Modification dates and sitemap entries remain Git-derived; deployment remains manual.

## 11 December legacy and entry-level chain follow-up

Seven more missing Shimano chains brought coverage to **22 chain records**, including **20 Shimano models**. They supply twelve manufacturer-documented memberships across nine existing groupsets. All new records reuse exactly the existing chain keys and the existing `rear_speeds` / `link_count` specification keys; previous records, schemas, types, application code and API contracts are unchanged.

| Model                                              | Published speed rating | Weight | Reference links | Documented groupsets                 |
| -------------------------------------------------- | ---------------------- | -----: | --------------: | ------------------------------------ |
| [CN-7701](../data/components/shimano-cn-7701.json) | 9                      |  304 g |             116 | XTR M970                             |
| [CN-7801](../data/components/shimano-cn-7801.json) | 10                     |  280 g |             116 | Dura-Ace 7800                        |
| [CN-5600](../data/components/shimano-cn-5600.json) | 10                     |  280 g |             116 | 105 5600; 105 5700 triple            |
| [CN-7901](../data/components/shimano-cn-7901.json) | 10                     |  252 g |             114 | Dura-Ace 7900                        |
| [CN-5701](../data/components/shimano-cn-5701.json) | 10                     |  267 g |             114 | 105 5700 double                      |
| [CN-HG71](../data/components/shimano-cn-hg71.json) | 8 / 7 / 6              |  324 g |             114 | Claris R2000; Altus M310; Acera M360 |
| [CN-HG40](../data/components/shimano-cn-hg40.json) | 8 / 7 / 6              |  324 g |             114 | Tourney A070; Altus M310; Acera M360 |

### Exact sources and edition choices

- The [2008 trade manual, PDF/printed p. 194](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=194) identifies CN-7701, zinc-alloy-plated pin/roller-link plates and **304 g at 116 links**. Its [XTR M970/M971/M975 lineup, p. 63](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=63) separately establishes membership.
- The same [2008 manual, p. 204](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=204) gives **280 g at 116 links** in the exact CN-7801 and CN-5600 columns. [Dura-Ace p. 123](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=123) and [105 p. 137](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=137) identify their respective 7800 and 5600 series lineups.
- The [2012 Dura-Ace page, PDF/printed p. 125](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=125) explicitly gives **CN-7901: 252 g at 114 links**, with hollow pins and perforated plates.
- The [2014 Bicycle Components USA catalogue, PDF p. 130](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2014_Bicycle_Components_usa.pdf#page=130) identifies **CN-5701: 267 g at 114 links** for FC-5700/5750 doubles and **CN-5600: 280 g at 116 links** for FC-5703 triples. The [2013 manual, PDF p. 119 / printed p. 121](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2013_Trade_Sales_Support_Manual.pdf#page=119) corroborates both. The older [2012 manual, p. 145](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=145) lists CN-5600 at **277.2 g with the same 116 links**; the newer dated **2014 280 g** figure is selected. The record retains the 2008, 2012, 2013 and 2014 figures/editions and citations. CN-5701's 267 g / 114-link figure agrees across the reviewed 2012–2014 editions.
- The [2025–2026 specifications v3.5, 15 April 2026, PDF p. 277 / printed p. 274](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=277) separately give **CN-HG71 and CN-HG40: 324 g at 114 links**, both rated **HG 8/7/6-speed**. Their existing integer `rear_speeds` field records the explicit eight-speed rating; descriptions retain the full 8/7/6 rating and do not present eight as an exclusive compatibility limit. Silver/gray plates belong to HG71; gray/brown plates belong to HG40.
- The [2021 Claris R2000 lineup, p. 153](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=153) names CN-HG71; the [Tourney A070 lineup, p. 156](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=156) names CN-HG40. The [Acera/Altus M360/M310 lineups, p. 73](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=73), explicitly list both chains for eight-speed equipment and HG40 for seven-speed equipment. These are actual model listings, not compatibility-only inferred memberships.

All numerical model columns, weight-reference lengths and membership headings were visually reviewed. No 116-link figure is scaled to 114 links. The mass rows do not specify joining-pin/link inclusion, so that inclusion remains unspecified; no connector mass is assumed. Shared models retain one canonical identity across their documented memberships.

Validation checks the unchanged field sets, all known-weight reference lengths, generated API/search records, source-qualified comparisons on desktop/mobile, the relevant browser suites and production read-only behaviour. The sitemap and all public entity dates continue to come from Git history. Deployment stays manual.

## 11 December Campagnolo chain follow-up

Four missing Campagnolo chain records add ten exact manufacturer-documented memberships across ten existing groupsets. That batch brought chain coverage to **26 records**: 20 Shimano, two SRAM and four Campagnolo. All four new records reuse the existing chain fields, including just `rear_speeds` and `link_count` in specifications. No schemas, fields, types, application code or existing component records change.

| Exact complete-assembly model                             | Speed rating | Manufacturer's printed example | Reference links | Documented groupsets                                           |
| --------------------------------------------------------- | -----------: | -----------------------------: | --------------: | -------------------------------------------------------------- |
| [CN11-RE1](../data/components/campagnolo-cn11-re1.json)   |           11 |                          227 g |             108 | Super Record 11; Super Record EPS 11; Record 11; Record EPS 11 |
| [CN9-CH1](../data/components/campagnolo-cn9-ch1.json)     |           11 |                          242 g |             108 | Chorus 11; Chorus EPS 11                                       |
| [CN11-VLX](../data/components/campagnolo-cn11-vlx.json)   |           10 |                          258 g |             108 | Veloce 10; Xenon 10                                            |
| [CN17-1114](../data/components/campagnolo-cn17-1114.json) |           11 |                          240 g |             108 | Potenza 11; Athena triple 11                                   |

### Published examples, not calculated retail-length weights

The original **2017 manufacturer product catalogue** gives a per-link rate and also prints an explicit rounded **108-link weight example** for each of these four chains:

- [Record, PDF spread 35 / printed pp. 114–115](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=35): **“2,10 × 108 links = 227 g”**. [Spread 36](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=36) repeats the reference in the Record table. The chain row identifies 5.5 mm width, Ni-PTFE finish, lightened links and hollow pins.
- [Chorus, spread 37 / printed pp. 118–119](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=37): **“2,24 × 108 links = 242 g”**, with 5.5 mm width and Ni-PTFE finish.
- [Spread 38 / printed pp. 120–121](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=38) has two distinct footnotes. The **left-hand Potenza/Campagnolo 11 table** prints **“2,22 × 108 links = 240 g”**; the **right-hand Veloce table** prints **“2,39 × 108 links = 258 g”**. Their chain widths are respectively 5.45 and 5.9 mm. The examples are not exchanged between the two chains.

These are quoted manufacturer nominal examples, not contributor measurements or calculations made by this project. The actual manufacturer-published integer totals and their 108-link basis are retained. Although the catalogue and assembly-code table also describe offered **114-link** chains, that retail length is not used as the weight reference. No per-link rate is multiplied into a new 114-link total, and no published example is scaled to another length. Connector inclusion in these example masses is unspecified.

The separately reviewed 2022 catalogue gives a Campagnolo 11 reference at **114 links** and Ekar figures at **117/118 links**. Those are different references and do not replace or rebase the four explicitly sourced 2017 108-link examples here. No Super Record twelve-speed weight is assigned to a Record eleven-speed model.

### Exact identities and memberships

The [original 2017 spare-parts catalogue, part D](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202017%20-%20Part%20D.pdf), identifies complete assemblies and their actual group membership:

| Code      | Checked PDF pages and rows                                                                                                                          |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| CN11-RE1  | 2: Super Record; 5: Super Record EPS; 8: Record; 11: Record EPS; each calls it **RECORD 11s chain**                                                 |
| CN9-CH1   | 13: Chorus; 15: Chorus EPS; each explicitly calls this code **CHORUS 11s chain**, so the digit in its code is not used to infer a nine-speed rating |
| CN11-VLX  | 21/23: Veloce black/silver; 25: Xenon; each identifies **VELOCE 10s chain**; the separately listed CN99-RE09 nine-speed chain is not merged into it |
| CN17-1114 | 17/19: Potenza black/silver; 25: Athena triple; each identifies **CAMPAGNOLO 11s chain – 114 links**                                                |

Each chain has one canonical identity shared across the documented groupsets. Group membership is not inferred from compatibility. The source copies are original English/Italian Campagnolo publications archived by a distributor and an assembly-diagram archive; they are not retailer-authored specifications. Model rows, speed labels, four chain specification rows and all four example footnotes were visually reviewed.

Matching primary technical-document links remain explicitly null for these records; the reviewed original catalogue and complete-assembly tables are accessible in their source lists. No unreviewed manufacturer manual or newly approved archive URL is introduced as a primary technical document.

Field audits require the exact existing chain key sets and no modifications to older component records. Catalogue validation/tests, generated JSON/search data, shared group filters, comparisons on desktop/mobile and the production read-only suite cover publication. Component/group dates and sitemap `lastmod` remain Git-derived. Deployment remains manual.

## 11 December SRAM road chain follow-up

Seven chain records add documented memberships to seven existing SRAM road groupsets. Five have manufacturer-listed weights with explicit **114-link references**. Two retain unknown weights because the manufacturer publication contradicts itself. That batch brought coverage to **33 chain records**: 20 Shimano, nine SRAM and four Campagnolo. Only the existing chain fields are used, with `rear_speeds` and `link_count` in specifications; existing component records and all schemas remain unchanged.

| Model designation                                   | Speeds |          Weight at 114 links | Documented groupset |
| --------------------------------------------------- | -----: | ---------------------------: | ------------------- |
| [RED 22](../data/components/sram-red-22-chain.json) |     11 |                        242 g | RED 22              |
| [PC-1170](../data/components/sram-pc-1170.json)     |     11 |                        256 g | Force 22            |
| [PC-1091R](../data/components/sram-pc-1091r.json)   |     10 |                        251 g | RED 10-speed        |
| [PC-1071](../data/components/sram-pc-1071.json)     |     10 |                        260 g | Force 10-speed      |
| [PC-1051](../data/components/sram-pc-1051.json)     |     10 |                        272 g | Rival 10-speed      |
| [PC-1130](../data/components/sram-pc-1130.json)     |     11 | Unknown: conflicting figures | Rival 22            |
| [PC-1031](../data/components/sram-pc-1031.json)     |     10 | Unknown: conflicting figures | Apex 10-speed       |

### Exact sources and edition choices

The original [2016 SRAM catalogue archived by Propartes](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf) supplies the selected weights and explicit reference lengths:

- [PDF/printed page 50](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=50): the RED 22 drivetrain has an eleven-speed **RED 22 chain**, **242 g at 114 links**. The literal manufacturer designation is retained; no unverified modern CN revision code is invented.
- [Page 51](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=51): the Force 22 table identifies **PC-1170**, eleven speeds, **256 g at 114 links**.
- [Page 146](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=146): the distinct ten-speed chain columns give **PC-1091R 251 g**, **PC-1071 260 g** and **PC-1051 272 g**, each explicitly based on **114 links**. Adjacent model columns are not interchanged.

The original **2011 SRAM Road catalogue**, preserved by Monza Imports, establishes the three legacy groupset memberships. Its [RED chapter, viewer page 17](https://issuu.com/monzaimports/docs/sram_road_11/17), lists PC-1091R at **257 g / 114 links**. Its [Rival chapter, viewer page 25](https://issuu.com/monzaimports/docs/sram_road_11/25), lists PC-1051 at **277 g / 114 links**. Both older values and editions are retained in the descriptions; the newer dated 2016 figures are selected. Viewer numbers are not asserted to be printed page numbers.

The [2011 Force chapter, viewer page 21](https://issuu.com/monzaimports/docs/sram_road_11/21), identifies **PC-1071** by heading and model row but prints **“264g (1070 / 114 links)”** in its weight row. This establishes the chain entry in the Force chapter, while the old weight's model identity remains ambiguous. The exact 2016 PC-1071 column supplies its canonical mass. The 2011 citations retain the original cached retrieval date of 14 November; the 2016 PDF was retrieved again on 11 December and matched the reviewed copy byte for byte.

### Contradictions retained as unknowns

- **PC-1130:** [2016 Rival 22, page 52](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=52), prints **270 g / 114 links**; [GX 2x11, page 143](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=143), prints **259 g / 114 links**. Both identify eleven speeds. [Page 144](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=144) adds **272 g / 114 links** while labelling it ten-speed. No documented revision/configuration explains these contradictions. The eleven-speed identity, Rival 22 membership and 114-link reference are retained; `weight_g` remains null.
- **PC-1031:** [2016 Apex, page 53](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=53), gives **277 g / 114 links**; [page 146](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=146) gives **272 g / 114 links** for the same ten-speed model. The common reference length is retained and `weight_g` remains null. Neither figure wins by page order.

Group chapters and explicit lineup tables establish membership; compatibility lists do not add further memberships. These road chains are not assigned to modern Eagle twelve-speed groups. The 2016 numerical model columns and weight-reference rows were visually checked; the 2011 evidence uses cached original publication text. No chain weight is scaled, no connector mass is assumed and PowerLock inclusion remains unspecified. Primary technical-document fields stay null; the original manufacturer publications remain in the source lists.

Field audits check the exact existing chain key sets and preservation of older component records. Catalogue validation/tests, generated API/search assets, desktop/mobile detail/filter/comparison checks and production read-only checks verify delivery. Dates and sitemap `lastmod` remain Git-derived; deployment remains manual.

## 11 December Shimano eleven-speed follow-up

Five omitted Shimano chains add **ten documented memberships across six existing groupsets**, bringing coverage to **38 chains**: 25 Shimano, nine SRAM and four Campagnolo. Each uses the existing chain record format and only `rear_speeds` / `link_count` in specifications. One existing CN-HG53 description gains an older manufacturer reference; its selected weight and all specifications remain unchanged. No fields, schemas or application code are added.

| Model                                                      | Manufacturer average at 114 links | Documented groupsets               |
| ---------------------------------------------------------- | --------------------------------: | ---------------------------------- |
| [CN-9000](../data/components/shimano-cn-9000.json)         |                             243 g | Dura-Ace 9000; Di2 9070            |
| [CN-6800](../data/components/shimano-cn-6800.json)         |                             253 g | Ultegra 6800; Di2 6870             |
| [CN-HG900-11](../data/components/shimano-cn-hg900-11.json) |                             247 g | XTR M9000; Dura-Ace 9000; Di2 9070 |
| [CN-HG700-11](../data/components/shimano-cn-hg700-11.json) |                             257 g | Ultegra 6800; Di2 6870             |
| [CN-HG600-11](../data/components/shimano-cn-hg600-11.json) |                             257 g | 105 5800                           |

### Weights and model distinctions

The [2014–2015 specifications v2.0, dated 5 December 2014, PDF p. 137 / printed p. 134](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=137) print all five exact model columns and explicitly base every weight on **114 links**. CN-9000 and CN-6800 are HG-EV eleven-speed models; HG900/700/600 are HG-X11 models. Their suffixes and differing figures are preserved: **CN-6800 is 253 g; CN-HG700-11 is 257 g**. They are not merged with each other or the later HG901/701/601 models.

The newer [2015–2016 specifications v2.4, updated 15 September 2015, PDF p. 217 / printed p. 211](https://productinfo.shimano.com/pdfs/product/archive/2015-2016_Specifications_v024_en.pdf#page=217) retain **HG900-11 at 247 g** and **HG600-11 at 257 g**, both at **114 links**; those newer references are selected for these two records. The other three old models are absent from this weight table and the reviewed 2016–2017/2017–2018 specifications. A replacement chain's mass does not override the distinct older model.

The rows identify hollow pins for CN-9000 and HG900-11, SIL-TEC on both plates for CN-9000/CN-6800/HG700-11, and SIL-TEC on the rollers as well for HG900-11. HG600-11 has SIL-TEC roller-link plates while the pin-link plate finish is unspecified. Joining-link inclusion is unspecified; no connector weight or proportional length conversion is assumed.

### Membership sources

These are explicit series lineups, separate from compatibility-only charts:

- [2013–2014 line-up v1.9, 13 December 2013](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Line-up_chart_all_v019_en.pdf): PDF pp. **40–41**, CN-9000 in Dura-Ace 9000 / Di2 9070; pp. **43–44**, CN-6800 in Ultegra 6800 / Di2 6870.
- [2014–2015 line-up v1.6, 5 September 2014](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf): PDF p. **4**, HG900-11 with the XTR M9000/M9020 lineup, and pp. **47–48**, Dura-Ace 9000 / Di2 9070; pp. **50–51**, HG700-11 with Ultegra 6800 / Di2 6870; p. **55**, HG600-11 with 105 5800.

Every new chain has one canonical record shared by its documented groupsets. Old and later catalogue offerings may both appear in a series inventory; this does not claim that every chain was offered simultaneously or with every launch configuration. Matching primary technical-document links point directly to the manufacturer's reviewed specification tables.

### CN-HG53 edition difference

The [2014–2015 MTB chain table, PDF p. 66 / printed p. 63](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=66), lists **CN-HG53 at 304 g / 114 links**, with gray pin-link and brown roller-link plates. The selected [2025–2026 specifications v3.5, 15 April 2026, PDF p. 277 / printed p. 274](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=277) give **299 g for the same 114-link reference**. The existing 299 g value remains selected under the newest-dated-publication rule; the older 304 g figure, date and citation are added to its existing description/source list. The 2014 road chain table's blank HG53 weight is not substituted for its numerical MTB entry.

Field audits compare the new records with the existing chain template and confirm that CN-HG53 changes only its existing description/source list. Build/API checks, desktop/mobile chain and comparison checks, Git-derived dates/sitemap entries and production read-only checks cover delivery. Deployment remains manual.

## 12 December SRAM Eagle and Transmission follow-up

Six missing twelve-speed chains add one documented component to each of six existing groupsets, bringing chain coverage to **47 records**. The records use exactly the existing CN-EAGL-GX-A1 template, including only `rear_speeds` and `link_count` in specifications. No fields, types, schemas, application code or older component records change.

| Manufacturer model and source                                          | Existing groupset        | Weight | Published reference                                                             |
| ---------------------------------------------------------------------- | ------------------------ | -----: | ------------------------------------------------------------------------------- |
| [CN-EAGL-X01-A1](https://www.sram.com/en/sram/models/cn-eagl-x01-a1)   | X01 Eagle                |  239 g | 114 links; PowerLock inclusion unspecified                                      |
| [CN-EAGL-NX-A1](https://www.sram.com/en/sram/models/cn-eagl-nx-a1)     | NX Eagle                 |  252 g | 114 links; PowerLock inclusion unspecified                                      |
| [CN-TTYP-XXSL-A1](https://www.sram.com/en/sram/models/cn-ttyp-xxsl-a1) | XX SL Eagle Transmission |  240 g | Manufacturer engineering estimate at 114 links; PowerLock inclusion unspecified |
| [CN-TTYP-XX-A1](https://www.sram.com/en/sram/models/cn-ttyp-xx-a1)     | XX Eagle Transmission    |  247 g | Manufacturer engineering estimate at 114 links; PowerLock inclusion unspecified |
| [CN-TTYP-X0-A1](https://www.sram.com/en/sram/models/cn-ttyp-x0-a1)     | X0 Eagle Transmission    |  256 g | Manufacturer engineering estimate at 114 links; PowerLock inclusion unspecified |
| [CN-TTYP-GX-A1](https://www.sram.com/en/sram/models/cn-ttyp-gx-a1)     | GX Eagle Transmission    |  285 g | **126 links including PowerLock**                                               |

Each original manufacturer page explicitly identifies its model ID, named Eagle or Eagle Transmission range, twelve-speed compatibility and numerical weight basis. The model name establishes the corresponding range membership; general compatibility does not add memberships to other groupsets or AXS variants. The matching manufacturer specification pages also fill the new records' existing technical-document field.

The X01/NX pages list a supplied length of **126 links**, separately from the **114-link** weight reference. The Transmission pages list **126/128-link** supply options. XX SL, XX and X0 explicitly describe their 114-link figures as **engineering estimates**; those words are retained in each weight description. They are manufacturer-published reference claims, not contributor measurements or calculations performed for this catalogue. The GX reference expressly includes its PowerLock and uses 126 links; it is not scaled to 114 links or presented as an equal-length comparison with the other five chains.

Conventional Eagle chains and Transmission T-Type Flattop chains keep separate identities. Their similarly named groups do not establish interchangeability, and no existing conventional GX/XX1 reference or dated weight is replaced. No connector mass or undocumented supply-length weight is inferred. XX SL's page also excludes E-MTB use, but no new compatibility field is introduced in this pass.

Other SRAM derailleur, shifter and cassette pages reviewed in this pass omitted weights; those records remain unchanged. Scanned Shimano road-control entries likewise did not establish additional qualified pair weights. Unknowns are not replaced with retailer figures. Sources were reviewed on 12 December 2026; that retrieval date is not asserted to be their publication date.

Field audits require exact template keys and unchanged older records. Generated pages/API/search, desktop/mobile group filtering and comparisons, Git-derived dates/sitemap entries and the production read-only build cover delivery. Deployment remains manual.

## Validation

The [12 December road and Eagle 70 follow-up](sram-road-chain-followup.md) added five chains to five existing groupsets, initially including two explicit weight references and three unknowns, bringing coverage to **52 chain records**. The [January weight review](chain-weight-references-2027-01.md) now fills the E1 chains and their reference lengths. Their road descriptions retain additional thirteen-speed approval while the scalar catalogue reference remains twelve-speed.

The [12 December Campagnolo ten-speed follow-up](campagnolo-2008-chain-follow-up.md) adds CN6-REX, CN6-CHX and CN6-VL across six existing groupsets, retaining publisher-printed 108-link nominal examples. Chain coverage after that batch is **41 records**; all existing chain field sets and schemas are preserved.

Catalogue schema and API tests reject known chain weights with missing, null, non-integer or non-positive reference counts/speeds. Browser checks cover groupset navigation, shared identities, filtering, source-qualified comparisons and reading chain pages without JavaScript on desktop and mobile. Chain pages inherit the existing Git-derived modification dates and sitemap entries, and curated API reads remain static assets. Deployment remains manual.
