# microSHIFT catalogue coverage

The [29 November Sword and Campagnolo follow-up](campagnolo-microshift-bcd-weights.md) fills the six missing Sword/Sword Black crankset BCDs from exact manufacturer model pages, preserving the asymmetric patterns and distinct single/double configurations.

The first microSHIFT import was reviewed on **14 November 2026**, using the original manufacturer [2017 catalogue download](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf), also linked from its [official catalogue archive](https://www.microshift.com/pdf-catalog/). The uploaded copy was inspected locally; the canonical citations retain the original manufacturer URL. The PDF and page images are not redistributed in the repository.

The publication's index explicitly labels it **2016–2017**, and its opening pages say **2016 New Product Information**. Groupsets use **2016 as documented availability**, not as a claim that every family was first launched that year. The generation notes preserve that distinction. Printed page numbers are one less than PDF page numbers: printed p. 24 is PDF p. 25.

## Ranges

| Category | Range     | Main printed pages |
| -------- | --------- | ------------------ |
| Road     | Arsis 11  | 4–5                |
| Road     | Centos 11 | 4, 6               |
| Road     | Centos 10 | 2, 4, 7            |
| Road     | R10       | 4, 8               |
| Road     | R9        | 4, 9               |
| Road     | R8        | 4, 10              |
| MTB      | XCD 11    | 1, 17              |
| MTB      | XCD 10    | 18                 |
| MTB      | XLE 10    | 1, 19              |
| MTB      | Marvo LT  | 20                 |
| MTB      | Mezzo 8   | 20                 |

These are **11 catalogue offerings and 87 component records**. Family labels identify groupsets where no separate numeric series code is published. The R10/R9/R8 display names use “Road” with the manufacturer's model label; all component links use their actual model numbers.

| Component type    | Records | Known weights | Unknown weights |
| ----------------- | ------- | ------------- | --------------- |
| Rear derailleurs  | 21      | 21            | 0               |
| Front derailleurs | 29      | 20            | 9               |
| Shifter pairs     | 30      | 27            | 3               |
| Cassettes         | 7       | 7             | 0               |
| Total             | 87      | 75            | 12              |

Coverage in this first review follows this edition. The later [modern range review](modern-mtb-gravel.md) adds ADVENT X, Acolyte and Sword. ADVENT was outside those two reviews; it is now included in the later ADVENT/Super Short follow-up. City/utility and non-group parts without an explicit association to an imported range remain outside this pass. The catalogue does not establish microSHIFT cranksets, bottom brackets, hubs, calipers or other unlisted categories for these offerings.

## Source and variant decisions

Use the [weight guidelines](weights-guidelines.md). These weights are manufacturer catalogue references, not contributor measurements.

- **Road rear derailleurs:** printed p. 24 supplies separate capacities, largest sprockets, 11T smallest sprockets and weights. A 25–32T range describes the allowed **largest** cassette sprocket, not the smallest. Front chainring difference stays null because the table does not specify it.
- **Mounts:** front-derailleur band and braze-on options have separate identities. The F/B suffix selects the actual mount-specific table weight; a braze-on mass is not copied to a clamp model. Clamp references identify 34.9 mm. The source's smaller diameters require optional reducers; they are not separate weighed clamp configurations. Nine road mount variants were unknown in the original import; the [R8/R9 follow-up](#r8-and-r9-braze-on-front-derailleur-weights) fills four from explicit manufacturer product specifications, and the [2025 clamp review](#centos-and-r10-clamp-front-derailleur-weights) fills four more. Product pages sometimes omit the extra hyphen used before F/B in the technical table; component records follow the product-page spelling and cite both pages.
- **Shifters:** all 30 records represent complete left/right pairs. Printed pp. 5–11 and 18–20 illustrate the pairs and identify the relevant configurations; the technical tables give the corresponding model averages. These entries use published pair totals. The [revised shifter rule](weights-guidelines.md#shifters) also allows separately published matching left/right weights to be added; neither side may be inferred. The three MTB triple options were unweighed in the original import. Later catalogue reviews fill SL-M850-3 at 225 g and SL-M760-3 at 286 g; the [2018 follow-up](sram-crank-mounts-microshift-weights.md#microshift-weights) resolves SL-M860-3 at 207 g per pair. SL-M861R was omitted from the first import under the former pair-only contract. The [single-control exception](weights-guidelines.md#shifters) now permits it as one right-hand 1×11 shifter: 104 g with its 22.2 mm clamp, sourced from printed pp. 17 and 26. The 87-record counts above describe the original import.
- **Cassettes:** the two CS-G110 configurations are explicitly shown with XCD 11, and the five CS-H100 configurations with XLE 10. Each range has its own record, exact sprocket sequence and supplied lockring. Merely sharing cassette spacing does not establish membership in other ranges. The 11–40T and 11–42T ten-speed sequences omit 19T; they are not copied from the eleven-speed versions.
- **Direct-mount front options:** the first pass imported the band-mounted MTB versions. The [weight follow-up](sram-crank-mounts-microshift-weights.md#microshift-weights) adds the explicitly named FD-M852D and FD-M853D options using the manufacturer-identified direct-mount configuration.
- **Compatibility:** Shimano compatibility remains a component specification. Every imported component belongs to microSHIFT, and no Shimano groupset memberships are added.

## Conflicting captions and table rows

The detailed technical table is the selected numerical reference where the same exact model has a different photo-caption figure. Both are manufacturer claims; the catalogue does not average them or turn either into a measured weight.

| Model           | Product-page figure  | Selected technical-table figure                  |
| --------------- | -------------------- | ------------------------------------------------ |
| RD-R55S         | 193 g, printed p. 7  | 195 g, printed p. 24                             |
| RD-R42S         | 288 g, printed p. 9  | 265 g, printed p. 24; RD-R42 is separately 288 g |
| FD-R730F        | 117 g, printed p. 8  | 119 g for the F mount, printed p. 22             |
| CS-G110, 11–40T | 435 g, printed p. 17 | 434.5 g, printed p. 26                           |
| CS-G110, 11–42T | 442 g, printed p. 17 | 441.5 g, printed p. 26                           |

**RD-M46S** is explicitly named with 307 g and 35T capacity on printed p. 20. The option row on printed p. 25 instead names **RD-M48S**, with a 39T capacity spanning that part of the table. These identities are not silently merged: RD-M46S uses p. 20, its smallest-sprocket limit remains null, and no RD-M48S record is inferred. RD-M62L's product prose calls it a short cage despite its model suffix; its cage classification is omitted rather than inferred from the letter L. Its 285 g, 42T largest sprocket and 47T capacity come from the exact technical-table column.

Earlier launch dates, additional mount-specific masses and later catalogue generations can be added when the corresponding manufacturer references are reviewed.

## R8 and R9 braze-on front-derailleur weights

Reviewed on **29 November 2026**. The manufacturer's product specifications give separate **F (braze-on)** and **B (band-clamp)** weights for four existing R8/R9 models. These explicit F figures fill gaps left by the 2016–2017 technical table, whose selected weight entries belong to the B mount.

| Existing component                                      | Reference configuration                  | Braze-on weight | Manufacturer source                                                    |
| ------------------------------------------------------- | ---------------------------------------- | --------------: | ---------------------------------------------------------------------- |
| [FD-R252F](../data/components/microshift-fd-r252f.json) | R8, 2×8, braze-on, without clamp adapter |           100 g | [R8 double specifications](https://www.microshift.com/models/fd-r252/) |
| [FD-R253F](../data/components/microshift-fd-r253f.json) | R8, 3×8, braze-on, without clamp adapter |           116 g | [R8 triple specifications](https://www.microshift.com/models/fd-r253/) |
| [FD-R352F](../data/components/microshift-fd-r352f.json) | R9, 2×9, braze-on, without clamp adapter |           100 g | [R9 double specifications](https://www.microshift.com/models/fd-r352/) |
| [FD-R353F](../data/components/microshift-fd-r353f.json) | R9, 3×9, braze-on, without clamp adapter |           115 g | [R9 triple specifications](https://www.microshift.com/models/fd-r353/) |

The corresponding B figures are 126, 141, 125 and 140 g, respectively. They agree with the existing clamp references and are not used to calculate the braze-on weights. No clamp or adapter mass is estimated. These are manufacturer-listed reference figures, not contributor measurements.

The product pages use F/B suffixes in their mounting rows and sometimes an extra hyphen or a finish suffix in headings. Each record keeps its existing model spelling, stable ID, groupset membership, mount and original technical-document link; the exact product page is added as the weight source. This review does not assign the figures to an undocumented clamp configuration, transfer them to other front derailleurs or change groupset introduction years. The table above describing the first 87-record import remains a historical snapshot.

## Centos and R10 clamp front-derailleur weights

Reviewed on **29 November 2026** against the original manufacturer-hosted [2025 catalogue](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf). Its component rows explicitly pair each B model with a **34.9 mm clamp** reference and its own weight. These fill four existing gaps left by the 2016–2017 technical table, whose selected mass figures identify the F mount.

| Existing component                                      | Manufacturer reference                                      | Weight | PDF / printed page                                                                                            |
| ------------------------------------------------------- | ----------------------------------------------------------- | -----: | ------------------------------------------------------------------------------------------------------------- |
| [FD-R58B](../data/components/microshift-fd-r58b.json)   | Centos 11, 2×11, 34.9 mm clamp, FD-R58-B-BK black reference |  119 g | [22 / 40](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf#page=22) |
| [FD-R552B](../data/components/microshift-fd-r552b.json) | Centos 10, 2×10, 34.9 mm clamp, FD-R552-B                   |  119 g | [23 / 41](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf#page=23) |
| [FD-R730B](../data/components/microshift-fd-r730b.json) | R10, 3×10, 34.9 mm clamp, FD-R730-B-BK black reference      |  144 g | [24 / 44](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf#page=24) |
| [FD-R732B](../data/components/microshift-fd-r732b.json) | R10, 3×10, 34.9 mm clamp, FD-R732-B-BK black reference      |  142 g | Same page                                                                                                     |

The source was checked visually as well as through its text. The PDF stores two printed pages per landscape page; its page anchors therefore differ from the printed page numbers. The selected rows identify a 34.9 mm reference directly, rather than listing several alternative clamp sizes against an unqualified weight. No 31.8 mm reducer configuration, optional-adapter mass or subtraction is inferred. FD-R552-B's row does not state a weighed finish, so that detail remains unspecified.

The original IDs, model spellings, memberships and primary technical-document links remain in place. Added source titles preserve the manufacturer's extra mount hyphen and BK finish suffix where present. These weights are manufacturer-listed figures, not contributor measurements or calculated braze-on-plus-clamp totals. The existing F records retain their own weights.

The 2025 Centos rows list **46–52T** top chainrings. The existing FD-R58B and FD-R552B maximum of **56T** comes from their older 2016–2017 specification; that historical field is retained and the newer weight descriptions disclose the difference. It must not be read as a 56T rating for the 2025 reference. No model-wide gearing equivalence is inferred from an unchanged base model number. FD-R68B remains unweighed because this reviewed publication does not establish its clamp-specific reference.

The [29 November weight and BCD follow-up](weights-bcd-followup-2026-11-29.md#microshift-short-reach-control-pairs) adds two R10 short-reach control pairs at 456 g each, calculated from explicitly published left and right weights. The standard-reach records retain their own manufacturer references.

## Acolyte 2025 component revisions

The [22 November MTB review](mtb-catalogue-followup-2026-11-22.md) adds nine weighted Acolyte records: two Ver.2 derailleurs, five single right-hand controls and two CS-H083 gearing variants. The original SpringLock derailleur remains unweighed and the existing 12–46T cassette retains 576 g. That batch brought the group to thirteen components; its 2021 documented availability does not date the later revisions to that year.

## ADVENT X, XLE and Marvo LT in 2025

The [2025 expansion](microshift-2025-expansion.md) adds 28 components and 26 weights, including single controls, explicitly published control-set weights and gearing-specific cassettes. XLE 11 is a separately named manufacturer offering, initially using 2025 reviewed availability; the directly downloaded 2021 catalogue now confirms earlier availability. It shares four derailleur identities with XLE 10; its first-introduction year remains unestablished. Historical XCD 11 and existing component identities are preserved.

## ADVENT, Super Short and official 2021 references

The [ADVENT/Super Short follow-up](microshift-advent-super-short.md) adds 36 components and 29 weights, including thumb/bar-end controls, calculated and directly published pairs, and XLE 11 direct-mount and clamp variants. It establishes ADVENT and XLE 11 availability in the official 2021 catalogue; Super Short revisions use their later source references. ADVENT first introduction and unexplained conflicting figures remain explicit gaps.
