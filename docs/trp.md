# TRP groupset coverage

Reviewed on **26 December 2026**. The new `trp` manufacturer represents **TRP — Tektro Racing Products**, as identified by the [manufacturer’s company history](https://trpcycling.com/pages/about). This batch adds **seven groupsets, 23 component records and 13 manufacturer-listed weights**, using existing fields and component types. The catalogue now contains **eight manufacturers, 332 groupsets and 3,028 components**. Every pre-existing catalogue record is preserved.

## Ranges

| Range                                                                   | Start year | Category       | Components |
| ----------------------------------------------------------------------- | ---------: | -------------- | ---------: |
| [DH7](../data/groupsets/trp-dh7.json)                                   |       2019 | MTB / downhill |          2 |
| [TR12](../data/groupsets/trp-tr12.json)                                 |       2020 | MTB            |          2 |
| [EVO 7 DH](../data/groupsets/trp-evo-7.json)                            |       2023 | MTB / downhill |          4 |
| [EVO 12](../data/groupsets/trp-evo-12.json)                             |       2023 | MTB            |          7 |
| [E.A.S.I. A12](../data/groupsets/trp-easi-a12.json)                     |       2024 | MTB / e-MTB    |          2 |
| [VISTAR // Powershift Road](../data/groupsets/trp-vistar-road.json)     |       2024 | Road           |          4 |
| [VISTAR // Powershift Gravel](../data/groupsets/trp-vistar-gravel.json) |       2024 | Gravel         |          4 |

These are sourced starter inventories. DH7/TR12 are the earlier drivetrain families, independently documented on Tektro Europe’s [DH7](https://tektro.eu/trp/featured_item/dh7/) and [TR12](https://tektro.eu/trp/featured_item/tr12/) manufacturer pages. Current [EVO 7](https://trpcycling.com/collections/evo-7), [EVO 12](https://trpcycling.com/collections/evo-12), [A12](https://trpcycling.com/pages/e-a-s-i-a12) and [VISTAR](https://trpcycling.com/pages/vistar-powershift) pages and their original manuals establish component identities and system membership. The road/gravel VISTAR groups share one control-pair record and one caliper record; their different rear derailleurs and crank geometry retain separate identities.

Standalone brake families are documented as brake products by TRP and are not treated as extra drivetrain groupsets. Tektro-branded ED/Gemini/Orion equipment remains separately branded rather than being imported as TRP hardware.

## Dates and source boundaries

The original technical manuals and manufacturer product specifications support component facts. Contemporary launch reporting supplies chronology where the manufacturer pages are undated:

- [4 September 2019 DH7 introduction](https://bikerumor.com/trp-dh7-drivetrain-debuts-with-gwin-approved-lock-down-lever-ratchet-clutch-more/).
- [19 May 2020 TR12 introduction and availability](https://bikerumor.com/shift-up-the-trail-with-new-trp-12-speed-derailleur-and-shifter-for-wide-range-cassettes/). The earlier 2019 prototype coverage is not used as TR12’s production introduction.
- [21 March 2023 EVO7/EVO12 introduction](https://bikerumor.com/trp-evo-mountain-bike-drivetrains-hit-the-trails/).
- [3 July 2024 road/gravel VISTAR unveiling](https://bikerumor.com/trp-x-classified-launch-vistar-wireless-1x16-drivetrain/) and [10 July 2024 TRP/Bosch electronic e-MTB introduction](https://bikerumor.com/bosch-trp-autoshift-app-updates/). Tektro Europe’s [public manufacturer media index](https://tektro.eu/wp-json/wp/v2/media?search=A12&per_page=100) independently dates the specifically named Easi-A12 product artwork to July 2024; unrelated older A12 brake-pad media is not range evidence.

An unveiling year does not assert immediate retail availability or make a later manual’s component list the original launch kit. The current store’s July 2026 import timestamps are not used as introduction years. Component weights below come from manufacturer specifications, not the launch reporting or customer reviews embedded on shop pages.

## Weight references

| Reference            | Weight | Basis                                                                                                   |
| -------------------- | -----: | ------------------------------------------------------------------------------------------------------- |
| DH7 rear derailleur  |  272 g | One complete named model, Tektro Europe specification                                                   |
| DH7 shifter          |  120 g | One right-hand seven-speed control                                                                      |
| TR12 rear derailleur |  282 g | One complete named model, Tektro Europe specification                                                   |
| TR12 shifter         |  120 g | One right-hand twelve-speed control                                                                     |
| RD-M9070             |  292 g | Current EVO7 derailleur reference, 26T maximum                                                          |
| EVO 7 shifter        |  139 g | One right-hand control                                                                                  |
| CS-M8070-7           |  240 g | Complete seven-sprocket 11–24T cassette                                                                 |
| RD-M9050-L           |  300 g | Current EVO12 52T-maximum reference                                                                     |
| EVO 12 shifter       |  125 g | One right-hand control                                                                                  |
| CS-M9050-12          |  372 g | Complete twelve-sprocket 10–52T cassette                                                                |
| EVO 12 chain         |  234 g | Manufacturer-listed 126-link product reference; connector inclusion unspecified                         |
| RD-C8000E            |  361 g | Road derailleur including battery; separate 344 g battery-excluded figure retained in the description   |
| RD-G8000E            |  378 g | Gravel derailleur including battery; separate 361 g battery-excluded figure retained in the description |

The EVO cassette installation manuals establish the actual **CS-M8070-7** and **CS-M9050-12** model codes; full tooth sequences and HG/MICRO SPLINE interfaces identify their different assemblies. Cassette lockring inclusion follows the existing contribution convention. The chain’s listed length is retained without scaling its weight or assuming a connector mass.

All five MTB control references use the existing genuine single right-hand 1× exception, including A12’s illustrated right-hand mounting reference. The VISTAR control record instead represents the manufacturer’s complete left/right pair.

Ten records retain unknown weights. EVO crank pages publish arm/assembly figures while selling chainrings separately; VISTAR’s 619.7 g / 632.9 g crank figures do not identify the weighed arm length and installed ring. Those figures do not qualify a complete crankset reference under the [weight guidelines](weights-guidelines.md). The two VISTAR crank records describe physically different road/gravel geometry, not gearing-only duplicates; their ring options stay in the existing options field.

The VISTAR shift/brake product’s **463 g per wheel** is a hydraulic-system reference, not a standalone shifter mass. It is neither doubled into a lever-pair weight nor copied into the standalone caliper. The control pair and caliper therefore retain unknown weights. RD-M9050-M and both A12 components also remain unweighed rather than borrowing other models’ figures.

## Model identities and derailleur limits

Original manufacturer manuals were downloaded and reviewed:

- [DH7/TR12 installation manual, distributed by Tektro Europe](https://tektro.eu/wp-content/uploads/TRP-Schaltung-DH7-TR12-IM_Bedienungsanleitung.pdf).
- [EVO7/EVO12 setup guide](https://cdn.shopify.com/s/files/1/0840/7783/8623/files/EVO7-and-EVO12-RD-SL-WEB.pdf?v=1705447579). The table on PDF page 2 explicitly gives **RD-M9070: 26T**, **RD-M9050-L: 52T** and **RD-M9050-M: 46T** maxima. L’s weight is not transferred to M.
- [E.A.S.I. A12 manual, 250618 edition](https://cdn.shopify.com/s/files/1/0840/7783/8623/files/E.A.S.I._A12_User_manual__250618_4afab047-dc88-4e0a-b2d1-f6dc7ce497bd.pdf?v=1771352597). Cover/page 6 identify **RD-M8000E / SW-M8000E**; PDF page 8 specifies the 52T maximum.
- [VISTAR user manual](https://cdn.shopify.com/s/files/1/0840/7783/8623/files/VISTARPOWERSHIFT_User_Manuel.pdf?v=1749144350). The cover establishes **RD-C8000E / RD-G8000E / HD-S8000E**, and the crank fitting tables identify **FC-C8000 / FC-G8000**. PDF page 30 explicitly lists **11–34T road** and **11–40T gravel** limits.

Where the reviewed manufacturer sources supply only a product-family designation, that genuine designation is retained in `model_number` and the component type distinguishes the parts. Unpublished numeric MPNs and internal colour-specific shop SKUs are not invented or substituted. RD-G8000E follows the manufacturer manual’s full code; the missing zero in the store’s gravel option label is documented in its weight description.

Every rear derailleur has the existing four limit fields, with unpublished capacities, minimum sprockets and maximum front differences explicitly null. A manufacturer page’s “Capacity: Max 34T” describes maximum cassette sprocket size, not total chain take-up. No capacity is calculated from cassette spread or a presumed 1× rule, and no Shimano SS/GS cage codes are assigned to TRP models.

## VISTAR and delivery

VISTAR has **twelve cassette sprockets** and one front chainring. Classified’s two-ratio rear hub provides the additional ratios; QuantumShift’s effective **16 road / 15 gravel** sequential steps are not sprocket counts. `rear_speeds: 12` and `front_speeds: 1` describe the physical derailleur/cassette reference, with system behaviour explained in the existing generation/reference fields. Classified-branded hub/cassette hardware remains distinct from TRP-branded component identities.

Manufacturer product specifications on `trpcycling.com` are linked as primary documents where available. The legacy and A12 records cite the reviewed Tektro Europe/official Shopify-hosted originals in their source lists and use explicit null primary-document fields; the existing host-validation rules are preserved. No manuals, shop HTML, product photographs or customer reviews are committed.

Catalogue validation and existing unit tests cover shape, references and weight configurations. Generated HTML/API/search/comparison/sitemap checks cover the new manufacturer and all seven ranges, shared identities, explicit unknowns and Git-derived modification dates. Website deployment remains manual.
