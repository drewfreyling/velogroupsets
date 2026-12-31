# Campagnolo Record 2002 control weights

Reviewed on **20 December 2026** against the original 2002 manufacturer product and spare-parts catalogues. Two omitted complete control pairs are added to the existing Record ten-speed inventory, using the current [shifter](weights-guidelines.md#shifters) and [standalone brake-lever](weights-guidelines.md#standalone-brake-levers) rules. Existing data and schema fields are preserved.

| Model                                                         | Assembly                                       | Manufacturer pair weight | Assembly source                 |
| ------------------------------------------------------------- | ---------------------------------------------- | -----------------------: | ------------------------------- |
| [SL00-BE10CG](../data/components/campagnolo-sl00-be10cg.json) | Left/right ten-speed bar-end shifter set       |                    163 g | Spare-parts PDF 51 / printed 45 |
| [BL01-RECGC](../data/components/campagnolo-bl01-recgc.json)   | Record Carbon standalone road brake-lever pair |                    210 g | Spare-parts PDF 52 / printed 46 |

The [original 2002 product catalogue, PDF spread 33 / printed page 65](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2002_Campagnolo%20product%20catalogue.pdf#page=33) lists **bar-end shifting levers, 10s, 163 g** and **Record brake levers, composite body and lever, 210 g** in the Record group table. These are directly published complete-set figures; neither is doubled or calculated from separate sides. Cable and casing inclusion is unspecified in those rows and remains unspecified in the records.

The matching [bar-end parts plate, PDF 51 / printed 45](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202002.pdf#page=51) names **SL00-BE10CG** and illustrates both front-control and indexed rear-control assemblies. This establishes the catalogue left/right set under one model code, qualifying its per-model weight under the current shifter rule. The nine-speed indexing replacement noted on that drawing does not establish a nine-speed set weight or a separate complete model identity. The record uses `weight_basis: "Pair"` and `rear_speeds: 10`; no unsupported front-speed count is added.

The [standalone brake-lever plate, PDF 52 / printed 46](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202002.pdf#page=52) names **BL01-RECGC** and explicitly identifies right/left bodies, levers and associated parts, with the factory hoods and handlebar clamp. Its 210 g complete-pair figure uses `weight_basis: "Pair"` in the separate `brake-levers` category. It is not an Ergopower shift/brake-control weight.

The parts PDF is an [exact reviewed original manufacturer publication](campagnolo-component-coverage.md#exact-archived-publications-reviewed). The archive preserves the document; the manufacturer plates and specification table supply the facts. The product group table establishes Record ten-speed membership without changing its start year.

## Identity and configuration boundaries

The earlier **BL-22RECG** from the 1997 eight-/nine-speed inventory retains its unknown weight and its own identity. No equivalence to BL01-RECGC is established by the reviewed editions. Existing Ergopower controls, calipers and other manufacturers' bar-end sets are unchanged. The new records do not imply that standalone brake controls have a drivetrain speed count.

The reviewed 2002 crank plates use assembly-code templates containing omitted configuration digits. Their numeric product-table weights are not attached to invented full order codes or transferred to the older FC-21 model identities. No crankset or bottom-bracket weight is calculated in this pass.

## Verification

Baseline checks preserve every existing data file and confirm that both records use fields already present in the catalogue. Catalogue validation, catalogue unit tests, documentation checks and the generated static API, search index, component/group pages and Git-derived sitemap dates cover the additions. Existing functionality tests remain unchanged; no per-model Playwright assertions are added.
