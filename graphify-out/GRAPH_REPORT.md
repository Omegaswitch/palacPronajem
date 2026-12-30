# Graph Report - palace-try  (2026-12-30)

## Corpus Check
- 17 files · ~17,513 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .woff2 16, (none) 1, .ico 1)

## Summary
- 93 nodes · 174 edges · 14 communities (10 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9fb76ccc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- check.py
- photo
- vercel.json
- build.py
- layout
- render_home
- capacity_table
- page
- serve
- velkoprevorskypalac.eu
- CLAUDE.md
- make_og.py

## God Nodes (most connected - your core abstractions)
1. `layout()` - 12 edges
2. `url_of()` - 11 edges
3. `build()` - 11 edges
4. `title_of()` - 10 edges
5. `page()` - 10 edges
6. `render_home()` - 10 edges
7. `photo()` - 7 edges
8. `room_list()` - 7 edges
9. `capacity_table()` - 7 edges
10. `render_room()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `build()` --calls--> `url_of()`  [EXTRACTED]
  build.py → build.py  _Bridges community 4 → community 3_
- `capacity_table()` --calls--> `url_of()`  [EXTRACTED]
  build.py → build.py  _Bridges community 4 → community 6_
- `crumbs_html()` --calls--> `url_of()`  [EXTRACTED]
  build.py → build.py  _Bridges community 4 → community 7_
- `render_contact()` --calls--> `url_of()`  [EXTRACTED]
  build.py → build.py  _Bridges community 4 → community 5_
- `capacity_table()` --calls--> `title_of()`  [EXTRACTED]
  build.py → build.py  _Bridges community 7 → community 6_

## Import Cycles
- None detected.

## Communities (14 total, 4 thin omitted)

### Community 0 - "check.py"
Cohesion: 0.15
Nodes (5): plain(), main(), Page, redirect_sources(), resolves()

### Community 1 - "photo"
Cohesion: 0.22
Nodes (6): fill(), gallery(), image_size(), photo(), render_downloads(), room_list()

### Community 2 - "vercel.json"
Cohesion: 0.20
Nodes (9): buildCommand, cleanUrls, framework, headers, installCommand, outputDirectory, redirects, $schema (+1 more)

### Community 3 - "build.py"
Cohesion: 0.26
Nodes (6): build(), cover(), render_404(), render_history(), render_room(), write()

### Community 4 - "layout"
Cohesion: 0.47
Nodes (5): lang_switch(), layout(), lockup(), nav_html(), url_of()

### Community 5 - "render_home"
Cohesion: 0.60
Nodes (5): contact_card(), mailto(), render_contact(), render_home(), tel()

### Community 6 - "capacity_table"
Cohesion: 0.67
Nodes (3): capacity_table(), num(), render_spaces()

### Community 7 - "page"
Cohesion: 0.83
Nodes (4): crumbs_html(), page(), side_nav(), title_of()

### Community 8 - "serve"
Cohesion: 0.67
Nodes (4): serve(), do_GET(), end_headers(), guess_type()

### Community 9 - "velkoprevorskypalac.eu"
Cohesion: 0.50
Nodes (3): Content, Hosting, velkoprevorskypalac.eu

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `serve()` connect `serve` to `build.py`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._