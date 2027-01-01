# Shimano front-derailleur, cassette and rear-derailleur sample weights

Reviewed on **1 January 2027**. Fills **18 existing unknown weights** from independent Weight Weenies sample measurements under the [weight guidelines](weights-guidelines.md#recording-a-weight): thirteen front derailleurs, three cassettes and two rear derailleurs. Existing positive weights, identities, memberships, manufacturer references and schema fields are preserved.

## Front derailleurs

All figures come from the **Real** column of the [front-derailleur listings](https://weightweenies.starbike.com/listings/components.php?type=frontderailleurs). Each selected row identifies the actual clamp diameter or braze-on fitting; no diameter is selected from a manufacturer's options list.

| Model                                              |    Weight | Actual weight reference                                        | Listing ID |
| -------------------------------------------------- | --------: | -------------------------------------------------------------- | ---------- |
| [FD-M750](../data/components/shimano-fd-m750.json) | **124 g** | 34.9 mm clamp                                                  | 1898       |
| [FD-M330](../data/components/shimano-fd-m330.json) | **170 g** | 31.8 mm clamp                                                  | 1894       |
| [FD-M751](../data/components/shimano-fd-m751.json) | **138 g** | 31.8 mm clamp                                                  | 1875       |
| [FD-M970](../data/components/shimano-fd-m970.json) | **133 g** | 31.8 mm fitting, including the 31.8 mm adapter                 | 8842       |
| [FD-M950](../data/components/shimano-fd-m950.json) | **109 g** | 34.9 mm clamp; source Year field unknown                       | 1814       |
| [FD-MC14](../data/components/shimano-fd-mc14.json) | **141 g** | 28.6 mm clamp                                                  | 1881       |
| [FD-M739](../data/components/shimano-fd-m739.json) | **129 g** | 31.8 mm clamp                                                  | 1862       |
| [FD-6503](../data/components/shimano-fd-6503.json) |  **98 g** | Braze-on, nine-speed triple                                    | 8747       |
| [FD-M580](../data/components/shimano-fd-m580.json) | **168 g** | 34.9 mm clamp; smaller reducers are not added                  | 1915       |
| [FD-M901](../data/components/shimano-fd-m901.json) | **121 g** | 34.9 mm clamp                                                  | 1895       |
| [FD-M571](../data/components/shimano-fd-m571.json) | **139 g** | 34.9 mm clamp                                                  | 1911       |
| [FD-M570](../data/components/shimano-fd-m570.json) | **125 g** | 31.8 mm clamp                                                  | 1826       |
| [FD-A250](../data/components/shimano-fd-a250.json) | **126 g** | 28.6 mm reference on the existing 28.0–28.6 mm adjustable band | 1868       |

FD-M970's 133 g reference explicitly includes its 31.8 mm adapter. The separate 34.9 mm published mean is not substituted and no adapter mass is estimated. FD-M580's row says to add weight for smaller reducers; its selected 34.9 mm sample is recorded unchanged. FD-A250 keeps its existing actual adjustable-band range, with the source's 28.6 mm reference stated in the description; it does not gain an available-diameter list or conflicting size fields.

Rows explicitly marked as tuned and the XTR sample with separately noted titanium bolts are excluded. E-type figures are not relabelled as manufacturer-identified direct mounts. Front speeds, rear speeds, capacities, maximum chainring sizes, chainlines and every other existing specification remain unchanged. The added mount/diameter fields describe the weighed reference.

## Cassettes and rear derailleurs

| Model                                                        |    Weight | Actual weight reference                             | Listing ID |
| ------------------------------------------------------------ | --------: | --------------------------------------------------- | ---------- |
| [CS-HG70-S](../data/components/shimano-cs-hg70-s.json)       | **245 g** | Capreo 9–26T, nine speeds, Capreo lockring included | 905        |
| [CS-IG50](../data/components/shimano-cs-ig50-7-11-28.json)   | **243 g** | 11–28T, seven speeds, lockring included             | 864        |
| [CS-HG50-9](../data/components/shimano-cs-hg50-9-11-34.json) | **406 g** | 11–34T, nine speeds, lockring included              | 842        |
| [RD-A250](../data/components/shimano-rd-a250.json)           | **271 g** | Exact Exage Motion short-cage model                 | 4480       |
| [RD-MC38](../data/components/shimano-rd-mc38.json)           | **292 g** | Exact STX-RC model, described as long cage          | 4515       |

The [cassette listings](https://weightweenies.starbike.com/listings/components.php?type=cassettes) explicitly identify each selected tooth range, sprocket count and lockring. The existing canonical records already select those progressions; no gearing option is changed or duplicated. CS-HG70-S's row separately describes its special small sprockets and 4 g Capreo lockring. The published 245 g is used directly, without any lockring arithmetic. CS-IG50's separate **Claimed 252 g** cell is not used as a verified manufacturer figure.

The [rear-derailleur listings](https://weightweenies.starbike.com/listings/components.php?type=rearderailleurs) identify both exact models. Their existing manufacturer cage designations, **RD-A250 SS** and **RD-MC38 SGS**, remain unchanged. The source's wording “long cage” is retained in the RD-MC38 reference; no limits or alternative cage weights are inferred. RD-MC36's adjacent manufacturer figure is not copied to RD-MC38.

## Source and validation boundaries

The original public table rows were retrieved and reviewed. Their listing IDs identify the exact entries; the tables do not supply stable per-row read-only links. All eighteen records use the existing `weight_source_type: "Published measurement"`. The **Year** cells are source labels, not established publication or weighing dates. Scale resolution is not provided. These are identified submitted samples, not manufacturer averages, new manufacturer publications or a production tolerance. Other sample weights remain distinct; this project does not average them, select a claimed figure or apply manufacturer-publication precedence to a year label.

Only existing null weights are filled. Every prior specification value, positive weight, primary technical-document link, source entry, model identity and groupset membership is preserved; only qualifying weight-reference fields and source citations are added. No component or groupset is created, and no new field vocabulary or schema change is needed. Totals remain **eight manufacturers, 395 groupsets and 3,495 components**.

Validation covers schema/relationships, catalogue unit tests, formatting, documentation and a baseline preservation comparison. The committed build is checked for matching HTML/API/search/comparison weights, exact references and source links, unchanged memberships and Git-derived parent/sitemap dates. Data assertions remain outside Playwright; website deployment stays manual. The [earlier nine-sample review](shimano-published-sample-weights.md) is unchanged.
