# Shimano 105 5500 chain, cassette and headset

Reviewed on **25 December 2026** following the manufacturer's [105 history gallery, image 4](https://www.shimano.com/en/100th/history/products/result.html?id=30#gallery-4). The gallery caption identifies **1998 SHIMANO 105 5500 Series** and the photograph includes a cassette, chain and headset. Its caption is loaded from [Shimano's product-history data](https://www.shimano.com/en/100th/history/products/products.csv), record 30, gallery 4. The groupset's existing **1998** start year remains unchanged.

| Component | Model                                                  | Catalogue change                                                      | Manufacturer weight reference                                     |
| --------- | ------------------------------------------------------ | --------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Cassette  | [CS-HG70-9](../data/components/shimano-cs-hg70-9.json) | Already in the 5500 inventory; adds an official dealer-table citation | Existing **236 g**, nine-speed **12–23T** reference preserved     |
| Chain     | [CN-HG72](../data/components/shimano-cn-hg72.json)     | Adds the missing model                                                | **304 g at 116 links**, nine-speed                                |
| Headset   | [HP-5500](../data/components/shimano-hp-5500.json)     | Adds the missing model                                                | **109 g**, threaded **1 inch × 24 TPI**, **37.6 mm** stack height |

## Model identification and membership

The photograph establishes the component categories, while exact model numbers and weights come from the **2001 Trade Sales Support Manual**, a separate publication from the 2001 STI service manual:

- [PDF p. 150 / printed p. 148](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2001_Trade_Sales_Support_Manual.pdf#page=150) explicitly lists **CS-HG70-9** and **CN-HG72** in the 105 5500-series lineup.
- [PDF p. 166 / printed p. 164](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2001_Trade_Sales_Support_Manual.pdf#page=166) has a separate **SHIMANO 105** specification column naming **CS-HG70-9**, **CN-HG72** and **HP-5500**, with the weight/configuration references above. The rendered model headings and rows were reviewed directly.

Membership is supported by that named lineup and group column, rather than inferred from nine-speed compatibility or resemblance in the photograph. The manual's road component table is also the manufacturer's technical-document reference for both newly added models.

## Weight and model boundaries

CN-HG72's **116-link** reference is retained exactly. It is not scaled to the more common 114-link reference used by other catalogue chains. The table does not specify joining-pin inclusion, so no pin weight is added, subtracted or assumed. CN-HG72 remains distinct from CN-HG73 and CN-HG53.

HP-5500's table marks **sealed cartridge bearings absent**. Its anodized aluminum locknut/cups, chrome-plated steel upper cone and steel lower cone are recorded with the published thread and stack height. No unprinted race diameters, race standard or lower-cone finish are inferred. The later [HP-5501](../data/components/shimano-hp-5501.json), its cartridge-bearing construction, **106 g** reference and existing 5600 membership remain unchanged.

The 5500 inventory increases from **23 to 25 component records**. Existing component facts, weights, identities and memberships are preserved; only the existing cassette and groupset receive appended citations. The related 105 guide's inventory counts are refreshed from the curated records. No schema fields, types, application code or browser data assertions are added.

Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. Generated checks cover the three requested categories in the groupset, new HTML/API/search records, exact weight references, comparison identities, source links and Git-derived UTC sitemap dates. Website deployment remains manual.
