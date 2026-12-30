# Shimano STX-RC crankset weight follow-up

Reviewed on **6 December 2026** from the original manufacturer [1995 dealer manual, PDF/printed page 16](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1995_Shimano_Dealer_Sales_Support_Manual.pdf#page=16) and [1997 dealer manual, PDF/printed page 32](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1997_Shimano_Dealer_Sales_Support_Manual.pdf#page=32). The complete model columns and the separate crankset/bottom-bracket sections were visually reviewed. This fills **three existing null weights**; no manufacturer, groupset or component identities are added.

| Existing model                                         | Actual weighed reference         | Weight | Manufacturer edition |
| ------------------------------------------------------ | -------------------------------- | -----: | -------------------- |
| [FC-MC33](../data/components/shimano-fc-mc33.json)     | 170 mm, 42/32/22T, crankset only |  764 g | 1995, page 16        |
| [FC-MC36](../data/components/shimano-fc-mc36.json)     | 170 mm, 42/32/22T, crankset only |  759 g | 1997, page 32        |
| [FC-MC36-S](../data/components/shimano-fc-mc36-s.json) | 170 mm, 42/32/22T, crankset only |  759 g | 1997, page 32        |

All three retain their existing **94/58 mm BCDs**, selected 170 mm arms and complete ring combinations. The 175 mm arm option does not inherit these masses. FC-MC36 and FC-MC36-S have their own explicitly printed **759 g (170 mm)** cells; one model's figure is not copied to the other.

## Bottom-bracket and hardware boundary

The 1995 weight belongs to the **Crankset / FC-MC33** section, with its 42/32/22T gearing and **764 g / 170 mm** reference. The BB-UN51 assemblies are separately named, dimensioned and weighed below it. The 1997 table likewise gives complete crankset construction and separate weight cells before a distinct **Bottom Bracket** section naming BB-UN52 and BB-UN52-E, their spindles, adapters and shells. These are component weights, with no combined-assembly or BB-inclusive label. No arithmetic deduction is used.

The exact [FC-MC36-S exploded assembly, June 1996](https://si.shimano.com/en/pdfs/ev/FC-MC36-S-1615/EV-FC-MC36-S-1615.pdf#page=1), independently identifies both crank arms, the 42/32/22T rings and fixing hardware as the crankset, with an alternative chain-guard assembly. A bottom bracket is a separate unit. This full-table and assembly review resolves the previous MC36 records' withholding note about bottom-bracket exclusion; it follows the same component-boundary review used for the [2000 square-taper/Octalink crank references](shimano-2000-crank-bottom-bracket-weights.md).

The weight cells do not select whether a chain guard is fitted. That limitation is explicit in each description; no guard is added or deducted, and the EV's optional guard is not treated as a different measured configuration. The separate BB-UN52 models remain unweighed where their actual weighed spindle cannot be established. No square-taper family average is assigned to an invented spindle.

The 1998 manual's corresponding high-end table names **FC-MC40** instead of MC36. Its different model is not treated as a later weight for either MC36 identity. No conflicting later figure was identified for the exact configurations above in the reviewed editions.

## Remaining candidates

Other reviewed STX/Alivio service tables establish configurations without printing crank masses, or assign a weight specifically to a neighbouring model. Those records stay unknown. The 1993 ST-M320 scan remains too unclear to select a mass confidently. No cassette range inherits another range's weight, no QR-inclusive hub weight is reduced by an estimate, and no individual brake weight is doubled.

The manufacturer-hosted [microSHIFT 2025 catalogue](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf), PDF spread 18 / printed pages 31–32, supplies exact Sword crank lengths and ring-specific figures, but the reviewed table does not explicitly establish the bottom-bracket exclusion needed to resolve the existing records' configuration gap. Those figures remain research leads. Undated shop figures do not override the dated manufacturer's figures for identical configurations.

Existing primary documents, IDs, slugs, memberships, source prefixes, positive weights and non-null specifications are unchanged. The two MC36 records gain `includes_bottom_bracket: false`; MC33 already has it. Modification dates and sitemap `lastmod` continue to derive from Git. See the [catalogue guide](catalogue.md), [weight guidelines](weights-guidelines.md) and [earlier STX BCD review](shimano-5700-stx-weight-bcd.md).
