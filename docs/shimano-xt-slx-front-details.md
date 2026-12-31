# Shimano XT and SLX front-derailleur details

Reviewed on **26 December 2026** from Shimano's original manufacturer tables. This pass fills **52 absent specification entries across ten existing records**, using existing field names and schemas.

| Existing record                                          | Minimum supported large chainring | Chainstay-angle range    | Chain-guide material | Entries added |
| -------------------------------------------------------- | --------------------------------- | ------------------------ | -------------------- | ------------- |
| [FD-M785](../data/components/shimano-fd-m785.json)       | 38T                               | 66–69°, already recorded | Steel                | 3             |
| [FD-M785-E2](../data/components/shimano-fd-m785-e2.json) | 38T                               | 66–69°                   | Steel                | 6             |
| [FD-M786](../data/components/shimano-fd-m786.json)       | 38T                               | 66–69°, already recorded | Steel                | 3             |
| [FD-M786-D](../data/components/shimano-fd-m786-d.json)   | 38T                               | 66–69°, already recorded | Steel                | 3             |
| [FD-M770](../data/components/shimano-fd-m770.json)       | 44T                               | 66–69°, already recorded | Steel                | 3             |
| [FD-M771](../data/components/shimano-fd-m771.json)       | 44T                               | 66–69°                   | Steel                | 7             |
| [FD-M771-D](../data/components/shimano-fd-m771-d.json)   | 44T                               | 66–69°                   | Steel                | 6             |
| [FD-M772A](../data/components/shimano-fd-m772a.json)     | 44T                               | **63–66°**               | Steel                | 6             |
| [FD-M660](../data/components/shimano-fd-m660.json)       | 44T                               | 66–69°                   | Steel                | 8             |
| [FD-M661](../data/components/shimano-fd-m661.json)       | 44T                               | 66–69°                   | Steel                | 7             |

## Manufacturer evidence

The **2025–2026 specification handbook v3.5, dated 15 April 2026**, supplies exact columns on [PDF p. 35 / printed p. 32](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=35) for FD-M785, FD-M785-E2, FD-M786, FD-M786-D and FD-M770, and [PDF p. 36 / printed p. 33](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=36) for FD-M771, FD-M771-D, FD-M772A, FD-M660 and FD-M661.

The lower endpoint of **Top gear teeth** supplies `minimum_large_chainring_teeth`. The four double front derailleurs list **38–44T**. The triple columns list fixed **44T**, except FD-M770 and FD-M772A, which list distinct **44T / 48T** options. Their existing maximums and option lists remain unchanged; the new lower limit does not imply additional intermediate options. This describes the **large** chainring, not the inner chainring or front tooth difference.

The **Chainstay angle** row supplies six missing ranges. FD-M772A's explicit **63–66°** remains distinct from the other models' **66–69°**. All ten **Chain guide / Material** cells say **Steel**. Nine **Rear clamp band, base bracket / Material** cells say **Aluminum**; FD-M771-D's is a dash, so it gains no bracket-material entry. Aluminum in a separate link row is not substituted for its bracket.

Six missing compatible-chain entries are added: **HG-X 10-speed** for FD-M785-E2 and **HG 9-speed** for FD-M771, FD-M771-D, FD-M772A, FD-M660 and FD-M661. Existing matching chain entries on the other four models are preserved.

## Action, routing and triple-chainring differences

FD-M660 gains the table's affirmative **Top swing** action. Five models gain an unqualified **Dual pull** cable-route entry: FD-M785-E2, FD-M771, FD-M771-D, FD-M660 and FD-M661. Existing action and routing entries remain intact.

FD-M786 and FD-M786-D already preserve both **Dual pull** and **Top pull exclusive** options; no single route is added alongside their option lists. FD-M772A's dual-pull cell is qualified, so this pass does not turn it into an unconditional cable-route value or collapse the routing options into one selected route. No clamp-availability lists or adapter inventories are added.

The five newly reviewed triple columns on PDF p. 36 explicitly list **12T Applicable top-mid tooth difference**. That value fills the existing `applicable_top_middle_difference_teeth` field. FD-M770 already records 12T. This top-to-middle value stays separate from all six triples' existing **22T total front difference**. The doubles retain their existing **14T** front difference; no top-to-middle difference is inferred for them.

## Preserved data and checks

All ten records already cite their exact handbook page, so no duplicate citation is appended. Source history, primary documents, identities, groupset memberships, speeds, mounts, actual weighed clamp diameters, chainlines, maximum chainring sizes and capacities are preserved. Weights remain **136 g**, **127 g**, **155 g**, **146 g**, **152 g**, **155 g**, **147 g**, **160 g**, **155 g** and **158 g**, respectively. No field names or schemas are added.

The complete baseline audit permits only these 52 specification additions. Validation covers the changed-file hook, catalogue/schema checks, catalogue unit tests and documentation links. Generated checks cover HTML/API/search values, comparison rows and identifiers, source links, affected groupset inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
