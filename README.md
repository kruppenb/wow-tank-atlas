# Tank Atlas

Tank Atlas covers the 16 dungeons on the WoW Forever Alliance leveling route and the optional Ruins of Lordaeron and Blackfathom Deeps runs. Each has a one-page cheat sheet and a room walkthrough for an at-level five-player group. [Open the live Tank Atlas](https://kruppenb.github.io/wow-tank-atlas/)

## Open locally

On Windows, double-click [Open Forever Companion.bat](Open%20Forever%20Companion.bat) to open your [Friends tracker](http://127.0.0.1:8765/#friends). It follows characters through the public Armory, even on a computer without WoW. With the addon installed, the same launcher also connects your inventory and other saved character data. [Dashboard setup](ForeverCompanion/README.md#run-the-dashboard-in-docker)

Open [the guide](docs/index.html) in a browser. Keep the contents of the `docs` directory together. All route data, artwork and fonts are local. Source links open online.

To serve the same site on your computer, run this from the project directory and open [the local site](http://localhost:8000/).

```console
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## Host on GitHub Pages

This repository publishes `main` → `/docs`. Changes pushed to that folder update the live guide. To host a fork, open **Settings → Pages**, choose **Deploy from a branch**, and select the same branch and folder. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Use during a run

Pick a dungeon by target level. Its **Quick sheet** opens with a full floor map and lettered landmarks. Multi-floor dungeons have a floor selector. Select a stage’s room range to start that stretch, or a boss’s room number to jump straight to its fight.

Open **Loot** to scan notable drops by boss and see the classes and specs they suit. Hover, focus, or tap an item for its slot, level, stats, effects, and item record. These fit labels are quick guidance for an at-level group, not a replacement for comparing your current gear.

**Next room** advances to the next movement instruction or boss cue with the map fitted to the screen. Choose **Room map** for individual pulls or **Full floor** to follow that room’s highlighted path across the dungeon floor. Select a tank call to highlight it. The room selector and detour links include optional wings. **Quick sheet** returns to the overview.

**Dark mode** starts with your device preference. The header toggle saves your choice for later visits in the same browser.

**Print sheet** gives the current dungeon overview. **Print with maps** adds a page for each room, including optional wings. **Print all 18 sheets** prints one overview per dungeon.

Numbered markers in the expanded guides locate pull, skip and movement calls. Historical NPC dots are available where the snapshot and floor elevation could be matched. Patrols, events and pack positions can vary in play. Each sheet lists its sources under **Route notes & sources**. Game map art © Blizzard Entertainment. [ForeverDungeons historical data](https://www.foreverdungeons.com/dungeons/) · [Forever Dungeon Routes geometry](https://github.com/Checkov23/ForeverDungeonRoutes) · [MIT license](docs/assets/routes-license.txt)

Item icon art © Blizzard Entertainment, retrieved from [Wowhead’s icon service](https://wow.zamimg.com/images/wow/icons/medium/inv_misc_questionmark.jpg) and stored locally for offline use.
