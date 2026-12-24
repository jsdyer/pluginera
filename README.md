# Plugin Era

[Compare Flash and HTML5](https://coolcode.ca/pluginera/#a=Flash&b=HTML5&year=2018&library=arcade) · [Download the counts](web/data/catalogue.json) · [Flashpoint Archive](https://flashpointarchive.org/)

<!-- coolcode:guide -->
Step back from 2018 to 2017 to see Flash and HTML5 switch places in the arcade library. Try Newgrounds and Kongregate next, then switch the archive edition to see how older release years change as records are added or corrected.
<!-- /coolcode:guide -->

## What the chart counts

Flashpoint preserves games, interactive software and animations. The chart counts one database entry per ID. A title can have several entries, ports or versions. Some ports inherit the original work’s release year, which may predate the recorded platform. These counts measure the contents of the archive. They cannot establish market share, play counts, launch dates for a technology or a complete census of the web.

The December 2026 edition has 149 primary platform labels after case normalization. It lists 1,531 Flash and 1,375 HTML5 arcade entries for 2017, then 1,091 Flash and 1,573 HTML5 for 2018. The 2018 comparison uses all 2,676 arcade records dated that year as the denominator. The March 2024 edition contained 997 Flash and 1,337 HTML5 arcade records for that same year.

The year slider, arrows, chart, peak buttons and comparison presets all update the same view. Select a publisher under the platform comparison to narrow the records. Switch to comparing publishers to narrow them by platform. Choosing the other side’s label swaps the pair. The CSV download covers the chosen pair, including unknown years and totals. All filters run in the browser. A shared URL contains only public filter choices.

## Sources and limits

The dates below are the source server’s file modification dates in UTC. Both SQLite files were retrieved December 24, 2026 from the [official download server](https://download.flashpointarchive.org/) and the [versioned database directory](https://download.flashpointarchive.org/archive/databases/). The site offers manual historical editions. No scheduled collector or API key is required.

| Edition | Arcade | Theatre | Total |
| --- | ---: | ---: | ---: |
| [March 20, 2024](https://download.flashpointarchive.org/flashpoint.sqlite) | 169,962 | 30,370 | 200,332 |
| [December 20, 2026](https://download.flashpointarchive.org/archive/databases/14.0.3/flashpoint.sqlite) | 187,459 | 34,226 | 221,685 |

- Each record contributes to one library and one primary platform. Arcade includes interactive works. Theatre includes animations. Differences between snapshots can also follow changes to labels, dates and removals.
- The importer reads the first four digits of year, year-month and year-month-day fields within 1900 through the edition year. It records other values as unknown. Two nonempty fields in the 2024 snapshot failed this check. The 2026 arcade snapshot includes 95,520 records without usable dates. Year charts exclude these records and every total includes them.
- Publisher names match whole labels exactly. The latest comparison includes 88 individually selected labels. Multi-party credits stay together. Empty fields are grouped as “Uncredited” and all other labels as “Other publisher labels”. This does not count each site that hosted a copy.
- Each series’ share divides by all dated entries with the same year, library and filter, including other series. A lead change compares successive years with unequal counts, skipping ties. Peak ties use the earliest year.
- JSON rows are sparse and use the column list in the file. The first three columns are zero-based indices into the libraries, edition platforms and edition publishers. Year zero means unknown. Example entries include the year, reviewed title, platform, publisher bucket, Flashpoint ID and library.
- Example links lead to [Flashpoint’s live metadata](https://flashpointarchive.org/search) and may change independently. No executable files, graphics, launch instructions, descriptions or archived games are included.

## Expand or customize

Edit [config/edition.json](config/edition.json) to change exact publisher labels, example titles and IDs, or preset comparisons. The first preset supplies the initial year. An example must match the ID and title of a dated record in at least one edition. New platform labels and years are derived from the source.

To add an edition, review an official SQLite download, keep earlier editions in the configuration, then append a new snapshot with a distinct source date, source URL, local filename, reviewed SHA-256 digest and exact counts by library. Keep the raw files in a separate local cache. The root download can change in place, so retain the matching source copies. The importer verifies every configured digest and checks source counts, ID uniqueness, platform names and example records before replacing the published JSON. The two original input files together require roughly 900 MB of space.

Use Python 3.12 or later and Node 24. The first command obtains missing database files. Omit that command to test or build the committed snapshot offline.

```sh
python3 scripts/import_flashpoint.py /tmp/plugin-era-sources --fetch
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 -m pip install -r tests/browser-requirements.txt
python3 -m playwright install chromium
python3 tests/browser_smoke.py
python3 -m http.server 8000 --directory dist
```

Review the changed totals, direct links, unknown-year counts and mobile chart. Publish the reviewed source, configuration, tests, guide and generated data on main, leaving raw SQLite files and dist out of the commit. Confirm the Pages build succeeds, then check the public illustration, guide, catalogue note and dataset link on CoolCode.
