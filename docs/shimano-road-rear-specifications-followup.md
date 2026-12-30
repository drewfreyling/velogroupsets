# Shimano road rear-derailleur specification follow-up

Reviewed on **25 December 2026** from original manufacturer specification tables. This pass fills **49 absent specification entries across seven existing records**, using only existing field names and schemas. All weights, existing capacity limits, cage codes, identities, memberships and primary documents remain unchanged.

| Model                                                                     | Minimum permitted largest sprocket         | Construction      | Compatible chain       | Cage material                        |
| ------------------------------------------------------------------------- | ------------------------------------------ | ----------------- | ---------------------- | ------------------------------------ |
| [RD-9000](../data/components/shimano-rd-9000.json), existing SS reference | 23T                                        | Double servo      | LINKGLIDE, HG 11-speed | Carbon outer plate; CFRP inner plate |
| [RD-6800-SS](../data/components/shimano-rd-6800-ss.json)                  | 23T                                        | Double servo      | LINKGLIDE, HG 11-speed | Aluminum, both plates                |
| [RD-6800-GS](../data/components/shimano-rd-6800-gs.json)                  | 28T                                        | Double servo      | LINKGLIDE, HG 11-speed | Aluminum, both plates                |
| [RD-5701-SS](../data/components/shimano-rd-5701-ss.json)                  | 25T                                        | Double servo      | HG 10-speed            | Aluminum, both plates                |
| [RD-5701-GS](../data/components/shimano-rd-5701-gs.json)                  | 27T with a front double; 25T with a triple | Double servo      | HG 10-speed            | Aluminum, both plates                |
| [RD-R7100](../data/components/shimano-rd-r7100.json)                      | 34T                                        | SHIMANO SHADOW RD | HG 12-speed            | Aluminum, both plates                |
| [RD-R4000](../data/components/shimano-rd-r4000.json)                      | 36T                                        | SHIMANO SHADOW RD | LINKGLIDE, HG 11-speed | Aluminum, both plates                |

Every model gains seven entries: the four specification categories in the table, an affirmative **cable-adjuster** flag and separate **11T guide / tension pulley** counts. RD-5701-GS uses the existing conditional-variant field for its lower largest-sprocket limits, rather than an arbitrary scalar minimum.

## Exact manufacturer evidence

The **2025–2026 specification handbook v3.5, dated 15 April 2026**, supplies the exact columns on three pages:

- [PDF p. 156 / printed p. 153](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=156): RD-9000-SS and RD-6800-SS / GS. Their double-servo construction and 23T SS minimums are distinct from the adjacent RD-R9100 / RD-R8000 columns. RD-9000's cage-plate material labels are retained separately from its CFRP plate body.
- [PDF p. 157 / printed p. 154](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=157): RD-5701-SS / GS and RD-R7100. Each model retains its own chain family, construction and sprocket limits; RD-R7100's minimum permitted largest sprocket is 34T.
- [PDF p. 158 / printed p. 155](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=158): RD-R4000. Both the minimum and maximum permitted largest sprocket are 36T. This is separate from the record's existing 11T smallest-sprocket limit.

The **Low sprocket / Min.** row supplies lower limits for the largest cassette sprocket, not limits for the smallest sprocket. Existing SS / GS references and model IDs remain unchanged; no suffix or cage code is invented for RD-R7100 or RD-R4000.

## RD-5701-GS conditions

The table explicitly gives **27T minimum largest sprocket with a front double** and **25T with a front triple**. The existing record does not select one front configuration, so only `minimum_largest_sprocket_variants` is added. `minimum_largest_sprocket_teeth` remains absent. The UI and API retain both qualified values without implying that one is universal.

Its existing capacity note continues to qualify the separate maximum limits: **32T maximum rear sprocket / 16T front difference with a double**, and **30T / 22T with a triple**. Existing scalar capacity fields are preserved; the new lower-limit note does not imply that the largest unconditional combination of those values is supported.

## Preserved weights and unknowns

The manufacturer table agrees with the six existing known weights: RD-9000 **158 g**, RD-6800-SS / GS **195 / 207 g**, RD-5701-SS / GS **230 / 243 g** and RD-R7100 **249 g**. RD-R4000's weight cell is dashed, so its weight remains explicit null.

The bracket-material cells are dashed for all seven models, so the separate aluminum bracket-body row is not substituted for a bracket material. Pulley-bearing checkmarks or dashes do not name a bearing type; no sealed/cartridge/bushing classification is inferred.

Existing source history and primary documents remain intact. Only RD-9000 and the two RD-6800 references need an appended handbook citation. No new components, field names or schemas are introduced.

The complete baseline audit permits only 49 specification additions and three appended citations. Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. Generated checks cover HTML/API/search values, conditional 105 limits, comparison values, source links, existing inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
