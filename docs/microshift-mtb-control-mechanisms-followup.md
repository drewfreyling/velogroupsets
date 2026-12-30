# microSHIFT MTB shifter mechanisms and clamps — 19 December 2026

This review fills **42 missing specification values across nine existing controls**, using existing property names. It changes no weight, identity, membership, speed configuration or primary technical document. Schemas and application code are unchanged.

## Manufacturer evidence

The original [2016–2017 catalogue, PDF page 27 / printed page 26](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf#page=27) names the exact models and the corresponding `-3` triple options. Its technical table explicitly supplies:

- **Bearings inside mechanism: Y or N**, distinguishing bearing-equipped models from those without bearings.
- **Shift cable adjuster: Y** for the reviewed controls.
- **Clamp band: 22.2 mm**.
- **Shift cable: Stainless slick**.
- **Function for front shifting: Index** for the reviewed double/triple sets.

The original [2018 catalogue, PDF page 36 / printed page 35](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2018.pdf#page=36), downloaded and reviewed on 19 December, corroborates those rows and names the triple options in parentheses. Its crosses and dashes agree with the earlier table's explicit Y/N bearing entries. Negative bearing values therefore come from an explicit manufacturer N, rather than an omitted feature or a photograph.

## Filled specifications

| Existing control                                          | Mechanism bearings | Other newly recorded values                                                                       |
| --------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------- |
| [SL-M850-2](../data/components/microshift-sl-m850-2.json) | No                 | 22.2 mm clamp, cable adjuster, stainless slick cable, indexed double front shifting               |
| [SL-M850-3](../data/components/microshift-sl-m850-3.json) | No                 | 22.2 mm clamp, cable adjuster, stainless slick cable, indexed triple front shifting               |
| [SL-M760-2](../data/components/microshift-sl-m760-2.json) | No                 | 22.2 mm clamp, cable adjuster, stainless slick cable, indexed double front shifting               |
| [SL-M760-3](../data/components/microshift-sl-m760-3.json) | No                 | 22.2 mm clamp, cable adjuster, stainless slick cable, indexed triple front shifting               |
| [SL-M860-2](../data/components/microshift-sl-m860-2.json) | Yes                | 22.2 mm clamp, cable adjuster, stainless slick cable, indexed double front shifting               |
| [SL-M860-3](../data/components/microshift-sl-m860-3.json) | Yes                | 22.2 mm clamp, cable adjuster, stainless slick cable, indexed triple front shifting               |
| [SL-M859](../data/components/microshift-sl-m859.json)     | No                 | 22.2 mm clamp, cable adjuster, stainless slick cable, indexed double/triple front shifting        |
| [SL-M759-3](../data/components/microshift-sl-m759-3.json) | No                 | 22.2 mm clamp, cable adjuster, stainless slick cable; its indexed triple mode is already recorded |
| [SL-M861R](../data/components/microshift-sl-m861r.json)   | Yes                | Cable adjuster and stainless slick cable; its 22.2 mm clamp is already recorded                   |

The reused properties are `bearings`, `cable_adjuster`, `shift_inner_cable_material`, `clamp_diameter_mm` and `front_shifting`. The cable material retains the manufacturer's wording. This is a cable specification, not a claim about housing or other hardware included in a weight.

The 22.2 mm value describes the actual handlebar clamp interface, not a list of available front-derailleur band sizes. Bearing flags describe the **shifting mechanism**, not a bottom bracket, hub, pulley or generic performance rating. The indexed front function does not establish rear indexing or a trimming feature.

The tables' shared “Double” front row lists `-3` models as options; the original option row explicitly labels those models “For triple chainring”. Their existing triple counts remain intact. SL-M859 retains its supported double/triple options rather than receiving an arbitrary single front-speed count. SL-M759-3 is kept separate from the later unsuffixed SL-M759 set.

SL-M861R remains a genuine single right-hand 1×11 control. No left counterpart or pair weight is invented. The different SL-M851-R model and its dated 112/113 g references are outside this batch; nothing is transferred between the two codes. No range membership is inferred from a later catalogue's changed family headings.

## Verification

The original table columns, shared-cell boundaries, named triple options and Y/N rows were checked visually. A comparison with the Git baseline verifies all 42 additions, existing property names, unchanged prior fields and citations, and the absence of new records or schema changes. Catalogue/Python validation and generated API/search/page/sitemap checks cover the data; CI browser suites cover functionality. No per-model Playwright assertions are added. Deployment remains manual.
