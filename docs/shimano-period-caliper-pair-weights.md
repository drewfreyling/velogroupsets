# Shimano period disc-caliper weights

Reviewed on **20 December 2026** against the original 2006, 2008 and 2009 Trade Sales/Trade Support Manuals and matching manufacturer specification handbooks. This fills **one existing unknown weight** and adds **three weighted model records**, using the current [disc-brake schema and guidelines](disc-brakes.md). Existing positive weights, identities, memberships, primary documents and specification values are preserved.

## Added references

| Model                                              | Weight | Weighed configuration                                                                                      | Manufacturer weight source                                                                                                                                |
| -------------------------------------------------- | -----: | ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [BR-M966](../data/components/shimano-br-m966.json) |  104 g | Front-only post-mount caliper, factory pad assembly and fixing bolts                                       | [2006 PDF/printed p. 184](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=184) |
| [BR-M975](../data/components/shimano-br-m975.json) |  217 g | Complete front/rear International Standard A-type caliper pair, factory pads and fixing bolts              | [2009 PDF/printed p. 206](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=206) |
| [BR-M800](../data/components/shimano-br-m800.json) |  380 g | Complete front/rear caliper pair, factory pads, fixing bolts and International Standard adapters           | [2008 PDF/printed p. 192](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=192)       |
| [BR-M810](../data/components/shimano-br-m810.json) |  324 g | Complete front/rear four-piston post-mount caliper pair, metal pads and fixing bolts, **without adapters** | 2009 p. 206                                                                                                                                               |

These are directly published manufacturer figures, not contributor measurements or sums of individual calipers. Each pair uses one canonical model record with `weight_basis: "Pair"`. BR-M966 retains its existing ID and `weight_basis: "Front"`; its front-only figure is not doubled or copied to a rear reference.

## Assembly and source boundaries

The weight rows sit within **Brake Caliper** tables and explicitly say **“w/fixing bolts”**. The same pages separately list brake levers, hoses and rotors. Those separate assemblies are excluded from the caliper references; no complete hydraulic-system weight or deducted constituent weight is used.

The manufacturer's [2005 specification handbook, PDF/printed p. 42](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=42), dated **1 March 2004**, lists BR-M966's own post mount, opposed two-piston construction and standard/optional factory pad assemblies. The 2006 table supplies the exact **“Front:104g”** and **“Front only”** reference with fixing bolts. The word “Resin” printed under the neighbouring BR-M965 front/rear figures does not select a weighed compound for BR-M966. Its existing post-mount identity remains intact; adapter inclusion is unspecified, and no adapter weight is assumed.

The [2008 specification handbook, PDF/printed p. 35](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=35), dated **12 February 2007**, identifies BR-M975's International Standard A-type body and complete factory pad assemblies, separately from BR-M975P. The selected 2009 table gives **217 g F&R** with fixing bolts; the 2008 table agrees at 217 g. The weight row does not select a pad compound or separately establish adapter inclusion. Those limitations remain explicit rather than copying an optional pad or adapter configuration into the weight reference.

BR-M800's **380 g F&R with adapter** is repeated in the 2006 table and the [2008 product panel, p. 71](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=71). Its table's International Standard weight-reference footnote and adapter inclusion identify the weighed assembly. Adapter diameter and weighed pad compound are unspecified. The matching handbook identifies the factory pad assemblies and two opposed pistons. The model joins the documented Saint M800 family.

BR-M810 has its own **324 g F&R, metal pad, w/o adapter** cell in the 2009 Saint column, alongside explicit post-mount and four-opposed-piston rows. This model-specific exclusion is retained as `includes_adapter: false`. Its pad material is metal, but the table does not select a pad model. The same page identifies the Saint M810 controls and brake, supporting membership in the existing M810 generation without changing its start year. BR-M975 similarly joins the XTR M970-era inventory explicitly shown on that page.

Known calipers use `includes_brake_pads: true` for the manufacturer's complete factory pad-equipped assemblies and `includes_mounting_bolts: true` for the explicit fixing-bolt heading, following the [complete factory-caliper rule](weights-guidelines.md#brake-calipers). Pad-compound and adapter limitations are retained above. The new records do not introduce a general assumption that every unqualified bare-caliper average includes hardware.

## Deferred references

BR-M975P's distinct model code and 221 g F&R figure are not aliased to BR-M975. Its post-mount versus International Standard adapter reference needs a separate review before a qualified record is added. Other multi-mount caliper figures are not copied into one of these configurations. The SL-M800 control-set weight cell inspected on 2008 p. 192 is blank; the neighbouring 454 g ST-M770 figure is not a weight for SL-M800.

## Verification

Baseline checks confirm the three new identities, the one null-to-104 g correction, retained source prefixes and all existing positive weights and specifications. Schema validation, the catalogue test suite, documentation checks, generated API/search/component and groupset pages, Git-derived sitemap dates and the existing CI functionality checks cover the changes. No new schema fields, application code or per-model Playwright assertions are introduced.
