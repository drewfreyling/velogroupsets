# Campagnolo 2000–2002 gap fill

Reviewed on **7 December 2026**. This pass fills **five weights and two rear-derailleur limits in five existing records**. It only updates existing fields and appends citations. Record and specification key sets, stable identities, memberships, technical documents, schemas, API contracts and presentation code are unchanged.

| Existing record                                               | Weight | Reference                                                                                                                |
| ------------------------------------------------------------- | -----: | ------------------------------------------------------------------------------------------------------------------------ |
| [RD00-DA209](../data/components/campagnolo-rd00-da209.json)   |  237 g | Standard nine-speed Daytona rear derailleur; 27T total capacity, 26T largest sprocket                                    |
| [EP00-DA09CG](../data/components/campagnolo-ep00-da09cg.json) |  399 g | Complete nine-speed Daytona Ergopower pair, including cables and pre-lubricated casings; excludes brake-housing ferrules |
| [EP02-CE09](../data/components/campagnolo-ep02-ce09.json)     |  399 g | Complete nine-speed Centaur Ergopower pair                                                                               |
| [EP02-CE10](../data/components/campagnolo-ep02-ce10.json)     |  399 g | Complete ten-speed Centaur Ergopower pair                                                                                |
| [EP02-XE09](../data/components/campagnolo-ep02-xe09.json)     |  406 g | Complete nine-speed Xenon Ergopower pair                                                                                 |

## Manufacturer references

The [original 2000 product catalogue, PDF spread 28](https://www.bikecatalogs.com/download/2353#page=28) separates Daytona's standard nine-speed rear derailleur (237 g, 27T capacity, 26T largest sprocket) from its triple model (259 g, 37T, 28T). The [matching 2000 spare-parts plate, PDF page 5](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202000%20-%20Part%20B.pdf#page=5) identifies the standard model as RD00-DA209 and the triple as RD00-DA309. Only the standard row is used. The 2000 product table does not establish the standard model's minimum sprocket or independent maximum front difference; both existing fields remain null.

The same Daytona product spread gives the Ergopower control figure and explicitly includes cables and pre-lubricated casings while excluding brake-housing ferrules. Its [matching paired assembly, PDF page 15](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202000%20-%20Part%20B.pdf#page=15), identifies EP00-DA09CG.

The [original 2002 product catalogue, PDF spread 35 / printed pages 68–69](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2002_Campagnolo%20product%20catalogue.pdf#page=35) explicitly labels its single Centaur Ergopower row **9s–10s**, with a 399 g figure and double/triple compatibility. The [2002 spare-parts plate, PDF page 39 / printed page 33](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202002.pdf#page=39) names EP02-CE09 and EP02-CE10 and identifies their complete left/right controls. Both existing records can therefore use that shared catalogue figure; neither side is inferred or doubled.

The [Xenon table, PDF spread 37 / printed pages 72–73](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2002_Campagnolo%20product%20catalogue.pdf#page=37) gives 406 g for its nine-speed Ergopower pair with composite bodies and levers. The [paired assembly, PDF page 42 / printed page 36](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202002.pdf#page=42) identifies EP02-XE09. The Centaur and Xenon weight rows do not specify cable/casing inclusion; that limitation is retained in their existing weight descriptions rather than importing Daytona's inclusion claims.

## Scope and validation

These are manufacturer-listed per-model control-set figures under the [pair-weight guidelines](weights-guidelines.md#shifters), not calculated totals. The standard Daytona rear derailleur is not given the triple version's limits or figures from later RD01/RD02 revisions. No capacity is inferred from a cassette's available gearing.

The audit compares every changed record's top-level and specification keys against its parent commit, verifies existing non-null specifications and source prefixes, and rejects schema or application changes. The only filled specification values are RD00-DA209's existing `total_capacity_teeth` and `maximum_sprocket_teeth`; hardware explanations stay in existing descriptions. Public modification dates and sitemap `lastmod` remain Git-derived. Deployment remains manual.
