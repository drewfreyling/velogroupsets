# Shimano caliper follow-up — 8 December 2026

This pass fills the existing null `specifications.piston_count` on [BR-M755](../data/components/shimano-br-m755.json) with **4**. It adds a manufacturer citation and preserves all other component values, record/specification key sets and schemas. No component records, fields, API definitions, application code or tooling are added.

## Exact manufacturer reference

The [Shimano 2001 Trade Sales Support Manual, PDF page 101 / printed page 99](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2001_Trade_Sales_Support_Manual.pdf#page=101) names **BR-M755 Hydraulic Brake Caliper** in the Deore XT disc-brake panel. Its second feature explicitly says **Opposed Four-Piston Design**. The count comes from that statement, not the feature's numbered heading, a diagram's visible circles or a similar model.

The later BR-M755-DH table was deliberately not used for the original model in the [previous review](shimano-caliper-piston-counts-2026-12-07.md#source-boundaries). This follow-up resolves the original model using its own named manufacturer panel. Its existing hydraulic actuation, International Standard reference, primary document and unknown weight are unchanged. No brake-kit mass is promoted to a caliper weight.

## Coverage and unresolved values

All **26 currently catalogued Shimano hydraulic disc-brake caliper records** now have a non-null piston count. This count excludes complete brake systems and mechanical calipers; it does not claim complete Shimano component or weight coverage.

The same manual's [Deore panel, PDF page 111 / printed page 109](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2001_Trade_Sales_Support_Manual.pdf#page=111) explicitly identifies BR-M515 as mechanical, but does not establish its piston count. That field stays null. The separately named BR-M515-LA/LA-M specifications are not substituted for it.

The current cassette and bottom-bracket references checked in this pass did not supply the missing qualified weights, so no retail figure, inferred mass or new configuration field is introduced.

## Validation

The edit audit requires identical top-level and specification key sets, preserves the entire existing source list as a prefix, and permits only the existing piston-count null to become 4. It also checks that all 26 Shimano hydraulic-caliper counts remain known. Schemas, API definitions and all other component records are unchanged.

Generated component details, comparison values, static API data and Git-derived sitemap dates use the existing delivery pipeline. Deployment remains manual.
