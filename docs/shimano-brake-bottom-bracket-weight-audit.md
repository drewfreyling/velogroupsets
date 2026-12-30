# Shimano brake and bottom-bracket weight audit

Inventory reviewed on **5 December 2026**, at catalogue revision `d8c03d8`. The audit covers **325 existing Shimano records**, including standalone brake levers, rim brakes, disc calipers, rotors, complete hydraulic systems and bottom brackets. Integrated shift/brake controls remain in the shifter category and are outside this count.

**153 records have no usable weight reference.** A usable reference means a positive parent weight or a positive nested front/rear weight; it does not mean that every variant has been weighed. This targeted manufacturer-source follow-up did not establish any additional weights that meet the [weight guidelines](weights-guidelines.md). No component data, identities, source history or existing weights were changed.

## Subsequent source findings

The later [2005–2006 brake review](shimano-2005-2006-brake-weights.md) fills **BR-M525 at 219 g front** and adds two further weighted models: BR-M765 and BR-M760. These additions do not rewrite the historical inventory counts below. The former unpositioned BR-M525 reference now has an explicitly sourced Front basis with factory pads and fixing bolts.

The [30 December cantilever review](shimano-cantilever-pair-weights.md) fills the existing **BR-M900 (340 g)** and **BR-M560 (360 g)** gaps and adds the missing **BR-M737 (364 g)**. Explicit front/rear set labels and complete factory assembly evidence qualify those references. The original audit counts and missing-record lists below remain historical.

The [24 December caliper follow-up](shimano-road-caliper-details-and-weight-bases.md) resolves **BR-7900 at 293 g** and **BR-6700 at 317 g**, using the published figures unchanged and explicitly inferred pair bases approved by the owner. The earlier missing-record counts and lists below remain historical snapshots.

The [20 December Deore control-pair review](shimano-deore-pair-weight-followup.md) resolves BL-MT60 at 310 g per pair: the 1987 scan was previously misread as 300 g, while both original editions print 310 g. The audit counts and missing-record lists below remain historical snapshots; BL-MT60 is no longer a current gap.

The [2005 hub-weight source review](shimano-2005-hub-weight-references.md#follow-up-to-the-brakebb-audit) subsequently resolves **BB-7703 (217 g)** and **BR-R600 (380 g, front/rear pair)** from an additional manufacturer table. The baseline counts below remain attributed to revision `d8c03d8`; that follow-up reduced the original audit’s missing counts to **33 bottom brackets** and **64 rim-brake records**, or **151 records** across the six types. These are historical follow-up counts, before later additions.

## Coverage

| Component type | Records | With a usable weight | Without a usable weight |
| --- | ---: | ---: | ---: |
| Bottom brackets | 74 | 40 | 34 |
| Rim brakes / cantilevers / V-brakes | 134 | 69 | 65 |
| Standalone brake-lever pairs | 74 | 47 | 27 |
| Disc-brake calipers | 26 | 6 | 20 |
| Disc-brake rotors | 15 | 10 | 5 |
| Complete hydraulic brake systems | 2 | 0 | 2 |

### Separate front/rear references are already weights

Eight rim-brake models have null parent `weight_g` values but complete, positive front/rear references. They are included in the usable-weight count above, not the missing-weight list. Do not add the sides together to manufacture a pair weight.

| Model | Front | Rear |
| --- | ---: | ---: |
| [BA-200](../data/components/shimano-ba-200.json) | 164 g | 166 g |
| [BB-330](../data/components/shimano-bb-330.json) | 159 g | 157 g |
| [BR-6200](../data/components/shimano-br-6200.json) | 159 g | 157 g |
| [BR-6210](../data/components/shimano-br-6210.json) | 150 g | 147 g |
| [BR-7200](../data/components/shimano-br-7200.json) | 160 g | 158 g |
| [BR-7210](../data/components/shimano-br-7210.json) | 180 g | 178 g |
| [BR-R8000](../data/components/shimano-br-r8000.json) | 182 g | 178 g |
| [BR-R8100](../data/components/shimano-br-r8100.json) | 182 g | 180 g |

## Manufacturer-source follow-up

The following original manufacturer tables and brochures were revisited. These are specific findings, not a claim that every edition of every catalogue has been exhausted. PDF page numbers are used below.

| Reference | Finding |
| --- | --- |
| [2009 TSS manual, PDF p. 125](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=125) | BR-7900 has a 293.3 g brochure figure, but that passage does not explicitly identify a front/rear pair. It was initially retained as a research lead; the 24 December review selects the later 2012 figure of 293 g with an explicitly inferred pair basis. |
| [2012 TSS manual, PDF p. 135](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=135) | BR-6700 has a 317 g brochure figure without an explicit front/rear pair qualifier in that passage. The 24 December review accepts its pair basis by comparison with adjacent Ultegra generations, explicitly identified as inferred; the nearby shifter label is not used as brake evidence. |
| [2011 specifications, PDF p. 90](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=90) | Exact BR-7900 and BR-6700 columns establish factory pad and mounting configurations but have no weight row. They cannot resolve the brochure weight basis. |
| [2014–2015 specifications v2.0, PDF p. 118](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=118) | BR-4600, BR-3500 and BR-2400 average-weight cells are dashed. A neighbouring 175 g/pc reference is not their mass and is not a pair total. |
| [2017–2018 specifications v2.8, PDF pp. 152–153](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=152) | BR-4700, BR-R650, BR-R451, BR-R3000 and BR-R2000 have no published average weight in these tables. The separate [p. 153 table](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=153) names R3000/R2000 explicitly. |
| [2018 TSS manual, PDF p. 382](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2018_TSS_MANUAL_EN.pdf#page=382) | BR-R8000 explicitly has 182 g front / 178 g rear, already recorded. The 297 g and 335 g pair figures belong to BR-9000 and BR-6800 respectively, not BR-R8000. |
| [2009 specifications, PDF p. 118](https://productinfo.shimano.com/pdfs/product/archive/2009_SPECIFICATION.pdf#page=118) | The road BB table identifies SM-BB7900, SM-FC7801 and BB-7703, but does not give their separate assembly weights. Crankset totals elsewhere do not supply those masses. |
| [2012 specifications, PDF p. 107](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=107) | SM-BB7900 and BB-7703 fit references still lack a separate mass. A supported spindle length is not itself a weight measurement. |
| [2017–2018 specifications v2.8, PDF p. 176](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=176) | BB-RS500-PB already has its explicit 71 g press-fit reference. It is not an outstanding gap or a weight for BB-MT500-PA. |
| [2025–2026 specifications v3.5, PDF pp. 61–62](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=61) | BB-MT500-PA has no average weight in its column; [SM-BB52 on p. 62](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=62) explicitly has a dash. Do not copy weights from neighbouring XTR/XT columns. |

## What would resolve the remaining gaps

- **Square-taper BBs:** a manufacturer figure tied to the actual weighed spindle length. Listings of optional spindle lengths do not qualify an otherwise unconfigured weight. Keep shell width separate from spindle length.
- **External-cup and Octalink BBs:** a standalone assembly weight for the exact model. Do not reuse an integrated crank/BB total, equate different cup codes or deduct an assumed BB mass.
- **Rim brakes and cantilevers:** an explicitly identified complete front/rear pair, or a source that identifies an actual front/rear reference, with pads and mounting bolts. A cantilever arm pair can mean one wheel; do not double it into a front/rear set. Preserve distinct reach suffixes and rear-only BR-M352.
- **Brake levers:** an actual left/right pair figure. Do not double a single lever. The BL-MT60 conflict recorded in this audit was subsequently resolved as a transcription error; see the follow-up above.
- **Disc calipers and systems:** identify the weighed position and complete assembly boundary. Lever/hose/system weights do not establish bare-caliper masses; do not choose a position from an unqualified single-caliper figure.
- **Rotors:** establish the diameter and mounting-hardware inclusion/exclusion for the actual weighed reference. A weight excluding a Center Lock lockring does not resolve six-bolt hardware inclusion.

The existing [BB fit review](shimano-bottom-bracket-fits.md), [disc-brake rules](disc-brakes.md), [rim-brake model/position contract](brake-calipers.md) and individual record source notes preserve the relevant configurations and known limitations. Manufacturer references or qualified contributor measurements can resolve these gaps without changing the rules.

## Records without a usable weight

Each link leads to the canonical record, including its existing explanation and reviewed sources. These are model/configuration gaps, not invitations to copy a neighbouring model or a differently configured weight.

### Bottom brackets (34)

[BB-1050](../data/components/shimano-bb-1050.json), [BB-1055](../data/components/shimano-bb-1055.json), [BB-6200](../data/components/shimano-bb-6200.json), [BB-6207](../data/components/shimano-bb-6207.json), [BB-6210](../data/components/shimano-bb-6210.json), [BB-6400](../data/components/shimano-bb-6400.json), [BB-7200](../data/components/shimano-bb-7200.json), [BB-7500](../data/components/shimano-bb-7500.json), [BB-7703](../data/components/shimano-bb-7703.json), [BB-AX31](../data/components/shimano-bb-ax31.json), [BB-CS11](../data/components/shimano-bb-cs11.json), [BB-CS20](../data/components/shimano-bb-cs20.json), [BB-CS21](../data/components/shimano-bb-cs21.json), [BB-CT90](../data/components/shimano-bb-ct90.json), [BB-DE30](../data/components/shimano-bb-de30.json), [BB-LP10](../data/components/shimano-bb-lp10.json), [BB-LP25](../data/components/shimano-bb-lp25.json), [BB-LP26](../data/components/shimano-bb-lp26.json), [BB-LP26-E](../data/components/shimano-bb-lp26-e.json), [BB-LP27](../data/components/shimano-bb-lp27.json), [BB-LP30](../data/components/shimano-bb-lp30.json), [BB-MT500-PA](../data/components/shimano-bb-mt500-pa.json), [BB-UN40](../data/components/shimano-bb-un40.json), [BB-UN40-K](../data/components/shimano-bb-un40-k.json), [BB-UN51](../data/components/shimano-bb-un51.json), [BB-UN52](../data/components/shimano-bb-un52.json), [BB-UN52-E](../data/components/shimano-bb-un52-e.json), [GB-110](../data/components/shimano-gb-110.json), [GB-210](../data/components/shimano-gb-210.json), [SM-BB52](../data/components/shimano-sm-bb52.json), [SM-BB7900](../data/components/shimano-sm-bb7900.json), [SM-FC5600](../data/components/shimano-sm-fc5600.json), [SM-FC7800](../data/components/shimano-sm-fc7800.json), [SM-FC7801](../data/components/shimano-sm-fc7801.json)

### Rim brakes / cantilevers / V-brakes (65)

[B-210](../data/components/shimano-b-210.json), [BR-1050-57](../data/components/shimano-br-1050-57.json), [BR-1055-57](../data/components/shimano-br-1055-57.json), [BR-2400](../data/components/shimano-br-2400.json), [BR-3500](../data/components/shimano-br-3500.json), [BR-4600](../data/components/shimano-br-4600.json), [BR-4700](../data/components/shimano-br-4700.json), [BR-6102](../data/components/shimano-br-6102.json), [BR-6207-49](../data/components/shimano-br-6207-49.json), [BR-6208-49](../data/components/shimano-br-6208-49.json), [BR-6300](../data/components/shimano-br-6300.json), [BR-6310](../data/components/shimano-br-6310.json), [BR-6400-57](../data/components/shimano-br-6400-57.json), [BR-6700](../data/components/shimano-br-6700.json), [BR-7900](../data/components/shimano-br-7900.json), [BR-A250-57](../data/components/shimano-br-a250-57.json), [BR-A350-57](../data/components/shimano-br-a350-57.json), [BR-A410](../data/components/shimano-br-a410.json), [BR-A416](../data/components/shimano-br-a416.json), [BR-A450-49](../data/components/shimano-br-a450-49.json), [BR-A450-57](../data/components/shimano-br-a450-57.json), [BR-A500-57](../data/components/shimano-br-a500-57.json), [BR-AT10](../data/components/shimano-br-at10.json), [BR-AT11](../data/components/shimano-br-at11.json), [BR-AT20](../data/components/shimano-br-at20.json), [BR-AT21](../data/components/shimano-br-at21.json), [BR-CT10](../data/components/shimano-br-ct10.json), [BR-CT11](../data/components/shimano-br-ct11.json), [BR-CT20](../data/components/shimano-br-ct20.json), [BR-CT21](../data/components/shimano-br-ct21.json), [BR-CT90](../data/components/shimano-br-ct90.json), [BR-M201](../data/components/shimano-br-m201.json), [BR-M250](../data/components/shimano-br-m250.json), [BR-M290](../data/components/shimano-br-m290.json), [BR-M320](../data/components/shimano-br-m320.json), [BR-M321](../data/components/shimano-br-m321.json), [BR-M351](../data/components/shimano-br-m351.json), [BR-M352](../data/components/shimano-br-m352.json), [BR-M454](../data/components/shimano-br-m454.json), [BR-M501](../data/components/shimano-br-m501.json), [BR-M502](../data/components/shimano-br-m502.json), [BR-M520](../data/components/shimano-br-m520.json), [BR-M521](../data/components/shimano-br-m521.json), [BR-M600](../data/components/shimano-br-m600.json), [BR-M650](../data/components/shimano-br-m650.json), [BR-M651](../data/components/shimano-br-m651.json), [BR-MC10](../data/components/shimano-br-mc10.json), [BR-MC11](../data/components/shimano-br-mc11.json), [BR-MC12](../data/components/shimano-br-mc12.json), [BR-MC15](../data/components/shimano-br-mc15.json), [BR-MC16](../data/components/shimano-br-mc16.json), [BR-MC18](../data/components/shimano-br-mc18.json), [BR-MC30](../data/components/shimano-br-mc30.json), [BR-MC31](../data/components/shimano-br-mc31.json), [BR-MC32](../data/components/shimano-br-mc32.json), [BR-MC32-E](../data/components/shimano-br-mc32-e.json), [BR-MC33-E](../data/components/shimano-br-mc33-e.json), [BR-MC40](../data/components/shimano-br-mc40.json), [BR-MC70](../data/components/shimano-br-mc70.json), [BR-MT62](../data/components/shimano-br-mt62.json), [BR-R2000](../data/components/shimano-br-r2000.json), [BR-R3000](../data/components/shimano-br-r3000.json), [BR-R451](../data/components/shimano-br-r451.json), [BR-R600](../data/components/shimano-br-r600.json), [BR-R650](../data/components/shimano-br-r650.json)

### Standalone brake-lever pairs (27)

[BL-1052](../data/components/shimano-bl-1052.json), [BL-4700](../data/components/shimano-bl-4700.json), [BL-5002](../data/components/shimano-bl-5002.json), [BL-6300](../data/components/shimano-bl-6300.json), [BL-6400](../data/components/shimano-bl-6400.json), [BL-6402](../data/components/shimano-bl-6402.json), [BL-7300](../data/components/shimano-bl-7300.json), [BL-7401](../data/components/shimano-bl-7401.json), [BL-A251-EX](../data/components/shimano-bl-a251-ex.json), [BL-A410](../data/components/shimano-bl-a410.json), [BL-A450](../data/components/shimano-bl-a450.json), [BL-A451](../data/components/shimano-bl-a451.json), [BL-A452](../data/components/shimano-bl-a452.json), [BL-A453](../data/components/shimano-bl-a453.json), [BL-AD10](../data/components/shimano-bl-ad10.json), [BL-AD50](../data/components/shimano-bl-ad50.json), [BL-CT10](../data/components/shimano-bl-ct10.json), [BL-CT20](../data/components/shimano-bl-ct20.json), [BL-M555](../data/components/shimano-bl-m555.json), [BL-M600](../data/components/shimano-bl-m600.json), [BL-M755](../data/components/shimano-bl-m755.json), [BL-MC16](../data/components/shimano-bl-mc16.json), [BL-MC18](../data/components/shimano-bl-mc18.json), [BL-MC40](../data/components/shimano-bl-mc40.json), [BL-MT60](../data/components/shimano-bl-mt60.json), [BL-MT62](../data/components/shimano-bl-mt62.json), [M-140](../data/components/shimano-m-140.json)

### Disc-brake calipers (20)

[BR-M515](../data/components/shimano-br-m515.json), [BR-M525](../data/components/shimano-br-m525.json), [BR-M555](../data/components/shimano-br-m555.json), [BR-M555-M](../data/components/shimano-br-m555-m.json), [BR-M6000](../data/components/shimano-br-m6000.json), [BR-M6100](../data/components/shimano-br-m6100.json), [BR-M640](../data/components/shimano-br-m640.json), [BR-M7100](../data/components/shimano-br-m7100.json), [BR-M7120](../data/components/shimano-br-m7120.json), [BR-M755](../data/components/shimano-br-m755.json), [BR-M8000](../data/components/shimano-br-m8000.json), [BR-M8100](../data/components/shimano-br-m8100.json), [BR-M8120](../data/components/shimano-br-m8120.json), [BR-M820](../data/components/shimano-br-m820.json), [BR-M9000](../data/components/shimano-br-m9000.json), [BR-M9100](../data/components/shimano-br-m9100.json), [BR-M9120](../data/components/shimano-br-m9120.json), [BR-M966](../data/components/shimano-br-m966.json), [BR-RX400](../data/components/shimano-br-rx400.json), [BR-RX810](../data/components/shimano-br-rx810.json)

### Disc-brake rotors (5)

[SM-RT60](../data/components/shimano-sm-rt60-160.json), [SM-RT75](../data/components/shimano-sm-rt75-160.json), [SM-RT86](../data/components/shimano-sm-rt86-160.json), [SM-RT86](../data/components/shimano-sm-rt86-180.json), [SM-RT96](../data/components/shimano-sm-rt96-160.json)

### Complete hydraulic brake systems (2)

[BL-M7100 / BR-M7100](../data/components/shimano-bl-m7100-br-m7100-front.json), [BL-M8100 / BR-M8100](../data/components/shimano-bl-m8100-br-m8100-front.json)
