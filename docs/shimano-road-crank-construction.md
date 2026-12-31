# Shimano road-crank construction and materials

Reviewed on **26 December 2026** from Shimano's original manufacturer tables. This pass fills **60 absent specification entries across ten existing cranksets**, using existing field names and schemas.

Each model gains six details: construction, crank-arm material, crank-arm finish, chainring materials, the manufacturer's recommended bottom-bracket alternatives and the explicitly listed configuration without a chain/bash guard.

| Existing record                                      | Construction  | Outer chainring material                       | Recommended threaded / press-fit bottom brackets |
| ---------------------------------------------------- | ------------- | ---------------------------------------------- | ------------------------------------------------ |
| [FC-R9200](../data/components/shimano-fc-r9200.json) | HOLLOWTECH II | Aluminum/CFRP; aluminum for 46/36T             | BB-R9100 / SM-BB92-41B                           |
| [FC-R8100](../data/components/shimano-fc-r8100.json) | HOLLOWTECH II | Aluminum/CFRP; aluminum for 46/36T             | SM-BBR60 / SM-BB72-41B                           |
| [FC-R7100](../data/components/shimano-fc-r7100.json) | HOLLOWTECH II | Aluminum+GFRP                                  | SM-BBR60 / SM-BB72-41B                           |
| [FC-09](../data/components/shimano-fc-09.json)       | HOLLOWTECH II | Aluminum+CFRP                                  | BB-R9100 / SM-BB92-41B                           |
| [FC-R9100](../data/components/shimano-fc-r9100.json) | HOLLOWTECH II | Aluminum/CFRP                                  | BB-R9100 / SM-BB92-41B                           |
| [FC-9000](../data/components/shimano-fc-9000.json)   | HOLLOWTECH II | “Aluminum+CFRP or GFRP”; variant not specified | BB-R9100 / SM-BB92-41B                           |
| [FC-08](../data/components/shimano-fc-08.json)       | HOLLOWTECH II | Aluminum                                       | SM-BBR60 / SM-BB72-41B                           |
| [FC-R8000](../data/components/shimano-fc-r8000.json) | HOLLOWTECH II | Aluminum+CFRP; aluminum for 46/36T             | SM-BBR60 / SM-BB72-41B                           |
| [FC-R7000](../data/components/shimano-fc-r7000.json) | HOLLOWTECH II | Aluminum+GFRP                                  | SM-BBR60 / SM-BB72-41B                           |
| [FC-RS510](../data/components/shimano-fc-rs510.json) | **2-piece**   | Aluminum+Resin                                 | BB-RS501 / BB-RS500-PB                           |

All ten **Crank arm / Material** cells say **Aluminum**, all crank-arm finishes are **Anodized**, and all inner chainrings are **Aluminum**. The existing `chainring_material` string distinguishes outer and inner rings wherever their entries differ. The material descriptions retain the manufacturer's CFRP, GFRP and resin entries and gearing qualifications.

## Manufacturer evidence

The **2025–2026 specification handbook v3.5, dated 15 April 2026**, provides the exact columns:

- [PDF p. 165 / printed p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=165): FC-R9200, FC-R8100, FC-R7100, FC-09 and FC-R9100.
- [PDF p. 166 / printed p. 163](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=166): FC-9000, FC-08, FC-R8000, FC-R7000 and FC-RS510.

The construction rows explicitly identify **HOLLOWTECH II** on nine reviewed models and **2-PIECE CRANKSET** on FC-RS510. An outboard bottom-bracket entry alone does not establish HOLLOWTECH II construction. Existing interface fields remain intact.

The **Outer ring / Material** cells qualify FC-R9200 and FC-R8100's **46/36T** versions as aluminum; their other listed gearing options use the manufacturer's **Aluminum/CFRP** wording. FC-R8000 has the corresponding aluminum-only 46/36T exception. Each canonical record continues to represent its actual **50/34T** weight reference while retaining the documented exception for its other gearing options.

FC-9000's cell literally says **Aluminum+CFRP or GFRP** without associating the alternatives with a particular chainring combination. The data preserves that wording and the unspecified variant association. FC-08's outer and inner rings are both aluminum; FC-R7100/FC-R7000's **GFRP** and FC-RS510's generic **Resin** entries remain distinct.

`compatible_bottom_brackets` records the table's **Recommended bottom bracket** rows, preserving the full manufacturer model codes. These are the recommended threaded and press-fit alternatives for their respective frame standards. Compatibility does not add a bottom bracket to a groupset's inventory.

Every **Without chain/bash guard** cell has a checkmark. That affirmative configuration establishes `includes_chain_guard: false`; it is not inferred from a dash in another row.

## Preserved references and checks

All ten records already cite their exact handbook page, so no duplicate source is appended. The complete baseline audit permits only these sixty specification additions. Existing identities, aliases, memberships, source history, primary documents, weights, chain-compatibility strings, geometry and gearing options are preserved. No new field names or schemas are added, and no gearing-only component records are recreated.

Every canonical reference remains **170 mm, 50/34T, excluding the bottom bracket**, with **110 mm BCD**. The same configuration-specific weight rows corroborate the existing **685 g**, **700 g**, **754 g**, **685 g**, **614 g**, **610 g**, **700 g**, **674 g**, **713.4 g** and **908 g** figures, respectively. No numeric weight changes or configuration substitutions are made.

Validation covers the changed-file hook, catalogue/schema checks, catalogue unit tests and documentation links. Generated checks cover HTML/API/search values, comparison rows and identifiers, material qualifications, source links, affected groupset inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
