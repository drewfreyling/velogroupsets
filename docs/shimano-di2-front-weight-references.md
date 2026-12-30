# Shimano Di2 front-derailleur weight references

Reviewed on **21 December 2026** against the original manufacturer handbooks and matching assembly drawings. Two existing null weights are filled and the omitted FD-M9070 double model is added to the existing XTR Di2 M9050 group. Existing positive weights, identities, memberships, specification values and primary technical documents are preserved. No schema fields are added.

| Model                                                | Weight | Reference configuration                                | Manufacturer weight source                              |
| ---------------------------------------------------- | -----: | ------------------------------------------------------ | ------------------------------------------------------- |
| [FD-M9050](../data/components/shimano-fd-m9050.json) |  125 g | XTR Di2 3×11-speed, direct type with fixing bolt       | 2017–2018 specification handbook, PDF 227 / printed 224 |
| [FD-M9070](../data/components/shimano-fd-m9070.json) |  112 g | XTR Di2 2×11-speed, direct type with fixing bolt       | Same exact model table                                  |
| [FD-M8070](../data/components/shimano-fd-m8070.json) |  134 g | Deore XT Di2 2×11-speed, direct type with fixing screw | 2025–2026 specification handbook, PDF 11 / printed 8    |

## Weight and mount evidence

The original [2017–2018 handbook v2.8, dated 6 February 2018](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=227), names all three exact models in separate columns. Its average-weight heading explicitly says **“Band type: L size, direct type w/ bolt”**; the published figures are **125 g**, **112 g** and **134 g**, respectively. Each column independently identifies direct mounting through the manufacturer's named D-type adapter. The selected reference is the manufacturer's direct type with fixing bolt, recorded as `mount: "Direct mount"` under the [front-derailleur weight rules](weights-guidelines.md#front-derailleurs).

The [2025–2026 handbook v3.5, dated 15 April 2026](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=11), still lists FD-M8070 at **134 g** under **“band type: L size, direct type w/ screw”**, and names SM-FD905-D for direct mounting. This newer dated reference is selected; the agreeing 2017–2018 figure and citation are retained. No different earlier weight has been substituted or averaged.

These are directly published manufacturer averages. The records select the direct-type branch of the weight heading; they do not choose a clamp diameter from the alternative adapter options, apply the figures to an E-type assembly or estimate the mass of a different adapter. The descriptions retain the manufacturer's fixing-bolt/screw reference without inventing a separate adapter-weight adjustment. No list of available clamp diameters is added.

## Exact assemblies and memberships

The matching manufacturer drawings identify the complete front derailleurs and distinguish their high-clamp, low-clamp and **D-type** mounting arrangements:

- [FD-M9050, EV-3805C](https://si.shimano.com/en/pdfs/ev/FD-M9050-3805/EV-FD-M9050-3805C.pdf), triple XTR assembly.
- [FD-M9070, EV-3806C](https://si.shimano.com/en/pdfs/ev/FD-M9070-3806/EV-FD-M9070-3806C.pdf), double XTR assembly and D-type fixing bolt.
- [FD-M8070, EV-4031D](https://si.shimano.com/en/pdfs/ev/FD-M8070-4031/EV-FD-M8070-4031D.pdf), double Deore XT assembly and D-type fixing screw.

The original [2017–2018 line-up, PDF page 9](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=9), explicitly places FD-M9070 in the **M9050-series 2×11-speed** XTR Di2 range and names SM-FD905-D direct mounting. This establishes its membership independently of compatibility. Its exact specification column also gives **10T total front capacity**, a **38T maximum chainring** and **eleven rear speeds**. It remains separate from FD-M9050's **three front speeds**, **18T front difference** and **40T maximum chainring**. Footnoted outboard-chainline configurations are not flattened into a new unconditional chainline.

## Verification

Baseline checks allow only the two null-to-known weight changes, their identifying descriptions, appended source citations and new direct-mount field, plus the single new FD-M9070 record. They preserve previous specification values, primary documents, source prefixes, identities, memberships and every previous positive weight, and reject field names absent from the existing catalogue. Catalogue validation, unit tests, documentation links and generated API/search/component/groupset/sitemap checks cover the changes. Browser tests continue to check functionality rather than per-model catalogue facts.
