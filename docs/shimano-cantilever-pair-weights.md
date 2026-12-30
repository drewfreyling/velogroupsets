# Shimano cantilever pair weights

Reviewed on **30 December 2026**. Fills **two existing unknown weights** and adds the missing **BR-M737** component with its published weight. All three figures explicitly cover **front-and-rear sets**. Existing identities, memberships, populated specifications, primary documents and earlier citations are preserved. No schema changes are required. Totals become **eight manufacturers, 367 groupsets and 3,225 components**.

| Model                                              |    Weight | Exact factory reference                                                                       |
| -------------------------------------------------- | --------: | --------------------------------------------------------------------------------------------- |
| [BR-M900](../data/components/shimano-br-m900.json) | **340 g** | Original XTR cantilevers, standard shoes and mounting bolts; distinct from BR-M900-C          |
| [BR-M560](../data/components/shimano-br-m560.json) | **360 g** | Deore LX M-arm front/rear set, M-System shoes and mounting bolts; distinct from L-arm BR-M561 |
| [BR-M737](../data/components/shimano-br-m737.json) | **364 g** | Deore XT front/rear set, Super M70 cartridge shoes and mounting bolts                         |

## Manufacturer references

The original **[1994 dealer product manual, PDF/printed page 11](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1994_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=11)** prints **BR-M900-F/R, 340 g (F&R set)** and illustrates the complete factory assembly with its brake shoes, arm fixing hardware and spring adjuster. The earlier **[1993 page 9](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1993_Shimano_Bicycle_System_Component_Dealer_Product_Manuall.pdf#page=9)** also gives 340 g F&R. The later edition explicitly calls the reference a set. The pad part number and exact weighed cable/link configuration are unspecified; no cable mass is added or deducted. The later cartridge-shoe **BR-M900-C** is a different model.

The **[1993 dealer page 28](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1993_Shimano_Bicycle_System_Component_Dealer_Product_Manuall.pdf#page=28)** explicitly assigns **360 g (BR-M560 / F&R set)** to the M-arm model. Its factory drawing labels the **M-System brake shoes**, shows the fixing bolt and separates the spring/axle hardware. **[SI-B100C, 1993 STI PDF pages 15–16 / printed pages 14–15](https://na.s-tec.shimano.com/s3_assets/filelibrary/STI/1993-2012_STI/1993_Shimano_STI.pdf#page=15)** identifies BR-M560, distinguishes the M/L arms and documents frame mounting, shoe fixing and link-wire installation. The exact weighed link-wire length is not established. BR-M561 does not inherit the M-arm mass.

The **[1994 dealer table, PDF/printed page 16](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1994_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=16)** explicitly lists **BR-M737, 364 g (F&R set)**, **Super M70 cartridge shoes**, corrosion-resistant nuts/bolts and a special dynamic unit link under **Deore XT**. The **[page 17 assembly](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1994_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=17)** labels the cartridge shoes, fixing bolt, sleeve axle and spring adjuster. These establish the new model and its XT M737 membership directly. That group now lists **eight components**.

The BR-M737 row separately lists a **10 g unit link** without spelling out whether it is within the 364 g figure. The catalogue retains **364 g unchanged**, records that limitation and neither adds nor subtracts 10 g. No later pad configuration or mass is transferred to the 1994 reference.

These original manufacturer pages were visually reviewed from preserved local PDFs. No fresh download or retrieval date is claimed.

## Complete assemblies and unresolved figures

The existing [weight guidelines](weights-guidelines.md#brake-calipers) accept a manufacturer-listed complete factory caliper reference with its documented standard shoes and fixing hardware. That provision qualifies these records. The descriptions state that the weight rows do not separately itemise the hardware; they do not claim that the manufacturer literally wrote “including pads and bolts” beside each mass. All three records use `weight_basis: "Pair"`, `includes_brake_pads: true` and `includes_mounting_bolts: true`.

The front/rear basis is explicit, so no inferred-pair calculation or doubled single-wheel figure is used. Each model retains one canonical record; no front/rear duplicates or estimated position weights are introduced.

The **[1993 Exage ES page 31](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1993_Shimano_Bicycle_System_Component_Dealer_Product_Manuall.pdf#page=31)** and **[Exage LT page 33](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1993_Shimano_Bicycle_System_Component_Dealer_Product_Manuall.pdf#page=33)** were also checked. Their BR-M520/BR-M320 figures do not clearly establish a complete two-wheel set; an F/R application label alone is not treated as “F&R set”. Those weights remain null. Generic older “pair” labels can describe two cantilever arms for one wheel; they are not automatically front/rear totals. BR-M561, later cartridge variants, quick-release-inclusive hubs and unrelated bottom brackets remain unchanged.

## Verification

A baseline comparison limits data edits to two null-to-known weights and one new weighted component, preserving every prior populated specification, source prefix and unaffected data file. Run catalogue/schema validation, the catalogue unit suite, documentation and changed-file checks. The committed static build must preserve the figures and pair/hardware descriptions in HTML, static API, search and comparison, with parent and sitemap dates derived from Git. Model-specific checks stay outside Playwright. Deployment remains manual.
