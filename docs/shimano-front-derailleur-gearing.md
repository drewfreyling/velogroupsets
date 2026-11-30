# Shimano front-derailleur gearing and chainlines

Reviewed on **1 December 2026**. This batch adds **128 specification values across 52 existing front derailleurs**: **37 front-speed counts**, **34 rear-speed counts**, **five rear-speed option lists**, **one qualified front-speed option list**, **46 chainlines**, **three chainline option lists** and **two shifting/qualification notes**.

Of the 250 Shimano front derailleurs, **113** previously lacked at least one front/rear gearing field. **63** still lack a sourced front or rear configuration after considering the explicit option lists. A model with a documented range is not forced into one speed count. This pass does not add weights or reinterpret capacity limits.

Original handbook model headers, front/rear rows and chainline rows were checked in the manufacturer PDFs. Existing IDs, model numbers, memberships, known specifications, weights, weight configurations and primary technical documents are preserved. The selected publication edition is retained with each citation; no undocumented hardware revision is inferred.

## Configuration rules

- `front_speeds` and `rear_speeds` contain a single explicitly documented count. Double and Triple are recorded as 2 and 3. A groupset name or supplied crankset does not establish the count by itself.
- `available_rear_speeds` preserves the explicit **7/8-speed** references for FD-M330, FD-M410, FD-M360 and FD-M310, and the **9/10/11-speed** reference for FD-U6030-F. These do not silently select one rear configuration.
- FD-M960 gains `available_front_speeds: [2, 3]` with the manufacturer's qualification: its double application is for **MTB SAINT/HONE double front chainwheels**. It is not a universal double-chainset compatibility claim. Its nine rear speeds and 50 mm chainline come from the same table.
- FD-A050 is explicitly **two front speeds with friction shifting**. The friction designation is retained rather than implying indexed front shifting.
- A single chainline is added only where its exact reference column is unambiguous or the named mount variants agree. FD-M330, FD-M360 and FD-M310 retain **47.5/50 mm** as options rather than choosing one. FD-M8070's footnoted geometry is not flattened into an unconditional chainline.
- Ice-grey Ultegra SL records use the explicitly printed **FD-6600-GF / FD-6603-GF** columns, not an assumed transfer from the silver versions. Public catalogue IDs and model-number spelling remain unchanged.
- No front count is inferred for FD-A070 or FD-M780 from a page that omits that row. They gain only the other directly documented fields in the audit below. FD-A070-A is not silently equated to the earlier FD-A070, and revised FD-M780-A assemblies are not substituted for FD-M780.

## Model and source audit

The final column links to the selected **PDF page**, which may differ from the page number printed inside the handbook. Front and rear counts are separate from chainring capacity and from the largest supported chainring.

| Existing record | Printed table column | Newly added facts | Manufacturer handbook |
| --- | --- | --- | --- |
| [FD-2200](../data/components/shimano-fd-2200.json) | FD-2200-F | front 2 speeds; 43.5 mm chainline | [2009, PDF p. 101](https://productinfo.shimano.com/pdfs/product/archive/2009_SPECIFICATION.pdf#page=101) |
| [FD-2300](../data/components/shimano-fd-2300.json) | FD-2300-F | front 2 speeds; 43.5 mm chainline | [2010, PDF p. 102](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=102) |
| [FD-2400-F](../data/components/shimano-fd-2400-f.json) | FD-2400-F | front 2 speeds; 43.5 mm chainline | [2017–2018, PDF p. 169](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=169) |
| [FD-3500-F](../data/components/shimano-fd-3500-f.json) | FD-3500-F | front 2 speeds; 43.5 mm chainline | [2017–2018, PDF p. 168](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=168) |
| [FD-4500](../data/components/shimano-fd-4500.json) | FD-4500-F | front 2 speeds; 43.5 mm chainline | [2011, PDF p. 82](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=82) |
| [FD-4600-F](../data/components/shimano-fd-4600-f.json) | FD-4600-F | front 2 speeds; 43.5 mm chainline | [2017–2018, PDF p. 166](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=166) |
| [FD-6600-F](../data/components/shimano-fd-6600-f.json) | FD-6600-F | rear 10 speeds; 43.5 mm chainline | [2006, PDF p. 94](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=94) |
| [FD-6600-G-F](../data/components/shimano-fd-6600-g-f.json) | FD-6600-GF | rear 10 speeds; 43.5 mm chainline | [2009, PDF p. 94](https://productinfo.shimano.com/pdfs/product/archive/2009_SPECIFICATION.pdf#page=94) |
| [FD-6603-F](../data/components/shimano-fd-6603-f.json) | FD-6603-F | rear 10 speeds; 45 mm chainline | [2006, PDF p. 95](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=95) |
| [FD-6603-G-F](../data/components/shimano-fd-6603-g-f.json) | FD-6603-GF | rear 10 speeds; 45 mm chainline | [2009, PDF p. 95](https://productinfo.shimano.com/pdfs/product/archive/2009_SPECIFICATION.pdf#page=95) |
| [FD-6700-F](../data/components/shimano-fd-6700-f.json) | FD-6700-F | rear 10 speeds; 43.5 mm chainline | [2017–2018, PDF p. 163](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=163) |
| [FD-6703-F](../data/components/shimano-fd-6703-f.json) | FD-6703-F | rear 10 speeds; 45 mm chainline | [2012–2013, PDF p. 124](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=124) |
| [FD-6770-F](../data/components/shimano-fd-6770-f.json) | FD-6770-F | front 2 speeds; 43.5 mm chainline | [2017–2018, PDF p. 237](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=237) |
| [FD-7800](../data/components/shimano-fd-7800.json) | FD-7800-F | rear 10 speeds; 43.5 mm chainline | [2008, PDF p. 99](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=99) |
| [FD-7803](../data/components/shimano-fd-7803.json) | FD-7803-F | front 3 speeds; rear 10 speeds; 45 mm chainline | [2008, PDF p. 99](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=99) |
| [FD-9000](../data/components/shimano-fd-9000.json) | FD-9000-F | rear 11 speeds; 43.5 mm chainline | [2025–2026, PDF p. 160](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=160) |
| [FD-9070](../data/components/shimano-fd-9070.json) | FD-9070-F | rear 11 speeds; 43.5 mm chainline | [2014–2015, PDF p. 193](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=193) |
| [FD-A050](../data/components/shimano-fd-a050.json) | FD-A050 | 43.5 mm chainline; front 2 speeds; friction front shifting | [2017–2018, PDF p. 169](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=169) |
| [FD-A070](../data/components/shimano-fd-a070.json) | FD-A070 | 43.5 mm chainline | [2012–2013, PDF p. 129](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=129) |
| [FD-M2000](../data/components/shimano-fd-m2000.json) | FD-M2000-DS6 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2025–2026, PDF p. 222](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=222) |
| [FD-M3000](../data/components/shimano-fd-m3000.json) | FD-M3000-TS6 | front 3 speeds; rear 9 speeds | [2025–2026, PDF p. 222](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=222) |
| [FD-M310](../data/components/shimano-fd-m310.json) | FD-M310-6 | front 3 speeds; rear 7/8 speeds; 47.5/50 mm chainline options | [2025–2026, PDF p. 224](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=224) |
| [FD-M3100](../data/components/shimano-fd-m3100.json) | FD-M3100-M | front 3 speeds; rear 9 speeds | [2025–2026, PDF p. 221](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=221) |
| [FD-M330](../data/components/shimano-fd-m330.json) | FD-M330 | front 3 speeds; rear 7/8 speeds; 47.5/50 mm chainline options | [2010, PDF p. 13](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=13) |
| [FD-M360](../data/components/shimano-fd-m360.json) | FD-M360-6 | front 3 speeds; rear 7/8 speeds; 47.5/50 mm chainline options | [2014–2015, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=38) |
| [FD-M370](../data/components/shimano-fd-m370.json) | FD-M370-6 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2025–2026, PDF p. 223](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=223) |
| [FD-M390](../data/components/shimano-fd-m390.json) | FD-M390-6 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2014–2015, PDF p. 38](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=38) |
| [FD-M4000](../data/components/shimano-fd-m4000.json) | FD-M4000-DS6 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2017–2018, PDF p. 50](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=50) |
| [FD-M410](../data/components/shimano-fd-m410.json) | FD-M410-3 | front 3 speeds; rear 7/8 speeds; 50 mm chainline | [2006, PDF p. 12](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=12) |
| [FD-M430](../data/components/shimano-fd-m430.json) | FD-M430-6 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2011, PDF p. 11](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=11) |
| [FD-M530](../data/components/shimano-fd-m530.json) | FD-M530-6 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2009, PDF p. 12](https://productinfo.shimano.com/pdfs/product/archive/2009_SPECIFICATION.pdf#page=12) |
| [FD-M580](../data/components/shimano-fd-m580.json) | FD-M580 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2005, PDF p. 10](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=10) |
| [FD-M590](../data/components/shimano-fd-m590.json) | FD-M590-3 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2011, PDF p. 10](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=10) |
| [FD-M600](../data/components/shimano-fd-m600.json) | FD-M600 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2008, PDF p. 9](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=9) |
| [FD-M660](../data/components/shimano-fd-m660.json) | FD-M660 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2025–2026, PDF p. 36](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=36) |
| [FD-M7020](../data/components/shimano-fd-m7020.json) | FD-M7020-11-H | front 2 speeds; rear 11 speeds; 48.8 mm chainline | [2017–2018, PDF p. 43](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=43) |
| [FD-M770](../data/components/shimano-fd-m770.json) | FD-M770 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2025–2026, PDF p. 35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=35) |
| [FD-M780](../data/components/shimano-fd-m780.json) | FD-M780 | rear 10 speeds; 50 mm chainline | [2012–2013, PDF p. 13](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=13) |
| [FD-M8070](../data/components/shimano-fd-m8070.json) | FD-M8070 | front 2 speeds; rear 11 speeds | [2025–2026, PDF p. 11](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=11) |
| [FD-M9050](../data/components/shimano-fd-m9050.json) | FD-M9050 | front 3 speeds; rear 11 speeds; 50 mm chainline | [2017–2018, PDF p. 227](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=227) |
| [FD-M960](../data/components/shimano-fd-m960.json) | FD-M960 | rear 9 speeds; 50 mm chainline; front 2/3 speeds (qualified double application); double application explicitly footnoted for MTB SAINT/HONE double front chainwheels | [2006, PDF p. 8](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=8) |
| [FD-M970](../data/components/shimano-fd-m970.json) | FD-M970 | front 3 speeds; rear 9 speeds; 50 mm chainline | [2010, PDF p. 7](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=7) |
| [FD-M980](../data/components/shimano-fd-m980.json) | FD-M980 | front 3 speeds; rear 10 speeds; 50 mm chainline | [2014–2015, PDF p. 30](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=30) |
| [FD-R2000-F](../data/components/shimano-fd-r2000-f.json) | FD-R2000-F | front 2 speeds; 43.5 mm chainline | [2025–2026, PDF p. 164](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=164) |
| [FD-R3000-F](../data/components/shimano-fd-r3000-f.json) | FD-R3000-F | front 2 speeds; 43.5 mm chainline | [2025–2026, PDF p. 163](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=163) |
| [FD-R4000-F](../data/components/shimano-fd-r4000-f.json) | FD-R4000-F | front 2 speeds; 43.5 mm chainline | [2025–2026, PDF p. 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=162) |
| [FD-R8150](../data/components/shimano-fd-r8150.json) | FD-R8150 | front 2 speeds; 44.5 mm chainline | [2025–2026, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130) |
| [FD-R9100](../data/components/shimano-fd-r9100.json) | FD-R9100-F | rear 11 speeds; 43.5 mm chainline | [2025–2026, PDF p. 160](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=160) |
| [FD-R9150](../data/components/shimano-fd-r9150.json) | FD-R9150 | rear 11 speeds; 43.5 mm chainline | [2025–2026, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130) |
| [FD-R9250](../data/components/shimano-fd-r9250.json) | FD-R9250 | rear 12 speeds; 44.5 mm chainline | [2025–2026, PDF p. 130](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=130) |
| [FD-RX815](../data/components/shimano-fd-rx815.json) | FD-RX815-F | front 2 speeds; rear 11 speeds; 47 mm chainline | [2025–2026, PDF p. 103](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=103) |
| [FD-U6030-F](../data/components/shimano-fd-u6030-f.json) | FD-U6030-F | front 2 speeds; rear 9/10/11 speeds; 47 mm chainline | [2025–2026, PDF p. 219](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=219) |

## Remaining work

The missing fields on older scanned references still require model-specific evidence. Records covering several possible mounts or speed configurations do not gain a guessed default or a weight from another variant. The previously documented FD-6703 capacity-edition discrepancy and all conditional Biopace/round-chainring limits remain unchanged. See the [front-capacity review](shimano-front-derailleur-limits.md) and [weight guidelines](weights-guidelines.md).
