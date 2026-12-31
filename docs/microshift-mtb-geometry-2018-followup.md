# microSHIFT MTB derailleur geometry and configurations — 19 December 2026

This review uses the original [2018 manufacturer-hosted catalogue](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2018.pdf), retrieved on 19 December. It fills or corrects existing specification values across nine existing components, without changing their weights, identities or groupset memberships. All property names already exist in the catalogue; schemas and application code are unchanged.

## FD-M462D direct-mount reference

**PDF page 37 / printed page 36** has an explicit **FD-M462D** column, separate from the FD-M462B band model. Its capacity and geometry agree with the **FD-M462-B/D** product block on **PDF page 30 / printed page 29**, which explicitly identifies the D direct-mount option. These supply the following values for the [existing FD-M462D record](../data/components/microshift-fd-m462d.json):

| Specification                      | Selected value                     |
| ---------------------------------- | ---------------------------------- |
| Maximum front chainring difference | 14T, explicitly listed as capacity |
| Largest-chainring limits           | 34–42T                             |
| Chainline                          | 48.8 mm                            |
| Chainstay angle                    | 66–69°                             |
| Cable route                        | Unresolved: dual pull / down pull  |

The 34–42T range fills the existing `minimum_large_chainring_teeth` and `maximum_chainring_teeth` properties. Its 14T front difference comes directly from the capacity row, rather than from subtracting the endpoints of that range.

The **2018 product block explicitly covering B/D models says dual pull**, while the **D-specific technical-table column says down pull**. The publication identifies no configuration difference that resolves those statements. The record therefore uses `cable_route: null` and retains both exact references in `specification_reference_note`, preserving the discrepancy without selecting either route.

The existing **140 g** direct-mount weight and its primary 2016–2017 technical document remain unchanged. The **2018 product block explicitly lists 140 g (D)**, confirming that reference. Its technical table instead marks the weight cell **140 g (B)** under the D-model column; that ambiguous mount qualifier is not used to select a direct-mount weight. No clamp diameter is invented for the direct-mount assembly.

## Six missing lower largest-chainring limits

The same page gives exact model-specific top-gear ranges for these existing records:

| Model                                                   | Existing mount | Manufacturer largest-chainring range | Newly filled minimum |
| ------------------------------------------------------- | -------------- | ------------------------------------ | -------------------: |
| [FD-M612D](../data/components/microshift-fd-m612d.json) | Direct mount   | 44–38T                               |                  38T |
| [FD-M613D](../data/components/microshift-fd-m613d.json) | Direct mount   | 42–40T                               |                  40T |
| [FD-M852B](../data/components/microshift-fd-m852b.json) | Clamp          | 44–38T                               |                  38T |
| [FD-M852D](../data/components/microshift-fd-m852d.json) | Direct mount   | 44–38T                               |                  38T |
| [FD-M853B](../data/components/microshift-fd-m853b.json) | Clamp          | 42–40T                               |                  40T |
| [FD-M853D](../data/components/microshift-fd-m853d.json) | Direct mount   | 42–40T                               |                  40T |

Each gains only `minimum_large_chainring_teeth` and a citation to its own technical-table column. The upper largest-chainring values already exist and remain intact. The lower endpoint describes the smallest supported **largest** chainring, not an inner-ring size or a maximum front-chainring difference. No retired top-chainring field is restored.

The exact B/D columns preserve the existing band/direct-mount identities and weighed configurations. No weight, mounting option, adapter inclusion or specification is copied across those distinct model codes.

## RD-M85 front-speed options

**PDF page 34 / printed page 33** explicitly labels the two product headings:

| Model                                                 | Manufacturer heading     | Recorded front-speed options |
| ----------------------------------------------------- | ------------------------ | ---------------------------- |
| [RD-M85L](../data/components/microshift-rd-m85l.json) | Long cage, 2/3×10-speed  | `[2, 3]`                     |
| [RD-M85S](../data/components/microshift-rd-m85s.json) | Short cage, 1/2×10-speed | `[1, 2]`                     |

These source the existing `available_front_speeds` property directly. The accompanying `front_speed_reference_note` scopes the options to the documented ten-speed configurations; it does not promise every combination with another separately recorded rear-speed option. Neither model is assigned an arbitrary single `front_speeds` value.

Their existing rear speeds, capacities, sprocket limits, weights and identities remain unchanged. Their maximum front-chainring tooth differences remain explicitly null: those limits are not calculated from total capacity and sprocket range or inferred from cage length.

## Verification

Exact model columns, mount labels, capacity, chainring ranges, chainline, routing and product-heading configurations were checked visually against the original manufacturer PDF. Checks verify that all property names already exist, only the reviewed specification values/citations change, and all nine weights, prior source citations and canonical identities remain intact.

Catalogue/Python validation and generated API/search/page/sitemap checks cover the data. Existing CI staging and production suites cover functionality. No per-model Playwright assertions are added, and deployment remains manual.
