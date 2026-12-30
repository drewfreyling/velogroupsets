# Brake calipers

The [BR-M770 review](shimano-xt-vbrake-rotor-weights.md#br-m770-pair-interpretation) adds its published **350 g** reference as a complete factory V-brake pair. The pair basis is explicitly inferred from Shimano's 152 g reduction claim and the preceding BR-M760's published 502 g F&R reference; the numeric weight is printed unchanged.

The [2005–2006 brake review](shimano-2005-2006-brake-weights.md) adds the missing **BR-M760 V-brake pair at 502 g**, explicitly published as F&R, with standard S70C cartridge shoes and mounting hardware. Its hydraulic BR-M765 counterpart remains a separate disc-caliper type and reference.

The [30 December Shimano cantilever review](shimano-cantilever-pair-weights.md) fills BR-M900 at **340 g** and BR-M560 at **360 g**, and adds BR-M737 at **364 g**. Each source explicitly identifies a front/rear set; the factory assembly evidence qualifies the standard shoes and mounting bolts under the existing weight contract.

The [24 December alternative-caliper review](shimano-road-seatpost-alternative-calipers.md) adds the BR-R560 short-reach and BR-R450 long-reach model pairs, fills seven BR-R650 construction fields and documents four earlier road-range memberships. The reviewed new-model weight cells are blank, so their weights remain unknown.

The [24 December Tiagra/Sora inventory follow-up](shimano-tiagra-sora-caliper-inventory.md) adds the missing BR-4500 and BR-3400 pairs, plus eighteen missing details on BR-3300/4600. Both new weights remain unknown because the reviewed manufacturer weight cells are blank.

The [24 December caliper review](shimano-road-caliper-details-and-weight-bases.md) fills 63 missing specifications, expands pad/nut options and corrects BR-5700’s bumper flag. It also adds BR-7900 at **293 g** and BR-6700 at **317 g**, using published figures with explicitly inferred pair bases under the owner’s clarification.

The [21 December Mirage/Avanti review](campagnolo-mirage-avanti-1999-weights.md#derailleur-and-brake-assemblies) adds BR-22MI at 390 g and BR-32AV at 375 g as complete front/rear pairs with factory pads and mounting hardware.

The [20 December Campagnolo period review](campagnolo-1999-derailleur-brake-weights.md#caliper-assemblies) adds BR-44RE, BR-52CH, BR-42AT and BR-32VL as complete front/rear pairs with their factory pads and mounting hardware, preserving their 1999 codes and 39–50 mm reach references.

The [BR-5700 follow-up](shimano-5700-stx-weight-bcd.md) adds Shimano's explicitly listed 358 g complete-pair reference from the 2013–2014 handbook.

The [2 December 2026 road-caliper review](shimano-road-caliper-specifications.md) adds ten weighted Dura-Ace/Ultegra models, fills 109 specification gaps across ten existing calipers and documents BR-R8000's shared R8050 membership. It preserves actual manufacturer mount codes, pad-specific rim limits and publication-specific weight references.

The [earlier-generation follow-up](shimano-earlier-road-calipers.md) adds 15 Dura-Ace, 105, Tiagra, Sora, Claris and non-series models, including nine qualified weights. It fills 28 BR-6700/BR-5700 fields and preserves unknown BR-5810 reach and disputed spring-adjustment capabilities.

Brake calipers use the `brake-calipers` component type, separate from standalone brake levers and integrated shift/brake controls. The catalogue, groupset lists, search and static API expose these records through the shared taxonomy.

## Weight contract

Every caliper record declares `specifications.weight_basis` as `Pair`, `Front` or `Rear`, even when `weight_g` is null. Each manufacturer model and configuration has one record. A published complete front/rear total stays in its top-level `weight_g`. Separate weights of the same model use `position_weights.front` and `.rear`, each containing a positive or null `weight_g`, identifying `weight_description` and `sources`. Both positions are required and the parent uses `weight_basis: "Pair"`. Its top-level weight remains null unless a complete pair total is independently sourced; no sum is calculated. Each known position requires its own hardware inclusion flags. Distinct manufacturer model codes and reach variants remain separate.

Known weights require `includes_brake_pads: true` and `includes_mounting_bolts: true`, supported by the cited complete factory assembly or contributor measurement. They are not automatic assumptions for bare calipers. Keep a published pair total intact: never divide it, double an individual weight or derive a missing side by subtraction. See the [weight guidelines](weights-guidelines.md#brake-calipers).

For an unlabelled manufacturer rim-caliper figure, a supported pair interpretation may use complete factory-configuration evidence and same-tier adjacent-generation manufacturer pair weights. Keep the numeric figure unchanged and identify the inference with existing `weight_method: "Manufacturer-listed figure; pair basis inferred"`, an explicit description and the comparison citations. BR-7900 and BR-6700 use this interpretation; their brochures are not described as explicitly labelling a pair. See the [weight guidelines](weights-guidelines.md#brake-calipers).

The component page displays each position with its own notes and source links. The search index and static API include the nested references. The comparison tool uses one slot per model and shows separate front/rear weight and configuration rows; a pair-only reference does not supply estimated position weights. Unknown weights remain null throughout. No database or Worker execution is added to curated catalogue reads.

## Model consolidation — 29 November 2026

Eight models previously used separate position records. Each now has one catalogue entry, page, API detail and comparison slot. All individual weights, hardware inclusions, configuration descriptions and citations are preserved.

| Model    | Front | Rear  |
| -------- | ----- | ----- |
| BA-200   | 164 g | 166 g |
| BB-330   | 159 g | 157 g |
| BR-6200  | 159 g | 157 g |
| BR-6210  | 150 g | 147 g |
| BR-7200  | 160 g | 158 g |
| BR-7210  | 180 g | 178 g |
| BR-R8000 | 182 g | 178 g |
| BR-R8100 | 182 g | 180 g |

For example, BR-R8000 is `shimano-br-r8000` at `/components/shimano/br-r8000/` and `/api/v1/components/shimano-br-r8000.json`. The owner explicitly approved retiring the former position page/API URLs without compatibility redirects. Old IDs/slugs remain reserved aliases for community identity resolution, not additional public API records. This is a specific owner-approved exception to the usual production v1 identity guarantee.

## Sourced records

The [June 1984 600-series review](shimano-600-ex-1984.md#caliper-variants) adds the distinct BR-6207-49 and BR-6207-57 pairs. Only the 57 type receives the explicitly published 353 g reference.

The [April 1982 600 EX review](shimano-600-ex-1982.md) documents BR-6200 and BR-6210 with separate front/rear weight references in one record per model, preserving their four explicitly published weights and actual reach ranges.

| Caliper           | Weight basis               | Weight          | Reference                                                     |
| ----------------- | -------------------------- | --------------- | ------------------------------------------------------------- |
| BR-6400-49        | Front/rear pair            | 360 g           | Shimano 1990 dealer manual, p. 20; 49 type only               |
| BR-6400-57        | Front/rear pair            | Not yet sourced | Same table; 360 g is not specified for the 57 type            |
| BR-6403-49        | Front/rear pair            | 424 g           | Shimano 1991 dealer catalogue, printed p. 29 / PDF p. 32      |
| BR-7700           | Front/rear pair            | 317.5 g         | Shimano 2001 dealer catalogue, printed p. 65                  |
| BR-6500           | Front/rear pair            | 334.5 g         | Same table                                                    |
| BR-5500           | Front/rear pair            | 352 g           | Same table                                                    |
| BR-4400           | Front/rear pair            | 355 g           | Shimano 2001 dealer catalogue, printed p. 34                  |
| BR-R7000          | Front/rear pair            | 379 g           | Shimano 2022–2023 specifications, PDF p. 159 / printed p. 156 |
| BR-R7010-F        | Front                      | 174 g           | Same table                                                    |
| BR-R7010-R        | Rear, under bottom bracket | 173 g           | Same table; separate SM-CB90 cable adjuster required          |
| BR-R7010-RS       | Rear, seatstay             | 174 g           | Same table                                                    |
| BR-R8000          | Separate front / rear      | 182 g / 178 g   | Shimano 2022–2023 specifications, PDF p. 157 / printed p. 154 |
| BR-R8100          | Separate front / rear      | 182 g / 180 g   | Same table                                                    |
| BR-R8110-F        | Front                      | 180 g           | Same table                                                    |
| BR-R8110-RS       | Rear, seatstay             | 178 g           | Same table                                                    |
| BR-4700, BR-R3000 | Front/rear pair            | Not yet sourced | PDF p. 159 leaves their weights blank                         |
| BR-7800           | Front/rear pair            | 314 g           | 2005 Trade Sales Support Manual, PDF p. 176 / printed p. 188  |
| BR-6600           | Front/rear pair            | 330 g           | Same table                                                    |
| BR-5501           | Front/rear pair            | 353 g           | Same manual, PDF p. 177 / printed p. 189                      |
| BR-5600           | Front/rear pair            | 359 g           | 2008 TSS, PDF / printed p. 203; R55C2 pads                    |
| BR-6600-G         | Front/rear pair            | 320 g           | 2008 TSS, p. 202; distinct Ultegra SL finish                  |
| BR-3300           | Front/rear pair            | 348 g           | 2005 Trade Sales Support Manual, PDF p. 177 / printed p. 189  |

These are manufacturer figures for complete factory calipers with their listed standard pads and fixing hardware, rather than weighed bare arms. The 2001 table specifies R55C pads for BR-7700/6500/5500; the service documents identify complete assemblies, mounting fasteners and shoes. The later BR-7700 spare-parts drawing also offers thicker R55C+1 shoes: it does not redefine the earlier R55C weight reference. The later 2006 table lists R50T pads as standard for BR-4400, but the 2001 weight reference does not identify its pad variant; its description preserves that limitation. The 2022–2023 tables specify R55C4 pads for the weighed models. None identifies a particular reference mounting-nut/bolt length, so descriptions retain that limitation. Do not apply these figures to optional pads or claim every fastener variant weighs the same.

The [2001 p. 64–65 scan](https://www.charlie-taylor.net/bikes/library/shimano/2001/large/01Shimano64-65.jpg) and [p. 34–35 scan](https://www.charlie-taylor.net/bikes/library/shimano/2001/large/01Shimano34-35.jpg) preserve the original manufacturer tables. Manufacturer-hosted Shimano service documents remain the primary technical links for those records. Modern records link directly to the [manufacturer specification handbook](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf). Group membership follows the documented series, not assumed compatibility.

## Additional Shimano road calipers

The additional records fill documented gaps in 1050, 105 SC, RX100, Exage 500EX/400EX/300EX/Sport/Motion, RSX, 105 5700/5800 and Ultegra 6700/6800. All are complete front/rear pairs. Each manufacturer-hosted technical document covers the caliper assembly or installation; archived original catalogues establish period specifications and weights.

| Models                  | Known pair weight                            | Weight source / boundary                                                                                                                                                                                                                                                    |
| ----------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BR-1050-49 / BR-1050-57 | 335 g for the 49 type; 57 type unknown       | [December 1987 catalogue, scan 23](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1987_-_scan_23.html), explicitly F&R, 49 type                                                                                                            |
| BR-1055-49 / BR-1055-57 | 360 g for the 49 type; 57 type unknown       | [1990 manual, p. 24](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_24.html), F&R, 49 type                                                                                                                                               |
| BR-A550-49 / BR-A550-57 | 348 g for the 49 type; 397 g for the 57 type | [1990 manual, p. 28](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_28.html) for the 49 type; [2005 handbook review](shimano-2005.md) for the 57 type with R50T pads                                                                     |
| BR-A500-49 / BR-A500-57 | 326 g for the 49 type; 57 type unknown       | [Same manual, p. 32](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_32.html)                                                                                                                                                             |
| BR-A350-49 / BR-A350-57 | 310 g for the 49 type; 57 type unknown       | [Same manual, p. 33](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_33.html)                                                                                                                                                             |
| BR-A250-49 / BR-A250-57 | 313 g for the 49 type; 57 type unknown       | [Same manual, p. 34](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_34.html)                                                                                                                                                             |
| BR-A450-49 / BR-A450-57 | Unknown                                      | Sport identity and variants from the manufacturer drawing; membership also in the [August 1988 Exage brochure, p. 9](https://www.disraeligears.co.uk/site/shimano_-_the_new_system_component_family_for_every_riding_style_-_page_9.html)                                   |
| BR-A410 / BR-A416       | Unknown                                      | Separate RSX manufacturer drawings; [1995 catalogue, p. 53](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_95_page_53.html) leaves the RSX weight blank                                                                                           |
| BR-5700                 | 358 g                                        | [2013–2014 specifications, PDF p. 89 / printed p. 86](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=89), explicitly per pair                                                                                               |
| BR-6700                 | 317 g; pair basis inferred                   | [2012 TSS, PDF/printed p. 135](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=135); [basis review](shimano-road-caliper-details-and-weight-bases.md#published-figures-with-inferred-pair-bases) |
| BR-7900                 | 293 g; pair basis inferred                   | [2012 TSS, PDF/printed p. 125](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=125); same basis review                                                                                           |
| BR-5800                 | 388 g                                        | [2014–2015 specifications, PDF p. 117 / printed p. 114](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=117), explicit pair with standard R55C4 pads                                                                         |
| BR-6800                 | 335 g                                        | [Same handbook, PDF p. 116 / printed p. 113](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=116), explicit pair with standard R55C4 pads                                                                                    |

The six early known weights describe factory caliper pairs with their shoes and mounting bolts, corroborated by the assembly drawings and installation diagrams. None specifies the weighed mounting-nut/bolt variant. Keep the 49- and 57-type identities separate; a nominal reach-type label is not a second weight reference. The BR-1055/A500/A550 drawings give actual adjustment ranges of 39–50 mm and 47–58 mm despite their 49/57 type names; the records preserve both the nominal designation and the drawing’s range. Rechecked on 25 December 2026: the [1990 dealer manual, page 24](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_24.html), explicitly lists **BR-1055-49 and BR-1055-57 under “Dual Pivot Brake.”** Both records use that manufacturer classification. EV-BR-1055-1031A remains the source for their adjustment ranges, pads and mounting hardware.

The [Exage source notes](exage.md#caliper-weights-and-shared-models) explain why only BR-A250-57 is shared with Motion, and why BR-A250-49 uses the family installation document plus the later 300EX catalogue. A generic family listing does not establish every reach variant’s membership. BR-6700 is also listed for Di2 6770 in the [2012–2013 line-up, PDF p. 46](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Line-up_chart_all_v017_public_en.pdf#page=46); BR-6800 is shared by mechanical 6800 and Di2 6870 in the [2014–2015 line-up, PDF pp. 50–51](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=50). Shared models retain one identity.

## Remaining gaps

The catalogue contains 46 Shimano caliper records, 31 with sourced weights and 15 with explicit unknowns. The [6400 source notes](ultegra.md#6400-calipers-and-eight-speed-downtube-shifters) distinguish the original single-pivot models from the later dual-pivot model and document their complete-pair weight references. It is not complete caliper coverage: Golden Arrow, earlier Shimano 600/Dura-Ace, Santé, Light Action, several Tiagra/Claris generations, other finish/reach revisions, Campagnolo and SRAM calipers still need reviewed records. BR-6600-G now has its own 320 g Ultegra SL pair record; it does not inherit the standard BR-6600 weight or identity. Disc calipers and their hoses, adapters and rotor configurations also need their own source review; rim-caliper weights cannot supply them.

The later BR-1056 and BR-A551 models appear in the 1995 catalogue, but their exact manufacturer-hosted technical references still need review. They are not substituted for the earlier BR-1055 and BR-A550 records. Direct-mount variants of 5800/6800 and disc systems also remain separate source work. Missing records do not establish that a groupset lacked brakes; track groups are not assigned road calipers merely to fill a category.

The [2005 handbook review](shimano-2005.md) records explicit F&R weights for BR-6600, BR-7800, BR-3300, BR-5501 and the long-reach BR-A550-57. The older blank specification tables remain cited as historical context, rather than evidence that no weight was ever published.

The [dealer-manual index](shimano-dealer-manuals.md) records the 2008 BR-5600 and BR-6600-G sources and the limits of this selected-page review.

## Campagnolo and SRAM road calipers

The [inventory gap review](catalogue-gaps.md) adds 15 Campagnolo and six SRAM caliper identities. Campagnolo's 2017 complete-product tables identify BR15-SR/SRDP, BR15-RE/REDP, BR15-CHDP, Potenza and Veloce pairs, plus real manufacturer-coded direct-mount front and rear models. BR02-XE adds the 2002 Xenon pair. Separate Record rear models distinguish mounting under the bottom bracket from mounting on the seatstay.

SRAM's 2020 parts catalogue identifies original RED RB-RED-A1, later RB-RED-B1/B2, Force RB-FRC-A1, Rival RB-RIV-A1 and Apex RB-APX-A1. These records represent complete front/rear rim-caliper pairs. RB calipers remain separate from SB/ED integrated control systems.

The original inventory review left all 21 weights unknown. Later source reviews fill compliant references, including the [30 November SRAM A1 pair-weight review](sram-caliper-weights-campagnolo-bcd.md) for RED, Force, Rival and Apex. Unresolved variants retain null weights. The manufacturer drawings establish assemblies and hardware, while the complete-product tables establish the pair or individual position; no lever-plus-caliper brakeset total or hydraulic system mass is used as a caliper weight. Further generations remain unlisted.

## Claris R2000

BR-R2000 is represented by one complete front/rear pair record, supported by the Claris line-up and manufacturer specification table. Its weight remains unknown: the table leaves that cell blank. The [Claris and mechanical control review](claris-and-mechanical-controls.md) records the sources and distinguishes this missing inventory from the previously catalogued R7000/R8000 calipers.
