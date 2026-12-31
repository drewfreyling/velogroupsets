# Campagnolo 2002 brake-set weights

Reviewed on **20 December 2026** against the original Campagnolo 2002 product and spare-parts catalogues. Eight manufacturer-listed pair references are now documented: one pre-existing unknown weight was filled and seven omitted brake models added to existing groupsets, using the current [caliper weight rules](weights-guidelines.md#brake-calipers). No fields or schemas are introduced.

## Qualified references

| Model                                                   | Groupset                          | Complete pair | Product catalogue             | Spare-parts catalogue |
| ------------------------------------------------------- | --------------------------------- | ------------: | ----------------------------- | --------------------- |
| [BR02-RED](../data/components/campagnolo-br02-red.json) | Record 10-speed, D differentiated |         308 g | PDF spread 33 / printed 65    | PDF 45 / printed 39   |
| [BR00-RE](../data/components/campagnolo-br00-re.json)   | Record 10-speed, conventional     |         348 g | PDF spread 33 / printed 65    | PDF 45 / printed 39   |
| [BR02-CHD](../data/components/campagnolo-br02-chd.json) | Chorus 10-speed, D differentiated |         340 g | PDF spread 34 / printed 67    | PDF 46 / printed 40   |
| [BR01-CH](../data/components/campagnolo-br01-ch.json)   | Chorus 10-speed, conventional     |         380 g | PDF spread 34 / printed 67    | PDF 46 / printed 40   |
| [BR02-CE](../data/components/campagnolo-br02-ce.json)   | Centaur 10-speed                  |         376 g | PDF spread 35 / printed 68–69 | PDF 47 / printed 41   |
| [BR02-VL](../data/components/campagnolo-br02-vl.json)   | Veloce 9-speed                    |         368 g | PDF spread 36 / printed 70    | PDF 48 / printed 42   |
| [BR02-MI](../data/components/campagnolo-br02-mi.json)   | Mirage 9-speed                    |         380 g | PDF spread 36 / printed 71    | PDF 49 / printed 43   |
| [BR02-XE](../data/components/campagnolo-br02-xe.json)   | Xenon 9-speed                     |         380 g | PDF spread 37 / printed 72    | PDF 50 / printed 44   |

The [original 2002 product catalogue](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2002_Campagnolo%20product%20catalogue.pdf#page=35), preserved by a Campagnolo distributor, supplies each groupset's complete **brakes** reference, 39–50 mm reach and its own manufacturer-listed set weight. Veloce explicitly has black-anodized shoe holders. Its 368 g figure is not copied to Centaur, Mirage or Xenon.

The matching [original 2002 spare-parts catalogue](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202002.pdf#page=47) is one of the [exact reviewed archived manufacturer documents](campagnolo-component-coverage.md#exact-archived-publications-reviewed). Each group-labelled drawing names its exact complete-assembly code, identifies separate **FRONT** and **REAR** mounting pivots, and shows its standard pads, pad fasteners, mounting pivot, washers and fixing nuts. This establishes complete factory front/rear sets with pads and mounting hardware under the existing complete-assembly rule. The reference mounting-nut/bolt variant is unspecified and remains explicit in the descriptions.

Each model has one canonical record with `weight_basis: "Pair"`, `includes_brake_pads: true` and `includes_mounting_bolts: true`. The total is the manufacturer's brake-set figure; individual calipers are not doubled, divided or added. No brake levers, cables or housings are added to these caliper-only references. Contemporary group labels establish membership; sharing a replacement pad or pivot does not establish additional memberships.

## Record and Chorus follow-up

The follow-up adds four previously omitted model records with their own directly published set weights. The Record plate names **BR02-RED** and **BR00-RE**; the Chorus plate names **BR02-CHD** and **BR01-CH**. Preserve those exact codes rather than renaming the conventional models after the 2002 publication year.

Each drawing separates a **REAR (differentiated)** assembly from **FRONT and REAR (traditional)** assemblies. The D set uses a dual-pivot front and the differentiated single-pivot rear; the conventional set has dual pivots at both ends. Standard pads, pad-holder fasteners and mounting-pivot/nut hardware are drawn for both. The product tables identify the D and conventional weights separately. Their D rows also use the wording “lightened front brake”; that wording is retained here as source context, while the complete set and front/rear construction follow the matching manufacturer assembly plates. No individual front or rear weight is inferred from the difference between set totals.

The 2002 group tables establish Record and Chorus ten-speed membership without changing either groupset's start year. These assemblies stay separate from the later Skeleton and direct-mount generations.

## Preserved boundaries

BR02-XE keeps its existing ID, groupset membership, primary technical document and prior citation. The seven added models have distinct manufacturer assembly codes and do not replace later BR15 Veloce, BR15 Chorus or other existing calipers. No later Skeleton or direct-mount weight is transferred to these 2002 assemblies. Previously sourced weights, component identities, groupset start years and unresolved weight configurations are preserved.

## Verification

Catalogue/schema checks, catalogue unit tests and documentation checks cover these records. A baseline comparison checks that all previous positive weights, records and citations are retained and that every field already exists in the catalogue. The generated static API, search index, component and groupset pages and Git-derived sitemap dates are checked after the build. Existing CI functionality tests remain unchanged; no per-model Playwright assertions are added.
