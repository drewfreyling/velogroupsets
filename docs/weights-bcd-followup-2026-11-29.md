# Weight and BCD source review — 29 November 2026

This review fills BCDs for **14 existing Shimano cranksets**, adds a spindle-specific weight to **BB-7400**, and adds **two weighted microSHIFT short-reach control pairs**. Evidence comes from original manufacturer service instructions, the Shimano specification handbook and the microSHIFT 2025 catalogue. Scanned tables were checked visually after OCR. Existing component identities and primary technical-document links remain unchanged; the two new control pairs have their own IDs.

## Shimano crankset dimensions

| Existing component                                       | BCD (mm) | Manufacturer source                                                                                                                                   |
| -------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| [FC-5700](../data/components/shimano-fc-5700.json)       | 130      | [2014–2015 specifications, PDF 127 / printed 124](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=127) |
| [FC-6207](../data/components/shimano-fc-6207.json)       | 130      | [N-30, PDF 1](https://si.shimano.com/en/pdfs/si/N-30/SI-N-30-000-00-ENG.pdf#page=1)                                                                   |
| [FC-M737](../data/components/shimano-fc-m737.json)       | 94 / 58  | [SI-F130B, PDF 1](https://si.shimano.com/en/pdfs/si/F130B/SI-F130B-000-00-ENG.pdf#page=1)                                                             |
| [FC-M751](../data/components/shimano-fc-m751.json)       | 104 / 64 | [SI-F650F, PDF 1](https://si.shimano.com/en/pdfs/si/F650F/SI-F650F-000-ENG.pdf#page=1)                                                                |
| [FC-M752](../data/components/shimano-fc-m752.json)       | 104 / 64 | Same document, exact FC-M752 column                                                                                                                   |
| [FC-M739-4](../data/components/shimano-fc-m739-4.json)   | 104 / 64 | [SI-F530A, PDF 1, four-arm column](https://si.shimano.com/en/pdfs/si/F530A/SI-F530A-000-00-ENG.pdf#page=1)                                            |
| [FC-MC34](../data/components/shimano-fc-mc34.json)       | 94 / 58  | [SI-F320D, PDF 1](https://si.shimano.com/en/pdfs/si/F320D/SI-F320D-000-00-ENG.pdf#page=1)                                                             |
| [FC-MC36](../data/components/shimano-fc-mc36.json)       | 94 / 58  | Same document, shared FC-MC36 / FC-MC34 BCD row                                                                                                       |
| [FC-MC32](../data/components/shimano-fc-mc32.json)       | 94 / 58  | [SI-F220B, PDF 1](https://si.shimano.com/en/pdfs/si/F220B/SI-F220B-000-00-ENG.pdf#page=1)                                                             |
| [FC-M730-SG](../data/components/shimano-fc-m730-sg.json) | 110 / 74 | [T-30A, PDF 1](https://si.shimano.com/en/pdfs/si/T-30A/SI-T-30A-000-00-ENG.pdf#page=1)                                                                |
| [FC-MT60-SG](../data/components/shimano-fc-mt60-sg.json) | 110 / 74 | Same document, explicitly named model                                                                                                                 |
| [FC-M500](../data/components/shimano-fc-m500.json)       | 110 / 74 | Same document, explicitly named model                                                                                                                 |
| [FC-M400](../data/components/shimano-fc-m400.json)       | 110 / 74 | Same document, explicitly named model                                                                                                                 |
| [FC-M300](../data/components/shimano-fc-m300.json)       | 110 / 74 | Same document, explicitly named model                                                                                                                 |

The larger diameter on these triples serves the outer and middle rings; the smaller serves the inner ring. N-30 calls FC-6207's dimension **“Gear setting pitch dia.”** and explicitly gives 130 mm. The FC-M739 four-arm column gives **104 / 64 mm**, while the five-arm column gives **94 / 58 mm**; this pass uses only the actual four-arm record. Merged table cells were read against their named model columns, rather than transferring a neighbouring model's dimension.

All existing crankset weights, weight descriptions, arm lengths, ring combinations and bottom-bracket exclusions are preserved. Unknown masses remain null. The FC-5700 dimension source also prints an integrated-BB assembly weight; that figure does not replace the existing crankset-only reference. A shared BCD is not a chainring-compatibility claim. See the [BCD review](shimano-crankset-bcd.md) and [weight guidelines](weights-guidelines.md#cranksets).

## BB-7400 weight

[Shimano service instruction N-69](https://si.shimano.com/en/pdfs/si/N-69/SI-N-69-000-00-ENG.pdf#page=1), copyright August 1984, explicitly lists **BB-7400: 314 g, spindle length 112 mm**. Its separate dimension row matches that spindle to a **68 mm shell**. This fills the existing [BB-7400 record](../data/components/shimano-bb-7400.json), whose earlier brochure source did not select a weighed spindle length.

The weight covers the complete square-taper bottom-bracket assembly. The source lists multiple cup-thread standards but does not identify which was used for the weight. No thread variant is invented, and the figure is not applied to the 113 mm spindle / 70 mm shell version. It is a manufacturer-listed reference, not a contributor measurement or a crankset deduction.

N-69 labels another row **“Gear pitch radius”**. This pass does not interpret that wording as a BCD or double its number; FC-7400's missing BCD needs an unambiguous dimensional reference. The separate BB weight and spindle selection are explicit and unaffected by that wording.

## microSHIFT short-reach control pairs

The [2025 catalogue, PDF page 24 / printed page 43](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf#page=24), explicitly lists each short-reach side and weight in its R10 table:

| New pair                                                                        | Left control         | Right control        | Calculated pair weight |
| ------------------------------------------------------------------------------- | -------------------- | -------------------- | ---------------------: |
| [R10 short-reach 2×10](../data/components/microshift-sb-r402k-short-reach.json) | SB-R402K(S)-L, 226 g | SB-R402K(S)-R, 230 g |                  456 g |
| [R10 short-reach 3×10](../data/components/microshift-sb-r403k-short-reach.json) | SB-R403K(S)-L, 226 g | SB-R402K(S)-R, 230 g |                  456 g |

These are complete left/right shift/brake lever pairs. Each record retains the exact two side models, both input masses, `weight_basis: "Pair"` and `weight_method: "Sum of manufacturer side weights"`. Both totals follow the [approved pair-weight method](weights-guidelines.md#shifters); no missing side is inferred or doubled. The source does not state cable/housing inclusion or a numerical reach dimension, so neither is invented.

The manufacturer-labelled **short-reach** variants retain separate identities from the original standard-reach SB-R402K and SB-R403K pairs. Those existing records keep their 2016–2017 manufacturer pair weights and citations. The new pair model labels identify both actual side codes, including the shared right-hand control in the triple pair. The catalogue table itself establishes R10 membership; it does not date the short-reach variants to the groupset's start year.
