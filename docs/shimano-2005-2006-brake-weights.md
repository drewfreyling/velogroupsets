# Shimano 2005–2006 brake weights

Reviewed on **30 December 2026**. Fills the existing **BR-M525** weight and adds **two missing weighted models** to the Deore XT M760 inventory. Three qualified references use the current fields and schemas. Each added model has one canonical record. Totals become **eight manufacturers, 367 groupsets and 3,227 components**.

| Model                                              | Selected reference                                                                              |    Weight |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------: |
| [BR-M525](../data/components/shimano-br-m525.json) | Front hydraulic caliper, International Standard, factory pads and fixing bolts                  | **219 g** |
| [BR-M765](../data/components/shimano-br-m765.json) | Front/rear hydraulic caliper pair, resin pads, fixing bolts and International Standard adapters | **353 g** |
| [BR-M760](../data/components/shimano-br-m760.json) | Front/rear V-brake pair, factory S70C cartridge shoes and mounting bolts                        | **502 g** |

## Manufacturer tables and complete assemblies

The original **[2005 Trade Sales Support Manual, PDF page 168 / printed page 180](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=168)** and **[2006 manual, PDF/printed page 184](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=184)** separate calipers from levers, hoses and rotors. The caliper weight heading explicitly says **with fixing bolts**, and its double-asterisk footnote identifies the **International A-type** mounting reference.

Both editions list **BR-M965 front 98 g / rear 100 g (Resin)** and **BR-M765 353 g, F&R, resin pad**. The dated **[2005 specification archive, PDF/printed page 42](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=42)** independently identifies the exact two-piston hydraulic models, their mounts and complete factory pad assemblies. These are caliper references rather than complete hydraulic-system masses. Lever, hose and rotor weights are not included or deducted.

For **BR-M765**, the **[2006 Deore XT brochure, PDF/printed page 91](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=91)** explicitly qualifies its **353 g** with **adapter and resin pad** inclusion. Together with the table's F&R label and fixing-bolt heading, that establishes the complete pair reference. Adapter sizes and the exact weighed resin-pad revision remain unspecified. The model joins Deore XT M760 from its named manufacturer inventory, rather than from compatibility alone.

The adjacent **[2005 table, PDF page 169 / printed page 181](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=169)** gives **BR-M525 front 219 g / rear 224 g** under the same with-fixing-bolts heading. Its existing International Standard reference and two-piston identification remain unchanged. The exact **[2005 specification column, page 44](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=44)** identifies the complete factory caliper and pad assembly. The weight row itself does not select a pad compound, so no compound is assigned to the weighed reference.

BR-M965's **98 g front / 100 g rear** references already exist in the catalogue. Its existing position records, sources and weights remain unchanged, with no additional model record introduced. The separately coded front-only post-mount **BR-M966** also retains its existing identity and **104 g** reference.

## Explicit V-brake pair

The same **2006 Deore XT page 91** explicitly prints **BR-M760, 502 g (F&R)**, matching the exact 2006 table's 502 g and the earlier 2005 table. Its factory configuration comes from the **[2006 specification archive, PDF/printed page 36](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=36)**: **S70C cartridge shoes**, **103 mm arms**, parallel linkage, and **22/25/34 mm fixing-bolt options**. The weight includes the standard factory shoes and mounting hardware under the existing [complete-caliper convention](weights-guidelines.md#brake-calipers). The actual weighed bolt length and lead-pipe angle are unspecified. No cable or hardware mass is added or deducted.

BR-M760 is one rim-brake model record with a published complete pair total. It remains distinct from the later **BR-M770**, whose weight is not transferred. The Deore XT M760 inventory now lists **21 components**.

## Selected positions and unchanged gaps

The current disc-caliper contract supports an identified Front, Rear or Pair weight reference. BR-M525's former unpositioned `Single` reference is now qualified as **Front**; its ID, primary document, memberships, mounting details and piston count are preserved. The source's **224 g rear BR-M525** figure remains explicitly named in its weight description. No second model listing, calculated pair total or estimated side weight is introduced. The two independently published pair references stay intact.

The unqualified **400 g BR-M960 V-brake** figure, conflicting SRAM chain figures and incompletely configured crank weights remain outside this update. The source tables do not justify changing their current status or inferring other model weights. All previous positive weights and unrelated data are preserved.

The cited original pages were visually checked from preserved local PDFs; no fresh download or retrieval date is claimed. Earlier source citations remain intact.

## Verification

A baseline comparison limits changes to the one existing unknown weight, its newly identified Front basis, and two new weighted records. It preserves all other existing specification values, primary documents, memberships and source prefixes. Run catalogue/schema validation, the catalogue unit suite, documentation and changed-file checks. A committed static build must preserve the weights and configurations in HTML, the static API, search and comparison, and derive parent/sitemap dates from Git. Data assertions remain outside Playwright. Deployment remains manual.
