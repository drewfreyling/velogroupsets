# Shimano bottom-bracket, lever and hub sample weights

Reviewed on **1 January 2027**. Fills **twelve existing unknown weights** from independently submitted Weight Weenies samples: nine bottom brackets, two brake-lever pairs and one rear hub. These are published sample references under the [weight guidelines](weights-guidelines.md), not Shimano manufacturer-average claims. No records or schema fields are added.

## Bottom brackets

The [bottom-bracket listings](https://weightweenies.starbike.com/listings/components.php?type=bottombrackets) identify the following exact models. Each weight comes directly from its selected **Real** cell.

| Model                                                  |    Weight | Actual reference                                              | Listing ID |
| ------------------------------------------------------ | --------: | ------------------------------------------------------------- | ---------- |
| [BB-LP27](../data/components/shimano-bb-lp27.json)     | **360 g** | JIS square taper, 68 mm shell / 110 mm spindle                | 301        |
| [BB-UN52](../data/components/shimano-bb-un52.json)     | **310 g** | JIS square taper, 68 mm shell / 113 mm spindle                | 325        |
| [BB-UN40](../data/components/shimano-bb-un40.json)     | **314 g** | JIS square taper, 73 mm shell / 110 mm spindle                | 319        |
| [BB-LP25](../data/components/shimano-bb-lp25.json)     | **379 g** | JIS square taper, 68 mm shell / 110 mm spindle                | 442        |
| [BB-UN91](../data/components/shimano-bb-un91.json)     | **220 g** | JIS square taper, 68 mm shell / 107 mm spindle, without bolts | 398        |
| [BB-UN25](../data/components/shimano-bb-un25.json)     | **330 g** | JIS square taper, 68 mm shell / 113 mm spindle                | 8270       |
| [SM-FC7800](../data/components/shimano-sm-fc7800.json) |  **98 g** | BSA-threaded external bottom-bracket unit                     | 9278       |
| [SM-FC4500](../data/components/shimano-sm-fc4500.json) | **103 g** | BSA-threaded external bottom-bracket unit                     | 9783       |
| [SM-FC5600](../data/components/shimano-sm-fc5600.json) |  **98 g** | BSA-threaded external bottom-bracket unit                     | 8865       |

The six square-taper entries preserve both dimensions from the source's shell × spindle size field. JIS identifies the taper; it is not treated as proof of a thread standard. Threads are unspecified in those measurements. BB-UN91 explicitly excludes bolts; bolt inclusion is not separately stated for the other five. Its earlier unqualified 255 g manufacturer family reference is not copied, divided or adjusted.

The external-unit rows explicitly say **BSA** but give **?** for size. Their descriptions retain the unknown separately stated shell width and inner-cover itemisation rather than claiming that either was independently verified in the weighing. Their existing manufacturer shell/thread options, construction and fitting information remain intact. No square-taper spindle length is invented for a cup unit. The selected SM-FC7800 entry is the individual 2007-labelled sample; the separate 2004-labelled published mean is not recalculated or substituted.

These are independent measurements. They do **not** supply a manufacturer-published bottom-bracket input for the [manufacturer assembly-minus-BB crankset calculation](weights-guidelines.md#cranksets). No FC-7800, FC-4500 or FC-5600 crankset weight changes in this review.

## Brake-lever pairs and hub

| Model                                              |    Weight | Actual reference                                                   | Listing ID |
| -------------------------------------------------- | --------: | ------------------------------------------------------------------ | ---------- |
| [BL-F700](../data/components/shimano-bl-f700.json) | **180 g** | Complete left/right mechanical brake-lever pair                    | 584        |
| [BL-MC18](../data/components/shimano-bl-mc18.json) | **178 g** | Complete left/right mechanical brake-lever pair                    | 571        |
| [FH-M570](../data/components/shimano-fh-m570.json) | **366 g** | Rear hub alone, without quick-release skewer; drilling unspecified | 3008       |

The [brake-lever listings](https://weightweenies.starbike.com/listings/components.php?type=brakelevers) explicitly label both selected entries **pair**. Their Real values are used unchanged; no single lever is doubled. Cable and housing inclusion are not separately stated. The unlabelled hydraulic BL-M755 entry is not treated as a qualified pair by analogy.

The [hub listing](https://weightweenies.starbike.com/listings/components.php?type=hubs) needs its comment read alongside the main weight cells. FH-M570 entry 3008 gives **426 g Real** and says **“rear, incl. skewer (366 g hub alone)”**. The selected weight is the explicitly published **366 g hub-alone reference**, not the skewer-inclusive Real/Claimed figure and not a deduction performed by this project. Its size cell is **?**; no weighed spoke-hole count is chosen from manufacturer options. Existing manufacturer geometry and nine-speed specifications are unchanged.

## Source and validation boundaries

The public table rows were retrieved and reviewed. Listing IDs identify the exact entries; stable per-row read-only links are not supplied. The **Year** cells are retained as source labels, not publication, submission or weighing dates; some are unknown. Scale resolution is not given. All twelve records use the existing `weight_source_type: "Published measurement"`, with the actual configuration and source limitations in `weight_description`.

Every pre-existing positive weight, specification value, primary document, source entry, identity and groupset membership is preserved. Only these unknown weights, their identifying reference fields and appended citations change. Existing fields represent spindle length, shell width, BSA thread, pair basis and skewer exclusion; no new field vocabulary or schema is needed. Totals remain **eight manufacturers, 395 groupsets and 3,495 components**.

Checks cover catalogue schemas/relationships, catalogue unit tests, formatting, documentation links and baseline preservation. The committed static build is checked for matching HTML/API/search/comparison weights and configurations, source links, unchanged memberships and Git-derived component/parent/sitemap dates. Catalogue fact assertions stay outside Playwright; deployment remains manual.
