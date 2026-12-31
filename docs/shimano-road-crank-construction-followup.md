# Shimano 105, Tiagra, Sora and Claris crank details

Reviewed on **26 December 2026** from Shimano's original manufacturer tables. This pass fills **58 absent specification entries across ten existing cranksets** and adds FC-4700's missing **48/34T** gearing option, using existing field names and schemas.

| Existing record                                      | Construction  | Crank-arm finish | Chainring materials, outer / middle / inner              | Entries added |
| ---------------------------------------------------- | ------------- | ---------------- | -------------------------------------------------------- | ------------- |
| [FC-5750](../data/components/shimano-fc-5750.json)   | HOLLOWTECH II | Anodized         | Aluminum / — / aluminum                                  | 6             |
| [FC-5703](../data/components/shimano-fc-5703.json)   | HOLLOWTECH II | Anodized         | Aluminum / aluminum / aluminum                           | 6             |
| [FC-CX50](../data/components/shimano-fc-cx50.json)   | 2-piece       | Anodized         | Aluminum / — / aluminum                                  | 6             |
| [FC-R4000](../data/components/shimano-fc-r4000.json) | 2-piece       | Anodized         | Aluminum+Resin / — / aluminum                            | 6             |
| [FC-4700](../data/components/shimano-fc-4700.json)   | 2-piece       | Anodized         | Qualified Aluminum/Resin or Aluminum/GFRP / — / aluminum | 6             |
| [FC-4703](../data/components/shimano-fc-4703.json)   | 2-piece       | Anodized         | Aluminum+GFRP / aluminum / **steel**                     | 6             |
| [FC-R3030](../data/components/shimano-fc-r3030.json) | 2-piece       | Painted          | Aluminum+Resin / **steel** / **steel**                   | 5             |
| [FC-R3000](../data/components/shimano-fc-r3000.json) | 2-piece       | Painted          | Aluminum+Resin / — / **steel**                           | 6             |
| [FC-R2030](../data/components/shimano-fc-r2030.json) | 2-piece       | Painted          | **Steel+Resin** / steel / steel                          | 5             |
| [FC-R2000](../data/components/shimano-fc-r2000.json) | 2-piece       | Painted          | **Steel+Resin** / — / steel                              | 6             |

Every model gains its explicitly listed **aluminum crank arms**, construction, finish, chainring materials and manufacturer-recommended bottom-bracket alternatives. Eight gain `includes_chain_guard: false` from affirmative **Without chain/bash guard** cells. FC-R3030 and FC-R2030 already record the same configuration under `chain_guard_included: false`; that existing field is preserved without adding a duplicate flag.

## Manufacturer evidence

The **2025–2026 specification handbook v3.5, dated 15 April 2026**, provides exact columns on:

- [PDF p. 167 / printed p. 164](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=167): FC-5750, FC-5703, FC-CX50, FC-R4000, FC-4700 and FC-4703.
- [PDF p. 168 / printed p. 165](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=168): the **non-CG** FC-R3030 and FC-R3000 columns, separately from their chain-guard variants.
- [PDF p. 169 / printed p. 166](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=169): the **non-CG** FC-R2030 and FC-R2000 columns.

The construction checkmarks identify HOLLOWTECH II only for FC-5750 and FC-5703 in this batch. The other eight explicitly use **2-PIECE CRANKSET**. Their arm material is independently listed as aluminum; it does not determine construction or chainring material.

The material strings retain the table's separate **Outer ring**, **Middle ring** and **Inner ring** entries. FC-4703's steel inner ring remains distinct from FC-5703's all-aluminum triple set. Sora's resin/aluminum outer ring and Claris's resin/steel outer ring are also kept distinct. Finish entries describe the **crank arms**, separately from the ring finishes.

## FC-4700 gearing and bottom-bracket alternatives

FC-4700's **Chainring combination** cell lists **48/34T**, **50/34T** and **52/36T**. The missing 48/34T option is appended to the existing array, preserving its prior entries and order. No separate gearing-only component is created and no weight is selected for that option.

Its **Outer ring / Material** cell explicitly distinguishes **Aluminum/Resin for 48/34T** from **Aluminum/GFRP for 50/34T and 52/36T**. The existing `chainring_material` field records that condition and the aluminum inner ring.

The **Recommended bottom bracket** rows supply these threaded / press-fit alternatives:

- FC-5750 and FC-5703: **SM-BB5700 / SM-BB71-41B**.
- FC-CX50: **BB-RS501 / SM-BB71-41B**.
- The other seven models: **BB-RS501 / BB-RS500-PB**.

The full manufacturer model codes are preserved. Recommendations apply to the corresponding frame standards and do not establish new groupset memberships.

## Preserved references and checks

All ten records already cite their exact handbook page, so no duplicate source is appended. Existing source history, primary documents, identities, aliases, memberships, speeds, geometry and reference configurations are preserved. No new field names or schemas are added. Separate chain-guard variants retain their existing identities and hardware specifications.

Weights and weight descriptions remain unchanged. The three known **170 mm, bottom-bracket-excluded** references remain FC-5750 **716 g at 50/34T**, FC-5703 **831 g at 50/39/30T** and FC-CX50 **798 g at 46/36T**. The other seven weights stay null because the reviewed cells are dashes. Triple BCDs remain **130/74 mm** for FC-5703 and **110/74 mm** for FC-4703, FC-R3030 and FC-R2030.

FC-R3030's documented chainline conflict remains unresolved: its scalar `chainline_mm` stays null and its existing source/edition note is preserved. The independently documented construction, material and fitting entries do not select a chainline or imply a hardware revision.

The complete baseline audit permits only the 58 specification additions and the single gearing-option extension. Validation covers the changed-file hook, catalogue/schema checks, catalogue unit tests and documentation links. Generated checks cover HTML/API/search values, comparison rows and identifiers, source links, affected groupset inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
