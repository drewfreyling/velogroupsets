# Shimano caliper piston counts — 7 December 2026

This pass fills **four existing null `specifications.piston_count` values**. Each model is explicitly marked **Opposed 2-Piston** in Shimano's specification table. No fields or records are added; schemas, API definitions and application code are unchanged. All existing identities, memberships, primary documents, weights, weight descriptions and non-null specifications are preserved.

## Manufacturer references

The [manufacturer-hosted 2005 specification archive](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf) contains the following model-specific columns. The printed table date is **1 March 2004**; the archive filename is not substituted for that publication date. PDF and printed page numbers agree for these tables.

| Existing record                                        | Filled piston count | Exact manufacturer column                                                                                                                                                             |
| ------------------------------------------------------ | ------------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [BR-M966](../data/components/shimano-br-m966.json)     |                   2 | [Page 42](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=42), XTR BR-M966, explicitly Opposed 2-Piston; front-only post mount                       |
| [BR-M555](../data/components/shimano-br-m555.json)     |                   2 | [Page 43](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=43), Deore BR-M555, explicitly Opposed 2-Piston; International Standard                    |
| [BR-M555-M](../data/components/shimano-br-m555-m.json) |                   2 | [Page 43](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=43), separate BR-M555-M column, explicitly Opposed 2-Piston; front-only Manitou post mount |
| [BR-M525](../data/components/shimano-br-m525.json)     |                   2 | [Page 44](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=44), exact BR-M525 hydraulic column, explicitly Opposed 2-Piston                           |

BR-M555-M is a separately identified hydraulic model; the suffix is not interpreted as mechanical actuation. BR-M525's recorded International Standard reference is retained alongside the source's front post-mount alternative. No mounting-option fields are added.

## Source boundaries

The neighbouring BR-M755-DH column explicitly identifies four opposed pistons, but it is not used to fill the separate BR-M755 record. Likewise, the one-piston BR-M515-LA/LA-M columns are not transferred to BR-M515. Those existing unknowns remain unresolved in this pass. No number is inferred from the number of pads, a family name or a similar caliper drawing.

## Validation

The edit audit compares all changed records against their parent versions: top-level and specification key sets must match exactly, source lists retain their original prefixes, and only the four null piston-count values may change. Each count uses an explicit manufacturer row, rather than a computed or inferred value.

Catalogue validation, the existing static API and browser checks cover the generated records. Public modification dates and sitemap `lastmod` remain Git-derived. Deployment remains manual.
