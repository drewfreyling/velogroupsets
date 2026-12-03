# Front derailleur chainlines and reference weights

Reviewed on **3 December 2026**. This pass fills **45 existing front derailleur chainline references**: 42 Shimano records and three microSHIFT records. It also fills the previously unknown **16T maximum front chainring difference for SRAM FD-APX-A1**, and adds three weighted component configurations. Existing weights, IDs, memberships, primary technical documents and source citations remain unchanged.

## Chainline sources

The Shimano tables explicitly print **Chain line (mm)** against individual model columns. The microSHIFT table prints a shared **50.0/47.5 mm** cell across FD-M43, FD-M22 and FD-M20; both values are retained in `available_chainlines_mm`, without inventing a frame, crankset or hub-spacing pairing. Existing conditional Shimano chainlines, including the twelve-speed 142/148 mm O.L.D. references and special-crank notes, remain unchanged.

Page numbers below are **PDF page numbers**, as used in the record citations. The editions are Shimano 2014–2015 v2.0, 2017–2018 v2.8 and 2025–2026 v3.5; the latter is dated 15 April 2026. The microSHIFT 2016–2017 scan uses PDF page 26 / printed page 25.

| Models | Chainline (mm) | Original manufacturer reference |
| --- | --- | --- |
| [FD-RX825](../data/components/shimano-fd-rx825.json), [FD-RX815-F](../data/components/shimano-fd-rx815-f.json) | 47 | [2025 handbook, p. 103](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=103) |
| [FD-RX820](../data/components/shimano-fd-rx820.json), [FD-RX810-F](../data/components/shimano-fd-rx810-f.json), [FD-RX400-F](../data/components/shimano-fd-rx400-f.json) | 47 | [2025 handbook, p. 114](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=114) |
| [FD-R7150](../data/components/shimano-fd-r7150.json) | 44.5 | [2025 handbook, p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130) |
| [FD-R8050](../data/components/shimano-fd-r8050.json) | 43.5 | [2025 handbook, p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130) |
| [FD-R8000-F](../data/components/shimano-fd-r8000-f.json) | 43.5 | [2025 handbook, p. 160](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=160) |
| [FD-6800-F](../data/components/shimano-fd-6800-f.json), [FD-6800-B](../data/components/shimano-fd-6800-b.json), [FD-R7000-F](../data/components/shimano-fd-r7000-f.json) | 43.5 | [2025 handbook, p. 161](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=161) |
| [FD-R7100-F](../data/components/shimano-fd-r7100-f.json) | 44.5 | [2025 handbook, p. 161](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=161) |
| [FD-5700-F](../data/components/shimano-fd-5700-f.json), [FD-4700-F](../data/components/shimano-fd-4700-f.json) | 43.5 | [2025 handbook, p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162) |
| [FD-5703-F](../data/components/shimano-fd-5703-f.json) | 45 | [2025 handbook, p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162) |
| [FD-M785-E2](../data/components/shimano-fd-m785-e2.json) | 48.8 | [2025 handbook, p. 35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=35) |
| [FD-M771](../data/components/shimano-fd-m771.json), [FD-M771-D](../data/components/shimano-fd-m771-d.json), [FD-M772A](../data/components/shimano-fd-m772a.json), [FD-M661](../data/components/shimano-fd-m661.json) | 50 | [2025 handbook, p. 36](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=36) |
| [FD-M611-D](../data/components/shimano-fd-m611-d.json) | 50 | [2025 handbook, p. 40](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=40) |
| [FD-M616-D](../data/components/shimano-fd-m616-d.json) | 48.8 | [2025 handbook, p. 41](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=41) |
| [FD-M773](../data/components/shimano-fd-m773.json), [FD-M7000-10-H](../data/components/shimano-fd-m7000-10-h.json), [FD-M7000-10-L](../data/components/shimano-fd-m7000-10-l.json) | 50 | [2017 handbook, p. 41](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=41) |
| [FD-M7000-10-D](../data/components/shimano-fd-m7000-10-d.json), [FD-M7005-10-H](../data/components/shimano-fd-m7005-10-h.json), [FD-M7005-10-L](../data/components/shimano-fd-m7005-10-l.json), [FD-M7005-10-D](../data/components/shimano-fd-m7005-10-d.json) | 50 | [2017 handbook, p. 42](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=42) |
| [FD-M7020-11-L](../data/components/shimano-fd-m7020-11-l.json), [FD-M7020-11-D](../data/components/shimano-fd-m7020-11-d.json), [FD-M7025-11-H](../data/components/shimano-fd-m7025-11-h.json), [FD-M7025-11-L](../data/components/shimano-fd-m7025-11-l.json) | 48.8 | [2017 handbook, p. 43](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=43) |
| [FD-M7025-11-D](../data/components/shimano-fd-m7025-11-d.json) | 48.8 | [2017 handbook, p. 44](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=44) |
| [FD-M661-D](../data/components/shimano-fd-m661-d.json) | 50 | [2017 handbook, p. 44](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=44) |
| [FD-5800-F](../data/components/shimano-fd-5800-f.json), [FD-5700-B](../data/components/shimano-fd-5700-b.json) | 43.5 | [2017 handbook, p. 165](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=165) |
| [FD-5703-B](../data/components/shimano-fd-5703-b.json) | 45 | [2017 handbook, p. 165](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=165) |
| [FD-4600-B](../data/components/shimano-fd-4600-b.json) | 43.5 | [2017 handbook, p. 166](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=166) |
| [FD-M781-A-D](../data/components/shimano-fd-m781-a-d.json) | 50 | [2014 handbook, p. 32](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=32) |
| [FD-M671-A-D](../data/components/shimano-fd-m671-a-d.json) | 50 | [2014 handbook, p. 34](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=34) |
| [FD-M676-D](../data/components/shimano-fd-m676-d.json) | 48.8 | [2014 handbook, p. 35](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=35) |
| [FD-M43](../data/components/microshift-fd-m43.json), [FD-M22](../data/components/microshift-fd-m22.json), [FD-M20](../data/components/microshift-fd-m20.json) | 47.5/50 | [microSHIFT handbook, p. 26](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf#page=26) |

Blank or qualified manufacturer entries are not filled from a neighbouring model. Generic family records are not silently assigned a mount-specific column. No existing capacity limit is recalculated from available crankset tooth combinations.

## Capacity and weighted configurations

The [original SRAM 2016 catalogue, PDF/printed page 53](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=53) explicitly gives **Max Tooth 16T** in the Apex front-derailleur column. [FD-APX-A1](../data/components/sram-fd-apx-a1.json) gains that maximum front chainring difference; it is separate from its largest-chainring compatibility and rear-derailleur sprocket limit.

| Model | Weight reference | Capacity / chainline | Source |
| --- | --- | --- | --- |
| [FD-M7020-11-H](../data/components/shimano-fd-m7020-11-h.json) | 147 g; two-by-eleven-speed, 34.9 mm L-size band, high clamp, side swing, front pull | 10T / 48.8 mm | [2017–2018 handbook, PDF p. 43 / printed p. 40](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=43) |
| [FD-RX810-F-LE](../data/components/shimano-fd-rx810-f-le.json) | 96 g; eleven-speed GRX limited-edition braze-on version, mounting screw included | 17T / 47 mm | [2025–2026 handbook, PDF p. 114 / printed p. 111](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=114) |
| [CS-PG-1050-A1](../data/components/sram-cs-pg-1050-a1-11-23t.json) | 250 g; complete ten-speed 11–23T cassette | Not applicable | [SRAM 2016 catalogue, p. 53](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=53) |

The SLX weight heading explicitly selects an **L-size band**. This is distinct from a model's `-L` low-clamp suffix; no reducer mass is guessed. The GRX limited-edition code is printed separately from FD-RX810-F; its recorded identity is preserved as that actual manufacturer variant. The Apex cassette's distinct tooth-range ID does not invent a new manufacturer model number or replace the existing 299 g 11–32T reference. Lockring inclusion follows the established catalogue convention.

## Available clamp diameters removed

At the owner's request, this pass removes **98 availability fields and notes across 79 existing records**, covering front derailleurs and brake levers. This includes `available_clamp_diameters_mm`, `handlebar_clamp_diameter_options_mm`, equivalent `available_clamp_options` / `available_clamp_range` / `clamp_options` fields, and prose notes that only describe optional adapter diameters. The schema rejects the five option-list fields, including on records without a weight.

Removal applies to canonical data, generated component pages, comparisons and the static v1 API. It is an explicit owner-requested exception to preserving those optional specification fields; IDs and endpoint paths are unchanged. Historical source citations are retained.

Actual weighed `clamp_diameter_mm` / `clamp_diameter_range_mm` configurations remain, as do actual adjustable handlebar clamp ranges. The new SLX record likewise identifies its weighed 34.9 mm band. These identify the weight or physical reference and are not inventories of available clamp options.
