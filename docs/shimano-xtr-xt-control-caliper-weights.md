# XTR and Deore XT control and caliper weights

Reviewed on **30 December 2026**. Adds four missing model records with manufacturer-listed pair weights. Existing records, weights and schemas are preserved. The catalogue now contains **eight manufacturers, 369 groupsets and 3,257 components**.

| Model                                                |    Weight | Reference                                                                                                                                              |
| ---------------------------------------------------- | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [ST-M975](../data/components/shimano-st-m975.json)   | **442 g** | Complete left/right XTR hydraulic Dual Control set, triple front and nine-speed rear                                                                   |
| [BL-M975A](../data/components/shimano-bl-m975a.json) | **194 g** | Revised XTR hydraulic brake-lever pair; distinct from the existing BL-M975 at 192 g                                                                    |
| [BR-M975P](../data/components/shimano-br-m975p.json) | **221 g** | Complete front/rear XTR post-mount caliper pair with factory pads and fixing bolts; distinct from the existing International Standard BR-M975 at 217 g |
| [BR-M775](../data/components/shimano-br-m775.json)   | **223 g** | Complete front/rear Deore XT caliper pair with factory pads and fixing bolts                                                                           |

## Weight and assembly references

The **[2009 Trade Sales Support Manual, PDF/printed page 206](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=206)** explicitly labels the hydraulic lever row **Average Weight (pair)**: ST-M975 is 442 g and BL-M975A is 194 g. The upper Shift Lever Set table independently repeats ST-M975's weight and identifies its triple-front/nine-speed configuration. Hose, cable and fluid inclusion are not specified by the weight row; no complete hydraulic-system total or doubled individual-side figure is used.

The same page prints **221 g (F&R)** in the BR-M975P column and **223 g (F&R)** in the shared BR-M775/BR-M776 weight cell, under the caliper **w/fixing bolts** heading. This batch selects the explicitly named BR-M775 and does not add another caliper record for the adjacent model. The weight heading's double-asterisk footnote says **International standard**; adapter inclusion and size are not separately itemised. The descriptions retain that qualification rather than presenting the figures as proven adapter-free weights.

The **[2008 specification handbook, PDF/printed page 35, dated 12 February 2007](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=35)** independently identifies the exact caliper columns, two opposed pistons, mineral oil, fitting and factory pad options. BR-M975P has standard M07Ti resin pads with M06Ti metal optional; BR-M775 has standard A01S resin pads with M06 metal optional. The weight row does not select a compound, so neither weight is relabelled as a particular pad option.

Exact manufacturer assembly drawings were also reviewed:

- [ST-M975, EV-2611C](https://si.shimano.com/en/pdfs/ev/ST-M975-2611/EV-ST-M975-2611C.pdf): separate complete left- and right-hand control assemblies.
- [BL-M975-A, EV-2772B](https://si.shimano.com/en/pdfs/ev/BL-M975-A-2772/EV-BL-M975-A-2772B.pdf): the revised lever assembly printed as BL-M975A in the weight table. It is not treated as the earlier BL-M975.
- [BR-M775 front, EV-2691D](https://si.shimano.com/en/pdfs/ev/BR-M775-F-2691/EV-BR-M775-F-2691D.pdf) and [rear, EV-2764D](https://si.shimano.com/en/pdfs/ev/BR-M775-R-2764/EV-BR-M775-R-2764D.pdf): complete factory calipers, pad assemblies and fixing hardware. They establish the assembly, not separate position weights.

The linked original 2009 table and 2008 handbook were reviewed from cached manufacturer PDFs. No new retrieval date is assigned to those cached publications. The exact-model assembly drawings were downloaded from Shimano for this review. No document bytes are committed.

## Inventory and remaining gaps

The manufacturer's series headings establish three additions to XTR M970 and one to Deore XT M770. Their inventories now contain **22** and **26** records respectively. No compatibility-only membership, duplicate existing model, inferred pair total or new schema field is introduced.

ST-M970's weight cell on the reviewed page is blank; ST-M975's hydraulic-control weight is not copied to that V-brake model. The earlier BL-M975 and BR-M975 keep their existing identities and weights. Rotor figures whose mounting-hardware basis remains unclear are also left unresolved. Caliper pair totals are not divided, and hoses, levers and rotors are not silently included in a caliper weight.

Validation covers catalogue/schema relationships, catalogue unit tests and documentation. The committed build is checked for canonical HTML/API records, search and comparison weights, exact source links and Git-derived parent/sitemap dates. Per-model assertions remain outside Playwright; deployment stays manual. See the [weight guidelines](weights-guidelines.md) and [disc-brake model](disc-brakes.md).

## XT follow-up

A second review on **30 December 2026** adds two further exact-model references from the same original manufacturer tables. The catalogue now contains **369 groupsets and 3,259 components**; Deore XT M770 has **28** component records. All earlier records and weights remain unchanged, using the existing schema.

| Model                                              | Manufacturer-listed pair weight | Reference                                                                                                                                                       |
| -------------------------------------------------- | ------------------------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [BL-M775](../data/components/shimano-bl-m775.json) |                       **128 g** | Complete left/right hydraulic brake-lever pair; the 2009 p. 206 and 2008 p. 192 tables both explicitly put 128 g under **Average Weight (pair)**                |
| [BR-M776](../data/components/shimano-br-m776.json) |                       **223 g** | Front/rear banjo-hose hydraulic caliper pair, factory pads and fixing bolts; explicitly named in the shared BR-M775/BR-M776 **223 g (F&R)** cell on 2009 p. 206 |

BL-M775's figure is retained exactly as printed under the pair heading. It is not doubled, silently corrected or confused with the separate ST-M775 shift/brake controls. The [2009 product inventory, p. 73](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=73) names BL-M775 independently. Hose and fluid inclusion in the lever-pair figure remain unspecified. The [exact factory drawing EV-2689B](https://si.shimano.com/en/pdfs/ev/BL-M775-2689/EV-BL-M775-2689B.pdf) identifies BL-M775 and the separately labelled BL-M775-A assembly; the weight is not transferred to the A model.

BR-M776 has a documented physical difference from BR-M775: the 2009 table's model-specific footnote identifies its **banjo joint and SM-BH63 hose**. The [front EV-2774A](https://si.shimano.com/en/pdfs/ev/BR-M776-F-2774/EV-BR-M776-F-2774A.pdf) and [rear EV-2775A](https://si.shimano.com/en/pdfs/ev/BR-M776-R-2775/EV-BR-M776-R-2775A.pdf) drawings confirm the exact calipers, hose fittings, pad assemblies and fixing hardware. The weight heading's **International standard** footnote is retained; adapter allowance is not itemised, so the post-mount caliper figure is not presented as proven adapter-free. A01S resin and M06 metal pads appear in the factory drawings, but the weight row does not identify the weighed compound. The hose, levers and rotor remain separate.

The XTR V-brake and standalone mechanical-lever figures reviewed alongside these entries do not explicitly establish a pair basis on the selected pages; no new weight is assigned from those unlabelled rows. Existing rotor figures with unresolved mounting-hardware inclusion also remain unknown. The two additions require no new attributes, inferred numeric weights or duplicate position records. The same source, static-output and CI checks described above apply.
