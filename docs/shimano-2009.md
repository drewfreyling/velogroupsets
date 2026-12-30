# Shimano 2009 dealer-manual follow-up

The owner supplied the [2009 Trade Sales Support Manual](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf). This partial review on **22 November 2026** checked the original scanned specification tables visually, using OCR only to locate entries. The reviewed PDF has 276 pages; the page numbers below match the printed numbers.

This batch adds **21 component records**, including **15 known weights**, fills the existing RD-M662 SGS reference at **258 g**, and fills all four previously unknown limits for the existing RD-M970 SGS reference. There are **16 newly published weights** in total. Existing component IDs, primary technical documents and previously known weights are preserved. New records link directly to the relevant manufacturer-hosted manual page.

## Derailleur variants

[Page 208](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=208) explicitly distinguishes XTR models and cages; [page 209](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=209) does the same for Deore XT and SLX. All the following references are nine-speed, with a maximum sprocket of 34T, minimum sprocket of 11T and maximum front difference of 22T.

| Reference        | Total capacity | Weight          | Outcome                                                               |
| ---------------- | -------------- | --------------- | --------------------------------------------------------------------- |
| RD-M970 GS       | 35T            | 197 g           | Added                                                                 |
| RD-M970 SGS      | 43T            | 199 g           | Existing weight retained; four limits added                           |
| RD-M971 GS / SGS | 35T / 43T      | Unknown         | Two records added; the M970 weight is not transferred                 |
| RD-M972 GS / SGS | 35T / 45T      | Unknown         | Two records added; the weight row is blank for this model             |
| RD-M770 GS       | 35T            | 225 g           | Added; existing generic-ID SGS reference remains separate and unknown |
| RD-M771 GS / SGS | 35T / 45T      | 228 g / unknown | Two records added; the stated GS weight does not identify SGS         |
| RD-M772 GS / SGS | 35T / 45T      | 227 g / unknown | Two records added; the stated GS weight does not identify SGS         |
| RD-M662 GS       | 35T            | 253 g           | Added                                                                 |
| RD-M662 SGS      | 45T            | 258 g           | Existing selected SGS record filled                                   |

Existing generic model IDs that already select an SGS reference are preserved; no second record is added for that same variant. Saint RD-M810 SS/GS figures are left for a separate review because their sprocket limits and total capacities change with the mode converter.

The subsequent [2007 product-page review](shimano-2007-rear-hub-pedal-weights.md#cage-specific-weights-and-publication-dates) fills RD-M971-GS at **196 g** and RD-M971-SGS at **197 g**. The table above records the evidence available in the 2009 manual itself. The later review preserves its existing limit references and explicitly documents the 2007/2009 GS-capacity difference.

## Hubs

The MTB table footnotes explicitly say **without QR (QR weight)**. The road table carries the equivalent **Average Weight w/o QR (QR weight)** row label on the facing page 218. The parenthesised skewer figures are not part of the canonical hub weight and have not been subtracted from a combined weight. None of these tables identifies a single weighed spoke-hole variant.

| Model   | Group membership   | Hub weight, excluding skewer | Separate QR figure | Page |
| ------- | ------------------ | ---------------------------- | ------------------ | ---- |
| HB-M970 | XTR M970           | 140 g                        | 56 g               | 208  |
| HB-M975 | XTR M970           | 145 g                        | 56 g               | 208  |
| FH-M970 | XTR M970           | 270 g                        | 62 g               | 208  |
| FH-M975 | XTR M970           | 270 g                        | 62 g               | 208  |
| HB-M665 | SLX M660           | 189 g                        | 59 g               | 209  |
| FH-M665 | SLX M660           | 384 g                        | 64 g               | 209  |
| HB-2200 | 2200 and Sora 3400 | 149 g                        | 80 g               | 219  |

The Sora product spread on page 143 explicitly names the shared HB-2200 front hub. HB-M975/FH-M975 and HB-M665/FH-M665 are the Center Lock variants. No new HB-M770/FH-M770 weights are entered: page 209 explicitly marks their figures **with QR**, despite the table's general footnote. HB-4500 and FH-4500 weight cells are blank, so their existing unknown weights remain unchanged.

## Other additions

| Model   | Reference                                                                                   | Weight | Page    |
| ------- | ------------------------------------------------------------------------------------------- | ------ | ------- |
| SM-BB70 | Separate external bottom bracket, including spacers, 68/73 mm application; Deore XT and SLX | 93 g   | 204–205 |
| BL-R400 | Left/right road brake-lever pair; Tiagra and Sora columns explicitly list the pair          | 258 g  | 219     |
| HP-5501 | Complete 105 threaded cartridge headset, BC 1 inch × 24 TPI, 37.6 mm stack                  | 106 g  | 220     |

## Figures withheld and remaining scope

The later [2008 manual review](shimano-2008-rear-weights.md) supplies the exact RD-M972 GS/SGS weights from its product page. The 2009 table remains the source of the existing limit fields; the review documents the GS capacity difference between publications.

- The original review withheld the FC-M970/FC-M770/FC-M660 BB-inclusive totals. The [29 November calculated crankset follow-up](shimano-calculated-mtb-crank-weights.md) now resolves FC-M770 and FC-M660 and adds FC-M665 by subtracting their matching, explicitly published 93 g SM-BB70 references. FC-M970 remains unknown because this table does not give a separate SM-BB90 weight.
- Several road crank weights on page 218 likewise include the integrated bottom bracket and do not identify one chainring configuration. Existing standalone crank weights remain unknown.
- The Tiagra and Sora derailleur/control weight cells on page 217 are largely blank. Their capacities do not establish weights.
- The SL-M660 shift-lever set figure was held as a research lead in this batch. The subsequent [complete-set follow-up](shimano-stx-mc32-altus-c90.md#complete-shifter-set-references) resolves its assembly basis and publishes the 256 g pair reference.
- Road hub figures already held for Dura-Ace, Ultegra and 105 were cross-checked; matching figures do not count as newly filled gaps.
- This is a review of selected product spreads and specification pages 204–221, not an exhaustive audit of all 276 pages.
