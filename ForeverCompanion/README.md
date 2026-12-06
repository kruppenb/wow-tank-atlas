# Forever Companion 0.1.0 — client-test beta

A personal, read-only WoW: Forever addon and local dashboard, targeting English-language US Normal Alliance (`us-2-111`), and a feral druid leveling with Herbalism and Alchemy. It contains no fake market data, automation, game-memory access, injected code, account login, uploads, or paid services. Source is included. Not affiliated with Blizzard.

## Run the dashboard in Docker

With Docker Desktop installed, double-click **Open Forever Companion.bat** at the repository root to start the service and open [Friends](http://127.0.0.1:8765/#friends). Character tracking uses Blizzard’s public Armory and works without WoW or the addon on this computer. When the launcher finds both the installed addon and the game’s account saves, it also connects inventory, crafting and gear. Set `WOW_ROOT` for a custom game location.

From the repository root, use `docker compose up -d --build --wait dashboard` to run just the Armory tracker. To include the installed addon, use `docker compose -f compose.yaml -f compose.addon.yaml up -d --build --wait dashboard`. Both modes reuse the roster and its history in `%LOCALAPPDATA%\ForeverCompanion\friends.sqlite3`. Set `COMPANION_DATA_PATH` to use another data directory. In Docker Desktop, the service is under **Containers → forever-companion → dashboard**.

## Standalone install (Windows)

With Python 3.10+ installed, double-click `START-WINDOWS.bat` in the extracted folder. Leave the window running for hourly Armory checks. The launcher uses an existing roster beside the script if present, otherwise it uses `%LOCALAPPDATA%\ForeverCompanion`. Set `FOREVER_DATA_DIR` to choose a specific data directory. Stop any Docker dashboard on port 8765 before starting the standalone version.

For inventory, crafting and gear, exit WoW and run the following from the extracted folder, substituting your game path. You can omit `--wow` for a default game installation.

```powershell
py -3 sync.py install --wow "D:\World of Warcraft\_forever_"
py -3 sync.py serve --wow "D:\World of Warcraft\_forever_"
```

Enable Forever Companion in the character-select AddOns list, then open Skills and each crafting profession once with filters cleared. Use `/fc` to view the addon and `/reload` to save a snapshot for the dashboard. While the dashboard is running with the addon connected, it updates `Market.lua` hourly. Type `/reload` to load new prices in game.

On macOS use `python3` in place of `py -3`. On any supported platform, `sync.py serve` alone starts the dashboard. Direct Python commands store data beside the script unless you set `FOREVER_DATA_DIR`. The dashboard binds to `127.0.0.1:8765` by default.

## Commands

| Command | Purpose |
|---|---|
| `/fc` | Open/close the addon window |
| `/fc goal Alchemy 75` | Set a profession target (Alchemy defaults to 75) |
| `/fc goal Alchemy 150` | Set a higher goal; recommendations stop at current trained cap |
| `/fc budget 20` | Set max gear price in silver; also capped by current cash |
| `/fc refresh` | Refresh available client information in memory |
| `/fc help` | Print commands |
| `/reload` | Save character snapshot and load new synced market data |

## Features and how they work

- The **dungeon planner** compares the selected party with Tank Atlas’s recommended Alliance route levels. The lowest known party level sets the suggested route. Below level 16, the planner starts with Hall of Thanes. Each character’s level gap and the next two routes appear alongside the guide. **Quest prep** shows where to pick up key Alliance quests, which steps come first, and what to do during the run. **Copy for party chat** copies the selected dungeon’s quest notes and route guide link for pasting. **Edit party** changes the lineup, switches regions when needed, or adds your own level. Lineup preferences stay in this browser. Pending profiles keep their place and show “Level pending.”
- **Friends:** Open [Friends on the local dashboard](http://127.0.0.1:8765/#friends), choose **Add a friend**, and enter their in-game first name, surname and region. An optional nickname labels the character locally. The service checks Blizzard’s public Forever Armory on first follow and hourly while running. It keeps the latest level, class, race and profession ranks, and records observed level and skill changes in `friends.sqlite3` in the dashboard data directory. Expand **Skills & history** for the full profession list and the latest 12 observations that recorded a change, including the initial level. **Stop tracking** pauses checks. Adding the same character again restores their history. If the Armory is unavailable, the dashboard keeps the last successful reading and shows the failed check. Friends do not need the addon.
- **Bags:** the browser ledger is sorted by total stack AH proceeds after the 5% faction AH cut and shows item, total AH net, count, total stack vendor value and the saved keep/craft/auction/vendor action. Display and sorting use the same latest applicable market-feed calculation. Unknown prices and unknown binding are preserved rather than treated as zero; bound, quest and unresolved-binding items have no auction proceeds and sort last.
- **Skills:** ranks and caps from the modern Forever APIs. Alchemy and other simple item-output crafting professions use learned recipes captured in the profession window. Rank, recipe difficulty and market prices are separate inputs. Skill-up priority uses estimated net cost per expected skill point, accounting for foregone sale value of owned mats, vendor reagents and cash required. Reserve up to five crafts of the best affordable option per profession. Recalculate as skill increases. If the recipe's last observed rank differs from your rank, it is excluded from skill-up suggestions until refreshed. Other crafting professions may be incomplete if they use optional/reagent choice slots or non-item outputs.
- **Craft:** lists learned recipes with positive estimated margin; the browser shows every material name and quantity required per craft, or a clear instruction to refresh the profession when ingredient data is unavailable. It also includes estimated sales volume, actual materials available after reserving skill-up stock, missing-material cash cost and AH/vendor route. Suggests one small additional batch when spare materials and demand are available. It does not perform purchases or crafting. Sales estimates are not confirmed sales; losing deposits, price depth, crafting cooldowns, recipe acquisition and trainer costs are not modeled.
- **Gather:** Herbalism rank, accessible herb nodes, raw unit prices, shortages from the skill-up reserve, and next herb threshold. Approximate standard herb requirements are included; verify them in your Forever client. Rare bonus material values appear when in bags; rare-drop probabilities and zone routes are not modeled.
- **Gear:** target current level and budget. The browser retains only candidates whose required level is from three levels below the character (never below 1) through the current level, and displays that band with friendly slot names. Armor, cloaks and accessories use heuristic feral weighted base-stat points (Agility 2, Stamina 1.7, Strength 1.2, Intellect 0.15, Armor 0.04). Weapons are kept separate and show candidate base DPS, equipped base DPS and the signed change. A scan summary identifies the equipped weapon, the number of eligible and measured candidates, and whether no candidate passed the filters, no measured candidate had higher base DPS, or some candidates still need item data. Legacy saves without scan telemetry retain a refresh prompt. The market overview does not contain per-auction randomized suffixes, so candidate price is a base-ID cheapest ask and may not represent the exact suffix available. Some class restrictions or required skill/race may not be represented in the metadata, so inspect before buying. Up to 200 affordable items are considered per scan to avoid unbounded requests.
- **Local browser:** separate inventory, craft-for-profit, harvest/reserve and gear views; per-character SavedVariables read without executing Lua. The latest applicable browser market feed, addon price timestamp and character timestamp are displayed separately. The character picker can follow the latest save or stay on a manually selected character, and the dashboard polls every five seconds without rebuilding an unchanged view. You can leave it on a second screen. No live export of changing bags between saved snapshots.

## What is verified and what is not

Research confirms WoW Forever 1.60.1 uses interface 16001, `C_SkillInfo.GetSkillLineInfo` with `name`, `rank`, `maxRank`, and `C_TradeSkillUI.GetChildProfessionInfo` / `GetRecipeInfo` / `GetRecipeSchematic`. The market data documentation defines `us-2-111` as US Normal Alliance, hourly snapshots and field names. The implementation maps API fields by name, not hard-coded positions. The provider asks that clients poll no faster than hourly and cache recipe data; this tool does so.

Automated checks run in a Linux sandbox: engine and mocked-client Lua runtime tests (Lua 5.4 system library, code uses 5.1-compatible language constructs); Python unit tests for market schema, recipe metadata, safe serialization, snapshot parsing and install preservation; JS syntax. This is **not** a live WoW client or live HTTP end-to-end verification. The environment could not resolve the public API hostname, so the real response and Windows runtime still need to be confirmed on your PC. No independent subagents were available in the session; checks are organized by module instead.

### Manual acceptance test

1. `py -3 sync.py sync --wow "...\_forever_"`: expect `Market synced: ... items` with a recent timestamp; a failure keeps the prior generated price file. Verify `Market.lua` no longer has timestamp 0.
2. Launch WoW, `/fc`. Check actual cash and a Coyote Meat stack against the default bags. Loot one more item and check the quantity updates, without `/reload`. Confirm a soulbound item is not marked AUCTION.
3. Open Alchemy (no filters) and Skills: compare current rank and cap. Check one recommended recipe and actual reagents. Craft once manually; the skill-up list should reprice/replan after the update, or require reopening Alchemy if the client did not emit an updated recipe list.
4. Open Gather: check current Herbalism rank and nearest unlock. Check that material reserves correspond to Skills rather than being double-assigned to profit.
5. Set `/fc budget 20`, wait for item metadata, inspect Gear results in AH. Compare actual suffix and required level; no automatic buy. If no candidates, increase budget or check item data.
6. `/reload`; the browser should show the saved character within five seconds. If it does not, inspect `_forever_/WTF/Account/<account>/<realm>/<character>/SavedVariables/ForeverCompanion.lua` and check for `FCExport`.
7. Enable Lua errors with `/console scriptErrors 1` if troubleshooting. Send the first error and which tab/command triggered it. To disable, uncheck the addon and reload, or remove its folder with the game closed. To remove dashboard cache, delete `cache/` in this extracted folder. No account data leaves the PC.

## Deliberate scope limits / next milestones

This is the first usable beta, not a finished production-tested version. A full exact 1–300 route with unlearned recipes, trainer costs, and verified skill threshold data; automatic bank/mail stock; live second-screen bag updates; full auction-level random-suffix and weapon comparisons; mob-specific farming and actual realized profit history; and class/role profiles beyond druid remain future work. No unsupported live bridge has been included. The UI shows when data is stale or missing. Defaults are for US Normal Alliance only; do not use this snapshot for other factions/rulesets.

## Data references

- Dungeon route levels, zone names and guide links come from the repository’s Tank Atlas. Run `node scripts/build-party-atlas.cjs` from the repository root after changing the Atlas route sheets or artwork. The tracker bundles the route data, art, fonts and class icons for local use. Dungeon art and class icons © Blizzard Entertainment. [Tank Atlas](https://kruppenb.github.io/wow-tank-atlas/) · [Class icon source](https://wow.zamimg.com/images/wow/icons/large/classicon_druid.jpg).
- https://auctionhouse.tk.gg/data/ — market overview, recipe/vendor API, attribution and limits.
- https://foreverbase.org/en/addons/install/ — Forever folder and interface number.
- https://warcraft.wiki.gg/wiki/API:C_SkillInfo.GetSkillLineInfo — actual Forever skill structure.
- https://warcraft.wiki.gg/wiki/API:C_TradeSkillUI.GetChildProfessionInfo — profession info.
- https://warcraft.wiki.gg/wiki/API:C_TradeSkillUI.GetRecipeInfo — learned and difficulty fields, enum mapping.
- https://github.com/sjdodge123/mailworthy — Forever API compatibility reference, including filtered recipe fallback.

## Development tests

Run from extracted directory: `python -m unittest discover -s tests -v`. On Linux with liblua5.4, run `python tests/lua_harness.py` first to also test integration export. Tests use clearly synthetic data only. The test-generated file is not part of the distributed package. The source is readable and does not need an addon manager.
