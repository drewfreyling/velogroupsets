# Earlier Campagnolo eleven-speed derailleurs — 12 December 2026

Three omitted mechanical rear derailleurs join the existing Super Record, Record and Chorus eleven-speed inventories. They use exactly the existing RD11-AT1 top-level and specification keys. No fields, schemas, existing records or application code change.

| Complete assembly                                       | Existing groupset     | Nominal weight | Cage                        | Total capacity | Largest / smallest sprocket | Front chainring difference |
| ------------------------------------------------------- | --------------------- | -------------: | --------------------------- | -------------: | --------------------------- | -------------------------: |
| [RD11-SR1](../data/components/campagnolo-rd11-sr1.json) | Super Record 11-speed |          155 g | Short, 55 mm pulley centres |            33T | 29T / 11T                   |                        16T |
| [RD11-RE1](../data/components/campagnolo-rd11-re1.json) | Record 11-speed       |          172 g | Short, 55 mm pulley centres |            33T | 29T / 11T                   |                        16T |
| [RD11-CH1](../data/components/campagnolo-rd11-ch1.json) | Chorus 11-speed       |          186 g | Short, 55 mm pulley centres |            33T | 29T / 11T                   |                        16T |

## Sources and model identity

The original **2012 Components Technical Manual**, English file **2012CampagnoloTechnicalManualEN.pdf**, is preserved in the [CampyBike 2012 archive](https://mail.prestacycle.co.uk/campybike/downloads/Campagnolo_2012.zip). PDF page **84 / printed 83** explicitly identifies **Chorus RD11-CH1** and **Record RD11-RE1**; PDF page **85 / printed 84** identifies **Super Record RD11-SR1**. These complete-assembly codes establish the actual manufacturer memberships, rather than inferring membership from compatibility or a model-code prefix.

The same manual's **PDF page 76 / printed 75, section 1.2**, supplies all four numerical limits for the eleven-speed short cage. The final column is labelled “Difference between max and min sprocket”; it describes the front chainring difference, with rear sprocket maximum and minimum listed separately. No value is calculated by subtracting capacities. The independent limits do not promise that every combination of their maxima works together.

The original [2013 manufacturer product catalogue](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2013_Campagnolo%20product%20catalogue.pdf), preserved by the distributor, gives the weight and 55 mm reference in each exact mechanical group row:

- **Super Record:** PDF page **127 / printed 202**, **155 g**; carbon upper/lower body, titanium hanger/pivot bolt and ceramic-bearing lower pulley.
- **Record:** PDF page **129 / printed 204**, **172 g**; forged aluminium upper/lower body, composite outer plate and ceramic-bushed pulleys.
- **Chorus:** PDF page **131 / printed 206**, **186 g**; forged aluminium upper body and composite outer plate.

The original **2012 English product catalogue**, **2012CampagnoloEN.pdf** in the same archive, agrees at **155 g** on PDF page **195 / printed 190**, **172 g** on **193 / 188**, and **186 g** on **191 / 186**. The newer reviewed 2013 figures are selected. Each description retains the nominal, lightest-available-specification qualification and the agreement with the older edition.

These are the earlier mechanical models, separate from the existing **RD15-SR1**, **RD15-RE1** and **RD15-CH1** assemblies and from EPS derailleurs. No weight, limit, identity or community reference is transferred from those records. A groupset inventory may contain documented models from multiple years; that does not claim simultaneous availability or identical launch equipment.

## Review boundaries and delivery

Assembly labels, the eleven-speed limits row and all three 2013 weight rows were visually reviewed. Archive members were retrieved separately and verified against ZIP size/CRC metadata. The original manufacturer publications are cited as sources; primary technical-document fields stay explicitly null, without approving another archive path as a primary document.

The separate review of 2007/2008 dealer material and the 2011/2013 manuals did not establish model-specific numerical limits for the six existing RD7 Mirage, Xenon, Race and Champ records. Their recommended combinations are not converted into independently asserted capacities, and no newer cage's limits are assigned to them.

A field audit requires the exact existing template keys and no modifications to older component records. Catalogue validation/tests, generated pages and canonical API/search data, desktop/mobile group filtering and comparisons, Git-derived dates/sitemap entries and the production read-only checks verify delivery. Deployment remains manual.
