# Shimano XTR and SLX cassette construction

Reviewed on **26 December 2026**. Exact manufacturer table columns supply **67 missing specification entries across eight existing cassette references**, using field names already present on catalogue cassettes.

| References reviewed                                                   | Source                                                                                                                                                                                        | Details filled                                                                                                                                                                                                                                       |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CS-M9100-12, 10–45T and 10–51T                                        | [Shimano 2021 Trade Sales Support Manual, PDF/printed p. 266](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=266)                 | HYPERGLIDE+, the named CN-M9100 compatible chain, MICRO SPLINE, one aluminum spider, five titanium sprockets, three aluminum sprockets and four steel sprockets. Both exact ranges have the same material counts.                                    |
| Existing CS-M7000 / CS-M7000-11 references, 11–40T, 11–42T and 11–46T | [Shimano 2022–2023 Specifications v3.5, dated 16 December 2022, PDF p. 77 / printed p. 74](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=77) | HG system, LINKGLIDE / HG 11-speed chain compatibility, HG spline M, one aluminum spider, range-dependent sprocket counts, steel lockring, qualified finishes and bs/bt/bu group codes. The two missing CS-M7000-11 tooth sequences are also filled. |

## Range-specific SLX details

| Range  | Group code | Aluminum sprockets | Steel sprockets | Full tooth sequence               |
| ------ | ---------- | ------------------ | --------------- | --------------------------------- |
| 11–40T | bs         | 1                  | 10              | 11–13–15–17–19–21–24–27–31–35–40T |
| 11–42T | bt         | 1                  | 10              | 11–13–15–17–19–21–24–28–32–37–42T |
| 11–46T | bu         | 2                  | 9               | 11–13–15–17–19–21–24–28–32–37–46T |

The finish description identifies **Shot-Ni steel sprockets, an anodized aluminum spider and a plated steel lockring**. The source does not identify the aluminum sprockets' finish, so the record does not assign the steel sprockets' finish to them. Material quantities refer to the selected range; the 11–46T counts are not copied to the 11–40T or 11–42T references.

The original XTR **CS-M9100-12** column is reviewed directly in the 2021 manual. The later specification table names **CS-M9101-12** instead; this pass does not transfer its lockring material or finishes to the earlier model. Dashes in source material rows are not converted into new zero-count assertions.

Existing CS-M7000 and CS-M7000-11 identities remain unchanged. Each keeps its own weight, exact tooth range and source history. The known weights remain **357/367 g** for the two XTR ranges and **450/476/482 g** for the SLX ranges, with existing lockring conventions preserved. No memberships, model IDs, aliases, primary documents or schemas change.

Validation includes the changed-file hook, catalogue/schema checks, catalogue unit tests, documentation links and generated HTML/API/search/comparison output. Material counts must total the documented sprocket count. Full sequences must match the selected range. Git-derived public dates and sitemap `lastmod` are checked for the affected components and parent groupsets.
