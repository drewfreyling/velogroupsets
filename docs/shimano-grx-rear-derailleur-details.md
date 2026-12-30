# Shimano GRX rear-derailleur details

Reviewed on **25 December 2026** from Shimano's specification handbook and RD-RX820 factory parts drawing. This pass fills **41 absent specification entries across five existing models**, using only existing field names and schemas.

| Model                                                        | Minimum permitted largest sprocket | Compatible chain       | Bracket and both cage plates | Guide / tension pulley |
| ------------------------------------------------------------ | ---------------------------------- | ---------------------- | ---------------------------- | ---------------------- |
| [RD-RX812](../data/components/shimano-rd-rx812.json)         | 40T                                | LINKGLIDE, HG 11-speed | Aluminum                     | 11T / 11T              |
| [RD-RX400](../data/components/shimano-rd-rx400.json)         | 32T                                | HG-X 10-speed          | Steel                        | 11T / 11T              |
| [RD-RX820](../data/components/shimano-rd-rx820.json)         | 34T                                | HG 12-speed            | Aluminum                     | 11T / 13T              |
| [RD-RX822-GS](../data/components/shimano-rd-rx822-gs.json)   | 45T                                | HG 12-speed            | Aluminum                     | 13T / 13T              |
| [RD-RX822-SGS](../data/components/shimano-rd-rx822-sgs.json) | 51T                                | HG 12-speed            | Aluminum                     | 13T / 13T              |

All five gain SHIMANO SHADOW RD+ construction and a cable-adjuster flag. Each receives eight specification entries; RD-RX820 additionally gains its exact replacement pulley-set code, **Y3JS98010**.

## Manufacturer evidence

The [2025–2026 specification handbook v3.5, dated 15 April 2026, PDF p. 112 / printed p. 109](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=112) supplies the separate RD-RX820, RD-RX822-GS, RD-RX822-SGS and RD-RX812 columns. [PDF p. 113 / printed p. 110](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=113) supplies RD-RX400's exact column, alongside the distinct RD-RX812-LE.

The minimum permitted **largest** sprocket is separate from the existing maximum largest-sprocket and smallest-sprocket limits. RD-RX822-GS's 45T and RD-RX822-SGS's 51T are fixed largest-sprocket requirements, so each minimum matches its existing maximum. The 1× models retain null front-chainring differences; no zero or unprinted cage code is inferred.

RD-RX400's bracket and both cage plates are steel. Its separate bracket body is aluminum, so that neighboring material row is not substituted for the bracket. All four other reviewed models have aluminum brackets and both cage plates. The handbook identifies chain families explicitly; these are compatibility references, not additional groupset memberships.

The handbook prints a single 11T or 13T pulley size for four models. RD-RX820 instead has a mixed **11/13T** entry. Its [June 2024 factory drawing EV-RD-RX820-5005A](https://si.shimano.com/en/pdfs/ev/RD-RX820-5005/EV-RD-RX820-5005A.pdf) labels the upper guide pulley **11T** and lower tension pulley **13T**, and identifies item 19 as the **Y3JS98010** tension-and-guide pulley set. This drawing establishes the two sizes' positions; their order is not inferred from the handbook's slash-separated entry or the service-set name.

## Preserved data and checks

Existing weights remain RD-RX812 **267 g**, RD-RX400 **303 g**, RD-RX820 **270 g**, RD-RX822-GS **290 g** and RD-RX822-SGS **288 g**. Existing capacity limits, cage codes/nulls, replacement-set references, identities, memberships and primary documents are preserved. The already-cited handbook and drawing are reused for the three RX82x records; only RD-RX812 and RD-RX400 need an appended handbook citation. Source history remains intact.

The baseline audit permits only these 41 additions and two appended citations. Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. Build checks verify the five generated HTML/API/search entries, source links, comparison identifiers, affected groupset inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
