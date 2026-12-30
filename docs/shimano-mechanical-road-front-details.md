# Shimano mechanical road front-derailleur details

Reviewed on **25 December 2026** from Shimano's original specification tables. This pass fills **51 absent specification entries across ten existing records**, using only existing fields and schemas.

| Existing record                                                                   | Compatible chain                | Minimum supported large chainring | Chain-guide material | Cable adjuster added | Entries added |
| --------------------------------------------------------------------------------- | ------------------------------- | --------------------------------- | -------------------- | -------------------- | ------------- |
| [FD-R9100](../data/components/shimano-fd-r9100.json), existing braze-on reference | LINKGLIDE, HG 11-speed          | 50T                               | Aluminum             | Yes                  | 6             |
| [FD-9000](../data/components/shimano-fd-9000.json), existing braze-on reference   | LINKGLIDE, HG 11-speed          | 50T                               | Aluminum             | —                    | 5             |
| [FD-R8000-F](../data/components/shimano-fd-r8000-f.json)                          | LINKGLIDE, HG 11-speed          | 46T                               | Steel                | Yes                  | 6             |
| [FD-6800-F](../data/components/shimano-fd-6800-f.json)                            | LINKGLIDE, HG 11-speed          | 46T                               | Steel                | —                    | 5             |
| [FD-6800-B](../data/components/shimano-fd-6800-b.json)                            | LINKGLIDE, HG 11-speed          | 46T                               | Steel                | —                    | 4             |
| [FD-R7000-F](../data/components/shimano-fd-r7000-f.json)                          | LINKGLIDE, HG 11-speed          | 46T                               | Steel                | Yes                  | 6             |
| [FD-5700-F](../data/components/shimano-fd-5700-f.json)                            | HG 10-speed                     | 50T                               | Steel                | —                    | 5             |
| [FD-4700-F](../data/components/shimano-fd-4700-f.json)                            | HG-X 10-speed                   | 46T                               | Steel                | —                    | 5             |
| [FD-R3000-F](../data/components/shimano-fd-r3000-f.json)                          | Not added: source cell is blank | 46T                               | Steel                | —                    | 4             |
| [FD-R2000-F](../data/components/shimano-fd-r2000-f.json)                          | HG 8/7/6-speed                  | 46T                               | Steel                | —                    | 5             |

All ten columns specify a **61–66° chainstay-angle range** and **Down swing** action. The latter is added to nine records; FD-6800-B already records it. Cable adjustment is added only for the three affirmative cells above; a dash does not generate a new negative entry.

## Manufacturer evidence

The **2025–2026 specification handbook v3.5, dated 15 April 2026**, supplies the exact model columns:

- [PDF p. 160 / printed p. 157](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=160): FD-R9100-F, FD-9000-F and FD-R8000-F. The existing unsuffixed Dura-Ace records already represent the braze-on columns. Their **Chain guide / Material** cells say **Aluminum**, while FD-R8000-F's says **Steel**. Link and mounting-bracket materials are separate rows and are not substituted for the chain guide.
- [PDF p. 161 / printed p. 158](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=161): FD-6800-F, FD-6800-B and FD-R7000-F. Each specifies a steel chain guide and LINKGLIDE, HG 11-speed chain compatibility. The existing FD-6800-B weight continues to identify its actual 34.9 mm L-size band.
- [PDF p. 162 / printed p. 159](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162): FD-5700-F and FD-4700-F. Their chain entries differ: **HG 10-speed** and **HG-X 10-speed**, respectively. Adjacent triple columns do not supply data for these doubles.
- [PDF p. 163 / printed p. 160](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=163): FD-R3000-F. Its compatible-chain cell is a dash, so no chain family is inferred from its nine rear speeds.
- [PDF p. 164 / printed p. 161](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=164): FD-R2000-F, including the explicit **HG 8/7/6-speed** chain entry.

The lower endpoint of **Top gear teeth** fills `minimum_large_chainring_teeth`: 50T for the reviewed Dura-Ace and FD-5700-F columns, and 46T for the other seven records. This describes the smallest supported **large** chainring, rather than the inner chainring or tooth difference. Existing maximum chainring sizes and 16T front differences remain intact; the retired top-chainring-range field is not restored.

## Preserved data and checks

Each record already cites its exact handbook page, so no duplicate source is appended. Existing source history, primary documents, weights, mount references, actual weighed clamp diameter, speeds, chainlines, maximum chainring sizes and capacities are unchanged. The three unknown weights remain null. No components, memberships, clamp-option lists, fields or schemas are added.

The complete baseline audit permits only these 51 specification additions. Validation covers the changed-file hook, catalogue/schema checks, catalogue unit tests and documentation links. Generated checks cover HTML/API/search values, comparison rows and identifiers, source links, affected groupset inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
