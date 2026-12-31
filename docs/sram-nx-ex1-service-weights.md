# SRAM NX and EX1 service-page weights

The later [NX controls / RED Yaw review](sram-nx-controls-red-yaw-weights.md) fills the original eleven-speed NX trigger at **142 g** from a dated dealer table and adds its **144 g Grip Shift** alternative. The unresolved trigger note below describes this earlier service-page review.

Reviewed on **29 December 2026**. Fills **three missing weights**, a **42T maximum sprocket** and **two missing manufacturer technical links** across three existing components. No records, memberships or schema fields are added. Totals remain **eight manufacturers, 361 groupsets and 3,195 components**.

| Existing reference                                    | Weight | Manufacturer configuration                                                 |
| ----------------------------------------------------- | -----: | -------------------------------------------------------------------------- |
| [RD-NX-1-A1](../data/components/sram-rd-nx-1-a1.json) |  322 g | Original NX **1×11**, **long steel cage**; **42T** maximum sprocket        |
| [PC-1110](../data/components/sram-pc-1110.json)       |  259 g | Eleven-speed chain; explicitly **114 links**; service model **CN-1110-A1** |
| [XG-899](../data/components/sram-xg-899.json)         |  320 g | EX1 **eight-speed 11–48T** cassette; service model **CS-XG-899-A1**        |

## Direct manufacturer evidence

The exact-model **SRAM service pages** were fetched successfully and their manufacturer specification tables reviewed. They are undated web references; the retrieval date is not a publication date. These weights are directly published manufacturer figures, rather than launch-report claims or estimates.

The [RD-NX-1-A1 page](https://www.sram.com/en/service/models/rd-nx-1-a1) names **NX 1x11 X-HORIZON**, **Weight (g): 322**, **Cage: Long**, **Cage material: Steel** and **Max tooth: 42**. This independently qualifies the existing eleven-speed record and the earlier secondary 322 g lead. It does not assign a weight to NX Eagle. The existing manufacturer spare-parts document remains the primary technical link. Total capacity, smallest sprocket and maximum front difference stay null; none is calculated from gearing or the one-chainring layout.

The [CN-1110-A1 page](https://www.sram.com/en/service/models/cn-1110-a1) identifies **PC-1110**, **eleven speeds**, **Weight (g): 259** and **Weight Based On: 114 links**. Its list of available retail lengths does not change the weighed reference. PowerLock is the specified connector, but the table does not establish whether the weight includes it; that remains explicit in the description. The [11 February 2016 launch report](https://www.bikeradar.com/news/sram-nx-the-most-affordable-1x11-drivetrain-yet) previously supplied a **273 g / 114-link** research lead. That is a secondary report, not a dated manufacturer publication; the directly published 259 g reference is selected without scaling or an assumed connector deduction. The older claim and citation remain available.

The [CS-XG-899-A1 page](https://www.sram.com/en/service/models/cs-xg-899-a1) identifies **XG-899**, **eight speeds**, **11–48T**, **320 g**, and the eight sprockets **11, 13, 15, 18, 24, 32, 40, 48T**. The separate **10 Speed Powerchain** compatibility row describes chain technology; it does not change this cassette to ten speeds. The weight applies to the listed 11–48T cassette. Lockring inclusion follows the existing [cassette convention](weights-guidelines.md#cassettes), with no hardware adjustment.

The chain and cassette service specifications also fill their previously null `technical_document` links. Existing public model numbers, IDs, memberships and citations are preserved; the manufacturer service IDs are not used to rename those canonical records.

## References that remain unresolved

The [PC-1130 service page](https://www.sram.com/en/service/models/cn-1130-a1) lists **259 g at 114 links**. Its undated reference does not override the conflicting figures in the dated **2016 manufacturer catalogue**: **270 g** on page 52, **259 g** on page 143 and **272 g** on page 144, all at 114 links, with an additional speed-label inconsistency on page 144. The [existing PC-1130 record](../data/components/sram-pc-1130.json) stays unchanged and its weight remains null under the [publication precedence rule](weights-guidelines.md#recording-a-weight).

The reviewed NX eleven-speed trigger page supplies no numeric weight, so the secondary 142 g claim remained a lead at this review; the later dealer-table follow-up above resolves it. EX1's chain page supplies retail lengths and chain compatibility without a weight reference. The X01 DH service table combines seven-/ten-speed and short-/medium-cage options without resolving the existing configuration gaps. No weights or limits are transferred across those options. Later Eagle revisions likewise retain their existing unknown weights where the exact-model page supplies no number.

## Validation

A baseline archive comparison verifies exactly three null-to-known weights and preservation of all other catalogue records, primary identities, prior source arrays and populated specifications. Catalogue schemas, relationships, the existing unit tests and documentation links are checked. A committed build and generated HTML/API/search/comparison/sitemap audit verify the reference masses, exact configurations, technical links and Git-derived dates. Browser tests remain focused on functionality; deployment remains manual.
