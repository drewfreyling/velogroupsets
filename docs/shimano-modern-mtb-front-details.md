# Shimano XTR, XT, SLX and Deore front-derailleur details

Reviewed on **26 December 2026** from Shimano's original manufacturer tables. This pass fills **52 absent specification entries across thirteen existing records**, using existing field names and schemas.

| Existing record                                                | Minimum supported large chainring | Chain-guide material | Additional chain/routing detail                 | Entries added |
| -------------------------------------------------------------- | --------------------------------- | -------------------- | ----------------------------------------------- | ------------- |
| [FD-M9100-D](../data/components/shimano-fd-m9100-d.json)       | 38T                               | Aluminum             | Existing entries preserved                      | 3             |
| [FD-M9100-M](../data/components/shimano-fd-m9100-m.json)       | 38T                               | Aluminum             | Existing entries preserved                      | 3             |
| [FD-M8100-D](../data/components/shimano-fd-m8100-d.json)       | 36T                               | Steel                | Existing entries preserved                      | 3             |
| [FD-M8100-M](../data/components/shimano-fd-m8100-m.json)       | 36T                               | Steel                | Existing entries preserved                      | 3             |
| [FD-M7100-D](../data/components/shimano-fd-m7100-d.json)       | 36T                               | Steel                | Existing entries preserved                      | 3             |
| [FD-M7100-M](../data/components/shimano-fd-m7100-m.json)       | 36T                               | Steel                | Existing entries preserved                      | 3             |
| [FD-M7025-11-D](../data/components/shimano-fd-m7025-11-d.json) | 34T                               | Steel                | LINKGLIDE, HG 11-speed; Dual pull               | 6             |
| [FD-M7025-11-H](../data/components/shimano-fd-m7025-11-h.json) | 34T                               | Steel                | LINKGLIDE, HG 11-speed; Dual pull               | 6             |
| [FD-M7025-11-L](../data/components/shimano-fd-m7025-11-l.json) | 34T                               | Steel                | LINKGLIDE, HG 11-speed; **Down pull exclusive** | 6             |
| [FD-M6000-D](../data/components/shimano-fd-m6000-d.json)       | 40T                               | Steel                | Existing entries preserved                      | 3             |
| [FD-M6000-E](../data/components/shimano-fd-m6000-e.json)       | 40T                               | Steel                | Existing entries preserved                      | 3             |
| [FD-M5100-D](../data/components/shimano-fd-m5100-d.json)       | 36T                               | Steel                | Existing entries preserved                      | 3             |
| [FD-M611-D](../data/components/shimano-fd-m611-d.json)         | 40T                               | Steel                | HG-X 10-speed; Dual pull / Top pull exclusive   | 7             |

Every model also gains the table's explicitly listed **aluminum base bracket**, using the existing `bracket_material` field. The three FD-M7025 variants and FD-M611-D gain their exact **66–69° chainstay-angle range**.

## Manufacturer evidence

The **2025–2026 specification handbook v3.5, dated 15 April 2026**, supplies the exact columns:

- [PDF p. 33 / printed p. 30](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=33): FD-M9100-D/M and FD-M8100-D/M. The **Chain guide / Material** row explicitly lists **Aluminum** for the XTR models and **Steel** for XT. XTR's **Top gear teeth** is fixed at **38T**; XT lists **36–38T**.
- [PDF p. 34 / printed p. 31](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=34): FD-M7100-D/M and FD-M7025-11-D/H/L. The former list **36–38T**; the latter list **34–38T**. The cable-route rows explicitly distinguish FD-M7025-11-L's **Down-pull exclusive** checkmark from D/H's **Dual-pull** checkmarks.
- [PDF p. 37 / printed p. 34](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=37): FD-M6000-D/E, **40–42T** large chainring, steel guide and aluminum base bracket.
- [PDF p. 38 / printed p. 35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=38): FD-M5100-D, fixed **36T** large chainring, steel guide and aluminum base bracket.
- [PDF p. 40 / printed p. 37](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=40): FD-M611-D, **40–42T** large chainring, HG-X 10-speed chain, 66–69° angle range, steel guide, aluminum base bracket and both **Dual-pull / Top-pull exclusive** options.

The lower endpoint of **Top gear teeth** supplies `minimum_large_chainring_teeth`. It describes the smallest supported **large** chainring, not the inner chainring or total front difference. Existing maximums, discrete options and compatible chainring combinations remain unchanged. Link materials are separate from the **Chain guide / Material** and **Rear clamp band, base bracket / Material** rows and are not substituted for either.

FD-M611-D also gains the explicit **10T Applicable top-mid tooth difference**, using `applicable_top_middle_difference_teeth`. This remains separate from its existing **18T** total/front difference. Its existing selected **Dual pull** route is preserved while `available_cable_routes` records both manufacturer-listed options. The two FD-M6000 triples already record their corresponding 10T top-to-middle difference.

## Preserved data and checks

All thirteen records already cite their exact handbook page, so no duplicate source is appended. Existing identities, groupset memberships, source history, primary documents, speeds, mounts, actual weighed clamp diameters, chainlines and conditional chainline configurations are preserved. No clamp-availability lists, adapter inventories, new field names or schemas are added.

Weights and their descriptions remain unchanged. The ten known references retain their actual mounts and configurations. FD-M6000-D, FD-M6000-E and FD-M5100-D retain null weights because the reviewed cells are dashes. FD-M611-D keeps its previously sourced **146 g** reference; the newer table's blank weight cell does not override an existing published figure.

The complete baseline audit permits only these 52 specification additions. Validation covers the changed-file hook, catalogue/schema checks, catalogue unit tests and documentation links. Generated checks cover HTML/API/search values, comparison rows and identifiers, source links, affected groupset inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
