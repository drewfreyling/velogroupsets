# Campagnolo Mirage and Avanti 1999 weights

Reviewed on **21 December 2026** against the original manufacturer product and spare-parts catalogues. Nine new weighted models expand Mirage nine-speed and Avanti eight-speed inventories. The existing Avanti Ergopower pair retains its 466 g figure with clarified cable/casing inclusions. Existing identities, positive weights, specifications and schemas are preserved.

## Added weights

| Model                                                     | Weight | Reference configuration                                                              | Groupset                                 |
| --------------------------------------------------------- | -----: | ------------------------------------------------------------------------------------ | ---------------------------------------- |
| [FC-21MI](../data/components/campagnolo-fc-21mi.json)     |  691 g | 170 mm, 53/39T; excludes bottom bracket                                              | Mirage nine-speed                        |
| [FC-21MI3](../data/components/campagnolo-fc-21mi3.json)   |  728 g | 170 mm, 52/42/32T; excludes bottom bracket                                           | Mirage nine-speed and Avanti eight-speed |
| [FC-31AV](../data/components/campagnolo-fc-31av.json)     |  730 g | 170 mm, 53/39T; excludes bottom bracket                                              | Avanti eight-speed                       |
| [RD-09MI3](../data/components/campagnolo-rd-09mi3.json)   |  289 g | Nine-speed triple; 37T total capacity, 28T largest sprocket                          | Mirage nine-speed                        |
| [RD-08AV](../data/components/campagnolo-rd-08av.json)     |  278 g | Eight-speed; 26T total capacity, 28T largest sprocket                                | Avanti eight-speed                       |
| [RD-08AV3](../data/components/campagnolo-rd-08av3.json)   |  297 g | Eight-speed triple; 37T total capacity, 28T largest sprocket                         | Avanti eight-speed                       |
| [FD-11SMI3](../data/components/campagnolo-fd-11smi3.json) |  119 g | Braze-on triple without clamp adapter; 22T capacity, 52T largest chainring           | Mirage nine-speed and Avanti eight-speed |
| [BR-22MI](../data/components/campagnolo-br-22mi.json)     |  390 g | Complete front/rear dual-pivot pair, factory pads and mounting bolts; 39–50 mm reach | Mirage nine-speed                        |
| [BR-32AV](../data/components/campagnolo-br-32av.json)     |  375 g | Complete front/rear dual-pivot pair, factory pads and mounting bolts; 39–50 mm reach | Avanti eight-speed                       |

The original [1999 Technology and Emotion catalogue, PDF spread 32](https://www.bikecatalogs.com/download/2350#page=32), prints the exact codes, weights, group memberships and limits. Both tables explicitly list **FC-21MI3** and **FD-11SMI3**: each has one canonical record shared across the two groupsets. No Avanti-specific replacement code is invented. Older FCI11MI, FCI01AV and RDI11AV records remain separate; model-code similarity does not establish a revision equivalence. Groupset start years are preserved.

## Crank references

The product-table footnote selects **170 mm / 39–53T** for doubles and **170 mm / 32–42–52T** for triples. These are the weighed references, rather than selections from the tables' other available lengths or ring combinations. The matching factory drawings show complete left/right crank assemblies, chainrings and fixing hardware; bottom brackets are separately catalogued. These directly published crankset weights require no subtraction. BCD remains unknown in this pass.

The approved original [1998 spare-parts catalogue part A, PDF 26 / printed 22](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf#page=26), identifies **FC-21MI**; [PDF 27 / printed 23](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf#page=27) identifies **FC-21MI3**.

The original [1999 spare-parts catalogue part A, PDF 29 / printed 22](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201999%20-%20Part%20A.pdf#page=29), was checked for the exact **FC-31AV** assembly and is retained as a supporting source. That archive path is outside the existing primary-document allowlist, so FC-31AV uses explicit `technical_document: null`. The owner's permission to catalogue sourced components without a linked technical document applies; no archive exception or validation change is added.

## Derailleur and brake assemblies

The approved original [1999 spare-parts catalogue part B](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201999%20-%20Part%20B.pdf#page=6) identifies the exact rear derailleurs on **PDF 6–7 / printed 29–30**, the triple front mounts on **PDF 14 / printed 37**, and BR-22MI / BR-32AV on **PDF 25–26 / printed 48–49**. The rear-derailleur table supplies total capacity and largest sprocket; cage classes, independent smallest-sprocket limits and front-chainring differences remain unknown. A triple label is not converted into a guessed cage code.

The front-derailleur weight belongs to the explicitly braze-on FD-11SMI3; it is not applied to grouped clamp references. Its 22T capacity and 52T maximum chainring are separate specifications. No list of available clamp diameters is added.

Both brake factory plates show standard pads, pad holders and separate **FRONT** / **REAR** pivot hardware and mounting nuts. The product-table figures describe complete sets. Each model therefore uses one front/rear pair record, with pad and mounting-bolt inclusion flags. The weighed mounting-nut/bolt variant is unspecified. No pair total is calculated from individual calipers.

## Existing Ergopower reference

[EC-08AVCG](../data/components/campagnolo-ec-08avcg.json) remains **466 g per complete left/right pair**. Its original 1998 technical row explicitly establishes the pair basis; the exact 1999 product row agrees at 466 g and states **with cables and casings, without brake-housing ferrules**. The newer dated row clarifies the description, while all existing citations, specifications and the primary document are retained.

## Verification

Baseline audits check the nine new model records, shared memberships and qualified weight configurations, and preserve every previous positive weight and data record other than the documented EC-08AVCG description/source addition. Recursive field-name comparison rejects new fields. Catalogue validation, unit tests, documentation links and generated static API/search/component/groupset/sitemap checks cover the changes. Existing browser functionality suites remain unchanged; no catalogue-fact Playwright assertions are added.
