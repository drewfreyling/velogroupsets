# Shimano front derailleur maximum chainring sizes

Reviewed on **3 December 2026**. This pass fills **96 existing Shimano front derailleur maximum-chainring fields**, covering road, GRX and MTB records. It also adds one fully specified weighted bottom-bracket cup set. Existing weights, component identities, memberships and primary documents are preserved.

## Meaning and source selection

`maximum_chainring_teeth` is the highest manufacturer-listed **Top gear teeth** value. It is not total capacity, maximum front chainring difference or a rear sprocket limit. The source citations retain printed ranges and conditions; discrete top-chainring choices remain in `largest_chainring_options_teeth`. On 4 December 2026, the owner retired the duplicate `top_chainring_range_teeth` field from all 82 affected records and the static v1 API. Every affected record already had the correct `maximum_chainring_teeth`, so those maximum values are unchanged. The schema rejects the retired range field. The historical table below records the printed source expressions, including descending 42–40T and 38–34T entries, without inventing intermediate options.

Each new table-based value cites its exact model column and PDF page. Existing top-chainring option lists retain their original publication reference. Later manufacturer tables explicitly add a 48T option to the earlier 44T references for FD-M750 and FD-M510; those two records retain 44T, add 48T and cite the later table. FD-M761 is left without an unconditional maximum because its 44T/48T choices depend on chainstay angle; its existing configuration note and options remain. Other conditional or unclear cells are left unfilled.

The existing braze-on FD-7800, FD-7803, FD-6870, FD-9000, FD-9070 and FD-R9100 records use the corresponding `-F` columns. Ultegra SL FD-6600-G-F and FD-6603-G-F use the handbook’s `-GF` spelling. Existing `reference_model` links identify the exact column for FD-M7020 and FD-RX815. These mappings do not rename records, alter weights or infer a new mount. Generic families without an established variant are not assigned an arbitrary mount column.

Page numbers below are **PDF pages**. The modern editions are 2025–2026 v3.5, 2017–2018 v2.8 and 2014–2015 v2.0. Earlier editions are named as archived by Shimano. Source tables were read from the original manufacturer PDFs; rendered GRX and Ultegra pages were also checked for column alignment.

## Added limits

| Existing models | Printed top-chainring reference | Maximum | Manufacturer reference |
| --- | --- | --- | --- |
| [FD-2400-F](../data/components/shimano-fd-2400-f.json) | 46-52T | 52T | [2017, PDF p. 169](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=169) |
| [FD-3500-F](../data/components/shimano-fd-3500-f.json) | 46-52T | 52T | [2017, PDF p. 168](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=168) |
| [FD-4600-B](../data/components/shimano-fd-4600-b.json) | 50-56T | 56T | [2014, PDF p. 123](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=123) |
| [FD-4600-F](../data/components/shimano-fd-4600-f.json) | 50-56T | 56T | [2017, PDF p. 166](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=166) |
| [FD-4603-B](../data/components/shimano-fd-4603-b.json), [FD-4603-F](../data/components/shimano-fd-4603-f.json) | 50T | 50T | [2017, PDF p. 167](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=167) |
| [FD-4700-F](../data/components/shimano-fd-4700-f.json) | 46-52T | 52T | [2025, PDF p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162) |
| [FD-5600-F](../data/components/shimano-fd-5600-f.json) | 50-56T | 56T | [2008, PDF p. 100](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=100) |
| [FD-5603-F](../data/components/shimano-fd-5603-f.json) | 50T | 50T | [2008, PDF p. 100](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=100) |
| [FD-5700-B](../data/components/shimano-fd-5700-b.json) | 50-56T | 56T | [2017, PDF p. 165](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=165) |
| [FD-5700-F](../data/components/shimano-fd-5700-f.json) | 50-56T | 56T | [2025, PDF p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162) |
| [FD-5703-B](../data/components/shimano-fd-5703-b.json) | 50T | 50T | [2017, PDF p. 165](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=165) |
| [FD-5703-F](../data/components/shimano-fd-5703-f.json) | 50T | 50T | [2025, PDF p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162) |
| [FD-5800-F](../data/components/shimano-fd-5800-f.json) | 46-53T | 53T | [2017, PDF p. 165](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=165) |
| [FD-6600-F](../data/components/shimano-fd-6600-f.json) | 50-56T | 56T | [2006, PDF p. 94](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=94) |
| [FD-6600-G-F](../data/components/shimano-fd-6600-g-f.json), [FD-7800](../data/components/shimano-fd-7800.json) | 50-56T | 56T | [2008, PDF p. 99](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=99) |
| [FD-6603-F](../data/components/shimano-fd-6603-f.json) | 52T | 52T | [2006, PDF p. 95](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=95) |
| [FD-6603-G-F](../data/components/shimano-fd-6603-g-f.json) | 52T | 52T | [2008, PDF p. 100](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=100) |
| [FD-6700-B](../data/components/shimano-fd-6700-b.json), [FD-6700-F](../data/components/shimano-fd-6700-f.json) | 50-56T | 56T | [2017, PDF p. 163](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=163) |
| [FD-6703-B](../data/components/shimano-fd-6703-b.json), [FD-6703-F](../data/components/shimano-fd-6703-f.json) | 52T | 52T | [2017, PDF p. 163](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=163) |
| [FD-6770-F](../data/components/shimano-fd-6770-f.json) | 50-56T | 56T | [2017, PDF p. 237](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=237) |
| [FD-6800-B](../data/components/shimano-fd-6800-b.json), [FD-6800-F](../data/components/shimano-fd-6800-f.json), [FD-R7000-F](../data/components/shimano-fd-r7000-f.json) | 46-53T | 53T | [2025, PDF p. 161](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=161) |
| [FD-6870](../data/components/shimano-fd-6870.json), [FD-R8050](../data/components/shimano-fd-r8050.json) | 46T-53T | 53T | [2025, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130) |
| [FD-7803](../data/components/shimano-fd-7803.json) | 52T | 52T | [2008, PDF p. 99](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=99) |
| [FD-9000](../data/components/shimano-fd-9000.json), [FD-R9100](../data/components/shimano-fd-r9100.json) | 50-55T | 55T | [2025, PDF p. 160](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=160) |
| [FD-9070](../data/components/shimano-fd-9070.json) | 50-55T | 55T | [2014, PDF p. 193](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=193) |
| [FD-A050](../data/components/shimano-fd-a050.json) | 53T | 53T | [2017, PDF p. 169](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=169) |
| [FD-M330](../data/components/shimano-fd-m330.json) | 42T | 42T | [2008, PDF p. 12](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=12) |
| [FD-M510](../data/components/shimano-fd-m510.json) | 44 / 48T | 48T | [2006, PDF p. 12](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=12) |
| [FD-M511](../data/components/shimano-fd-m511.json) | 44/46/48T | 48T | [Existing cited manufacturer reference](https://na.s-tec.shimano.com/s3_assets/filelibrary/STI/1993-2012_STI/2003_Shimano_STI.pdf#page=52) |
| [FD-M570](../data/components/shimano-fd-m570.json) | 44T | 44T | [Existing cited manufacturer reference](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2000_Shimano_Trade_Sales_Support_Manual.pdf#page=21) |
| [FD-M600](../data/components/shimano-fd-m600.json), [FD-M750-E](../data/components/shimano-fd-m750-e.json) | 44T | 44T | [2008, PDF p. 9](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=9) |
| [FD-M611-D](../data/components/shimano-fd-m611-d.json) | 40-42T | 42T | [2025, PDF p. 40](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=40) |
| [FD-M616-D](../data/components/shimano-fd-m616-d.json) | 38-44T | 44T | [2025, PDF p. 41](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=41) |
| [FD-M660](../data/components/shimano-fd-m660.json), [FD-M661](../data/components/shimano-fd-m661.json), [FD-M771-D](../data/components/shimano-fd-m771-d.json), [FD-M771](../data/components/shimano-fd-m771.json) | 44T | 44T | [2025, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=36) |
| [FD-M661-D](../data/components/shimano-fd-m661-d.json) | 44T | 44T | [2017, PDF p. 44](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=44) |
| [FD-M671-A-D](../data/components/shimano-fd-m671-a-d.json) | 40-42T | 42T | [2014, PDF p. 34](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=34) |
| [FD-M676-D](../data/components/shimano-fd-m676-d.json) | 38-44T | 44T | [2014, PDF p. 35](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=35) |
| [FD-M7000-10-D](../data/components/shimano-fd-m7000-10-d.json) | 40-42T | 42T | [2017, PDF p. 42](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=42) |
| [FD-M7000-10-H](../data/components/shimano-fd-m7000-10-h.json), [FD-M7000-10-L](../data/components/shimano-fd-m7000-10-l.json) | 40-42T | 42T | [2017, PDF p. 41](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=41) |
| [FD-M7005-10-D](../data/components/shimano-fd-m7005-10-d.json), [FD-M7005-10-H](../data/components/shimano-fd-m7005-10-h.json), [FD-M7005-10-L](../data/components/shimano-fd-m7005-10-l.json) | 42-40T | 42T | [2017, PDF p. 42](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=42) |
| [FD-M7020-11-D](../data/components/shimano-fd-m7020-11-d.json), [FD-M7020-11-H](../data/components/shimano-fd-m7020-11-h.json), [FD-M7020-11-L](../data/components/shimano-fd-m7020-11-l.json), [FD-M7020](../data/components/shimano-fd-m7020.json), [FD-M7025-11-L](../data/components/shimano-fd-m7025-11-l.json) | 34-38T | 38T | [2017, PDF p. 43](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=43) |
| [FD-M7025-11-D](../data/components/shimano-fd-m7025-11-d.json), [FD-M7025-11-H](../data/components/shimano-fd-m7025-11-h.json) | 34-38T | 38T | [2025, PDF p. 34](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=34) |
| [FD-M739](../data/components/shimano-fd-m739.json) | 42/44T | 44T | [Existing cited manufacturer reference](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1997_Shimano_Dealer_Sales_Support_Manual.pdf#page=30) |
| [FD-M750](../data/components/shimano-fd-m750.json), [FD-M751](../data/components/shimano-fd-m751.json) | 44/48T | 48T | [2008, PDF p. 8](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=8) |
| [FD-M760-E](../data/components/shimano-fd-m760-e.json), [FD-M760](../data/components/shimano-fd-m760.json) | 44T | 44T | [Existing cited manufacturer reference](https://na.s-tec.shimano.com/s3_assets/filelibrary/STI/1993-2012_STI/2004_Shimano_STI.pdf#page=129) |
| [FD-M772A](../data/components/shimano-fd-m772a.json) | 44T, 48T | 48T | [2025, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=36) |
| [FD-M773](../data/components/shimano-fd-m773.json) | 44/48T | 48T | [2017, PDF p. 41](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=41) |
| [FD-M781-A-D](../data/components/shimano-fd-m781-a-d.json) | 40-42T | 42T | [2014, PDF p. 32](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=32) |
| [FD-M785-E2](../data/components/shimano-fd-m785-e2.json) | 38-44T | 44T | [2025, PDF p. 35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=35) |
| [FD-M8070](../data/components/shimano-fd-m8070.json) | 38-34T | 38T | [2017, PDF p. 227](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=227) |
| [FD-M9050](../data/components/shimano-fd-m9050.json) | 40T | 40T | [2017, PDF p. 227](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=227) |
| [FD-M950](../data/components/shimano-fd-m950.json) | 46/48T | 48T | [Existing cited manufacturer reference](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1997_Shimano_Dealer_Sales_Support_Manual.pdf#page=30) |
| [FD-M960](../data/components/shimano-fd-m960.json) | 44T | 44T | [2006, PDF p. 8](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=8) |
| [FD-M970](../data/components/shimano-fd-m970.json) | 44T | 44T | [2008, PDF p. 7](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=7) |
| [FD-M980](../data/components/shimano-fd-m980.json), [FD-M981-D](../data/components/shimano-fd-m981-d.json) | 42T | 42T | [2014, PDF p. 30](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=30) |
| [FD-M986-D](../data/components/shimano-fd-m986-d.json) | 38-44T | 44T | [2014, PDF p. 31](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=31) |
| [FD-R2000-F](../data/components/shimano-fd-r2000-f.json) | 46-52T | 52T | [2025, PDF p. 164](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=164) |
| [FD-R3000-F](../data/components/shimano-fd-r3000-f.json) | 46-52T | 52T | [2025, PDF p. 163](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=163) |
| [FD-R4000-F](../data/components/shimano-fd-r4000-f.json) | 50-52T | 52T | [2025, PDF p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162) |
| [FD-R7100-F](../data/components/shimano-fd-r7100-f.json) | 50-52T | 52T | [2025, PDF p. 161](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=161) |
| [FD-R7150](../data/components/shimano-fd-r7150.json) | 50-52T | 52T | [2025, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130) |
| [FD-R8000-F](../data/components/shimano-fd-r8000-f.json) | 46-53T | 53T | [2025, PDF p. 160](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=160) |
| [FD-R8150](../data/components/shimano-fd-r8150.json) | 46-52T | 52T | [2025, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130) |
| [FD-R9150](../data/components/shimano-fd-r9150.json) | 50T-55T | 55T | [2025, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130) |
| [FD-R9250](../data/components/shimano-fd-r9250.json) | 46-54T | 54T | [2025, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130) |
| [FD-RX400-F](../data/components/shimano-fd-rx400-f.json) | 46T | 46T | [2025, PDF p. 114](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=114) |
| [FD-RX810-F-LE](../data/components/shimano-fd-rx810-f-le.json), [FD-RX810-F](../data/components/shimano-fd-rx810-f.json), [FD-RX820](../data/components/shimano-fd-rx820.json) | 46-48T | 48T | [2025, PDF p. 114](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=114) |
| [FD-RX815-F](../data/components/shimano-fd-rx815-f.json), [FD-RX815](../data/components/shimano-fd-rx815.json), [FD-RX825](../data/components/shimano-fd-rx825.json) | 46-48T | 48T | [2025, PDF p. 103](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=103) |
| [FD-U6030-F](../data/components/shimano-fd-u6030-f.json) | 46T, 50T | 50T | [2025, PDF p. 219](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=219) |

## Qualified weight added

[IC15-RE41](../data/components/campagnolo-ic15-re41.json) is the **40 g complete Ultra-Torque BB86 press-fit cup set**, for an **86.5 × 41 mm shell**. The [2022 manufacturer catalogue, PDF spread 85 / printed pages 168–169](https://www.campagnolo.com/on/demandware.static/-/Library-Sites-campagnoloLibrary/default/dw12beb808/pdf/035_2482_Campagnolo-catalogue-6-2022-ENG.pdf#page=85) explicitly pairs that reference with BB86 and maps the assembly code to that shell standard. The manufacturer tables on spreads 82–85 list it with Super Record 12-speed, Record 12-speed, Chorus 12-speed and Centaur 11-speed.

The cup-set weight does not stand for a complete crankset or any other press-fit standard. No bottom-bracket mass is inferred by subtraction. Unknown front-derailleur weights remain null where a weighed mount or clamp configuration is missing; available clamp-size inventories are not reintroduced.
