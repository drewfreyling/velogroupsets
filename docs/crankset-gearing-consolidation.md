# Crankset chainring options and canonical models

The owner requested this consolidation on **23 December 2026**: chainring tooth combinations are options on a component, not separate crankset identities. The catalogue now has **28 fewer components**, merged into **14 existing model records**, with no new fields or schema changes.

## Reference selection

Keep one record per manufacturer/model and documented physical variant. Prefer a compliant **50/34T** weight reference, then **53/39T**. When neither has a qualified weight, retain another actual sourced configuration or null. Never reuse another gearing’s mass or invent a preferred-configuration weight. Continue to prefer 170 mm arms when a qualified reference exists.

`specifications.chainrings_teeth` identifies the actual weighed configuration. `available_chainring_combinations` lists the sourced choices, including the selected one. Alternative gearing alone adds neither another component nor another canonical weight. Manufacturer evidence and all source citations from the merged records are retained.

All 14 affected models have a sourced **170 mm, 50/34T** reference, excluding the bottom bracket:

| Model                                                      | Selected weight | Available chainring combinations               |
| ---------------------------------------------------------- | --------------: | ---------------------------------------------- |
| [FC-08](../data/components/shimano-fc-08.json)             |           700 g | 50/34T, 46/36T, 52/36T                         |
| [FC-09](../data/components/shimano-fc-09.json)             |           685 g | 50/34T, 52/36T                                 |
| [FC-5800](../data/components/shimano-fc-5800.json)         |           757 g | 50/34T, 53/39T, 52/36T                         |
| [FC-6800](../data/components/shimano-fc-6800.json)         |           681 g | 50/34T, 52/36T, 53/39T, 46/36T                 |
| [FC-9000](../data/components/shimano-fc-9000.json)         |           610 g | 50/34T, 52/36T, 52/38T, 53/39T, 54/42T, 55/42T |
| [FC-R7000](../data/components/shimano-fc-r7000.json)       |         713.4 g | 50/34T, 52/36T, 53/39T                         |
| [FC-R8000](../data/components/shimano-fc-r8000.json)       |           674 g | 50/34T, 46/36T, 52/36T, 53/39T                 |
| [FC-R8100](../data/components/shimano-fc-r8100.json)       |           700 g | 50/34T, 46/36T, 52/36T                         |
| [FC-R8100-P](../data/components/shimano-fc-r8100-p.json)   |           758 g | 50/34T, 52/36T                                 |
| [FC-R9100](../data/components/shimano-fc-r9100.json)       |           614 g | 50/34T, 52/36T, 53/39T, 54/42T, 55/42T         |
| [FC-R9100-P](../data/components/shimano-fc-r9100-p.json)   |           685 g | 50/34T, 53/39T, 52/36T                         |
| [FC-R9200](../data/components/shimano-fc-r9200.json)       |           685 g | 50/34T, 46/36T, 52/36T, 54/40T                 |
| [FC-R9200-P](../data/components/shimano-fc-r9200-p.json)   |           745 g | 50/34T, 52/36T, 54/40T                         |
| [FC-R9200-PX](../data/components/shimano-fc-r9200-px.json) |           745 g | 50/34T, 52/36T                                 |

FC-9000 changes from 618 g at 53/39T to **610 g at 50/34T**; FC-6800 from 689 g at 52/36T to **681 g at 50/34T**; FC-R8000 from 681 g at 52/36T to **674 g at 50/34T**; and FC-R9100 from 626 g at 53/39T to **614 g at 50/34T**. These are changes of reference configuration using already reviewed manufacturer figures, not corrections to the old configurations. FC-R9100 retains the older **609 g**, dated 6 February 2018, alongside the selected newer **614 g**, dated 15 April 2026, for the identical 50/34T reference.

Existing BCDs, crank lengths, chainlines, Q-factors, power-meter distinctions and groupset memberships are preserved. Compatible missing specifications from the gearing records are retained on their model. Round and Biopace FC-6207 assemblies stay separate because the chainring shape differs; distinct P/PX model codes remain distinct. Cassettes and other component types are unchanged.

## Identity and delivery

The existing unsuffixed model IDs and URLs remain canonical. The 28 retired IDs/slugs are reserved using the existing `aliases` field, so community identity resolution continues to find the model. Explicit permanent redirects in [the static-asset rules](../apps/web/public/_redirects) preserve both old component-page and static detail-API URLs. Following a retired gearing link returns the model and its selected reference configuration. This owner-authorized merge is a narrow exception to preserving the former gearing identities; the static v1 schema is unchanged.

Collections, search, comparison choices and the sitemap contain only canonical component records. Redirects are handled by Cloudflare static assets, preserving static JSON delivery. Dates continue to come from Git history; parents include the merges and removals. No request-time database or infrastructure changes are required.

## Contributions and checks

The [weight guidelines](weights-guidelines.md#cranksets), [catalogue contract](catalogue.md) and [repository instructions](../AGENTS.md#catalogue-and-ui) document the policy. Validation rejects duplicate manufacturer/model cranksets unless both records establish a genuine physical distinction, such as arm length, ring shape, geometry or a power meter. Different weight figures, citation sets, option lists or missing metadata do not establish a separate component. Synthetic tests cover both rejected gearing duplicates and allowed physical variants.

Historical manufacturer-review notes retain their publication evidence, with links redirected to the canonical records: [power-meter cranks](shimano-power-crank-gearing-weights.md), [newer road cranks](shimano-road-crank-gearing-weights.md), [9000/6800/5800 cranks](shimano-earlier-eleven-speed-crank-weights.md) and [FC-08/FC-09](shimano-fc08-fc09-weights.md). Their former gearing-specific component structure is superseded by this policy.

A migration audit checks all 28 alias mappings, exact selected weights/configurations, every retained gearing option and source citation, unchanged group memberships, preserved physical variants and byte-for-byte preservation of unrelated data. Build checks cover canonical pages, static API collections/details, search and Git-derived sitemap dates. Functional browser checks verify that old page and API URLs redirect to the canonical model and still serve static JSON.
