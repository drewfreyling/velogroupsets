# Shimano hub weight exclusion clarification

Reviewed on **20 December 2026** after the owner clarified that manufacturer weights labelled **“excludes axle, quick release and lockring”** qualify as **“complete hub without skewer”** references. This fills **eleven existing null weights** using the [hub guidelines](weights-guidelines.md#hubs), existing fields and exact manufacturer model columns. Identities, memberships, primary documents, existing specifications and source prefixes are preserved.

## Accepted weights

The 2025–2026 specification handbook is revision **3.5, dated 15 April 2026**. PDF pages 176 and 178 are printed pages 173 and 175. The values below are manufacturer averages, not contributor measurements. The initial review did not select weighed drillings from the available options. The later [Saint follow-up](shimano-saint-m800-followup-weights.md#fh-m800-weighed-drilling) identifies an explicit **32H / 482 g FH-M800** reference on 2006 product page 87; other unspecified weighed drillings remain unknown.

| Model | Weight | Reference and retained exclusions | Manufacturer source |
| --- | ---: | --- | --- |
| [HB-9000](../data/components/shimano-hb-9000.json) | 120 g | 100 mm O.L.D. rim-brake front hub; axle and lockring excluded | [2025–2026 PDF p. 176](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=176) |
| [HB-6800](../data/components/shimano-hb-6800.json) | 158 g | 100 mm O.L.D. rim-brake front hub; axle and lockring excluded | Same page |
| [HB-R7000](../data/components/shimano-hb-r7000.json) | 155 g | 100 mm O.L.D. rim-brake front hub; axle and lockring excluded | Same page |
| [HB-R7070](../data/components/shimano-hb-r7070.json) | 165 g | 100 mm O.L.D., 12 mm E-THRU Center Lock front hub; axle and lockring excluded | Same page |
| [HB-7710-F](../data/components/shimano-hb-7710-f.json) | 203 g | 100 mm O.L.D. nut-fastened track front hub; axle and lockring excluded in heading | Same page, explicitly labelled front |
| [HB-7710-R](../data/components/shimano-hb-7710-r.json) | 298 g | 120 mm O.L.D. nut-fastened track rear hub; axle excluded, **rear lockring included** | Same page, explicitly labelled rear with lockring |
| [FH-9000](../data/components/shimano-fh-9000.json) | 247 g | 130 mm O.L.D. rim-brake rear freehub; axle, quick release and lockring excluded | [2025–2026 PDF p. 178](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=178) |
| [FH-6800](../data/components/shimano-fh-6800.json) | 330 g | 130 mm O.L.D. rim-brake rear freehub; axle, quick release and lockring excluded | Same page |
| [FH-R7000](../data/components/shimano-fh-r7000.json) | 368 g | 130 mm O.L.D. rim-brake rear freehub; axle, quick release and lockring excluded | Same page |
| [FH-R7070](../data/components/shimano-fh-r7070.json) | 361 g | 142 mm O.L.D., 12 mm E-THRU Center Lock rear freehub; axle, quick release and lockring excluded | Same page |
| [FH-M800](../data/components/shimano-fh-m800.json) | 482 g | 135 mm O.L.D. Saint rear freehub, nine-speed reference; axle and quick release excluded, lockring unspecified | [2006 TSS PDF/printed p. 186](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2006_Trade_Sales_Support_Manual.pdf#page=186) |

## Reading the exclusion headings

The front/track table says **“Average weight (g) (w/o axle and lock ring)”**. The rear table says **“Average weight (g) (w/o axle, quick release nor lock ring)”**. Both qualify under the owner's clarification; the source wording remains in each description and `specifications.weight_exclusions`. This is a catalogue acceptance convention, not a claim that the manufacturer's axle exclusion physically means only a skewer was removed. The published figures are used unchanged, with `weight_excludes_skewers: true` retained.

The HB-7710 column contains separate **“203 (front)”** and **“298 (rear w/ lock ring)”** cells. The rear cell's explicit inclusion takes precedence over the general heading; its record excludes only the axle and retains the lockring inclusion. Neither track hub uses a quick-release skewer.

FH-M800's 2006 cell says **“482g (w/o axle)”**. Its four-star marker refers to **“Average Weight of FH/HB: without QR (QR weight)”**. These statements together establish the accepted exclusions. The [2005 table, PDF p. 170 / printed p. 182](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=170) gives the same 482 g. Later marketing references to lighter FH-M801/FH-M806 hubs do not establish new weights for FH-M800, and no difference is calculated from them. Existing geometry from its separately dated service/specification sources is preserved.

## Weights still withheld

The inspected 2025–2026 HB-RS300, HB-RS400, FH-RS300 and FH-RS400 cells have no numeric weight. The new convention cannot fill a blank or justify copying a neighbouring model. Older figures explicitly including quick release also remain ineligible. No axle, skewer or lockring mass is estimated, added or deducted, and existing positive weights remain unchanged.

The earlier [component weight review](shimano-component-weights.md), [hub specification review](shimano-hub-specifications.md) and [2005 hub review](shimano-2005-hub-weight-references.md) retain their historical counts and link this resolution. Catalogue validation, documentation checks, the static API/page/search build and Git-derived sitemap dates cover these changes; browser tests continue to check functionality rather than per-model facts.
