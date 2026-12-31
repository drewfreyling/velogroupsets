# microSHIFT control indicators and shifting details — 19 December 2026

This review fills 22 missing specification values across twelve existing control-pair records and updates one dated weight reference. It reuses existing property names and preserves canonical IDs and groupset memberships. Schemas and application code are unchanged.

## Road indicators and front trimming

The original [2016–2017 manufacturer catalogue](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf), already cited by these records, explicitly describes optical gear indicators and a trimming function on the left control for these pairs:

| Models                                                                                                               | Front configurations | PDF / printed page |
| -------------------------------------------------------------------------------------------------------------------- | -------------------- | ------------------ |
| [SL-R760-2](../data/components/microshift-sl-r760-2.json), [SL-R760-3](../data/components/microshift-sl-r760-3.json) | Double / triple      | 9 / 8              |
| [SL-R769-2](../data/components/microshift-sl-r769-2.json), [SL-R769-3](../data/components/microshift-sl-r769-3.json) | Double / triple      | 10 / 9             |
| [SL-R758-2](../data/components/microshift-sl-r758-2.json), [SL-R758-3](../data/components/microshift-sl-r758-3.json) | Double / triple      | 11 / 10            |

Each gains `gear_indicator: true` and a `front_shifting` description of the documented trimming function for its existing double or triple configuration. The model-specific paragraphs name both versions and describe the left-control function; it is not inferred from trigger-shifter styling or compatibility. No additional rear-speed or brake compatibility is asserted.

## MTB indicators and indexed controls

The same publication supplies these exact statements:

| Existing model                                                                                                       | Newly recorded facts                                                  | PDF / printed page |
| -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------ |
| [SL-M760-2](../data/components/microshift-sl-m760-2.json)                                                            | Optical gear indicator present                                        | 20 / 19            |
| [SL-M850-2](../data/components/microshift-sl-m850-2.json)                                                            | Explicitly without a gear indicator                                   | 20 / 19            |
| [SL-M860-2](../data/components/microshift-sl-m860-2.json), [SL-M860-3](../data/components/microshift-sl-m860-3.json) | Explicitly without a gear indicator                                   | 19 / 18            |
| [SL-M759-3](../data/components/microshift-sl-m759-3.json)                                                            | Optical indicator; indexed triple left control; indexed right control | 21 / 20            |

The three `gear_indicator: false` values come from explicit manufacturer “without gear indicator” wording. They are not guessed from an omitted feature or photograph. Existing SL-M760-3 and SL-M850-3 indicator values remain unchanged; no redundant equivalent indicator field is added to a record that already carries one.

For SL-M759-3, the source separately states “Left side: Index for triple” and “Right side: Index 9 speed”. These supply the existing `front_shifting` and `right_shifter_mode` properties. Its established 3×9 configuration and pair weight remain unchanged.

## Newer TS71-8 pair reference

The [2018 manufacturer-hosted catalogue, PDF page 32 / printed page 31](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2018.pdf#page=32) was downloaded and reviewed on 19 December. Its shared **TS71-9 / TS71-8** block explicitly identifies:

- **TS71-8: 3×8-speed Thumb-Tap shifter**.
- **Optical gear indicator**.
- **Index for left and right side**.
- **282 g (Pair)**.

The existing [TS71-8 record](../data/components/microshift-ts71-8.json) now selects the directly published **282 g pair total** under the [dated manufacturer weight rule](weights-guidelines.md#recording-a-weight), retaining the older **285 g, 2016–2017** figure and its original citations in the weight description. The newer original manufacturer PDF becomes its primary technical document.

The weight is not doubled or calculated. Its existing pair basis, three front speeds and eight rear speeds remain intact; cable and housing inclusion is unspecified. The record also gains the optical-indicator flag and explicitly indexed front/right shifting details. The 2016–2017 model paragraph on PDF page 21 corroborates those features. No fact or weight is transferred to a different TS39, TS38 or TS71 model.

## Verification

The original manufacturer paragraphs, exact model suffixes, affirmative/negative indicator statements and the 2018 pair-weight block were checked visually. Eleven records gain only the stated specification values. TS71-8 additionally gains its newer weight, primary document, identifying description and source citation. All other weights, configurations, identities, memberships and prior citations remain intact.

Checks verify that every property name already exists and that only the twelve reviewed records change. Catalogue/Python validation and generated API/search/page/sitemap checks cover the data. Existing CI browser suites cover functionality; no per-model Playwright assertions are added. Deployment remains manual.
