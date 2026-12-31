# Shimano 105 5500 hub coverage

Reviewed on **26 December 2026** after the missing-hub report. The original **HB-5500** front hub and the later unsuffixed **HB-5501** front hub were absent. Both are now linked to 105 5500. Existing FH-5500, FH-5501 and HB-5501-A memberships remain intact; the range has three front-hub references and two rear-hub references.

| Model                                                  | Position | O.L.D. | Hub axle | Weight without skewer          |
| ------------------------------------------------------ | -------- | ------ | -------- | ------------------------------ |
| [HB-5500](../data/components/shimano-hb-5500.json)     | Front    | 100 mm | 108 mm   | Not yet sourced                |
| [HB-5501](../data/components/shimano-hb-5501.json)     | Front    | 100 mm | 108 mm   | Not yet sourced                |
| [HB-5501-A](../data/components/shimano-hb-5501-a.json) | Front    | 100 mm | 108 mm   | 148 g, existing 2005 reference |
| [FH-5500](../data/components/shimano-fh-5500.json)     | Rear     | 130 mm | 141 mm   | Not yet sourced                |
| [FH-5501](../data/components/shimano-fh-5501.json)     | Rear     | 130 mm | 141 mm   | 348 g, existing 2005 reference |

The original manufacturer service drawings [HB-5500, EV-1733](https://si.shimano.com/en/pdfs/ev/HB-5500-1733/EV-HB-5500-1733.pdf), [HB-5501, EV-2169](https://si.shimano.com/en/pdfs/ev/HB-5501-2169/EV-HB-5501-2169.pdf) and [FH-5500, EV-1734](https://si.shimano.com/en/pdfs/ev/FH-5500-1734/EV-FH-5500-1734.pdf) were downloaded and visually reviewed. They establish exact model identities, axle dimensions and separate quick releases. The HB-5501 drawing names silver S and black L versions of the same model; these are represented together, without inventing separate model codes for finishes.

The original [2001 Shimano catalogue, printed pages 32–33](https://www.charlie-taylor.net/bikes/library/shimano/2001/32-33.htm), explicitly lists HB-5500 and FH-5500 under 105. The manufacturer [2005 line-up chart, PDF page 25 / printed page 24](https://productinfo.shimano.com/pdfs/product/archive/2005_LINE-UP_CHART.pdf#page=25) lists HB-5501, HB-5501-A and FH-5501 as options for the same 105 generation. Later options do not change the groupset's 1998 start year.

The 2001 catalogue prints 207 g for the front hub and 411 g for the rear without establishing skewer exclusion. Neither is published as a canonical hub-only weight or adjusted by an estimated skewer mass. The later A-revision front hub and FH-5501 retain their qualified 148 g / 348 g references from the [2005 dealer-table review](shimano-105-tiagra-2005-weights.md). Those weights are not transferred across model revisions. All hub records retain `weight_excludes_skewers: true`.

The change adds two component identities and three missing axle/spacing/type values to FH-5500 using existing fields. Every other catalogue data record and all existing weights remain unchanged. Catalogue validation, existing unit tests and generated group/component/API/search/comparison/sitemap checks cover the additions; browser tests remain focused on functionality.
