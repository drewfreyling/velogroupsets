# Shimano control and front-derailleur sample weights

Reviewed on **2 January 2027**. Fills **seven existing unknown weights**: five control pairs, one genuine single right-hand Capreo control and one front-derailleur sample mean. All use existing fields and identify independent Weight Weenies sample references under the [weight guidelines](weights-guidelines.md).

| Model                                              |       Weight | Actual reference                                                                                              | Listing ID |
| -------------------------------------------------- | -----------: | ------------------------------------------------------------------------------------------------------------- | ---------- |
| [SL-F700](../data/components/shimano-sl-f700.json) |    **150 g** | One right-hand 1×9 Capreo control, integrated optical gear display, without cable                             | 2300       |
| [SL-M580](../data/components/shimano-sl-m580.json) |    **257 g** | Complete left/right 3×9 Deore LX control pair                                                                 | 9005       |
| [SL-A452](../data/components/shimano-sl-a452.json) |     **64 g** | Complete left/right six-speed downtube lever units; source separately reports 30/34 g                         | 2280       |
| [SL-MC18](../data/components/shimano-sl-mc18.json) |    **301 g** | Complete left/right 3×8 Alivio control pair, without cables; source separately reports 154/147 g              | 2282       |
| [ST-MC12](../data/components/shimano-st-mc12.json) |    **390 g** | Complete left/right 3×7 combined-control pair, with optical gear display; source separately reports 198/192 g | 7366       |
| [SL-MC38](../data/components/shimano-sl-mc38.json) |    **289 g** | Complete 3×8 STX-RC shift-lever set, without optical gear display                                             | 2283       |
| [FD-M760](../data/components/shimano-fd-m760.json) | **167.75 g** | Published mean of two samples, 34.9 mm clamp, Dual Pull/top swing                                             | 1883       |

## Control configuration evidence

The [gear-shifter listings](https://weightweenies.starbike.com/listings/components.php?type=gearshifters) supply the five standalone-control references. SL-M580 is explicitly labelled **pair**. SL-A452 and SL-MC18 have directly published Real totals and separately listed left/right measurements. Those totals are copied unchanged; no new sum, doubled individual figure or manufacturer-side calculation is introduced. SL-A452's band, bracket and mounting-hardware inclusion are not separately stated, so its description identifies the weighed lever units without claiming a particular added mounting assembly.

SL-F700's row explicitly says **“Capreo has no front shifter”**, nine speeds, integrated optical gear display and **“w/out cable”**. The existing manufacturer table independently identifies SL-F700(R), and its original factory range is 1×9. Its **Single / Right / front 1 / rear 9** fields remain intact; no left counterpart or pair total is created.

SL-MC38's entry identifies **3×8-speed** and no optical gear display. The original [1997 Shimano dealer manual, PDF/printed p. 31](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1997_Shimano_Dealer_Sales_Support_Manual.pdf#page=31), reviewed again from the cached manufacturer PDF, explicitly places this exact model under **Rapidfire SL Lever Set**, labels the mass row **Weight (pair)**, and identifies triple-front/eight-speed control units without optical gear display. Its weight cell is blank; the independent 289 g figure fills the matching paired reference without borrowing ST-MC36's combined-control weight. The original manufacturer citation and retrieval date remain unchanged.

The [shift/brake-unit listings](https://weightweenies.starbike.com/listings/components.php?type=stiunits) identify ST-MC12's 3×7 pair through both the published 390 g total and left/right 198/192 g. The reference includes optical gear display and is described as cantilever-brake compatible. The source's separate **Claimed 393 g** is not used. The exact unsuffixed model remains separate from the later ST-MC12-C identity. Cable and housing inclusion are retained as unknown where the source does not specify them.

## Published front-derailleur mean

The [front-derailleur listing](https://weightweenies.starbike.com/listings/components.php?type=frontderailleurs), entry 1883, gives FD-M760 **167.75 g Real**, **34.9 mm**, and **“averaged (166.5/169)”**. The canonical figure is explicitly described as the source's published mean of those reported samples. It is not presented as a single directly weighed 167.75 g sample, a Shimano average or a mean calculated by this project.

The row separately mentions an insert for 31.8 mm fitting. No insert weight is added or subtracted. The existing clamp mount, speeds, chainline, capacities and chainring limits remain unchanged; the actual weighed **34.9 mm** reference is added using the existing clamp-diameter field.

## Boundaries and checks

All new citations identify the exact listing ID and original table. Stable per-row read-only links are not supplied. Source **Year** labels are retained without treating them as publication or weighing dates. Scale resolution is not supplied. All seven records use the existing `weight_source_type: "Published measurement"`, with the mean explicitly qualified above.

Existing positive weights, identities, groupset memberships, primary documents, source prefixes and specification values are preserved. No model or schema field is added. Totals remain **eight manufacturers, 395 groupsets and 3,495 components**. Unlabelled ST-7703 weights and modified samples are left unresolved; no pair basis is inferred from numeric size alone.

Validation covers catalogue schemas/relationships, catalogue unit tests, formatting, documentation and baseline preservation. A committed static build is checked for exact HTML/API/search/comparison references, the single-control exception, pair labels, source links, unchanged inventories and Git-derived parent/sitemap dates. Catalogue facts stay outside Playwright; website deployment remains manual.
