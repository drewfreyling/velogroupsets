# microSHIFT MTB front-speed configurations — 19 December 2026

This review fills eleven missing specifications across eight existing rear derailleurs from the original [2018 manufacturer catalogue](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2018.pdf), retrieved on 19 December. Exact product headings supply front-speed configurations; the technical table supplies three smallest-sprocket limits. It uses existing property names and schemas, preserving weights, identities, memberships and previously recorded limits.

## Explicit product headings

| Model                                                 | PDF / printed page | Manufacturer heading | Recorded front speeds            |
| ----------------------------------------------------- | ------------------ | -------------------- | -------------------------------- |
| [RD-M78L](../data/components/microshift-rd-m78l.json) | 26 / 25            | 1×11-speed           | `front_speeds: 1`                |
| [RD-M62L](../data/components/microshift-rd-m62l.json) | 29 / 28            | 1×10/11-speed        | `front_speeds: 1`                |
| [RD-M61L](../data/components/microshift-rd-m61l.json) | 29 / 28            | 2/3×10-speed         | `available_front_speeds: [2, 3]` |
| [RD-M61S](../data/components/microshift-rd-m61s.json) | 29 / 28            | 1/2×10-speed         | `available_front_speeds: [1, 2]` |
| [RD-M46L](../data/components/microshift-rd-m46l.json) | 30 / 29            | 2/3×9-speed          | `available_front_speeds: [2, 3]` |
| [RD-M46S](../data/components/microshift-rd-m46s.json) | 30 / 29            | 1/2×9-speed          | `available_front_speeds: [1, 2]` |
| [RD-M36L](../data/components/microshift-rd-m36l.json) | 31 / 30            | 2/3×8/9-speed        | `available_front_speeds: [2, 3]` |
| [RD-M36S](../data/components/microshift-rd-m36s.json) | 31 / 30            | 1/2×8/9-speed        | `available_front_speeds: [1, 2]` |

Each record retains the edition and exact heading in `front_speed_reference_note`. These are the configurations explicitly documented in that publication, rather than an inference from cage length or total capacity. A heading scoped to ten-speed use does not establish the same front options for every separately documented rear-speed option. Neither an arbitrary single front-speed count nor a maximum chainring tooth difference is calculated for the multi-option models.

The nearby RD-M785L and RD-M625L are distinct models. Their clutch features and weights are not transferred to RD-M78L or RD-M62L. The older RD-M45 codes are not treated as aliases for RD-M36.

## Three missing smallest-sprocket limits

**PDF page 38 / printed page 37**, the MTB rear-derailleur technical table, explicitly gives an **11T minimum sprocket** for the RD-M46L/S and RD-M36L/S model columns. This fills the three previously null `minimum_sprocket_teeth` values for RD-M46S, RD-M36L and RD-M36S. RD-M46L already has 11T and is unchanged.

This row describes the smallest cassette sprocket. It is separate from a range of supported **largest** sprockets, and no endpoint is repurposed as a smallest-sprocket limit. The records retain their newer 2026 largest-sprocket limits and existing notes, including the unresolved Marvo lower endpoint. Front-speed headings and the older 11T reference do not establish every possible chainring/cassette combination.

## Preserved references and checks

All eight weights remain unchanged. In particular, the 2018 RD-M36S product page says 293 g while its technical table says 308 g; this review does not select between those same-publication figures. The existing dated 2026 model-specific 293 g reference remains selected, with the older discrepancy retained in `weight_description` alongside the two citations. No model code, groupset membership, primary technical document or older citation is removed.

Checks compare the batch with its Git baseline to verify that all property names already exist, only the documented specifications and citations change, and maximum front-chainring tooth differences remain unknown. Catalogue validation, Python tests and generated API/search/page/sitemap checks cover the data; existing CI covers browser functionality. No per-model Playwright assertions are added. Deployment remains manual.
