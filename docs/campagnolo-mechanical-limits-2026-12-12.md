# Campagnolo mechanical derailleur limits — 12 December 2026

This review fills **22 existing null specification values across six components**. Every record and specification key is preserved. No fields, models, schemas, weights, groupset memberships or primary technical-document links change; previous citations remain intact.

| Existing assembly                                           | Reference cage | Total capacity | Largest sprocket | Smallest sprocket | Front chainring difference |
| ----------------------------------------------------------- | -------------- | -------------: | ---------------: | ----------------: | -------------------------: |
| [RD15-SR1](../data/components/campagnolo-rd15-sr1.json)     | Short          |            34T |              29T |               11T |                        16T |
| [RD15-RE1](../data/components/campagnolo-rd15-re1.json)     | Short          |            34T |              29T |               11T |                        16T |
| [RD15-CH1](../data/components/campagnolo-rd15-ch1.json)     | Short          |            34T |              29T |               11T |                        16T |
| [RD17-POB1S](../data/components/campagnolo-rd17-pob1s.json) | Short          |            34T |              29T |               11T |                        16T |
| [RD17-POB1M](../data/components/campagnolo-rd17-pob1m.json) | Medium         |            37T |              32T |               11T |                        16T |
| [RD18-CEB1M](../data/components/campagnolo-rd18-ceb1m.json) | Medium         |            37T |              32T |               11T |                        16T |

The Potenza medium and Centaur records already had their 32T maximum. Only their other three limits are filled. The other four records receive all four limits. The first three records do not receive a new cage field: the reference cage is explained by the source and this review, preserving their existing field sets.

## Original manufacturer publications

The original [mechanical rear-derailleur technical manual, Rev. 01 / February 2015, PDF page 1](https://web.archive.org/web/20150424052534/http://campagnolo.com/media/files/035_260_Technical%20manual%20-%20Mechanical%20units%20rear%20derailleur%20-%20Campagnolo_Rev01_02_15.pdf#page=1) explicitly covers the current Super Record, Record and Chorus generation. Its short-cage row prints **34 / 29 / 11 / 16T**. The existing [2017 manufacturer assembly-code tables](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%202017%20-%20Part%20D.pdf) identify **RD15-SR1** on PDF page 2, **RD15-RE1** on page 7 and **RD15-CH1** on page 12. These establish the exact assemblies rather than transferring limits from a similarly named older model.

The original [technical manual, Rev. 03 / July 2017, PDF page 1](https://web.archive.org/web/20211001021515/https://www.campagnolo.com/media/files/035_260_Technical%20manual%20-%20Mechanical%20units%20rear%20derailleur%20-%20Campagnolo_Rev03_07_17.pdf#page=1) labels Super Record/Record/Chorus **since 2015**, Potenza **since 2017**, and Centaur **since 2018**. Its short-cage row repeats **34 / 29 / 11 / 16T**, expressly excluding Centaur. Its medium-cage row prints **37 / 32 / 11 / 16T**. Page 17 of the existing 2017 parts-code table separately identifies Potenza's short **RD17-POB1S** and medium **RD17-POB1M** assemblies. Centaur's existing manufacturer reference identifies its medium-cage configuration.

Both numerical tables were visually reviewed: text extraction omits most table values because of the original PDF font encoding. The revision dates printed inside the publications identify the editions; archive capture dates are not publication dates. Copies came from the original manufacturer's archived URLs, without using retailer specifications or distributor-authored translations. Current manufacturer PDF downloads returned HTTP 503 during this review. These supplementary source citations do not change the approved primary-document archive rules.

## Generation and compatibility boundaries

The earlier **RD11-SR1 / RD11-RE1 / RD11-CH1** retain their separately documented **33T** capacity. The newer RD15 generation's **34T** is a printed value, not arithmetic or a correction to the RD11 references. EPS assemblies, older ten-speed derailleurs and later medium-cage revisions do not inherit these limits.

The table's front-chainring-difference column is distinct from total capacity and rear sprocket limits. Independent maximum values do not promise that every combination of their maxima works together. No compatibility recommendations are converted into calculated capacities.

Validation checks unchanged field sets and weights, preserved existing values/citations, catalogue/schema rules, generated API/search/page output, comparisons on desktop/mobile, Git-derived dates/sitemap entries and the production read-only build. Deployment remains manual.
