# SRAM RED reference weights

Reviewed on **4 December 2026**. This pass fills two existing unknown weights from the original [SRAM 2016 catalogue, PDF/printed page 50](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=50). The manufacturer PDF is preserved by a distributor. Its native table and rendered page were reviewed. The [earlier SRAM 22 booklet, PDF/printed page 42](https://www.cykelportalen.dk/wp-content/uploads/SRAM-22-Booklet-April-2014-Web-version.pdf#page=42) prints the same two reference figures.

| Existing model                                      | Weight | Actual reference                                                                                                      |
| --------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------- |
| [FC-RED-C2](../data/components/sram-fc-red-c2.json) | 557 g  | 172.5 mm, 53/39T, BB30, non-power crankset; explicitly without the bottom bracket                                     |
| [RB-RED-B1](../data/components/sram-rb-red-b1.json) | 240 g  | Complete front/rear RED 22 AeroLink mechanical rim-brake pair, with SwissStop pads, pad holders and mounting hardware |

## Configuration and identity

The crankset weight cell explicitly selects **BB30, 172.5 mm, 53×39, BB not included**. The adjacent **609 g GXP** reference is a separate configuration; the two are not averaged or combined. The [exact FC-RED-C2 manufacturer service page](https://www.sram.com/en/service/models/fc-red-c2) identifies the eleven-speed non-power RED crankset and includes that arm/ring/spindle configuration. The existing broader spindle-interface options remain unchanged. No BCD is guessed from the chainring sizes.

The brake table explicitly gives **240 g (Pair)** for the mechanical AeroLink brakeset, separately from the hydraulic rim/disc systems. The [RB-RED-B1 manufacturer service page](https://www.sram.com/en/service/models/rb-red-b1) identifies this model as **RED 22 Mechanical Brakeset**. The existing [manufacturer 2020 spare-parts drawing, page 34](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf#page=34) explicitly names RB-RED-B1 and shows its pad/holder assemblies and frame-mounting nut hardware. The 2016 table also specifies SwissStop pad compound and the mechanical hardware. This is a complete pair reference; no individual caliper weight is calculated.

The records retain their original IDs, model numbers, memberships, primary technical documents and existing source prefixes. In particular, the current manufacturer naming does not silently move the existing brake record between groupsets. Both weights retain the **2016 manufacturer reference edition** rather than implying a new measurement or an unspecified production revision.

## Additional dealer catalogue reviewed

The [Sport Import 2018 SRAM dealer catalogue, part 1](https://www.sportimport.de/downloads/SI_Kataloge/Sport_Import_Katalog_2018-Seite303_401-SRAM-Teil1-Screen.pdf) is an official distributor publication, with a separate [2019 SRAM catalogue](https://www.sportimport.de/downloads/SI_Kataloge/2019/Sport_Import-Katalog_2019-SRAM.pdf). The complete PDFs were downloaded: 99 and 62 pages respectively. Rendered 2018 PDF pages 8, 14 and 17 were reviewed alongside the native text; fragments use PDF page numbers, not the printed page numbers that start at 303.

The 2018 catalogue corroborates the crank reference on **PDF page 14 / printed page 316**, explicitly stating 557 g for BB30, 172.5 mm, 53/39T, without the bottom bracket. Its separate silver AeroLink set is listed at **262 g** on PDF pages 8 and 17. That later dealer claim is not substituted for the selected 2016 manufacturer claim, assigned to RB-RED-B2 without an exact variant match, or used to infer a hardware difference. RB-RED-B2 remains unknown.

The 2018 Eagle figures concern the earlier 10–50T-generation assemblies. They are not copied to the catalogue's later 10–52T rear-derailleur revisions. The XX1/X01 crank entries list multiple arm lengths and spindle options without selecting them in their weight headings. Force 1's 172.5 mm / 50T entry does not select a weighed spindle interface, while the Apex and Rival entries lack other necessary weight qualifications. Those weights remain unfilled. These new dealer sources are retained as research leads; no retailer measurements or secondary weight summaries supply either canonical weight above.
