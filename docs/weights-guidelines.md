# Component weight guidelines

Use these rules when adding or correcting catalogue weights. Each weight must describe an identifiable configuration so readers can compare like with like. Follow the [catalogue guide](catalogue.md) for record fields and citations, and the [contribution instructions](../README.md#contributing) for submitting changes.

## Recording a weight

- Record weights in grams in `weight_g`; explain the weighed configuration in `weight_description`.
- Cite the measurement or the exact manufacturer specification and page. Distinguish your own measurement, another person's published measurement and a manufacturer-listed figure.
- Identify the model, variant, dimensions and included hardware. A weight for one configuration must not imply that every option has the same weight.
- For your own measurement, weigh clean, dry components and describe the scale's resolution. Do not report more precision than the evidence supports.
- Do not guess missing weights, divide a combined weight between parts or estimate deductions for excluded hardware. A source must establish the required configuration. Use explicit `weight_g: null` with an explanation whenever a compliant weight is not sourced; keep the component record and its stable identity.

**When the same manufacturer lists different weights for an identical model and configuration in dated publications, use the figure from the newest dated publication.** Name the older figures and their publication dates or editions in `weight_description`, and keep their source citations. Undated manufacturer web pages, retailer pages and reviews never override a dated manufacturer publication. A retrieval date or webpage crawl date is not a publication date. Do not apply this precedence across different model revisions, mounts, dimensions, inclusions or configurations. If conflicting figures are in the same dated publication and their configurations cannot be distinguished, keep the weight unknown.

## Cranksets

**Crankset weights must exclude the bottom bracket and state the crank length in millimetres and the size of every chainring in teeth.** For example, specify 170 mm and 50/34T for a double or 50/39/30T for a triple. Record bottom brackets separately and describe any other included hardware that affects the weight.

A list of available crank lengths or chainring options is not enough: identify the exact combination to which the weight applies.

**Chainring tooth combinations are options on a crankset model, not separate component records.** Keep one record per manufacturer/model and documented physical variant, and list the sourced combinations in `specifications.available_chainring_combinations`. For the selected weight, prefer **50/34T**, then **53/39T**, using a compliant sourced figure for that exact configuration. If neither qualified reference is available, retain another explicitly identified reference or an unknown weight; do not relabel another configuration's mass. Continue to prefer 170 mm arms where a qualified reference exists. The selected `chainrings_teeth`, crank length, weight and description must describe the same assembly.

Genuine physical differences such as round versus Biopace chainrings, crank-arm length, geometry or distinct power-meter models can remain separate when documented. Different weights, citations, option lists or missing metadata alone do not establish another component. The [23 December consolidation](crankset-gearing-consolidation.md) merges 28 gearing-only entries into 14 model records and preserves their old IDs and links as aliases/redirects.

**Record the bolt circle diameter (BCD) whenever a reliable source identifies it**, even if the weight is unknown. Use `specifications.bolt_circle_diameter_mm` for one diameter, or `bolt_circle_diameters_mm` for multiple distinct diameters (for example, `[110, 80]`). Cite the exact model and page. Preserve the documented dimensions and any asymmetric/proprietary pattern notes: matching BCD alone does not establish chainring compatibility. Do not confuse BCD with chainline, tooth count or bolt count.

When the source identifies a direct-mount or riveted assembly instead of a numerical bolt circle, record `chainring_mount: "Direct mount"` or `"Riveted"`. Preserve other explicit manufacturer descriptions, such as “Integrated”, without inferring a more specific mounting method. Never substitute zero or guess an inner-ring BCD. Unknown BCDs stay omitted/null; a missing BCD does not invalidate an otherwise qualified weight. Component pages show a labelled BCD row with millimetres, the documented mount, or “Not yet sourced”.

**Prefer 170 mm crank arms when choosing or contributing a reference weight.** This gives readers a consistent basis for comparison. Other lengths are valid when that is the sourced or measured configuration; record the actual length and never convert another length’s weight into an estimated 170 mm figure.

An example configuration is “170 mm crank arms, 50/34T chainrings; excludes bottom bracket.” A manufacturer figure for a crankset with an integrated bottom bracket does not meet this rule. Find a weight for the crankset alone rather than silently relabelling the combined figure or subtracting an assumed bottom-bracket weight.

**A calculated crankset-only weight may subtract an explicitly published bottom-bracket weight from its matching complete-assembly weight.** Both figures must refer to the same manufacturer reference configuration, including the weighed crank length and chainrings. Label the result as calculated, retain both inputs and the arithmetic in `weight_description`, and record `weight_method: "Manufacturer assembly minus bottom bracket"`, `assembly_weight_g` and `bottom_bracket_weight_g`. Keep `includes_bottom_bracket: false`. This does not permit guessed deductions, using a BB weight from another configuration or presenting the result as directly manufacturer-listed. The project owner approved this method for FC-7300 on 29 November 2026: **909 g − 256 g = 653 g**, with 170 mm arms and 52/42T rings.

Use the [contribution form](https://github.com/drewfreyling/velogroupsets/issues/new?template=contribution.yml) and select “Component weight” to supply a measurement or manufacturer reference for any component type. Include the configuration required by these guidelines. The [Shimano MTB crank review](shimano-mtb-crank-weights.md) lists specific gaps and the evidence still needed.

## Bottom brackets

**Square-taper bottom brackets must state the spindle length in millimetres.** This identifies the measured variant; listing several available spindle lengths does not establish which one was weighed.

Keep spindle length separate from bottom-bracket shell width. For example, a square-taper description could identify a “113 mm spindle, 68 mm shell, BSA thread; complete bottom-bracket assembly.” Describe the actual sourced configuration; this example is not a component specification. Identify the interface for other bottom-bracket types without inventing a square-taper spindle length for a cup-only assembly.

## Shifters

**Left/right shifter sets are weighed as a pair: the left and right units together.** Say that the weight is for a pair and identify the shifting system and speed configuration. For integrated shift/brake levers, include both complete lever units and describe any additional included hardware.

Catalogue shifter sets represent complete left/right pairs, including records with unknown weights. Use `specifications.weight_basis: "Pair"` and a name that says “pair”. When the two sides have separate manufacturer model numbers, identify both in the record instead of listing them as two standalone shifters.

**Exception: a genuine single right-hand control for a 1× drivetrain is one shifter, not an incomplete pair.** Use `weight_basis: "Single"`, `control_side: "Right"`, `front_speeds: 1` and an integer `rear_speeds` (at least 2), even when its weight is unknown. Identify the exact model, hand, speeds and included clamp/hardware in the description, supported by the manufacturer. This covers single MTB rear-shift controls; it does not turn one side of a two-lever set into a pair or apply to standalone brake levers. Ambidextrous electronic controllers need a sourced right-hand configuration before using this exception.

**Accept a catalogue's per-model figure as the pair weight when that model is catalogued as a left/right set.** The weight row does not also need to say “pair”. Cite the evidence identifying the set and its exact model/mount; do not transfer a figure between neighbouring models or mounts. Keep `weight_basis: "Pair"` and explain the catalogue set reference in `weight_description`.

**When the manufacturer explicitly labels a shifter figure “each” or “per lever”, it may be doubled for the left/right pair.** Label the result as calculated, retain the original figure and the multiplication in `weight_description`, and record `weight_method: "Twice manufacturer per-lever weight"` and positive `per_lever_weight_g` with `weight_basis: "Pair"`. The validator checks that the pair total is twice that input. Do not double an already published set/pair total, an unlabeled individual-side figure, a hydraulic brake-system assembly or a genuine single right-hand 1× control. This permission applies to shifters; standalone brake-lever and caliper rules below are unchanged.

**You may also add separately manufacturer-published left and right weights for the exact matching controls and configuration.** Cite both figures, state the addition in `weight_description`, and clearly label the pair total as calculated from manufacturer side weights. For example: “Calculated pair weight: 249 g left + 251 g right = 500 g.” Do not substitute a different model or variant, mix incompatible accessory configurations, or infer a missing side from an unlabelled figure.

For a pair calculated from separate side weights, retain `weight_basis: "Pair"`, use `weight_method: "Sum of manufacturer side weights"`, and record both `left_model` / `right_model` and positive `left_weight_g` / `right_weight_g` in `specifications`. The validator requires distinct side model references and checks that `weight_g` equals their sum. Each source must establish its side's actual configuration; validation cannot verify the publication itself. Directly published, catalogue-set or measured pair totals do not need calculation fields. Genuine single right-hand 1× controls keep their existing single-control basis.

The [19 November 2026 pair-weight review](shifter-pair-weight-review.md) records the existing pairs filled under this rule and the remaining source/configuration gaps.

## Standalone brake levers

**Standalone brake levers are recorded as a left/right pair**, separately from brake calipers and integrated shift/brake controls. Use a published or measured pair weight, identify the model and lever style, and describe included cables or other hardware where the source establishes it. Do not double an individual lever weight. Known weights require `specifications.weight_basis: "Pair"`; use null when a compliant pair weight is unavailable.

## Chains

**Chain weights must identify the reference link count and speed rating.** Use positive integer `specifications.link_count` and `rear_speeds` for a known weight, and state both in `weight_description`. The link count describes the weighed chain, not every retail length offered for the model. For example, a manufacturer can sell a 126-link chain while publishing its weight at 114 links; retain the 114-link reference without scaling it.

Describe joining-link or connecting-pin inclusion when the manufacturer establishes it; otherwise leave it unspecified. Do not assume that supplied connectors are included in a published weight, infer a missing chain length, or add/subtract an undocumented connector weight. Use `weight_g: null` when a qualified reference is unavailable. See [chain sources and coverage](chains.md).

## Cassettes

**Cassette weights must state the tooth-count configuration.** Give the smallest-to-largest sprocket range, such as 11–28T, and the number of sprockets. Include the full sequence of tooth counts when the source provides it. A model number or a list of available ranges does not identify which cassette was weighed.

Assume cassette weights include the lockring; explicit verification of lockring inclusion is not required. State known spacer inclusions or exclusions, and preserve any explicit source statement that the lockring is excluded. Do not infer a tooth sequence or apply one range’s weight to another.

## Brake calipers

**Brake calipers may have a complete front/rear pair weight or separate front and rear weights. All weights must include brake pads and mounting bolts.** Identify the exact model, position and mounting configuration. Use the `brake-calipers` category with `specifications.weight_basis: "Pair"`, `"Front"` or `"Rear"`, even when the weight is unknown.

Keep one record per model and configuration. Preserve a published or measured complete pair total in its top-level `weight_g`. For separate weights of the same model, use `position_weights.front` and `.rear`, each containing `weight_g`, `weight_description` and `sources`. Both positions are required; an unresolved position has an explicit null weight and identifying note. Set the parent `weight_basis` to `Pair` and keep its `weight_g` null unless a complete pair total is independently sourced. Each known position reference requires its own `includes_brake_pads: true` and `includes_mounting_bolts: true`. Distinct manufacturer model codes or reach configurations remain separate records. Do not sum individual references into a pair total, divide a pair total, double one caliper's weight or calculate the other caliper by subtraction. Do not add overlapping pair and individual records for the same configuration just to repeat a weight.

For known weights, record `includes_brake_pads: true` and `includes_mounting_bolts: true` in `specifications`. These are source-backed inclusion claims, not defaults. Describe standard pads, nut/bolt variants and any further inclusions or exclusions where established. Manufacturer-listed complete factory caliper assemblies can use their listed standard pads and fixing hardware; retain any unspecified hardware variant as an explicit limitation. Bare-caliper or undocumented stripped measurements use a null weight until a compliant reference is available. Hoses, adapters and rotors must not be silently included or deducted. Standalone brake levers remain a separate category.

**An unlabelled manufacturer rim-caliper figure may use an inferred pair basis when the factory configuration and manufacturer-published pair weights from the same tier's adjacent generations support that reading.** Use the exact published number, `weight_basis: "Pair"`, and existing `weight_method: "Manufacturer-listed figure; pair basis inferred"`. Explain in `weight_description` that the brochure does not explicitly label the basis, cite the comparison evidence and identify the factory pads/fixing hardware and any unknown configuration. Never infer the numeric mass, interpolate between models, overwrite an explicit single/front/rear label or use a stripped measurement as a complete assembly. The owner approved this interpretation on 24 December 2026 for [BR-7900 (293 g) and BR-6700 (317 g)](shimano-road-caliper-details-and-weight-bases.md#published-figures-with-inferred-pair-bases); their pair labels are catalogue interpretations rather than manufacturer quotations.

## Disc brakes

Use the distinct [disc-brake types and configuration rules](disc-brakes.md). A caliper weight identifies a front, rear or pair reference and includes pads and mounting bolts. An unpositioned single caliper retains an unknown weight. A rotor weight identifies its diameter, mount and whether the lockring or six mounting bolts are included. A complete hydraulic-system weight identifies position, lever model and hand, caliper, hose model and length, pads and bolts, and whether the adapter, rotor and hydraulic fluid are included. Included rotors also identify model, diameter and mounting hardware. State these inclusions explicitly; unknown figures stay null. Do not transfer a lever/hose/caliper total to a bare-caliper record, infer a rear-system weight from a front hose length, divide a pair or subtract a rotor/lever weight to manufacture another figure.

## Front derailleurs

**Every front-derailleur weight must identify the mount: braze-on, clamp or manufacturer-identified direct mount. A clamp-mounted version must include the clamp diameter in millimetres.** If reducers or shims provide several mounting sizes, identify the actual clamp/reducer configuration weighed. A single band documented to fit a range, such as 28.0–28.6 mm, may identify that manufacturer-specified band range; do not substitute a list of different available clamps.

Do not add inventories of available clamp diameters or availability-only adapter notes to component records. Keep the actual weighed size or band range, and actual adjustable handlebar clamp ranges. See the [clamp-field removal and chainline source review](front-derailleur-chainlines.md#available-clamp-diameters-removed).

A braze-on derailleur weighed with a clamp adapter must be described as a clamp-mounted assembly, with the adapter and clamp size included in the description. Do not present that assembly's weight as the braze-on-only weight. Also identify double/triple configuration and other relevant variants.

## Hubs

**Front and rear hubs are weighed without skewers.** State that exclusion, identify the spoke-hole count and other dimensions when known, and retain `weight_excludes_skewers: true`. Do not estimate the skewer's mass to derive a hub-only weight.

**Accept a manufacturer figure labelled “excludes axle, quick release and lockring” as a “complete hub without skewer” reference for this catalogue.** Equivalent table headings such as “w/o axle, quick release nor lock ring” and the front/track-hub shorthand “w/o axle and lock ring” also qualify. An axle-excluded figure with an applicable footnote excluding quick release qualifies too. This is the catalogue's acceptance convention; retain the manufacturer's actual wording rather than claiming its axle exclusion means only a skewer was removed.

Use the published figure unchanged, preserve its exclusions in `weight_description` and the existing `specifications.weight_exclusions` field, and cite the exact model column, weight row and any applicable footnote. A model-specific inclusion overrides a general heading: for example, HB-7710's rear weight explicitly includes its lockring. Manufacturer model-average weights may leave the weighed spoke-hole count unspecified; do not select one from a list of available drillings. Skewer-inclusive figures and figures without an established skewer exclusion remain ineligible. Do not estimate, add or subtract an axle, skewer or lockring mass to make a figure qualify.

The [20 December hub review](shimano-hub-weight-exclusion-followup.md) records eleven weights accepted under this clarification.

## Pedals

Identify whether a pedal reference describes **one pedal** or a **left/right pair**, using `specifications.weight_basis: "Single"` or `"Pair"`, and state included toe clips, straps, cleats or other hardware. A confirmed single-pedal reference is valid without calculating a pair total. Distinguish a manufacturer-published weight from a contributor's clarification of its basis; do not label a source interpretation as a personal measurement or generalise it to other models. See the [PD-7300 clarification](contributor-weights.md#pd-7300-weight-basis-clarified-on-29-november-2026).

## Validation fields

For a known `weight_g`, the following `specifications` fields identify the actual weight reference. Broader model options remain separate. Descriptions and citations must support these fields; machine checks do not prove a source's truth.

| Type                                                    | Required weight-reference fields                                                                                                                                                                                 |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crankset                                                | Positive `crank_length_mm`, positive integer `chainrings_teeth` list, `includes_bottom_bracket: false`                                                                                                           |
| Bottom bracket                                          | `interface`; square-taper assemblies also require positive `spindle_length_mm`                                                                                                                                   |
| Shifter sets / standalone brake levers                  | `weight_basis: "Pair"`                                                                                                                                                                                           |
| Calculated shifter pairs                                | `weight_basis: "Pair"`, `weight_method: "Sum of manufacturer side weights"`, distinct non-empty `left_model` / `right_model`, positive `left_weight_g` / `right_weight_g`; `weight_g` equals their sum           |
| Calculated pairs from an explicit each/per-lever figure | `weight_basis: "Pair"`, `weight_method: "Twice manufacturer per-lever weight"`, positive `per_lever_weight_g`; `weight_g` equals twice that input                                                                |
| Single right-hand 1× shifters                           | `weight_basis: "Single"`, `control_side: "Right"`, `front_speeds: 1`, integer `rear_speeds` ≥ 2                                                                                                                  |
| Rim-brake calipers                                      | `weight_basis: "Pair"`, `"Front"` or `"Rear"`; `includes_brake_pads: true` and `includes_mounting_bolts: true`                                                                                                   |
| Front derailleur                                        | `mount: "Braze-on"`, `"Clamp"` or `"Direct mount"`; clamp weights require positive `clamp_diameter_mm` or a two-value increasing `clamp_diameter_range_mm` for one documented band                               |
| Cassette                                                | Integer `rear_speeds` of at least two; an increasing `sprocket_range` such as `11–28T` or a complete increasing `sprockets_teeth` list whose length matches the speed count; if both are present they must agree |

Hub-skewer exclusions remain mandatory even when the weight is unknown. All records still require a `weight_g` field, description and sources. Unknown weights use null, never zero or an invented number.

Disc-specific weight validation is documented in [the disc-brake contract](disc-brakes.md#weight-validation).

Manufacturer-identified direct-mount front derailleurs use `mount: "Direct mount"` and identify the actual model/interface and any included brackets. Clamp-diameter requirements apply to clamp-mounted assemblies. The [ADVENT/XLE source review](microshift-advent-super-short.md) includes the explicitly direct-mount FD-M622-D reference.
