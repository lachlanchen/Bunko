# Years in the Bunko library

**Year · oldest** and **Year · newest** use the date of a work or its source edition. **Recently added** continues to use the date a book joined Bunko. The year picker narrows the current search, category or downloads to a period or an individual year. **All years** clears just this filter. Sorting is saved on the device. The year filter lasts for the current visit to the library, including trips into a book and back.

## Dating a book

A catalog row can specify an integer `publicationYear` and an optional `approximateYear` boolean. BCE years are negative. Zero, fractions, strings and out-of-range values are ignored. A valid catalog value takes precedence over the offline table in [bookYears.json](../src/data/bookYears.json). The reader needs no metadata requests per book.

- **works** records a publication, completion, first performance or compilation year. Serialized works and collections may have several dates. The library gives one reference year for browsing.
- **approximate** marks an estimated date or historical period with **c.** in English. Dates of early texts are often disputed. See the [Chinese Text Project on dating compilations](https://ctext.org/faq/indexing-rationale).
- **editions** marks a dated source edition with **ed.** in English. This may be a translation, reprint, or the published edition of a set of lecture notes. It can differ substantially from when the original was written.

A book without a reliable date remains searchable under **Undated**, last in either chronological order. Keep uncertain entries there. Do not infer a work's age from its filename, the author's lifetime, a date in the narrative, a scan or ebook conversion timestamp, or a Bunko refresh.

## Sources and corrections

The baseline uses the [Bunko catalog](https://github.com/lachlanchen/bunko-books/blob/95d4b6b7a010aa2f86ce31d8cc766389930ae41b/reader-index.json) identifiers. For ids ending in `-pgNNN`, the number identifies the [Project Gutenberg](https://www.gutenberg.org/) source. Check the dated title page, imprint, copyright or transcription notice for edition entries. The modern LazyingArt guides and independent course notes refer to their 2026 editions. Reference points for older works include [Japan Search on the two early chronicles](https://jpsearch.go.jp/en/gallery/ndl-xxj8rzqBPk) and [the compilation of Zizhi Tongjian](https://english.visitbeijing.com.cn/article/47OMoIbfGnP).

The following cross-references identify [Open Library](https://openlibrary.org/dev/docs/api/search) work records consulted by title and author for additional dates. These are catalog dates and may vary from dates on later reprints.

| Gutenberg | Open Library |
| --- | --- |
| [#385](https://www.gutenberg.org/ebooks/385) | [OL485502W](https://openlibrary.org/works/OL485502W) |
| [#411](https://www.gutenberg.org/ebooks/411) | [OL247084W](https://openlibrary.org/works/OL247084W) |
| [#428](https://www.gutenberg.org/ebooks/428) | [OL464281W](https://openlibrary.org/works/OL464281W) |
| [#457](https://www.gutenberg.org/ebooks/457) | [OL29330W](https://openlibrary.org/works/OL29330W) |
| [#459](https://www.gutenberg.org/ebooks/459) | [OL69689W](https://openlibrary.org/works/OL69689W) |
| [#556](https://www.gutenberg.org/ebooks/556) | [OL20161W](https://openlibrary.org/works/OL20161W) |
| [#776](https://www.gutenberg.org/ebooks/776) | [OL15750189W](https://openlibrary.org/works/OL15750189W) |
| [#860](https://www.gutenberg.org/ebooks/860) | [OL461017W](https://openlibrary.org/works/OL461017W) |
| [#970](https://www.gutenberg.org/ebooks/970) | [OL254188W](https://openlibrary.org/works/OL254188W) |
| [#1077](https://www.gutenberg.org/ebooks/1077) | [OL4634859W](https://openlibrary.org/works/OL4634859W) |
| [#1168](https://www.gutenberg.org/ebooks/1168) | [OL380242W](https://openlibrary.org/works/OL380242W) |
| [#1222](https://www.gutenberg.org/ebooks/1222) | [OL4755162W](https://openlibrary.org/works/OL4755162W) |
| [#1285](https://www.gutenberg.org/ebooks/1285) | [OL4753534W](https://openlibrary.org/works/OL4753534W) |
| [#1316](https://www.gutenberg.org/ebooks/1316) | [OL42216759W](https://openlibrary.org/works/OL42216759W) |
| [#1861](https://www.gutenberg.org/ebooks/1861) | [OL651965W](https://openlibrary.org/works/OL651965W) |
| [#2008](https://www.gutenberg.org/ebooks/2008) | [OL219170W](https://openlibrary.org/works/OL219170W) |
| [#2033](https://www.gutenberg.org/ebooks/2033) | [OL734336W](https://openlibrary.org/works/OL734336W) |
| [#2630](https://www.gutenberg.org/ebooks/2630) | [OL1102904W](https://openlibrary.org/works/OL1102904W) |
| [#2645](https://www.gutenberg.org/ebooks/2645) | [OL16272W](https://openlibrary.org/works/OL16272W) |
| [#2764](https://www.gutenberg.org/ebooks/2764) | [OL17483W](https://openlibrary.org/works/OL17483W) |
| [#3117](https://www.gutenberg.org/ebooks/3117) | [OL1497666W](https://openlibrary.org/works/OL1497666W) |
| [#3157](https://www.gutenberg.org/ebooks/3157) | [OL4418899W](https://openlibrary.org/works/OL4418899W) |
| [#3305](https://www.gutenberg.org/ebooks/3305) | [OL7585735W](https://openlibrary.org/works/OL7585735W) |
| [#3372](https://www.gutenberg.org/ebooks/3372) | [OL45251864W](https://openlibrary.org/works/OL45251864W) |
| [#3798](https://www.gutenberg.org/ebooks/3798) | [OL246686W](https://openlibrary.org/works/OL246686W) |
| [#3827](https://www.gutenberg.org/ebooks/3827) | [OL242616W](https://openlibrary.org/works/OL242616W) |
| [#4337](https://www.gutenberg.org/ebooks/4337) | [OL7711724W](https://openlibrary.org/works/OL7711724W) |
| [#4525](https://www.gutenberg.org/ebooks/4525) | [OL3604271W](https://openlibrary.org/works/OL3604271W) |
| [#4710](https://www.gutenberg.org/ebooks/4710) | [OL154394W](https://openlibrary.org/works/OL154394W) |
| [#4754](https://www.gutenberg.org/ebooks/4754) | [OL1562057W](https://openlibrary.org/works/OL1562057W) |
| [#4962](https://www.gutenberg.org/ebooks/4962) | [OL1553710W](https://openlibrary.org/works/OL1553710W) |
| [#5624](https://www.gutenberg.org/ebooks/5624) | [OL198308W](https://openlibrary.org/works/OL198308W) |
| [#5676](https://www.gutenberg.org/ebooks/5676) | [OL45116348W](https://openlibrary.org/works/OL45116348W) |
| [#6107](https://www.gutenberg.org/ebooks/6107) | [OL13796272W](https://openlibrary.org/works/OL13796272W) |
| [#6158](https://www.gutenberg.org/ebooks/6158) | [OL7795041W](https://openlibrary.org/works/OL7795041W) |
| [#6268](https://www.gutenberg.org/ebooks/6268) | [OL1796761W](https://openlibrary.org/works/OL1796761W) |
| [#6269](https://www.gutenberg.org/ebooks/6269) | [OL1796761W](https://openlibrary.org/works/OL1796761W) |
| [#6270](https://www.gutenberg.org/ebooks/6270) | [OL1796761W](https://openlibrary.org/works/OL1796761W) |
| [#6312](https://www.gutenberg.org/ebooks/6312) | [OL62146W](https://openlibrary.org/works/OL62146W) |
| [#6597](https://www.gutenberg.org/ebooks/6597) | [OL6666577W](https://openlibrary.org/works/OL6666577W) |
| [#6882](https://www.gutenberg.org/ebooks/6882) | [OL1441627W](https://openlibrary.org/works/OL1441627W) |
| [#6956](https://www.gutenberg.org/ebooks/6956) | [OL239747W](https://openlibrary.org/works/OL239747W) |
| [#7016](https://www.gutenberg.org/ebooks/7016) | [OL27100942W](https://openlibrary.org/works/OL27100942W) |
| [#7110](https://www.gutenberg.org/ebooks/7110) | [OL5298799W](https://openlibrary.org/works/OL5298799W) |
| [#7115](https://www.gutenberg.org/ebooks/7115) | [OL104962W](https://openlibrary.org/works/OL104962W) |
| [#7168](https://www.gutenberg.org/ebooks/7168) | [OL3010303W](https://openlibrary.org/works/OL3010303W) |
| [#7257](https://www.gutenberg.org/ebooks/7257) | [OL2822793W](https://openlibrary.org/works/OL2822793W) |
| [#7262](https://www.gutenberg.org/ebooks/7262) | [OL16522888W](https://openlibrary.org/works/OL16522888W) |
| [#7274](https://www.gutenberg.org/ebooks/7274) | [OL1087187W](https://openlibrary.org/works/OL1087187W) |
| [#7429](https://www.gutenberg.org/ebooks/7429) | [OL2870596W](https://openlibrary.org/works/OL2870596W) |
| [#7448](https://www.gutenberg.org/ebooks/7448) | [OL38845W](https://openlibrary.org/works/OL38845W) |
| [#7784](https://www.gutenberg.org/ebooks/7784) | [OL2341945W](https://openlibrary.org/works/OL2341945W) |
| [#7930](https://www.gutenberg.org/ebooks/7930) | [OL5029609W](https://openlibrary.org/works/OL5029609W) |
| [#7952](https://www.gutenberg.org/ebooks/7952) | [OL10448475W](https://openlibrary.org/works/OL10448475W) |
| [#7982](https://www.gutenberg.org/ebooks/7982) | [OL879235W](https://openlibrary.org/works/OL879235W) |
| [#8436](https://www.gutenberg.org/ebooks/8436) | [OL1465819W](https://openlibrary.org/works/OL1465819W) |
| [#8534](https://www.gutenberg.org/ebooks/8534) | [OL19483316W](https://openlibrary.org/works/OL19483316W) |
| [#8566](https://www.gutenberg.org/ebooks/8566) | [OL2341013W](https://openlibrary.org/works/OL2341013W) |
| [#9492](https://www.gutenberg.org/ebooks/9492) | [OL21165494W](https://openlibrary.org/works/OL21165494W) |
| [#9944](https://www.gutenberg.org/ebooks/9944) | [OL4871963W](https://openlibrary.org/works/OL4871963W) |
| [#9985](https://www.gutenberg.org/ebooks/9985) | [OL235403W](https://openlibrary.org/works/OL235403W) |
| [#10679](https://www.gutenberg.org/ebooks/10679) | [OL2254120W](https://openlibrary.org/works/OL2254120W) |
| [#10740](https://www.gutenberg.org/ebooks/10740) | [OL43021W](https://openlibrary.org/works/OL43021W) |
| [#10846](https://www.gutenberg.org/ebooks/10846) | [OL1796429W](https://openlibrary.org/works/OL1796429W) |
| [#10899](https://www.gutenberg.org/ebooks/10899) | [OL43048120W](https://openlibrary.org/works/OL43048120W) |
| [#11095](https://www.gutenberg.org/ebooks/11095) | [OL5700733W](https://openlibrary.org/works/OL5700733W) |
| [#11536](https://www.gutenberg.org/ebooks/11536) | [OL1130058W](https://openlibrary.org/works/OL1130058W) |
| [#12586](https://www.gutenberg.org/ebooks/12586) | [OL3512222W](https://openlibrary.org/works/OL3512222W) |
| [#13138](https://www.gutenberg.org/ebooks/13138) | [OL6681694W](https://openlibrary.org/works/OL6681694W) |
| [#13229](https://www.gutenberg.org/ebooks/13229) | [OL7654429W](https://openlibrary.org/works/OL7654429W) |
| [#13460](https://www.gutenberg.org/ebooks/13460) | [OL6346243W](https://openlibrary.org/works/OL6346243W) |
| [#14252](https://www.gutenberg.org/ebooks/14252) | [OL1148242W](https://openlibrary.org/works/OL1148242W) |
| [#16076](https://www.gutenberg.org/ebooks/16076) | [OL209536W](https://openlibrary.org/works/OL209536W) |
| [#18087](https://www.gutenberg.org/ebooks/18087) | [OL1128554W](https://openlibrary.org/works/OL1128554W) |
| [#19701](https://www.gutenberg.org/ebooks/19701) | [OL41205531W](https://openlibrary.org/works/OL41205531W) |
| [#20195](https://www.gutenberg.org/ebooks/20195) | [OL7593472W](https://openlibrary.org/works/OL7593472W) |
| [#29231](https://www.gutenberg.org/ebooks/29231) | [OL906666W](https://openlibrary.org/works/OL906666W) |
| [#31889](https://www.gutenberg.org/ebooks/31889) | [OL13797559W](https://openlibrary.org/works/OL13797559W) |
| [#38921](https://www.gutenberg.org/ebooks/38921) | [OL2296447W](https://openlibrary.org/works/OL2296447W) |
| [#41478](https://www.gutenberg.org/ebooks/41478) | [OL3875644W](https://openlibrary.org/works/OL3875644W) |
| [#42278](https://www.gutenberg.org/ebooks/42278) | [OL7877638W](https://openlibrary.org/works/OL7877638W) |
| [#51700](https://www.gutenberg.org/ebooks/51700) | [OL16491016W](https://openlibrary.org/works/OL16491016W) |
| [#61900](https://www.gutenberg.org/ebooks/61900) | [OL3026560W](https://openlibrary.org/works/OL3026560W) |
