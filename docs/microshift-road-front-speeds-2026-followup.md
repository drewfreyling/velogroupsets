# microSHIFT road front-speed counts and R10 pair weights — 19 December 2026

This review fills eleven existing rear derailleurs' missing front-speed counts and updates two existing standard-reach R10 control-pair weights. It reuses existing property names, canonical records and groupset memberships; no schemas or application code change.

## Explicit double/triple descriptions

The original [2016–2017 manufacturer catalogue](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf), already cited by these records, explicitly identifies the following configurations. The exact source pages were reviewed visually; the original citations and their retrieval dates remain unchanged.

| Existing model                                        | Front speeds | Manufacturer wording             | PDF / printed page |
| ----------------------------------------------------- | -----------: | -------------------------------- | ------------------ |
| [RD-R68S](../data/components/microshift-rd-r68s.json) |            2 | Short cage for double chainring  | 6 / 5              |
| [RD-R58S](../data/components/microshift-rd-r58s.json) |            2 | Short cage for double chainring  | 7 / 6              |
| [RD-R55S](../data/components/microshift-rd-r55s.json) |            2 | Short cage for double chainring  | 8 / 7              |
| [RD-R47S](../data/components/microshift-rd-r47s.json) |            2 | Short cage for double chainring  | 9 / 8              |
| [RD-R47](../data/components/microshift-rd-r47.json)   |            3 | Long-cage option for 3×10        | 9 / 8              |
| [RD-R51M](../data/components/microshift-rd-r51m.json) |            2 | Medium cage for double chainring | 9 / 8              |
| [RD-R42S](../data/components/microshift-rd-r42s.json) |            2 | Short cage for double chainring  | 10 / 9             |
| [RD-R42](../data/components/microshift-rd-r42.json)   |            3 | Long-cage option for triple      | 10 / 9             |
| [RD-R43M](../data/components/microshift-rd-r43m.json) |            2 | Medium cage for double chainring | 10 / 9             |
| [RD-R32S](../data/components/microshift-rd-r32s.json) |            2 | Short cage for double chainring  | 11 / 10            |
| [RD-R32](../data/components/microshift-rd-r32.json)   |            3 | Long-cage option for triple      | 11 / 10            |

Each record gains only its sourced `front_speeds` value. These counts are not inferred from cage length or rear sprocket count. The text explicitly names the triple alternatives; a long cage alone would not establish three front chainrings.

The counts describe the documented drivetrain references. They do not establish a maximum front-chainring tooth difference or an expanded compatibility promise. Existing capacities, sprocket limits, historical notes, rear-speed options, weights, model identities and sources remain intact. In particular, the RD-R47S code distinction documented in the [previous review](microshift-rear-limits-2026-followup.md#rd-r47s-model-code-distinction) is preserved; its front count comes from the exact older RD-R47S description.

## Standard-reach R10 pair references

The original [2026 manufacturer catalogue, PDF spread 26 / printed page 47](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf#page=26) separately lists the exact non-(S) sides:

| Existing pair                                           | Complete configuration | Published inputs                    | Selected calculated pair weight |
| ------------------------------------------------------- | ---------------------- | ----------------------------------- | ------------------------------: |
| [SB-R402K](../data/components/microshift-sb-r402k.json) | Standard reach, 2×10   | SB-R402K-L 226 g + SB-R402K-R 230 g |                           456 g |
| [SB-R403K](../data/components/microshift-sb-r403k.json) | Standard reach, 3×10   | SB-R403K-L 226 g + SB-R402K-R 230 g |                           456 g |

Both existing canonical IDs and parent model numbers remain unchanged. Their older **430 g** complete-pair references from the **2016–2017 catalogue** remain in `weight_description`, with the original source citations. The newer dated manufacturer figures supply the selected reference under the [weight guidelines](weights-guidelines.md#shifters).

The existing calculation properties retain the exact left and right model codes, their 226 g and 230 g inputs, `weight_basis: "Pair"` and `weight_method: "Sum of manufacturer side weights"`. No individual figure is doubled, and no nonexistent SB-R403K right-side model is invented. Cable and housing inclusion remains unspecified. The new primary technical document points to the exact 2026 side-weight table; the cached manufacturer's PDF retains its original 18 December retrieval date.

The separately catalogued **SB-R402K(S)** and **SB-R403K(S)** short-reach pairs already have qualified 456 g references and remain unchanged. A matching total does not merge the reach configurations or their model identities.

## Verification

Checks verify that only eleven sourced front-speed values and the two documented pair references change, that every property name already exists, that old source arrays remain intact, and that no new component or groupset identities are introduced. The two calculated totals each equal 226 + 230 g; all rear-derailleur front-difference unknowns remain unknown.

Catalogue/Python validation and generated API/search/page/sitemap checks cover the data. Existing staging and production CI suites cover functionality. No per-model Playwright assertions are added, and deployment remains manual.
