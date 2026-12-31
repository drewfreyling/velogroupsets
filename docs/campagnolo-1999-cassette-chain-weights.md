# Campagnolo 1999 cassette and chain weights

Reviewed on **21 December 2026** against the original _Technology and Emotion_ manufacturer catalogue. Ten new weighted model records fill omitted cassette and chain inventories across Record, Chorus, Athena, Veloce, Mirage and Avanti. Existing records, positive weights, schemas and fields are preserved.

## Cassettes

| Model                                                     | Weight | Weighed configuration                                                | Group table       |
| --------------------------------------------------------- | -----: | -------------------------------------------------------------------- | ----------------- |
| [CS-29RE](../data/components/campagnolo-cs-29re.json)     |  182 g | Nine-speed, 12–21T; includes oversize lockring per asterisk footnote | Record            |
| [CS-29RETI](../data/components/campagnolo-cs-29reti.json) |  132 g | Nine-speed, 12–21T; includes oversize lockring per asterisk footnote | Record and Chorus |
| [CS-09CH](../data/components/campagnolo-cs-09ch.json)     |  197 g | Nine-speed, 12–21T; source explicitly excludes lockring              | Chorus            |
| [CS-09AT](../data/components/campagnolo-cs-09at.json)     |  197 g | Nine-speed, 12–21T                                                   | Athena            |
| [CS-09VL](../data/components/campagnolo-cs-09vl.json)     |  225 g | Nine-speed, 12–23T                                                   | Veloce            |
| [CS-09MI](../data/components/campagnolo-cs-09mi.json)     |  237 g | Nine-speed, 12–23T                                                   | Mirage            |
| [CS-08SP](../data/components/campagnolo-cs-08sp.json)     |  237 g | Eight-speed, 12–23T                                                  | Avanti            |

The original manufacturer [Record/Chorus tables, PDF spread 30](https://www.bikecatalogs.com/download/2350#page=30), select **12–21T** in their weight-reference footnote. The [Athena table, spread 31](https://www.bikecatalogs.com/download/2350#page=31), also selects **12–21T**; the Veloce table on the same spread selects **12–23T**. The [Mirage/Avanti tables, spread 32](https://www.bikecatalogs.com/download/2350#page=32), each select **12–23T**. Other listed ranges are availability options, not the configuration assigned to these weights. Tooth sequences are not inferred from endpoints.

Record **CS-29RE 182 g** and **CS-29RETI 132 g** carry the asterisk for **“Including ‘oversize’ lockring”**. The nominal weight footnote specifies the weighed assembly even though the descriptive rows call the sprocket sets “Without lockring”. Both statements are retained in the records, with no hardware deduction or addition. Chorus's CS-29RETI row agrees and uses the same asterisk weight footnote. Its shared identity is not duplicated.

Chorus **CS-09CH 197 g** carries only the nominal-range marker; its row explicitly says **“Without lockring”** and has no lockring-inclusion asterisk. That exclusion is retained; the neighbouring titanium model's lockring footnote is not applied to it. Other cassette rows follow the [guidelines' assumed lockring inclusion](weights-guidelines.md#cassettes), without inventing a manufacturer inclusion statement.

The older **CS-09RE**, **CS-09RETI** and **CS-008TI** retain their existing null weights and configurations. Similar model codes do not establish that the 1999 figures belong to those earlier assemblies.

## Chains

| Model                                                 | Weight | Weighed configuration  | Explicit catalogue memberships       |
| ----------------------------------------------------- | -----: | ---------------------- | ------------------------------------ |
| [CN-19RE](../data/components/campagnolo-cn-19re.json) |  300 g | Nine-speed, 114 links  | Record, Chorus and Athena nine-speed |
| [CN-09VL](../data/components/campagnolo-cn-09vl.json) |  300 g | Nine-speed, 114 links  | Veloce and Mirage nine-speed         |
| [CN-11AV](../data/components/campagnolo-cn-11av.json) |  330 g | Eight-speed, 114 links | Avanti eight-speed                   |

Each exact chain row gives both its weight and **114-link** reference. These are directly published totals; no per-link multiplication, length scaling or connector estimate is used. Joining-pin/connector inclusion in the weight remains unspecified. The nine-speed chains' stated eight-speed compatibility does not establish membership in every eight-speed groupset. Shared identities follow the explicit group rows on spreads 30–32. Athena lists **CN-19RE**, rather than Veloce's CN-09VL.

## Sources and verification

The reviewed original product spreads establish model identities, weights, reference configurations and memberships. A matching approved primary technical-document URL has not been established in this pass, so the new records use explicit `technical_document: null`, as permitted for sourced components. Supporting manufacturer catalogue citations remain available; no archive allowlist, schema or validation exception is added.

Baseline audits preserve every existing catalogue data file byte for byte and reject field names absent from the current schema/data. Catalogue validation and unit tests, documentation checks and generated API/search/component/groupset/sitemap audits cover the ten additions, their shared memberships, range/link-count references and Git-derived dates. Existing browser functionality tests are unchanged.
