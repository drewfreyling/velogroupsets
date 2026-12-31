# SRAM caliper weights and Campagnolo crankset BCDs

Reviewed on **30 November 2026**. This batch adds **four complete caliper-pair weights** and **four crankset BCD references** to existing records. Identities, groupset memberships and primary technical documents are preserved. Crankset weights remain unknown.

## Original SRAM road brake sets

The original **SRAM Road Bicycle 2011 Catalogue**, published by distributor Monza Imports, supplies the following complete factory brake-set references:

| Record                                              | Front/rear pair | Catalogue viewer / printed page                                |
| --------------------------------------------------- | --------------: | -------------------------------------------------------------- |
| [RB-RED-A1](../data/components/sram-rb-red-a1.json) |           265 g | [17 / 21](https://issuu.com/monzaimports/docs/sram_road_11/17) |
| [RB-FRC-A1](../data/components/sram-rb-frc-a1.json) |           280 g | [21 / 25](https://issuu.com/monzaimports/docs/sram_road_11/21) |
| [RB-RIV-A1](../data/components/sram-rb-riv-a1.json) |           287 g | [25 / 29](https://issuu.com/monzaimports/docs/sram_road_11/25) |
| [RB-APX-A1](../data/components/sram-rb-apx-a1.json) |           308 g | [29 / 33](https://issuu.com/monzaimports/docs/sram_road_11/29) |

Each original page was visually inspected using the publication's page images: [RED](https://image.isu.pub/110624023228-b1a1b76f5d0f4628a2ed27836f8c1694/jpg/page_17.jpg), [Force](https://image.isu.pub/110624023228-b1a1b76f5d0f4628a2ed27836f8c1694/jpg/page_21.jpg), [Rival](https://image.isu.pub/110624023228-b1a1b76f5d0f4628a2ed27836f8c1694/jpg/page_25.jpg) and [Apex](https://image.isu.pub/110624023228-b1a1b76f5d0f4628a2ed27836f8c1694/jpg/page_29.jpg). These are manufacturer specification pages in a dealer publication, not distributor descriptions or third-party measurements. Issuu's viewer currently fails direct retrieval here; the original page images remain accessible, and their tables match the previously retrieved catalogue text.

### Pair basis and hardware

The [SRAM MY08 Technical Specifications, Rev. A, PDF p. 18 / printed p. 16](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_RoadMTB_MY08_RevA.pdf#page=18) explicitly labels the dual-pivot road-caliper mass **Weight per Set**, with **front and rear** in the row. This corroborates the RED/Rival pair basis. The exact-model [Force](https://www.sram.com/en/service/models/rb-frc-a1) and [Apex](https://www.sram.com/en/service/models/rb-apx-a1) service specifications independently say **Weight Based On: pair**. No individual caliper weight is doubled or added to fabricate a total.

The existing [2020 manufacturer parts catalogue](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf) maps **RED 2008–2011 to RB-RED-A1** on PDF p. 35 and **Force/Rival/Apex 2007–2012 to RB-FRC-A1 / RB-RIV-A1 / RB-APX-A1** on PDF p. 36. Its drawings establish the complete pad/holder and mounting assemblies. The 2011 pages specify factory SRAM/SwissStop compound pads; RED names titanium mounting/pivot hardware, while Force describes stainless-steel pivot hardware. Known weights include the standard pads and mounting bolts. The weighed mounting-nut length is not supplied and remains an explicit limitation.

The 2011 catalogue is the numerical reference edition. The older MY08 table gives 279 g for Force and two earlier Rival entries, 289/287 g; these are not averaged or substituted for the selected 2011 reference. The 265 g RED mass applies to the original dual-pivot A1 assembly, not later AeroLink B1/B2 calipers. No disc-brake system mass is used.

Each model remains one complete front/rear record, one URL and one comparison slot, with `weight_basis: "Pair"`, `includes_brake_pads: true` and `includes_mounting_bolts: true`. The source figures do not supply separate position masses.

## Campagnolo Potenza 2017

[FC17-PO040](../data/components/campagnolo-fc17-po040.json) and [FC17-PO062](../data/components/campagnolo-fc17-po062.json) now record **145 mm for the large chainring and 112 mm for the small chainring**, using `bolt_circle_diameters_mm: [145, 112]`. Their documented chainline is **43.5 mm** and the records explicitly identify doubles.

The [original Potenza 11 MY2017 Power-Torque+ technical manual, Rev. 02 / July 2017, p. 1](https://forum.customframeforum.com/uploads/short-url/6kmrTUIHmMwg8FxsUWw1gioZXfZ.pdf#page=1) explicitly names the 2017 system and lists 50/34T, 52/36T and 53/39T configurations. The original manufacturer PDF preserved by the archive was visually reviewed: text extraction omits the numerical table cells. The existing 2017 assembly-code citations identify the exact 170 mm models and their ring configurations. These are simultaneous mounting circles, not alternative spider options. A later Ultra-Torque Potenza manual is not used to infer dimensions for this Power-Torque+ revision.

## Campagnolo Power-Torque triples

| Record                                                                                      | Published BCD | Documented chainline |
| ------------------------------------------------------------------------------------------- | ------------: | -------------------: |
| [FC13-ATB0092](../data/components/campagnolo-fc13-atb0092.json), Athena 11-speed 52/39/30T  |        135 mm |              45.6 mm |
| [FC13-CEB0092](../data/components/campagnolo-fc13-ceb0092.json), Centaur 10-speed 52/39/30T |        135 mm |              45.2 mm |

The original [Power-Torque System Triple Crankset manual, Rev. 01 / February 2014, p. 1](https://www.bikecatalogs.com/download/2950#page=1) has distinct ten- and eleven-speed tables. Both state **135 mm**; neither gives a separate inner-ring diameter. Records therefore use the single sourced `bolt_circle_diameter_mm: 135` plus `bcd_reference_note` stating that the inner-ring BCD is not established by this table. The note is displayed in component details and the comparison table alongside the numerical BCD. No 74 mm value is inferred from a different generation or a secondary transcript. Both records explicitly identify three front speeds.

The inspected file is an original manufacturer technical document preserved by an archive, not the archive's own component summary. Its source metadata points to the [original archived filename at Bulgier](https://bulgier.net/pics/bike/Catalogs/Campagnolo/2014%20triple%20crankset%20Tech%20manual%20035_29.pdf), which currently returns HTTP 503 here. The citation uses the copy actually inspected. These supporting sources do not expand primary technical-document archive exceptions; the existing primary links remain unchanged. Matching BCD alone does not establish chainring interchangeability.
