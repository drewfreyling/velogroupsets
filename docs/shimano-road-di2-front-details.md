# Shimano road Di2 front-derailleur details

Reviewed on **25 December 2026** from Shimano's original specification table. This pass fills **42 absent specification entries across six existing records**, using only existing field names and schemas.

| Existing record                                                                           | Compatible chain       | Minimum supported large chainring | Chain-guide material | Entries added |
| ----------------------------------------------------------------------------------------- | ---------------------- | --------------------------------- | -------------------- | ------------- |
| [FD-R9250](../data/components/shimano-fd-r9250.json)                                      | HG 12-speed            | 46T                               | Aluminum             | 7             |
| [FD-R8150](../data/components/shimano-fd-r8150.json)                                      | HG 12-speed            | 46T                               | Steel                | 7             |
| [FD-R7150](../data/components/shimano-fd-r7150.json)                                      | HG 12-speed            | 50T                               | Steel                | 7             |
| [FD-R9150](../data/components/shimano-fd-r9150.json)                                      | LINKGLIDE, HG 11-speed | 50T                               | Aluminum             | 7             |
| [FD-R8050](../data/components/shimano-fd-r8050.json)                                      | LINKGLIDE, HG 11-speed | 46T                               | Steel                | 7             |
| [FD-6870](../data/components/shimano-fd-6870.json), existing FD-6870-F braze-on reference | LINKGLIDE, HG 11-speed | 46T                               | Steel                | 7             |

Each model also gains **Down swing** action, a **61–66° chainstay-angle range**, an **aluminum base bracket** and the table's affirmative **firmware update by E-TUBE PROJECT** entry.

## Manufacturer evidence

The [2025–2026 specification handbook v3.5, dated 15 April 2026, PDF p. 130 / printed p. 127](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130), provides all six exact columns. The existing FD-6870 record explicitly represents the braze-on assembly; the table calls that column FD-6870-F. This review preserves its canonical identity.

The **Chain guide / Material** cells supply `cage_material`: aluminum for FD-R9250 and FD-R9150, steel for the other four. The **Rear clamp band, base bracket / Material** row separately supplies `bracket_material: "Aluminum"` for all six. Outer-link and inner-link materials are distinct rows; their CFRP, GFRP or titanium entries are not transferred to the guide or bracket.

The lower endpoint of **Top gear teeth** supplies `minimum_large_chainring_teeth`. FD-R9250 supports a 46T large chainring, whereas FD-R9150 starts at 50T; FD-R7150 also starts at 50T, unlike FD-R8150's 46T. These are limits on the **large** chainring, not the inner chainring or front tooth difference. Existing maximum chainring sizes and 16T normal front differences remain unchanged. FD-R8050's separate **17T, use with E-BIKE** capacity note is not promoted to an unconditional front difference.

All six **Firmware update by E-TUBE PROJECT** cells have checkmarks. This establishes firmware-update support; it does not establish wireless shifting. Port counts are not placed in shifter-specific per-lever fields, and separate clamp-adapter options are not added to these braze-on references.

## Preserved data and checks

All six records already cite this exact handbook page, so no duplicate source is appended. Existing source history, primary documents, mounts, speeds, chainlines, maximum chainring sizes and capacities are preserved. Existing weights remain **96 g**, **110 g**, **142 g**, **104 g**, **132 g** and **138.5 g**, respectively. No components, memberships, field names or schemas are added.

The complete baseline audit permits only these 42 specification additions. Validation covers the changed-file hook, catalogue/schema checks, catalogue unit tests and documentation links. Generated checks cover HTML/API/search values, comparison rows and identifiers, source links, affected groupset inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
