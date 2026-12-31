# Campagnolo chain and Avanti follow-up — 12 December 2026

Three omitted ten-speed chains add six documented memberships to existing groupsets, bringing chain coverage to **41 records**. One existing Avanti front-derailleur capacity is filled. All records use existing fields and schemas; earlier identities, memberships, primary documents and positive weights are preserved.

| Complete chain code                                   | Publisher's nominal example | Weight-reference links | Documented groupsets                             |
| ----------------------------------------------------- | --------------------------: | ---------------------: | ------------------------------------------------ |
| [CN6-REX](../data/components/campagnolo-cn6-rex.json) |                       242 g |                    108 | Record 10-speed                                  |
| [CN6-CHX](../data/components/campagnolo-cn6-chx.json) |                       255 g |                    108 | Chorus 10-speed; Centaur 10-speed                |
| [CN6-VL](../data/components/campagnolo-cn6-vl.json)   |                       258 g |                    108 | Veloce 10-speed; Mirage 10-speed; Xenon 10-speed |

## Exact model codes and published weight examples

The original **2008CampagnoloTradeCatalogue.pdf**, preserved in the [CampyBike 2008 archive](https://mail.prestacycle.co.uk/campybike/downloads/Campagnolo_2008.zip), supplies explicit rounded examples in its manufacturer footnotes:

- **PDF spread 10 / printed pp. 18–19:** Record Ultra Narrow ten-speed chain, **“2,24 × 108 links = 242 g”**.
- **Spread 14 / printed pp. 26–27:** Chorus Ultra Narrow ten-speed chain, **“2,36 × 108 links = 255 g”**. **Spread 17 / printed pp. 32–33** separately lists the Chorus chain in the Centaur inventory and repeats its example.
- **Spread 21 / printed pp. 40–41:** Veloce Ultra Narrow ten-speed chain, **“2,39 × 108 links = 258 g”**. **Spread 24 / printed pp. 46–47** lists this chain in Mirage; **spread 27 / printed pp. 52–53** lists it in Xenon. Both repeat its example.

These are quoted publisher examples, not calculations performed by this project or contributor measurements. The rows separately describe offered **114-link** chains. That supply length is not substituted for the explicit **108-link weight reference**, and no per-link rate is scaled to a new total. All three are 5.9 mm, Ni-PTFE-finished ten-speed references. The manufacturer requires HD-Link for Ultra Narrow chain, but connector inclusion in these nominal examples is unspecified.

The same archive's original **2008SuggestedPricesGroupIT.pdf**, a manufacturer component list effective **1 June 2007**, establishes exact complete codes independently of the weight tables:

| Code    | Checked PDF pages                                  |
| ------- | -------------------------------------------------- |
| CN6-REX | 1: `catena RECORD Ultra Narrow 10s`                |
| CN6-CHX | 3: Chorus; 4: the same exact chain code in Centaur |
| CN6-VL  | 5: Veloce; 6: Veloce Infinite and Mirage; 7: Xenon |

The Veloce Infinite listing does not create another groupset or duplicate chain identity. These six memberships are explicit manufacturer inventory entries, not inferred from compatibility. Later **CN11-RE1**, **CN9-CH1** and **CN11-VLX** remain distinct canonical records; similar names or masses do not establish identical models or speed ratings.

Both archive members were retrieved separately and checked against ZIP size/CRC metadata. Numerical examples and complete-chain code rows were visually reviewed. Primary technical-document fields stay explicitly null; the original publications remain in the source lists without approving an additional archive as a primary document.

## Existing Avanti front capacity

[FDI01SAV](../data/components/campagnolo-fdi01sav.json) gains **15T** in its existing `maximum_front_difference_teeth` field. The **1997CampagnoloCatalogue.pdf**, PDF spread **32**, rotated right-hand **Technical Specifications — Groups** chart, explicitly gives **15T total capacity** for the Avanti double front derailleur. Its separate triple section is not used. The [1997 parts plate, page 36](https://www.disraeligears.co.uk/site/campagnolo_spare_parts_catalogue_-_1997_page_36.html), already establishes the current braze-on assembly's identity and Avanti membership.

The original catalogue is preserved in the [CampyBike 1994–1999 archive](https://mail.prestacycle.co.uk/campybike/downloads/Campagnolo_1994_1999s.zip); this review uses the previously retrieved copy and retains its earlier retrieval date. The exact recorded identifier remains **FDI01SAV**. A separate technical table prints **FDI11SAV** beside a 100 g figure; equivalence between those identifiers is unresolved, so that weight is not transferred. The current weight stays null, and the existing mount and front-speed fields are unchanged.

## Validation and scope

The field audit requires the exact existing chain template keys, with only `rear_speeds` and `link_count` in new chain specifications. The Avanti audit permits only one null specification fill and one appended citation. All other existing catalogue records, schemas and application code remain unchanged.

Catalogue validation/tests, generated API/search data, desktop/mobile group filters and comparisons, Git-derived dates/sitemap entries and production read-only checks verify delivery. Deployment remains manual.
