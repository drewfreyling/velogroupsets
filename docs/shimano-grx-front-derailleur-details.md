# Shimano GRX front-derailleur details

Reviewed on **25 December 2026** from original manufacturer specification tables. This pass fills **46 absent specification entries across seven existing records**, using only existing field names and schemas. The existing FD-RX815 record explicitly references FD-RX815-F; both retain their current identities and share that documented configuration.

| Existing record                                                                     | Compatible chain       | Chainstay-angle range | Additional control detail       | Entries added |
| ----------------------------------------------------------------------------------- | ---------------------- | --------------------- | ------------------------------- | ------------- |
| [FD-RX400-F](../data/components/shimano-fd-rx400-f.json)                            | HG-X 10-speed          | 63–66°                | Cable adjuster                  | 6             |
| [FD-RX810-F](../data/components/shimano-fd-rx810-f.json)                            | LINKGLIDE, HG 11-speed | 63–66°                | Cable adjuster                  | 6             |
| [FD-RX810-F-LE](../data/components/shimano-fd-rx810-f-le.json)                      | LINKGLIDE, HG 11-speed | 63–66°                | Cable adjuster                  | 7             |
| [FD-RX820](../data/components/shimano-fd-rx820.json)                                | HG 12-speed            | 63–66°                | Cable adjuster                  | 7             |
| [FD-RX815-F](../data/components/shimano-fd-rx815-f.json)                            | LINKGLIDE, HG 11-speed | 61–66°                | E-TUBE PROJECT firmware updates | 6             |
| [FD-RX815](../data/components/shimano-fd-rx815.json), existing FD-RX815-F reference | LINKGLIDE, HG 11-speed | 61–66°                | E-TUBE PROJECT firmware updates | 7             |
| [FD-RX825](../data/components/shimano-fd-rx825.json)                                | HG 12-speed            | 63–66°                | E-TUBE PROJECT firmware updates | 7             |

Each record also gains **Down swing** action, a **steel chain-guide cage** and **46T minimum supported large chainring**. Four records gain the table's explicit **17T total capacity**, matching their existing maximum front-chainring difference. No capacity is calculated from a crankset configuration.

## Manufacturer evidence

The [2025–2026 specification handbook v3.5, dated 15 April 2026, PDF p. 114 / printed p. 111](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=114) provides exact columns for FD-RX820, FD-RX810-F, FD-RX810-F-LE and FD-RX400-F. All four have Down swing action, cable adjustment, a 63–66° chainstay-angle range and a steel chain guide. Chain compatibility is taken separately from each column, including FD-RX400-F's HG-X 10-speed entry.

The [same handbook, PDF p. 103 / printed p. 100](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=103), provides FD-RX825 and FD-RX815-F. Both have Down swing action, steel chain guides and affirmative E-TUBE PROJECT firmware-update entries. FD-RX815-F's **61–66°** range remains distinct from FD-RX825's **63–66°** range. The existing family record's `reference_model: "FD-RX815-F"` establishes which published configuration it represents.

The **Top gear teeth** row is **46–48T**, except FD-RX400-F's fixed **46T**. Its lower endpoint fills the existing `minimum_large_chainring_teeth` field. This identifies the smallest supported **large** chainring, not the inner chainring; existing 48T or 46T maximums remain unchanged. The removed top-chainring-range field is not restored.

## Preserved data and checks

All seven records already cite their exact handbook page, so no duplicate citation is appended. Existing source titles, retrieval dates, primary documents, weights, mount references, speeds, chainlines, maximum chainring sizes and front differences remain intact. Weights stay **96 g** for the mechanical braze-on models, **135 g** for the FD-RX815-F references and **142 g** for FD-RX825. No clamp-size inventories, per-lever port fields, new components or new schema fields are introduced.

The complete baseline audit permits only the 46 specification additions. Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. Generated checks cover HTML/API/search values, source links, comparison identifiers, affected groupset inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
