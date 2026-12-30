# microSHIFT Estes triple control-pair weights — 19 December 2026

This weight-focused review adds **three missing weighted control-pair configurations** using existing fields and schemas. Every existing component and weight remains unchanged.

## Exact manufacturer side weights

The original [2026 microSHIFT catalogue, PDF spread 13 / printed page 22](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf#page=13), retrieved on 18 December and reviewed again on 19 December, explicitly lists these separate rows under **Estes**:

| Exact model | Manufacturer description                         | Side weight |
| ----------- | ------------------------------------------------ | ----------: |
| TS200-3L    | Thumb Tap left shifter, 3× triple, indicator     |       126 g |
| TS200-7R    | Thumb Tap right shifter, seven speeds, indicator |       123 g |
| TS200-8R    | Thumb Tap right shifter, eight speeds, indicator |       123 g |
| TS200-9R    | Thumb Tap right shifter, nine speeds, indicator  |       123 g |

The triple left has its **own explicitly published 126 g figure**. The nearby double TS200-2L's identical mass is not used as a substitute. Both sides' complete model codes, speed configurations and weights were checked visually against the original table.

The [manufacturer side-weight rule](weights-guidelines.md#shifters) gives these calculated complete references:

| New canonical pair                                                          | Configuration |  Recorded pair weight |
| --------------------------------------------------------------------------- | ------------- | --------------------: |
| [TS200-3L / TS200-7R](../data/components/microshift-ts200-3l-ts200-7r.json) | 3×7           | 126 + 123 = **249 g** |
| [TS200-3L / TS200-8R](../data/components/microshift-ts200-3l-ts200-8r.json) | 3×8           | 126 + 123 = **249 g** |
| [TS200-3L / TS200-9R](../data/components/microshift-ts200-3l-ts200-9r.json) | 3×9           | 126 + 123 = **249 g** |

Each record retains `weight_basis: "Pair"`, `weight_method: "Sum of manufacturer side weights"`, `left_model`, `right_model`, both positive side weights and the actual front/rear speed counts. Its description preserves the calculation and identifies both weighed controls. Neither side is doubled. Cable and housing inclusion remains unspecified.

The existing double-chainring pairs retain their own canonical records. The new triples are distinct complete left/right configurations sharing a documented side input; they do not create standalone left controls or duplicate the double pair's identity.

## Range scope

Both the triple left and all three right controls appear directly in the **Estes component table**, establishing the recorded manufacturer association. Shimano compatibility alone does not establish membership in a Shimano groupset.

The catalogue's introduction emphasises one-by and two-by Estes drivetrains; these additions record the **triple control options explicitly listed in its component table**. They do not establish a complete triple drivetrain, an unlisted front derailleur, a rear derailleur's chainring capacity or every possible ring/cassette combination. Existing groupset identity, documented availability year and all derailleur limits remain unchanged.

## Other weight candidates reviewed

The selected current Shimano RD-4700-SS, RD-R2000-SS and CS-M6100-12 specification tables have dashed average-weight cells. The reviewed Shimano MTB guide also omits a CS-M6100 weight. SENSAH's previously reviewed control weights still lack a qualified weighed unit count. Those values remain unknown.

The original Campagnolo 2008 Veloce bottom-bracket row lists 299 g for a 111 mm assembly with Italian/English options, but its footnote selects the lighter available specification without identifying the weighed thread. That figure is not assigned to either existing thread-specific assembly. No neighbouring cage, model, mount or configuration weight is transferred to fill a blank.

## Verification

A Git-baseline comparison checks the three new identities, existing property names, positive manufacturer inputs, exact sums and preservation of every existing data/schema file. Catalogue/Python validation and generated API/search/page/sitemap checks cover the pair weights, references, group links and Git-derived dates. Existing CI browser suites cover functionality. No per-model Playwright assertions are added. Deployment remains manual.
