# Shimano MTB BCDs and Campagnolo front-derailleur follow-up

Reviewed on **29 November 2026**. This batch fills **seven numerical BCD references**, adds the Centaur braze-on front-derailleur's **103 g** manufacturer reference and supplies three Athena EPS configuration fields. Existing identities, memberships, primary technical documents and crankset weights are preserved.

## Shimano MTB cranksets

| Record                                                   | Outer/middle BCD | Inner BCD | Manufacturer source                                                                                                                                                                              |
| -------------------------------------------------------- | ---------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [FC-M950](../data/components/shimano-fc-m950.json)       |           112 mm |     68 mm | [SI-F360E](https://si.shimano.com/en/pdfs/si/F360E/SI-F360E-000-00-ENG.pdf), exact FC-M950 IG column                                                                                             |
| [FC-M440](../data/components/shimano-fc-m440.json)       |           104 mm |     64 mm | [EV-FC-M440-1958B](https://si.shimano.com/en/pdfs/ev/FC-M440-1958/EV-FC-M440-1958B.pdf), explicit diameter note                                                                                  |
| [FC-M445](../data/components/shimano-fc-m445.json)       |           104 mm |     64 mm | [EV-FC-M445-2232](https://si.shimano.com/en/pdfs/ev/FC-M445-2232/EV-FC-M445-2232.pdf), explicit diameter note                                                                                    |
| [FC-M480](../data/components/shimano-fc-m480.json)       |           104 mm |     64 mm | [EV-FC-M480-S-1956A](https://si.shimano.com/en/pdfs/ev/FC-M480-S-1956/EV-FC-M480-S-1956A.pdf), silver assembly's explicit diameter note                                                          |
| [FC-M510-O](../data/components/shimano-fc-m510-o.json)   |           104 mm |     64 mm | [SI-F740I](https://si.shimano.com/en/pdfs/si/F740I/SI-F740I-000-ENG.pdf), FC-M510 (OCTALINK) column                                                                                              |
| [FC-M510-KO](../data/components/shimano-fc-m510-ko.json) |           104 mm |     64 mm | Same FC-M510 OCTALINK table and its explicit FC-M510-KO / BB-ES51-K chaincase combination                                                                                                        |
| [FC-M510-K](../data/components/shimano-fc-m510-k.json)   |           104 mm |     64 mm | [2001 STI manual, PDF p. 136 / printed p. 142](https://na.s-tec.shimano.com/s3_assets/filelibrary/STI/1993-2012_STI/2001_Shimano_STI.pdf#page=136), SI-F740C exact square-taper FC-M510-K column |

SI-F360E distinguishes the FC-M950 **112/68 mm IG** chainrings from the different **110/74 mm FC-M950-HG** configuration. The HG dimensions are not copied to the unsuffixed IG record. The manufacturer document was inspected visually because its scanned table is not reliably extracted as text.

FC-M510-K retains its existing square-taper configuration, confirmed by the BB-UN40-K table on the same 2001 page. The separate OCTALINK records retain their splined configurations. These sources establish chainring mounting dimensions, not a compliant weighed crank length/ring combination or a bottom-bracket deduction. All seven crank weights remain null. Matching BCD alone does not establish interchangeability.

## Campagnolo Centaur weight

[FD18-CEB2B](../data/components/campagnolo-fd18-ceb2b.json) now records **103 g** for the complete eleven-speed braze-on front derailleur. The [current manufacturer product page](https://www.campagnolo.com/us-en/centaur-front-derailleur/CFDCENTAURBLACK11S.html) was retrieved directly and explicitly lists **103 gr.** The existing braze-on identity and primary technical-document link are retained.

## Athena EPS limits and remaining weight gap

The original [Campagnolo 2013 Product Catalogue, PDF p. 125 / printed p. 200](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2013_Campagnolo%20product%20catalogue.pdf#page=125) identifies the Athena EPS eleven-speed front derailleur as a double with **16T capacity** and a **55T maximum chainring**. These fields are added to [FD13-AT2BEPS](../data/components/campagnolo-fd13-at2beps.json). The existing manufacturer 2014 EPS configuration chart supplies the exact assembly code, independently of the product-family table.

Its 149 g row lists clamp-kit options in 32 and 35 mm without identifying the weighed kit inclusion. The braze-on record keeps an unknown weight; no clamp weight or diameter is guessed. This review uses the original manufacturer table preserved by its distributor, not distributor commentary. It does not expand the technical-document archive exceptions or substitute a later electronic model.
