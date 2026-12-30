# Shimano component coverage audit

Reviewed on **15 November 2026**. The audit found **57 of 138 Shimano groupsets with no components**. This update adds **141 manufacturer-documented component identities**, so every existing Shimano groupset now has at least one component. It preserves all groupset IDs and start years. At the end of this Shimano audit, the catalogue had **1,118 components across 238 groupsets and four manufacturers**; see the [catalogue overview](catalogue.md#validation-and-current-status) for current totals.

These are sourced starter inventories, not complete build kits. At the end of that review, five of the previously empty ranges had one verified component, 20 had two, and 32 had three. The later [gap review](catalogue-gaps.md) expands every remaining one-component Shimano range. Remaining categories and most weights still need reference review.

## What was added

| Type                   | New records |
| ---------------------- | ----------- |
| Rear derailleurs       | 54          |
| Front derailleurs      | 45          |
| Cranksets              | 39          |
| Complete shifter pairs | 2           |
| Front hubs             | 1           |

Each component links to its exact manufacturer-hosted exploded drawing. Family/generation labels and period catalogue rows establish associations; models are not created by adding prefixes to a groupset number. Discovery queries that lacked an exact assembly drawing were discarded. The [catalogue guide](catalogue.md) and [weight guidelines](weights-guidelines.md) continue to apply.

## Previously empty ranges

| Groupset                                                                            | Added component models                                                                                                                                                         |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Dura-Ace Original](../data/groupsets/shimano-dura-ace-original.json)               | [HB-7110-F](../data/components/shimano-hb-7110-f.json)                                                                                                                         |
| [600 Original](../data/groupsets/shimano-600-original.json)                         | [FD-6100](../data/components/shimano-fd-6100.json)                                                                                                                             |
| [Altus Selecta](../data/groupsets/shimano-altus-selecta-road.json)                  | [RD-AT12](../data/components/shimano-rd-at12.json)                                                                                                                             |
| [Altus AX](../data/groupsets/shimano-altus-ax-road.json)                            | [RD-AT30](../data/components/shimano-rd-at30.json)                                                                                                                             |
| [Deore XT M700](../data/groupsets/shimano-deore-xt-m700.json)                       | [RD-M700](../data/components/shimano-rd-m700.json), [FD-M700](../data/components/shimano-fd-m700.json)                                                                         |
| [Deore MT60](../data/groupsets/shimano-deore-mt60.json)                             | [RD-MT60](../data/components/shimano-rd-mt60.json), [FD-MT60](../data/components/shimano-fd-mt60.json), [FC-MT60](../data/components/shimano-fc-mt60.json)                     |
| [Deore XT M730](../data/groupsets/shimano-deore-xt-m730.json)                       | [RD-M730](../data/components/shimano-rd-m730.json), [FD-M730](../data/components/shimano-fd-m730.json), [FC-M730](../data/components/shimano-fc-m730.json)                     |
| [Deore XT M732](../data/groupsets/shimano-deore-xt-m732.json)                       | [RD-M732](../data/components/shimano-rd-m732.json), [FD-M732](../data/components/shimano-fd-m732.json)                                                                         |
| [Deore II](../data/groupsets/shimano-deore-ii.json)                                 | [RD-MT62](../data/components/shimano-rd-mt62.json), [FD-MT62](../data/components/shimano-fd-mt62.json)                                                                         |
| [Deore XT M735](../data/groupsets/shimano-deore-xt-m735.json)                       | [RD-M735](../data/components/shimano-rd-m735.json), [FD-M735](../data/components/shimano-fd-m735.json)                                                                         |
| [Deore DX M650](../data/groupsets/shimano-deore-dx-m650.json)                       | [RD-M650](../data/components/shimano-rd-m650.json), [FD-M650](../data/components/shimano-fd-m650.json)                                                                         |
| [Deore LX M550](../data/groupsets/shimano-deore-lx-m550.json)                       | [RD-M550](../data/components/shimano-rd-m550.json), [FD-M550](../data/components/shimano-fd-m550.json), [FC-M550](../data/components/shimano-fc-m550.json)                     |
| [Alivio MC10](../data/groupsets/shimano-alivio-mc10.json)                           | [RD-MC10](../data/components/shimano-rd-mc10.json), [FD-MC10](../data/components/shimano-fd-mc10.json), [FC-MC10](../data/components/shimano-fc-mc10.json)                     |
| [Acera X](../data/groupsets/shimano-acera-x.json)                                   | [RD-M290](../data/components/shimano-rd-m290.json), [FD-M290](../data/components/shimano-fd-m290.json), [FC-M290](../data/components/shimano-fc-m290.json)                     |
| [Altus CT50](../data/groupsets/shimano-altus-ct50.json)                             | [RD-CT50](../data/components/shimano-rd-ct50.json), [FD-CT50](../data/components/shimano-fd-ct50.json), [FC-CT50](../data/components/shimano-fc-ct50.json)                     |
| [STX Special Edition MC31](../data/groupsets/shimano-stx-special-edition-mc31.json) | [RD-MC31-CH](../data/components/shimano-rd-mc31-ch.json), [FD-MC31-CHT](../data/components/shimano-fd-mc31-cht.json), [FC-MC31-CH](../data/components/shimano-fc-mc31-ch.json) |
| [Alivio MC12](../data/groupsets/shimano-alivio-mc12.json)                           | [RD-MC12](../data/components/shimano-rd-mc12.json), [FD-MC12](../data/components/shimano-fd-mc12.json), [FC-MC12](../data/components/shimano-fc-mc12.json)                     |
| [Deore XT M739](../data/groupsets/shimano-deore-xt-m739.json)                       | [RD-M739](../data/components/shimano-rd-m739.json), [FD-M739](../data/components/shimano-fd-m739.json), [FC-M739-4](../data/components/shimano-fc-m739-4.json)                 |
| [XTR M950](../data/groupsets/shimano-xtr-m950.json)                                 | [RD-M950](../data/components/shimano-rd-m950.json), [FD-M950](../data/components/shimano-fd-m950.json), [FC-M950](../data/components/shimano-fc-m950.json)                     |
| [Alivio MC16](../data/groupsets/shimano-alivio-mc16.json)                           | [RD-MC16](../data/components/shimano-rd-mc16.json), [FC-MC16](../data/components/shimano-fc-mc16.json)                                                                         |
| [Acera M300](../data/groupsets/shimano-acera-m300.json)                             | [RD-M330](../data/components/shimano-rd-m330.json), [FD-M330](../data/components/shimano-fd-m330.json), [FC-M330](../data/components/shimano-fc-m330.json)                     |
| [Deore LX M570](../data/groupsets/shimano-deore-lx-m570.json)                       | [RD-M570](../data/components/shimano-rd-m570.json), [FD-M570](../data/components/shimano-fd-m570.json), [FC-M570-4](../data/components/shimano-fc-m570-4.json)                 |
| [Deore XT M750](../data/groupsets/shimano-deore-xt-m750.json)                       | [RD-M750](../data/components/shimano-rd-m750.json), [FD-M750](../data/components/shimano-fd-m750.json), [FC-M750-4](../data/components/shimano-fc-m750-4.json)                 |
| [Alivio MC20](../data/groupsets/shimano-alivio-mc20.json)                           | [RD-MC20](../data/components/shimano-rd-mc20.json), [FC-MC20](../data/components/shimano-fc-mc20.json)                                                                         |
| [Deore M510](../data/groupsets/shimano-deore-m510.json)                             | [RD-M510](../data/components/shimano-rd-m510.json), [FD-M510](../data/components/shimano-fd-m510.json), [FC-M510-S](../data/components/shimano-fc-m510-s.json)                 |
| [Acera M340](../data/groupsets/shimano-acera-m340.json)                             | [RD-M340](../data/components/shimano-rd-m340.json), [FC-M340](../data/components/shimano-fc-m340.json)                                                                         |
| [XTR M960](../data/groupsets/shimano-xtr-m960.json)                                 | [RD-M960](../data/components/shimano-rd-m960.json), [FD-M960](../data/components/shimano-fd-m960.json), [FC-M960](../data/components/shimano-fc-m960.json)                     |
| [Deore XT M760](../data/groupsets/shimano-deore-xt-m760.json)                       | [RD-M760](../data/components/shimano-rd-m760.json), [FD-M760](../data/components/shimano-fd-m760.json), [FC-M760](../data/components/shimano-fc-m760.json)                     |
| [Saint M800](../data/groupsets/shimano-saint-m800.json)                             | [RD-M800](../data/components/shimano-rd-m800.json), [FC-M800](../data/components/shimano-fc-m800.json)                                                                         |
| [Deore LX M580](../data/groupsets/shimano-deore-lx-m580.json)                       | [RD-M580](../data/components/shimano-rd-m580.json), [FD-M580](../data/components/shimano-fd-m580.json), [FC-M580](../data/components/shimano-fc-m580.json)                     |
| [Deore M530](../data/groupsets/shimano-deore-m530.json)                             | [RD-M530](../data/components/shimano-rd-m530.json), [FD-M530](../data/components/shimano-fd-m530.json), [FC-M530](../data/components/shimano-fc-m530.json)                     |
| [Hone M600](../data/groupsets/shimano-hone-m600.json)                               | [RD-M600](../data/components/shimano-rd-m600.json), [FD-M600](../data/components/shimano-fd-m600.json), [FC-M600](../data/components/shimano-fc-m600.json)                     |
| [Alivio M410](../data/groupsets/shimano-alivio-m410.json)                           | [RD-M410](../data/components/shimano-rd-m410.json), [FD-M410](../data/components/shimano-fd-m410.json), [FC-M410](../data/components/shimano-fc-m410.json)                     |
| [XTR M970](../data/groupsets/shimano-xtr-m970.json)                                 | [RD-M970](../data/components/shimano-rd-m970.json), [FD-M970](../data/components/shimano-fd-m970.json), [FC-M970](../data/components/shimano-fc-m970.json)                     |
| [Deore XT M770](../data/groupsets/shimano-deore-xt-m770.json)                       | [RD-M770](../data/components/shimano-rd-m770.json), [FD-M770](../data/components/shimano-fd-m770.json), [FC-M770](../data/components/shimano-fc-m770.json)                     |
| [Acera M360](../data/groupsets/shimano-acera-m360.json)                             | [RD-M360](../data/components/shimano-rd-m360.json), [FD-M360](../data/components/shimano-fd-m360.json)                                                                         |
| [Altus M310](../data/groupsets/shimano-altus-m310.json)                             | [RD-M310](../data/components/shimano-rd-m310.json), [FD-M310](../data/components/shimano-fd-m310.json)                                                                         |
| [SLX M660](../data/groupsets/shimano-slx-m660.json)                                 | [RD-M662](../data/components/shimano-rd-m662.json), [FD-M660](../data/components/shimano-fd-m660.json), [FC-M660](../data/components/shimano-fc-m660.json)                     |
| [Deore M590](../data/groupsets/shimano-deore-m590.json)                             | [RD-M591](../data/components/shimano-rd-m591.json), [FD-M590](../data/components/shimano-fd-m590.json), [FC-M590](../data/components/shimano-fc-m590.json)                     |
| [Saint M810](../data/groupsets/shimano-saint-m810.json)                             | [RD-M810](../data/components/shimano-rd-m810.json), [FC-M810](../data/components/shimano-fc-m810.json)                                                                         |
| [Alivio M430](../data/groupsets/shimano-alivio-m430.json)                           | [RD-M430](../data/components/shimano-rd-m430.json), [FD-M430](../data/components/shimano-fd-m430.json), [FC-M430](../data/components/shimano-fc-m430.json)                     |
| [XTR M980](../data/groupsets/shimano-xtr-m980.json)                                 | [RD-M980](../data/components/shimano-rd-m980.json), [FD-M980](../data/components/shimano-fd-m980.json), [FC-M980](../data/components/shimano-fc-m980.json)                     |
| [Acera M390](../data/groupsets/shimano-acera-m390.json)                             | [RD-M390](../data/components/shimano-rd-m390.json), [FD-M390](../data/components/shimano-fd-m390.json)                                                                         |
| [Deore XT M780](../data/groupsets/shimano-deore-xt-m780.json)                       | [RD-M780](../data/components/shimano-rd-m780.json), [FD-M780](../data/components/shimano-fd-m780.json), [FC-M780](../data/components/shimano-fc-m780.json)                     |
| [Saint M820](../data/groupsets/shimano-saint-m820.json)                             | [RD-M820](../data/components/shimano-rd-m820.json), [FC-M820](../data/components/shimano-fc-m820.json)                                                                         |
| [ZEE M640](../data/groupsets/shimano-zee-m640.json)                                 | [RD-M640](../data/components/shimano-rd-m640.json), [FC-M640](../data/components/shimano-fc-m640.json)                                                                         |
| [Altus M370](../data/groupsets/shimano-altus-m370.json)                             | [RD-M370](../data/components/shimano-rd-m370.json), [FD-M370](../data/components/shimano-fd-m370.json)                                                                         |
| [Alivio M4000](../data/groupsets/shimano-alivio-m4000.json)                         | [RD-M4000](../data/components/shimano-rd-m4000.json), [FD-M4000](../data/components/shimano-fd-m4000.json), [FC-M4000](../data/components/shimano-fc-m4000.json)               |
| [XTR Di2 M9050](../data/groupsets/shimano-xtr-di2-m9050.json)                       | [RD-M9050](../data/components/shimano-rd-m9050.json), [FD-M9050](../data/components/shimano-fd-m9050.json)                                                                     |
| [Acera M3000](../data/groupsets/shimano-acera-m3000.json)                           | [RD-M3000](../data/components/shimano-rd-m3000.json), [FD-M3000](../data/components/shimano-fd-m3000.json), [FC-M3000](../data/components/shimano-fc-m3000.json)               |
| [Deore XT Di2 M8050](../data/groupsets/shimano-deore-xt-di2-m8050.json)             | [RD-M8050](../data/components/shimano-rd-m8050.json), [FD-M8070](../data/components/shimano-fd-m8070.json)                                                                     |
| [SLX M7000](../data/groupsets/shimano-slx-m7000.json)                               | [RD-M7000-11](../data/components/shimano-rd-m7000-11.json), [FD-M7020](../data/components/shimano-fd-m7020.json), [FC-M7000](../data/components/shimano-fc-m7000.json)         |
| [Altus M2000](../data/groupsets/shimano-altus-m2000.json)                           | [RD-M2000](../data/components/shimano-rd-m2000.json), [FD-M2000](../data/components/shimano-fd-m2000.json), [FC-M2000](../data/components/shimano-fc-m2000.json)               |
| [GRX Di2 RX815](../data/groupsets/shimano-grx-di2-rx815.json)                       | [RD-RX815](../data/components/shimano-rd-rx815.json), [FD-RX815](../data/components/shimano-fd-rx815.json), [ST-RX815](../data/components/shimano-st-rx815.json)               |
| [GRX RX600](../data/groupsets/shimano-grx-rx600.json)                               | [ST-RX600](../data/components/shimano-st-rx600.json), [FC-RX600](../data/components/shimano-fc-rx600.json)                                                                     |
| [Alivio M3100](../data/groupsets/shimano-alivio-m3100.json)                         | [RD-M3100](../data/components/shimano-rd-m3100.json), [FD-M3100](../data/components/shimano-fd-m3100.json)                                                                     |
| [Deore M4100](../data/groupsets/shimano-deore-m4100.json)                           | [RD-M4120](../data/components/shimano-rd-m4120.json)                                                                                                                           |

## Sources and identity decisions

- **Original Dura-Ace:** the manufacturer drawing identifies the HB-7110-F front hub. The original [catalogue archived as 1981, printed p. 29 / PDF p. 30](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=30) places HB-7110 in the conventional Dura-Ace line, separately from EX and AX. This is a later reference within that line, not a claim that this hub was part of the 1973 launch kit. Its skewer-free weight remains null.
- **Original 600 and road Altus:** manufacturer drawings identify FD-6100, RD-AT12 and RD-AT30. The same original catalogue separately identifies the [600 ensemble, printed p. 31 / PDF p. 32](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=32) and [Altus/Selecta, printed p. 38 / PDF p. 39](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=39). Later MTB Altus A20/CT/M parts are not transferred into those road groups. The initially considered FC-AT20 was rejected because its manufacturer drawing identifies the later Altus A20 assembly.
- **Acera M300:** the [2000 dealer manual](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2000_Shimano_Trade_Sales_Support_Manual.pdf#page=56) supplies the dated pre-M340 reference for M330-series Acera assemblies. Its range history remains the existing 1998 reference; the component source edition is not treated as a new launch date.
- **STX Special Edition:** the [1994 manual, p. 26](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1994_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=26) identifies the Chromica assemblies. The CH finish and CHT top-route variant are retained; they are not merged with the standard MC30 group.
- **SLX and Deore:** Shimano identifies RD-M662 with M660, and RD-M4120 with the M4100 reference. No RD-M660 or RD-M4100 is invented.
- **Crank variants:** FC-M570-4, FC-M739-4 and FC-M750-4 retain the separately documented four-arm identities. Missing generic crank codes were not substituted with a similarly numbered part.
- **Service-index tags:** the drawing itself is authoritative when index tags disagree. For example, the RD-M810 drawing explicitly says SAINT, and the FD-M360 drawing says ACERA. Period line-up citations also confirm generic-labelled FC-MC20 / FC-M340 cranksets and the Deore FD-M530.
- **GRX and MTB Di2:** the import adds the documented controls, derailleurs and crank assemblies for these ranges. Mechanical components are not attached to Di2 ranges solely because they appear compatible.

The original archived catalogue is a supplementary membership/weight citation. Every primary technical-document URL remains on Shimano’s own service domain; no archive exception was added.

## Verified weights

| Model     | Weight | Reference configuration                                                                                                                         |
| --------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| FD-6100   | 133 g  | Complete clamp-mounted first-generation 600 front derailleur; 1⅛-inch / nominal 28.6 mm clamp, manufacturer catalogue printed p. 31             |
| RD-AT12   | 262 g  | Altus LT short cage, explicitly excluding mounting bracket/adapter, manufacturer catalogue printed p. 38                                        |
| FC-M570-4 | 718 g  | Four-arm Deore LX crankset, 175 mm, 44/32/22T, without the separately listed bottom bracket; manufacturer 2000 manual printed p. 20 / PDF p. 22 |

The other **138 new weights remain null**. A service drawing proves identity and parts construction, not a configuration-specific mass. Hub masses including quick-release skewers and individual control weights are not converted into compliant values. The two shifter records retain `weight_basis: "Pair"` even while their weights are unknown.

## Derailleur limits

The reviewed service instructions add **54 limit fields across 14 rear derailleurs**. RD-M662, RD-M760, RD-M580, RD-M770, RD-M600, RD-M591, RD-M410, RD-M360, RD-M780, RD-M980 and RD-M960 select the explicitly documented SGS table reference. RD-M310 and RD-M340 use their Smart Cage references. Cage options are not blended to combine the greatest values from different configurations. The individual records link to the exact SI document.

RD-AT12 separately records its 13T front difference and general 28T largest sprocket, with the manufacturer’s conditional Shimano-only 30T allowance preserved as a separate specification. Its total capacity and smallest sprocket remain null. Other limits not established by the selected drawing/manual remain null.

## Preventing empty additions

A public API regression check now requires every Shimano range to have a component association. New Shimano range additions should include at least one verified component rather than publishing an empty groupset record. Browser tests exercise historical, MTB and GRX navigation, manufacturer technical links and the static component API.
