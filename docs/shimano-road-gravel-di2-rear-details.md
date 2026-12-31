# Shimano road and GRX Di2 rear-derailleur details

Reviewed on **25 December 2026** from original manufacturer specification tables and RD-RX825's factory drawing. This pass fills **86 absent specification entries across nine existing records**, using only existing field names and schemas. All weights, core capacity limits, existing cage codes, identities and memberships remain unchanged.

| Model                                                      | Minimum permitted largest sprocket | Bracket  | Cage plates                | Guide / tension pulley | Wireless Di2 shifting | Entries added |
| ---------------------------------------------------------- | ---------------------------------- | -------- | -------------------------- | ---------------------- | --------------------- | ------------- |
| [RD-R9250](../data/components/shimano-rd-r9250.json)       | 30T                                | Aluminum | Carbon, both plates        | 11T / 11T              | Yes                   | 9             |
| [RD-R8150](../data/components/shimano-rd-r8150.json)       | 30T, already recorded              | Aluminum | Aluminum, both plates      | 11T / 11T              | Yes                   | 8             |
| [RD-R7150](../data/components/shimano-rd-r7150.json)       | 34T                                | Steel    | Aluminum, both plates      | 11T / 11T              | Yes                   | 9             |
| [RD-R9150](../data/components/shimano-rd-r9150.json)       | 25T                                | Aluminum | Carbon, both plates        | 11T / 11T              | No                    | 9             |
| [RD-R8050-SS](../data/components/shimano-rd-r8050-ss.json) | 25T                                | Aluminum | Aluminum, both plates      | 11T / 11T              | No                    | 9             |
| [RD-R8050-GS](../data/components/shimano-rd-r8050-gs.json) | 28T                                | Aluminum | Aluminum, both plates      | 11T / 11T              | No                    | 9             |
| [RD-RX815](../data/components/shimano-rd-rx815.json)       | 30T, already recorded              | Aluminum | Aluminum, both plates      | 13T / 13T              | No                    | 10            |
| [RD-RX817](../data/components/shimano-rd-rx817.json)       | 40T                                | Aluminum | GFRP outer; aluminum inner | 11T / 11T              | No                    | 11            |
| [RD-RX825](../data/components/shimano-rd-rx825.json)       | 34T                                | Aluminum | Aluminum, both plates      | 11T / 13T              | Yes                   | 12            |

Every reviewed model also gains affirmative **wired Di2 shifting** and **E-TUBE PROJECT firmware-update** entries. Wireless shifting and power-supply wiring are distinct; wireless-capable models are not described as having an integrated battery.

## Road model evidence

The [2025–2026 specification handbook v3.5, dated 15 April 2026, PDF p. 128 / printed p. 125](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=128) supplies exact columns for all six road models. It identifies **SHIMANO SHADOW RD** construction and **11T pulleys** throughout. RD-R7150's bracket is **steel**, despite its separate bracket body and both cage plates being aluminum.

Both Dura-Ace models have **carbon outer and inner cage plates**. The table's separate CFRP plate-body and inner-link rows are not substituted for cage-plate material. RD-R8150, RD-R7150 and both RD-R8050 variants have aluminum cage plates.

The table marks pulley bearings with checkmarks for five road models and dashes for RD-R7150. Those cells do not name a bearing type, so no sealed/cartridge/bushing classification is inferred for any road model. The generic pulley-bearing fields remain absent there.

The **Low sprocket / Min.** row adds five previously absent lower largest-sprocket limits; RD-R8150's existing 30T reference is preserved. These values are distinct from each derailleur's existing maximum largest sprocket and 11T minimum smallest sprocket. SS and GS limits are taken from their own columns.

## GRX model evidence

The [same dated handbook, PDF p. 102 / printed p. 99](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=102) identifies **SHIMANO SHADOW RD+** construction for RD-RX815, RD-RX817 and RD-RX825. All three explicitly have **sealed guide and tension pulley bearings**, so the existing side-specific bearing-type fields can be filled without guessing from checkmarks.

RD-RX817's **GFRP outer cage plate and aluminum inner cage plate** remain distinct from its aluminum plate body and steel inner link. Its existing unknown front-chainring difference remains null; the blank source cell does not become a numerical zero. RD-RX815's recorded 30T lower largest-sprocket limit is preserved, while RD-RX817 gains 40T and RD-RX825 gains 34T.

The handbook gives RD-RX825 a mixed **11/13T** pulley entry. Its [May 2024 factory drawing EV-RD-RX825-5052](https://si.shimano.com/en/pdfs/ev/RD-RX825-5052/EV-RD-RX825-5052.pdf) explicitly labels the upper guide pulley **11T** and lower tension pulley **13T**. Item 19 names the **Y3JS98010** tension-and-guide pulley set, which fills the existing replacement-set field. Sizes are assigned using the drawing's labelled positions rather than the order in a slash-separated table cell.

## Connectivity and preserved data

Both tables separately identify wired Di2 shifting, wireless Di2 shifting and firmware updates. RD-R9250, RD-R8150, RD-R7150 and RD-RX825 have affirmative wired and wireless shifting entries. RD-R9150, both RD-R8050 variants, RD-RX815 and RD-RX817 have wired shifting and dashed wireless-shifting cells. Every exact column affirms firmware updates. No component uses a shifter's per-lever port fields.

The tables independently agree with the existing weights: **215, 262, 302, 197, 240 and 247 g** for the six road references in the order above, and **287, 318 and 310 g** for the three GRX references. No weight changes are made. Existing primary documents and all older citations remain intact; only the two RD-R8050 variants and RD-RX817 need an appended handbook citation.

The complete baseline audit permits only 86 specification additions and three appended citations. Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. Generated checks cover HTML/API/search values, comparison values, source links, existing inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
