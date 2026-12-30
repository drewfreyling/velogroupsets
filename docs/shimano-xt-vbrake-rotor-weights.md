# Shimano XT V-brake, Deore caliper and rotor weights

Reviewed on **30 December 2026**. Three missing model records gain qualified manufacturer-listed weights using existing fields. All previous catalogue data remains unchanged. The catalogue contains **367 groupsets and 3,230 components**.

| Component | Weight reference | Weight | Manufacturer weight source |
| --- | --- | ---: | --- |
| [BR-M770](../data/components/shimano-br-m770.json) | Complete factory V-brake pair; pair basis inferred, with shoes and mounting bolts | 350 g | [2008 Trade Support Manual, PDF/printed p. 192](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=192) |
| [BR-M535](../data/components/shimano-br-m535.json) | Front hydraulic caliper, factory pads, fixing bolts and International Standard adapter | 180 g | [2008 manual, PDF/printed p. 193](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=193), with the weight footnote on p. 192 |
| [SM-RT61](../data/components/shimano-sm-rt61-160.json) | Single 160 mm six-bolt rotor, including fixing bolts | 160 g | [2008 manual, PDF/printed p. 193](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=193) |

## BR-M770 pair interpretation

The 350 g figure is printed unchanged. Its row does not explicitly say pair. The same manufacturer's [2008 Deore XT brochure, p. 77](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=77) describes BR-M770 as **152 g lighter than the previous model**. Shimano's [2006 Deore XT brochure, p. 91](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=91) explicitly lists the preceding BR-M760 as **502 g F&R**. That exact comparison supports a complete-pair reading under the existing [inferred caliper pair rule](weights-guidelines.md#brake-calipers).

The record uses `weight_basis: "Pair"` and `weight_method: "Manufacturer-listed figure; pair basis inferred"`. Only the basis is inferred; the mass is not estimated or calculated. The [2008 factory specification, p. 33](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=33), dated 12 February 2007, identifies the complete cartridge-shoe and mounting-bolt configuration. The actual weighed choice of S70C/M70R2 shoes, bolt length and finish remains unspecified.

## BR-M535 mounting reference

The double-asterisk caliper-weight heading on p. 193 continues the **International Standard** footnote on p. 192. The [2006 manual, pp. 184–185](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=184) gives the same 180 g front / 185 g rear figures with an **International A-type** footnote. The matching [front factory drawing, revision 0505-2469](https://si.shimano.com/en/pdfs/ev/BR-M535-F-2469/EV-BR-M535-F-2469.pdf) shows the separate IS adapter, complete pads and fixing hardware; its post-mount alternative is separately boxed. These references establish the selected adapter assembly without borrowing a neighboring model's inclusion statement.

The source's rear 185 g figure stays in `weight_description`; one canonical BR-M535 record selects the 180 g front reference. The weight row does not select adapter size or pad compound. The lever, hose and rotor are separate assemblies. The [2006 Deore inventory, p. 101](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=101) establishes M530 membership independently from the weight table. This resolves the mounting question left open in the [earlier period-brake review](shimano-period-brake-weights.md).

## SM-RT61 rotor hardware

The exact 2008 SM-RT61 column identifies **160 mm**, **six-bolt mounting** and **160 g with fixing bolts**. The [2006 manual, p. 185](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=185) and [2005 manual, PDF p. 169 / printed p. 181](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=169) repeat this reference. No lockring assumption or hardware deduction is used.

The [factory drawing, revision 0810-2092E](https://si.shimano.com/en/pdfs/ev/BR-M525-F-2092/EV-BR-M525-F-2092E.pdf) identifies the 160 mm rotor unit and six fixing bolts/plates separately from the brake assemblies. The [2005 Deore inventory, PDF p. 87 / printed p. 99](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=87) explicitly lists SM-RT61 in the M510 range.

Existing models, source lists, memberships and weights are preserved. No fields, schemas, routes or application behaviour change. Catalogue validation and generated-output checks cover model uniqueness, weight configurations, source links, group inventories, search, comparison and Git-derived sitemap dates.
