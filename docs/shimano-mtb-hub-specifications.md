# Shimano MTB rear-hub specifications

Reviewed on 3 December 2026. This review adds thirteen manufacturer-weighted rear hubs and 100 specification fields across six existing records. Every new weight explicitly excludes the axle, quick release and lockring under the manufacturer's table heading. Existing weights, weight descriptions, primary documents, identities and memberships are preserved.

## Manufacturer sources

The new weights and dimensions come from Shimano's [2025–2026 specifications v3.5](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf), dated 15 April 2026:

- [PDF page 71 / printed page 68](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=71): FH-M9111, FH-M9111-B and FH-M9111-BS.
- [PDF page 72 / printed page 69](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=72): FH-M8110, FH-M8110-B, FH-M8110-BS, FH-M8130-B and FH-M8000.
- [PDF page 73 / printed page 70](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=73): FH-M8010, FH-M8010-B, FH-M7110, FH-M7110-B and FH-M7130-B.

The exact weight heading is **“Average weight (g) (w/o axle, quick release nor lock ring)”**. Its exclusions are retained in each new record's description and `specifications.weight_exclusions`; `weight_excludes_skewers` is true. No accessory mass is subtracted, and the manufacturer's word “axle” is preserved without redefining which hub-internal parts it covers.

The tables do not identify the spoke-hole count used for each average. Each description states the available counts and this limitation; a model average does not imply every hole option has identical mass.

## Newly listed rear hubs

| Model       | Reference fit                     | Spoke-hole options | Freehub spline | Manufacturer average |
| ----------- | --------------------------------- | ------------------ | -------------- | -------------------- |
| FH-M9111    | 142 × 12 mm E-THRU                | 28 / 32            | MICRO SPLINE   | 237 g                |
| FH-M9111-B  | 148 × 12 mm E-THRU                | 28 / 32            | MICRO SPLINE   | 238 g                |
| FH-M9111-BS | 148 × 12 mm E-THRU, straight pull | 28                 | MICRO SPLINE   | 241 g                |
| FH-M8110    | 142 × 12 mm E-THRU                | 28 / 32 / 36       | MICRO SPLINE   | 305 g                |
| FH-M8110-B  | 148 × 12 mm E-THRU                | 28 / 32 / 36       | MICRO SPLINE   | 307 g                |
| FH-M8110-BS | 148 × 12 mm E-THRU, straight pull | 28                 | MICRO SPLINE   | 306 g                |
| FH-M8130-B  | 157 × 12 mm E-THRU                | 28 / 32            | MICRO SPLINE   | 310 g                |
| FH-M8000    | 135 mm O.L.D., quick release      | 32                 | HG spline M    | 331 g                |
| FH-M8010    | 142 × 12 mm E-THRU                | 32 / 36            | HG spline M    | 359 g                |
| FH-M8010-B  | 148 × 12 mm E-THRU                | 32                 | HG spline M    | 367 g                |
| FH-M7110    | 142 × 12 mm E-THRU                | 28 / 32 / 36       | MICRO SPLINE   | 350 g                |
| FH-M7110-B  | 148 × 12 mm E-THRU                | 28 / 32 / 36       | MICRO SPLINE   | 354 g                |
| FH-M7130-B  | 157 × 12 mm E-THRU                | 28 / 32            | MICRO SPLINE   | 359 g                |

Direct group membership comes from the exact hub names in the manufacturer's line-up charts:

- [2025–2026 line-up, PDF page 7](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=7): the three FH-M9111 variants in XTR M9100.
- [PDF page 13](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=13): the FH-M8110 variants and FH-M8130-B in Deore XT M8100.
- [PDF page 19](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=19): FH-M7110, FH-M7110-B and FH-M7130-B in SLX M7100.
- [2017–2018 line-up, PDF page 15](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=15): FH-M8000 and both FH-M8010 variants in mechanical Deore XT M8000. The same models are explicitly listed in the [2025–2026 M8000/M8050 Di2 chart beginning on PDF page 15](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=15) and [continued on page 16](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=16), supplying their shared M8050 memberships.

No membership is inferred just from spline type, wheel fit or cassette compatibility.

## Geometry and construction

Each new hub records O.L.D., the actual axle fixing method, available spoke holes, flange spacing, offset, left/right spoke-hole PCD and left/right outside flange diameters. The table's **Offset** is recorded under the existing `dish_mm` field. No left/right centre-to-flange distances are calculated from these figures. PCD and outside flange diameter remain separate dimensions.

The records also retain the manufacturer's MICRO SPLINE / HG spline M designation, rear-speed specification or options, engagement type, seal descriptions, body/shell/axle materials and positive internal-grease-sleeve entries. The MICRO SPLINE columns explicitly list 12 speeds and compatibility with a 10T cog; the latter is recorded as `ten_tooth_cog_compatible`, not an inferred minimum cog size. HG spline M's listed 7–11 speeds do not imply road eleven-speed spline-L compatibility or supply missing spacer instructions.

MICRO SPLINE columns publish **maximum 7° engagement**. HG columns instead say **more than 36 engagements per 360°**; that wording is retained rather than converted into an invented tooth count or exactly 36 engagement points.

### Straight-pull restrictions

FH-M9111-BS and FH-M8110-BS each retain their own model number, geometry, weight and lacing note. They are not interchangeable with the corresponding `-B` records.

- FH-M9111-BS requires the documented 3-cross pattern and a non-offset rim.
- FH-M8110-BS lists 550–610 mm effective rim diameter and 0–3 mm rim offset. Shimano counts three crossings including the spoke heads inside the hub shell; some calculators call this two-cross. The full qualification and recommendation to consult Shimano remain in `lacing_note`.

These restrictions are not transferred to the ordinary flanged hubs or between the two straight-pull models.

## Existing records enriched

The [2006 specification archive, PDF/printed page 64](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=64) supplies FH-M960 and FH-M760 dimensions and construction; [page 68](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=68) supplies FH-M965, FH-M765 and FH-M800. Both pages are dated 14 March 2005. The [2011 specification archive, PDF/printed page 56](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=56), dated 1 February 2010, supplies FH-M665. Archive year and page revision date are not treated as groupset introduction dates.

The six existing records gain sourced shell widths, spoke-hole choices, flange spacing, dish, axle dimensions/materials, freehub-body material and sealed-hub/freehub entries. FH-M960 and FH-M965 gain the explicitly marked stainless ball bearings. FH-M665 additionally gains separate left/right PCD and outer flange diameters from its named column.

FH-M760 and FH-M765 retain the manufacturer's L/black and S/silver model options. FH-M760's 32H and 36H options apply to both; the additional 40H entry is explicitly qualified as **FH-M760-S only** in `spoke_hole_variant_note`. No finish or spoke count is retroactively selected for the existing weight reference.

FH-M800's 197 mm, 10 mm-diameter nut-type axle stays distinct from a 146 mm M10 quick-release hub axle and a 168/173 mm quick-release skewer. Its large-size Center Lock description follows the old table rather than being silently equated with every modern Center Lock configuration. The existing FH-M800 weight remains null; no figure is transferred from the separate FH-M8000 model or its neighbours.

Existing FH-M760, FH-M765, FH-M960, FH-M965 and FH-M665 weights and exclusions are unchanged. Available dimensions and options describe the model; they do not redefine which configuration was weighed.
