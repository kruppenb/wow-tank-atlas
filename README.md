# Tank Atlas

Tank Atlas covers the 16 dungeons on the WoW Forever Alliance leveling route and the optional Ruins of Lordaeron run. Each has a one-page cheat sheet and a room walkthrough for an at-level five-player group. [Open the live Tank Atlas](https://kruppenb.github.io/wow-tank-atlas/)

## Open locally

Open [the guide](docs/index.html) in a browser. Keep the contents of the `docs` directory together. All route data, artwork and fonts are local. Source links open online.

To serve the same site on your computer, run this from the project directory and open [the local site](http://localhost:8000/).

```console
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## Host on GitHub Pages

This repository publishes `main` → `/docs`. Changes pushed to that folder update the live guide. To host a fork, open **Settings → Pages**, choose **Deploy from a branch**, and select the same branch and folder. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Use during a run

Pick a dungeon by target level. On its **Quick sheet**, select a stage’s room range to start that stretch, or a boss’s room number to jump straight to its fight. **Enlarge** opens the dungeon overview and its lettered landmarks. Multi-floor dungeons have a floor selector.

**Room walkthrough** puts the diagram, tank calls and brief boss cue together. Select a call to highlight its location. **Next room** follows the main route. Optional rooms are available through the room selector and the detour links. Switching to **Quick sheet** and back resumes your place in that dungeon.

**Print sheet** gives the current dungeon overview. **Print with maps** adds a page for each room, including optional wings. **Print all 17 sheets** prints one overview per dungeon.

Numbered markers in the expanded guides locate pull, skip and movement calls. Historical NPC dots are available where the snapshot and floor elevation could be matched. Patrols, events and pack positions can vary in play. Each sheet lists its sources under **Route notes & sources**. Game map art © Blizzard Entertainment. [ForeverDungeons historical data](https://www.foreverdungeons.com/dungeons/) · [Forever Dungeon Routes geometry](https://github.com/Checkov23/ForeverDungeonRoutes) · [MIT license](docs/assets/routes-license.txt)
