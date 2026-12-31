# microSHIFT MTB thumb and bar-end pairs — 19 December 2026

This review adds four missing weighted control pairs using existing record fields and schemas. It preserves every existing component, groupset identity and introduction-year reference.

## Complete pair references

The original [2026 manufacturer catalogue, PDF spread 16 / printed page 27](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf#page=16), retrieved on 18 December, names these exact complete sets separately from the single right-hand and SRAM-compatible controls:

| Model                                               | Mounting style | Rear speeds | Front options   | Manufacturer pair weight |
| --------------------------------------------------- | -------------- | ----------: | --------------- | -----------------------: |
| [SL-M10](../data/components/microshift-sl-m10.json) | Flat bar thumb |          10 | Double / triple |                    128 g |
| [SL-M11](../data/components/microshift-sl-m11.json) | Flat bar thumb |          11 | Double / triple |                    128 g |
| [BS-M10](../data/components/microshift-bs-m10.json) | Bar end        |          10 | Double / triple |                    150 g |
| [BS-M11](../data/components/microshift-bs-m11.json) | Bar end        |          11 | Double / triple |                    150 g |

All four rows explicitly describe plural shifters, a **2/3×10** or **2/3×11** configuration, **left friction** and **right index/friction**. These supply `weight_basis: "Pair"`, `rear_speeds`, `available_front_speeds: [2, 3]`, `front_shifting` and `right_shifter_mode`. No single front-speed count is chosen for the two supported configurations.

The original [2018 catalogue, PDF page 32 / printed page 31](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2018.pdf#page=32), downloaded and reviewed on 19 December, independently names each model and explicitly labels the same **128 g (Pair)** and **150 g (Pair)** references. The weights are directly published totals, without doubling a single control or adding unrelated sides. Cable and housing inclusion is unspecified.

The older product block calls the left mode **micro-index**; the 2026 rows say **friction**. The selected specification follows the newer dated wording, with the older wording and citation retained in `specification_reference_note`. No mechanical equivalence between those descriptions is asserted.

## Historical range association

The [2018 technical table, PDF page 36 / printed page 35](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2018.pdf#page=36), explicitly places **SL-M11 and BS-M11 under XCD**, with eleven rear speeds, and **SL-M10 and BS-M10 under XLE**, with ten rear speeds. Those exact manufacturer series columns establish membership in the existing **XCD 11** and **XLE 10** groupsets.

The 2026 catalogue lists all four under **MTB Non-Group Components**. The records explain that their groupset associations follow the historical 2018 table, rather than implying that every later non-group item belongs to XCD or XLE. Shimano MTB compatibility alone does not establish membership in any Shimano groupset, and no SRAM variant's compatibility is transferred to these models.

The groupsets' existing availability years remain unchanged. A model's documented 2018 classification does not establish its first introduction or promise it appeared in every earlier edition. Existing XCD trigger controls, XLE single controls and the distinct road-oriented A/T-series thumb and bar-end sets retain their own records.

## Verification

The 2026 model, mode and weight rows, the 2018 explicit pair figures and the exact series-column boundaries were checked visually against the original manufacturer PDFs. Validation checks that every property name already exists, all four canonical IDs are new and unique, and existing component files remain unchanged.

Catalogue/Python validation and generated API/search/page/sitemap checks cover the additions, including pair bases, front options, right modes and Git-derived modification dates. Existing CI browser suites cover functionality. No per-model Playwright assertions are added. Deployment remains manual.
