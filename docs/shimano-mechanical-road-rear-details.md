# Shimano mechanical road rear-derailleur details

Reviewed on **25 December 2026** from exact model columns in Shimano's specification handbook. This pass fills **79 absent specification entries across eleven existing records**, using only existing field names and schemas. All weights, existing capacity limits, cage codes, identities, memberships and primary documents remain unchanged.

| Model                                                                       | Minimum permitted largest sprocket   | Construction      | Compatible chain       | Cage material                        | Entries added |
| --------------------------------------------------------------------------- | ------------------------------------ | ----------------- | ---------------------- | ------------------------------------ | ------------- |
| [RD-R9100](../data/components/shimano-rd-r9100.json), existing SS reference | 25T                                  | SHIMANO SHADOW RD | LINKGLIDE, HG 11-speed | Carbon outer plate; CFRP inner plate | 8             |
| [RD-R8000-SS](../data/components/shimano-rd-r8000-ss.json)                  | 25T                                  | SHIMANO SHADOW RD | LINKGLIDE, HG 11-speed | Aluminum, both plates                | 7             |
| [RD-R8000-GS](../data/components/shimano-rd-r8000-gs.json)                  | 28T                                  | SHIMANO SHADOW RD | LINKGLIDE, HG 11-speed | Aluminum, both plates                | 7             |
| [RD-R7000-SS](../data/components/shimano-rd-r7000-ss.json)                  | 25T                                  | SHIMANO SHADOW RD | LINKGLIDE, HG 11-speed | Aluminum, both plates                | 7             |
| [RD-R7000-GS](../data/components/shimano-rd-r7000-gs.json)                  | 28T                                  | SHIMANO SHADOW RD | LINKGLIDE, HG 11-speed | Aluminum, both plates                | 7             |
| [RD-4700-SS](../data/components/shimano-rd-4700-ss.json)                    | 25T                                  | Double servo      | HG-X 10-speed          | Steel, both plates                   | 7             |
| [RD-4700-GS](../data/components/shimano-rd-4700-gs.json)                    | 28T, selected front-double reference | Double servo      | HG-X 10-speed          | Steel, both plates                   | 8             |
| [RD-R3000-SS](../data/components/shimano-rd-r3000-ss.json)                  | 25T                                  | Double servo      | HG 9-speed             | Steel, both plates                   | 7             |
| [RD-R3000-GS](../data/components/shimano-rd-r3000-gs.json)                  | 28T                                  | Double servo      | HG 9-speed             | Steel, both plates                   | 7             |
| [RD-R2000-SS](../data/components/shimano-rd-r2000-ss.json)                  | 25T                                  | Double servo      | HG 8/7/6-speed         | Steel, both plates                   | 7             |
| [RD-R2000-GS](../data/components/shimano-rd-r2000-gs.json)                  | 28T                                  | Double servo      | HG 8/7/6-speed         | Steel, both plates                   | 7             |

Each exact column also affirms a **cable adjuster** and **11T pulleys**, filling separate guide- and tension-pulley tooth fields. RD-R9100 additionally gains its explicitly listed **aluminum bracket**. RD-4700-GS additionally gains a note preserving its conditional lower largest-sprocket limits.

## Exact manufacturer columns

The **2025–2026 specification handbook v3.5, dated 15 April 2026**, supplies these four pages:

- [PDF p. 156 / printed p. 153](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=156): RD-R9100-SS and the separate RD-R8000-SS / GS columns. RD-9000 and RD-6800 columns are not substituted for the selected models.
- [PDF p. 157 / printed p. 154](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=157): RD-R7000-SS and GS, distinct from adjacent RD-R7100, RD-RX800-GS and RD-5701 columns.
- [PDF p. 158 / printed p. 155](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=158): RD-4700-SS / GS and RD-R3000-SS / GS, distinct from RD-R4000 and RD-R350-GS.
- [PDF p. 159 / printed p. 156](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=159): RD-R2000-SS and GS.

The seven common additions per record come directly from the **Low sprocket / Min.**, construction, compatible-chain, cable-adjuster, outer/inner plate and pulley-teeth rows. The low-sprocket minimum is the smallest permitted **largest cassette sprocket**, separate from the existing 11T smallest-sprocket limit.

## Configuration and material boundaries

RD-4700-GS's lower largest-sprocket limit is **28T with a front double** and **25T with a front triple**. The record already selects a front-double reference, so its scalar minimum is 28T. The existing `minimum_largest_sprocket_variants` field preserves both conditions in a separate note. Its qualified **39T double / 41T triple capacities**, **34T selected double maximum sprocket** and **16T front difference** remain unchanged; the later table's generic 41T capacity is not copied over the selected double reference.

RD-R9100's exact SS column labels its outer cage plate **Carbon** and inner plate **CFRP**. Both labels are retained rather than substituting the separate plate-body material. The Ultegra and 105 cage plates are aluminum; the reviewed Tiagra, Sora and Claris plates are steel.

Only RD-R9100's bracket-material cell is positive among these selected columns. All ten other bracket cells are dashed, so no bracket material is assigned from the separate **aluminum bracket-body** row. The pulley-bearing rows contain checkmarks or dashes without identifying a bearing type; no sealed/cartridge/bushing classification is inferred.

## Preserved weights and verification

The table agrees with the five existing known weights: **158 g** for RD-R9100, **200 / 210 g** for RD-R8000-SS / GS and **225 / 232 g** for RD-R7000-SS / GS. The six Tiagra/Sora/Claris weight cells are dashed, so those weights remain explicit nulls. No mass is estimated from another cage, model or groupset.

All existing primary documents and citations remain intact. Only RD-R9100 and the two RD-R8000 variants need an appended handbook-page citation. No new components, suffixes, cage-code explanations, field names or schemas are introduced.

The complete baseline audit permits only 79 specification additions and three appended citations. Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. Generated checks cover HTML/API/search values, qualified Tiagra limits, comparison values, source links, existing inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
