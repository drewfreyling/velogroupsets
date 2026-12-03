# Shimano MTB crankset geometry and gearing

Reviewed on **1 December 2026** against the original **2021 Trade Sales Support Manual**, PDF/printed pages **253–259**. Exact model headers, rear-speed applications, compatible chains, chainlines and Q-factors were checked in the rendered manufacturer tables.

This batch fills **118 specification gaps across 39 existing cranksets**: **32 chainlines**, **39 Q-factors**, **39 chain references**, **seven rear-speed counts** and **one explicit rear-speed option list**. Existing identities, memberships, reference-model selections, BCDs, weights, weighed configurations, source citations and primary technical documents are preserved. No new weight is assigned.

## Source and variant rules

- Each value follows its exact model column. Single, double, triple and Boost columns remain separate, including FC-M9120-1 versus FC-M9120-B2 and FC-M8120-1 versus FC-M8120-B2. Matching family names do not establish matching geometry.
- The existing generic **FC-M9000** record explicitly selects **FC-M9000-1** as its reference; **FC-M7000** explicitly selects **FC-M7000-11-2**. Their sourced geometry follows those already documented configurations. Neither record is renamed or assigned a different weight reference.
- Seven existing chainlines already agree with the table and are preserved: six use `chain_line_mm` and one uses `chainline_mm`. No duplicate fields are added. Newly filled chainlines use `chainline_mm`.
- **Q-factor** is the crankset's lateral pedal-attachment spacing, in millimetres. It is distinct from chainline, spindle length and bottom-bracket shell width. No hub spacing or bottom-bracket dimension is inferred from it.
- **FC-M5100-1** explicitly supports **10 or 11 rear speeds**. It gains `available_rear_speeds: [10, 11]`, not an arbitrary single `rear_speeds` count. The manufacturer lists **HG-X11 11-speed** and **HG-X 10-speed** chain references separately; both are retained.
- Compatible-chain text follows the cited edition. It is not an inferred claim about every later chain or complete drivetrain compatibility. Manufacturer options do not change an existing weighed chainring combination.

## Model audit

The table repeats the reviewed manufacturer values, including the seven already recorded chainlines. Rear-speed counts that were already known remain unchanged. Links target PDF pages, which match the printed page numbers in this manual.

| Catalogue model | Exact source column | Rear speeds | Chainline (mm) | Q-factor (mm) | Compatible chain | Manufacturer page |
| --- | --- | --- | ---: | ---: | --- | --- |
| [FC-M8100-2](../data/components/shimano-fc-m8100-2.json) | FC-M8100-2 | 12 | 48.8 | 172 | HG+ 12-speed | [2021, p. 253](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=253) |
| [FC-M8120-B2](../data/components/shimano-fc-m8120-b2.json) | FC-M8120-B2 | 12 | 51.8 | 178 | HG+ 12-speed | [2021, p. 253](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=253) |
| [FC-M9100-1](../data/components/shimano-fc-m9100-1.json) | FC-M9100-1 | 12 | 52 | 162 | HG+ 12-speed | [2021, p. 253](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=253) |
| [FC-M9100-2](../data/components/shimano-fc-m9100-2.json) | FC-M9100-2 | 12 | 48.8 | 162 | HG+ 12-speed | [2021, p. 253](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=253) |
| [FC-M9120-1](../data/components/shimano-fc-m9120-1.json) | FC-M9120-1 | 12 | 52 | 168 | HG+ 12-speed | [2021, p. 253](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=253) |
| [FC-M9120-B2](../data/components/shimano-fc-m9120-b2.json) | FC-M9120-B2 | 12 | 51.8 | 168 | HG+ 12-speed | [2021, p. 253](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=253) |
| [FC-M9130-1](../data/components/shimano-fc-m9130-1.json) | FC-M9130-1 | 12 | 56.5 | 171 | HG+ 12-speed | [2021, p. 253](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=253) |
| [FC-M7100-1](../data/components/shimano-fc-m7100-1.json) | FC-M7100-1 | 12 | 52 | 172 | HG+ 12-speed | [2021, p. 254](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=254) |
| [FC-M7100-2](../data/components/shimano-fc-m7100-2.json) | FC-M7100-2 | 12 | 48.8 | 172 | HG+ 12-speed | [2021, p. 254](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=254) |
| [FC-M7120-1](../data/components/shimano-fc-m7120-1.json) | FC-M7120-1 | 12 | 55 | 178 | HG+ 12-speed | [2021, p. 254](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=254) |
| [FC-M7120-B2](../data/components/shimano-fc-m7120-b2.json) | FC-M7120-B2 | 12 | 51.8 | 178 | HG+ 12-speed | [2021, p. 254](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=254) |
| [FC-M8100-1](../data/components/shimano-fc-m8100-1.json) | FC-M8100-1 | 12 | 52 | 172 | HG+ 12-speed | [2021, p. 254](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=254) |
| [FC-M8120-1](../data/components/shimano-fc-m8120-1.json) | FC-M8120-1 | 12 | 55 | 178 | HG+ 12-speed | [2021, p. 254](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=254) |
| [FC-M8130-1](../data/components/shimano-fc-m8130-1.json) | FC-M8130-1 | 12 | 56.5 | 181 | HG+ 12-speed | [2021, p. 254](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=254) |
| [FC-M6100-1](../data/components/shimano-fc-m6100-1.json) | FC-M6100-1 | 12 | 52 | 172 | HG+ 12-speed | [2021, p. 255](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=255) |
| [FC-M7130-1](../data/components/shimano-fc-m7130-1.json) | FC-M7130-1 | 12 | 56.5 | 181 | HG+ 12-speed | [2021, p. 255](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=255) |
| [FC-M9000](../data/components/shimano-fc-m9000.json) | FC-M9000-1 | 11 | 50.4 | 158 | HG-X11 | [2021, p. 256](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=256) |
| [FC-M9000-2](../data/components/shimano-fc-m9000-2.json) | FC-M9000-2 | 11 | 48.8 | 158 | HG-X11 | [2021, p. 256](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=256) |
| [FC-M9020-1](../data/components/shimano-fc-m9020-1.json) | FC-M9020-1 | 11 | 50.4 | 168 | HG-X11 | [2021, p. 256](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=256) |
| [FC-M9020-2](../data/components/shimano-fc-m9020-2.json) | FC-M9020-2 | 11 | 48.8 | 168 | HG-X11 | [2021, p. 256](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=256) |
| [FC-M9020-B1](../data/components/shimano-fc-m9020-b1.json) | FC-M9020-B1 | 11 | 53.4 | 174 | HG-X11 | [2021, p. 256](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=256) |
| [FC-M9020-B2](../data/components/shimano-fc-m9020-b2.json) | FC-M9020-B2 | 11 | 51.8 | 174 | HG-X11 | [2021, p. 256](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=256) |
| [FC-M5100-1](../data/components/shimano-fc-m5100-1.json) | FC-M5100-1 | 10 / 11 | 52 | 178.5 | HG-X11 11-speed; HG-X 10-speed | [2021, p. 257](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=257) |
| [FC-M5100-2](../data/components/shimano-fc-m5100-2.json) | FC-M5100-2 | 11 | 48.8 | 178.5 | HG-X11 11-speed | [2021, p. 257](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=257) |
| [FC-M7000](../data/components/shimano-fc-m7000.json) | FC-M7000-11-2 | 11 | 48.8 | 176 | HG-X11 | [2021, p. 257](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=257) |
| [FC-M7000-11-1](../data/components/shimano-fc-m7000-11-1.json) | FC-M7000-11-1 | 11 | 50 | 176 | HG-X11 | [2021, p. 257](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=257) |
| [FC-M8000-B1](../data/components/shimano-fc-m8000-b1.json) | FC-M8000-B1 | 11 | 53.4 | 176 | HG-X11 | [2021, p. 257](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=257) |
| [FC-M8000-B2](../data/components/shimano-fc-m8000-b2.json) | FC-M8000-B2 | 11 | 51.8 | 176 | HG-X11 | [2021, p. 257](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=257) |
| [FC-M9020-3](../data/components/shimano-fc-m9020-3.json) | FC-M9020-3 | 11 | 50 | 168 | HG-X11 | [2021, p. 257](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=257) |
| [FC-M5100-B2](../data/components/shimano-fc-m5100-b2.json) | FC-M5100-B2 | 11 | 51.8 | 178.5 | HG-X11 11-speed | [2021, p. 258](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=258) |
| [FC-M640](../data/components/shimano-fc-m640.json) | FC-M640 | 10 | 50.4 | 174.7 | HG-X 10-speed | [2021, p. 258](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=258) |
| [FC-M785](../data/components/shimano-fc-m785.json) | FC-M785 | 10 | 48.8 | 175 | HG-X 10-speed | [2021, p. 258](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=258) |
| [FC-M820](../data/components/shimano-fc-m820.json) | FC-M820 | 10 | 50.4 | 178 | HG-X 10-speed | [2021, p. 258](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=258) |
| [FC-M825](../data/components/shimano-fc-m825.json) | FC-M825 | 10 | 57.9 | 193 | HG-X 10-speed | [2021, p. 258](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=258) |
| [FC-MT700-B2](../data/components/shimano-fc-mt700-b2.json) | FC-MT700-B2 | 11 | 51.8 | 175 | HG-X11 | [2021, p. 258](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=258) |
| [FC-M4100-2](../data/components/shimano-fc-m4100-2.json) | FC-M4100-2 | 10 | 48.8 | 178.5 | HG-X 10-speed | [2021, p. 259](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=259) |
| [FC-M4100-B2](../data/components/shimano-fc-m4100-b2.json) | FC-M4100-B2 | 10 | 51.8 | 178.5 | HG-X 10-speed | [2021, p. 259](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=259) |
| [FC-M6000-2](../data/components/shimano-fc-m6000-2.json) | FC-M6000-2 | 10 | 48.8 | 176 | HG-X 10-speed | [2021, p. 259](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=259) |
| [FC-M645](../data/components/shimano-fc-m645.json) | FC-M645 | 10 | 57.9 | 189.7 | HG-X 10-speed | [2021, p. 259](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=259) |

## Remaining gaps

This review covers the exact existing models on these seven MTB pages, rather than claiming complete Shimano crankset coverage. Other years, families and model suffixes still require their own source review. Unknown weights remain null wherever an exact arm length, complete chainring configuration or bottom-bracket exclusion is missing. No unqualified catalogue mass is promoted to a crankset-only reference, and no single front-speed count is inferred from a family name.

See the [catalogue contract](catalogue.md#required-component-and-groupset-details), [BCD source review](shimano-crankset-bcd.md) and [crankset weight guidelines](weights-guidelines.md#cranksets).
