# Shimano 105 2005 derailleur and brake weights

Reviewed on **21 December 2026** against the original manufacturer dealer tables, service instructions and assembly drawings. Five omitted weighted model/configuration records expand the existing 105 5500 inventory. All existing catalogue data, positive weights, identities, memberships and schemas are preserved.

| Model                                                    | Weight | Exact weighed reference and sourced limits                                                           |
| -------------------------------------------------------- | -----: | ---------------------------------------------------------------------------------------------------- |
| [RD-5501-SS](../data/components/shimano-rd-5501-ss.json) |  228 g | Nine-speed SS; 29T total capacity, 27T largest / 11T smallest sprocket, 14T maximum front difference |
| [RD-5501-GS](../data/components/shimano-rd-5501-gs.json) |  231 g | Nine-speed GS; 37T total capacity, 27T largest / 11T smallest sprocket, 22T maximum front difference |
| [FD-5501-F](../data/components/shimano-fd-5501-f.json)   |   81 g | Braze-on double, nine rear speeds; 15T front difference, 56T largest chainring, 43.5 mm chainline    |
| [FD-5504-F](../data/components/shimano-fd-5504-f.json)   |   89 g | Braze-on triple, nine rear speeds; 22T front difference, 52T largest chainring, 45 mm chainline      |
| [BR-R550](../data/components/shimano-br-r550.json)       |  392 g | Complete front/rear cantilever brake pair, factory S70C pads and mounting bolts                      |

## Exact dealer-table columns

The original [2005 Trade Sales Support Manual, PDF page 175 / printed page 187](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=175), separately names **RD-5501-SS** and **RD-5501-GS**, their **228 g / 231 g** averages and all four rear-derailleur limits. Its two front-derailleur columns contain both band and braze-on variants, but the weight cells explicitly select **“81 g (5501-F)”** and **“89 g (5504-F)”**. Those figures therefore belong to the braze-on models without clamp adapters; no band weight or clamp diameter is inferred. The triple capacity is **22T**, distinct from the double's **15T**; maximum chainring sizes are separate fields.

The named 105 table and [SI-59G0C](https://si.shimano.com/en/pdfs/si/59G0C/SI-59G0C-000-ENG.pdf) / [SI-57Z0C](https://si.shimano.com/en/pdfs/si/57Z0C/SI-57Z0C-000-ENG.pdf) explicitly place these revisions in the 105 system. The instructions independently confirm the double/triple front differences and chainlines. The table groups the L/S black/silver versions without selecting a weighed finish. These are 2005 reference-edition options; the existing 105 start year and earlier revision records are unchanged.

The factory drawings identify the actual assemblies and distinguish their variants:

- [RD-5501, EV-2173A](https://si.shimano.com/en/pdfs/ev/RD-5501-2173/EV-RD-5501-2173A.pdf), explicit SS short-cage and GS long-cage versions and replacement cages.
- [FD-5501, EV-2174](https://si.shimano.com/en/pdfs/ev/FD-5501-2174/EV-FD-5501-2174.pdf), double band and braze-on assemblies.
- [FD-5504, EV-2174](https://si.shimano.com/en/pdfs/ev/FD-5504-2174/EV-FD-5504-2174.pdf), triple band and braze-on assemblies.

No RD-5500 or FD-5500/5503 weight is reassigned to a differently numbered revision, and no SS value is transferred to GS. Cage-code explanations remain in the site's shared help, rather than being copied into new records.

## Cantilever brake pair

The original [PDF page 177 / printed page 189](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=177), lists **BR-R550** as a cantilever option within the 105 reference table and explicitly gives **392 g (F&R)** with **S70C** pads. This establishes a documented option in that reference edition, independently of compatibility statements for other controls or groups.

The matching [EV-2297 factory drawing](https://si.shimano.com/en/pdfs/ev/BR-R550-2297/EV-BR-R550-2297.pdf) shows its standard S70C shoes, mounting/link fixing bolts, shoe fixing hardware and unit links. The complete factory reference qualifies under the [caliper weight rules](weights-guidelines.md#brake-calipers). Its weighed unit-link and mounting-hardware variants are unspecified. The record uses one canonical front/rear pair, `weight_basis: "Pair"`, and the existing pad/bolt inclusion flags. No pair total is calculated by doubling or summing individual brakes. No dual-pivot reach is inferred for this cantilever brake.

## Verification

Baseline audits preserve every existing data file byte for byte, reject field names absent from the current catalogue and check the five exact cage, mount and brake-pair references. Catalogue validation and unit tests, documentation links and generated API/search/component/groupset/sitemap checks cover the additions and their Git-derived dates. Existing browser tests retain their functionality focus.
