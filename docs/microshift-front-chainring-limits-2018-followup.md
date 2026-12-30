# microSHIFT front-derailleur chainring limits — 19 December 2026

This review fills eight missing `minimum_large_chainring_teeth` values and records two unresolved cable-routing conflicts. It uses the original [2018 manufacturer catalogue](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2018.pdf), downloaded and reviewed on 19 December. All property names already exist. No schema, weight, identity, membership or primary technical document changes.

## Lower limits for the largest chainring

| Existing model                                          | Manufacturer largest-chainring range | Newly recorded minimum | PDF / printed page |
| ------------------------------------------------------- | ------------------------------------ | ---------------------: | ------------------ |
| [FD-R68B](../data/components/microshift-fd-r68b.json)   | 50–56T                               |                    50T | 36 / 35            |
| [FD-R68F](../data/components/microshift-fd-r68f.json)   | 50–56T                               |                    50T | 36 / 35            |
| [FD-R352B](../data/components/microshift-fd-r352b.json) | 46–52T                               |                    46T | 36 / 35            |
| [FD-R352F](../data/components/microshift-fd-r352f.json) | 46–52T                               |                    46T | 36 / 35            |
| [FD-R252B](../data/components/microshift-fd-r252b.json) | 46–52T                               |                    46T | 36 / 35            |
| [FD-R252F](../data/components/microshift-fd-r252f.json) | 46–52T                               |                    46T | 36 / 35            |
| [FD-M612B](../data/components/microshift-fd-m612b.json) | 44–38T                               |                    38T | 37 / 36            |
| [FD-M613B](../data/components/microshift-fd-m613b.json) | 42–40T                               |                    40T | 37 / 36            |

The road table names the B band and F braze-on codes together; its ranges apply to both identified mounts. The MTB table gives each band model its own column, separate from the D direct-mount assembly. The new values are the lower endpoints of the published **largest-chainring** ranges, not inner-ring sizes or front-chainring tooth differences. Existing upper limits, front capacities and chainlines remain unchanged. The retired `top_chainring_range_teeth` field is not restored.

The FD-M613-B/D product heading on **PDF page 28 / printed page 27** also lists 42/32/24T and 40/30/22T combinations. Those corroborate the documented largest-chainring endpoints; the range alone does not establish every possible combination of rings.

## Conflicting band-model cable routing

The **FD-M612-B/D** and **FD-M613-B/D** product blocks on PDF page 28 explicitly include band mounts and describe **dual pull**. The exact **FD-M612B** and **FD-M613B** technical columns on PDF page 37 instead say **down pull**. No configuration distinction explains the difference within that edition.

Both band records therefore change `cable_route` from `"Dual pull"` to **null**, with the two exact references retained in the existing `specification_reference_note` property. Their routing renders as undocumented rather than choosing one conflicting statement. The separately named fat-tire **D-T** top-pull options are not assigned to these band models.

This does not alter their 156 g and 158 g band-model references, their actual 34.9 mm weighed clamps, or their 14T and 18T front capacities. No weight or routing is copied from a direct-mount assembly.

## Scope and verification

FD-R58, FD-R552 and FD-R712 are outside this batch: their older 50–56T references and newer publications' 46–52T references need edition/configuration distinctions preserved. No newer BK specification is transferred to an older reference solely because the base code matches. FD-R68B remains unweighed because the reviewed table's 97 g figure explicitly belongs to the F mount.

Exact model columns, mount labels, range endpoints and conflicting product/table routing were checked visually. A Git-baseline comparison verifies existing property names, eight added lower limits, two documented unknown routes and unchanged weights, capacities, primary documents, identities, memberships and prior citations. Catalogue/Python validation and generated API/search/page/sitemap checks cover the data; existing CI browser suites cover functionality. No per-model Playwright assertions are added. Deployment remains manual.
