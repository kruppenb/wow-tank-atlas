globalThis.lateSheets = [
  {
    slug: "alcaz-prison",
    name: "Alcaz Prison",
    atlasId: 51,
    level: 53,
    levelRange: "48–55",
    zone: "Dustwallow Marsh",
    objective: "Kill Blazeroar and keep Mason Connery’s prisoner quest available.",
    basis: "Forever launch guides and pavilion maps.",
    stops: [
      { place: "Naga hall", pull: "Go straight from the entrance to Ca’zass. Keep Soldiers close and control one of her two Enchantresses.", skip: "Leave side cells alone unless you need naga for A Bit of Wet Work." },
      { place: "Wrex’s patrol", pull: "From the entrance, face Ca’zass’s hall and take the left branch. Pull guards back while Wrex patrols elsewhere. Clear the hub and all three rooms.", skip: "Wrex calls surviving guards. Keep fleeing Jailers away from his patrol." },
      { place: "Maximum Security", pull: "Loot Wrex’s keyring. Facing Ca’zass’s hall again, take the right-hand doors. Descend to Katerina and her two Chaplains.", skip: "Leave the Questioner for Mason’s quest. Pass Commander Folkar, the Horde quest giver behind Katerina." },
      { place: "Zarla’s hall", pull: "Continue to Zarla Ober. Fight near a torch pillar so you can draw her out of fire. After Blazeroar dies, everyone takes Mason’s quest in the cell.", skip: "For Blazeroar alone, finish here." },
      { place: "Return to Mason", pull: "Retrace the cleared hall to the Questioner. Thin his guards, kill him for the Ornate Shackle Key, then bring the key back to Mason.", skip: "Use the cleared corridors both ways." }
    ],
    bosses: [
      { name: "Tidemistress Ca’zass", cue: "Control adds. Kick Frostbolt Volley. Leave Blizzard." },
      { name: "Overseer Wrex", cue: "Clear every room first. Use a defensive on Mortal Strike." },
      { name: "Katerina the Cleaner", cue: "Stop Chaplain heals. Heal Garrote above 90%." },
      { name: "Zarla / Blazeroar", cue: "Use pillar for fire. At 30%, turn dragon away." },
      { name: "The Questioner", cue: "After Mason’s quest, interrupt Drain Life." }
    ],
    sources: [
      { label: "Celz’s boss guide & maps", url: "https://www.method.gg/wow-forever/dungeons/alcaz-prison" },
      { label: "Prison route & keyring", url: "https://www.warcrafttavern.com/forever/guides/alcaz-island-prison" },
      { label: "Jame’s prisoner quest route", url: "https://www.wow-pro.com/alcaz-prison-guide-wow-forever/" }
    ]
  },
  {
    slug: "sunken-temple",
    name: "Sunken Temple",
    atlasId: 54,
    level: 56,
    levelRange: "50–60",
    zone: "Swamp of Sorrows",
    objective: "Open Jammal’an’s barrier and finish at the Shade of Eranikus.",
    basis: "Classic five-player layout. Forever players confirm the Shade still calls surviving dragonkin.",
    stops: [
      { place: "Upper balconies", pull: "Take the stairs up and circle the upper ring. Check each mask-marked stair for a defender. All six kills open Jammal’an’s barrier.", skip: "Leave the lower statue ring and its serpent patrol unless doing the idol quest." },
      { place: "Pit of Sacrifice", pull: "From the last balcony drop onto the middle floor, tank first. Sweep the ring and stair tunnel for every whelp and dragonkin pack.", skip: "Stay on the ledge around the central hole. The hole leads to the basement." },
      { place: "Prophet’s hall", pull: "Take the east passage. Pull troll packs back around the corner. Empty the entire room before engaging Jammal’an and Ogom together.", skip: "The western ritual wing is optional. Take it if someone can summon the Avatar." },
      { place: "Chamber of the Dreamer", pull: "Back in the pit, pull Dreamscythe and Weaver separately as they pass. Head south, take Hazzas and Morphaz together, then the Shade.", skip: "Check the side of the ring you landed on. Any surviving dragonkin join the Shade." }
    ],
    bosses: [
      { name: "Six defenders", cue: "Stop Mijan’s heals. Control Hukku’s demon adds." },
      { name: "Jammal’an & Ogom", cue: "Hold both. Kick heals. Kite a hexed teammate." },
      { name: "Dreamscythe / Weaver", cue: "Separate pulls. Back to wall for knockback." },
      { name: "Hazzas & Morphaz", cue: "Face both away. Focus one drake." },
      { name: "Shade of Eranikus", cue: "Backup grabs boss during tank sleep." },
      { name: "Spawn of Hakkar · optional", cue: "Pull the basement patrol alone. Heal the acid damage." },
      { name: "Atal’alarion · optional", cue: "Statues S, N, SW, SE, NW, NE. Tank at wall." },
      { name: "Avatar ritual · optional", cue: "Use Egg of Hakkar. Kill Suppressors. Bloodkeeper blood douses four flames." }
    ],
    sources: [
      { label: "Almar’s Classic walkthrough", url: "https://almarsguides.com/wow/instances/classic/SunkenTemple/" },
      { label: "Classic floor maps & ritual", url: "https://www.wowhead.com/classic/guide/temple-of-atalhakkar-sunken-temple-dungeon-strategy-wow-classic" },
      { label: "Forever Shade approach · 11:02", url: "https://www.youtube.com/watch?v=uqKnYwba020&t=662s" },
      { label: "Forever dragonkin pull report", url: "https://www.pcgamer.com/games/world-of-warcraft/world-of-warcraft-forever-review/" }
    ]
  },
  {
    slug: "blackmaw-hold",
    name: "Blackmaw Hold",
    atlasId: 58,
    level: 59,
    levelRange: "55–60",
    zone: "Azshara",
    objective: "Walk to Varrox via the eastern bridge. Take quest branches before the final drop.",
    basis: "Forever launch route. All seven regular encounters are covered.",
    stops: [
      { place: "Blackmaw Grove", pull: "Cross the grove toward Bonesnout’s Thicket. For beast-quest credit, take the Festering Grotto branch to Withermaw first. Step off dying Bloated Grizzlies.", skip: "The uphill Defiled Peak path ends at Impaan. Omit that branch on a Varrox run." },
      { place: "Bonesnout’s Thicket", pull: "Cross the eastern suspension bridge into the hold. For Bonesnout, kill all four Legashi Ritualists while he patrols away.", skip: "Pass the boar when his patrol clears the crossing if nobody needs him." },
      { place: "Hollow-trunk bridge", pull: "Inside, take the left corridor across the log bridge. The south branch ends at Elder Bramblesnap. Speak to him for Unbound Spirit.", skip: "Stay on the main passage to bypass the spirit event." },
      { place: "Depths of the Elders", pull: "Continue east, downhill. Follow the right wall for Bloodmane. Clear his Devotees first. Pull Champions back to cleared ground before they fear.", skip: "Pass Bloodmane’s room if nobody needs his ritual totem or loot." },
      { place: "Burrow to the pool", pull: "Head north past the Flesh-Eating Lasher. Descend the ramp, turn right for Clawbert and Behemoth, then drop through their room’s hole into Varrox’s pool.", skip: "Leave side tunnels and rare spawns. Gather everyone before the drop." }
    ],
    bosses: [
      { name: "Impaan · peak", cue: "Kill all three imps to break his shield." },
      { name: "Withermaw · grotto", cue: "Gather maggots. Leave room for fear." },
      { name: "Bonesnout · thicket", cue: "Four Ritualists first. Ranged stay out for Stomp." },
      { name: "Unbound Spirit", cue: "Protect Bramblesnap. Break the totem he channels on." },
      { name: "Elder Shaman Bloodmane", cue: "Grab both wolves. Kick Chain Lightning." },
      { name: "Clawbert & Behemoth", cue: "Clawbert first. Kick roar. Leave Whirlwind." },
      { name: "Varrox Bleakhoof", cue: "Tank at edge. Group moves away from the gripped player." },
      { name: "Wanderer / Tunnelweb · rares", cue: "Dispel Wanderer’s Moonfire or Tunnelweb’s poison." },
      { name: "Gortek / Mopes · rares", cue: "Kick Gortek’s Lightning Bolt or Mopes’s Shadow Bolt." }
    ],
    sources: [
      { label: "Celz’s encounter guide & maps", url: "https://www.method.gg/wow-forever/dungeons/blackmaw-hold" },
      { label: "Bridge and pool route", url: "https://www.warcrafttavern.com/forever/guides/blackmaw-hold" },
      { label: "Tunnelweb Matriarch sightings", url: "https://www.wowhead.com/forever/npc=250034/tunnelweb-matriarch" },
      { label: "Mopes sighting near Impaan", url: "https://www.reddit.com/r/wowforever/comments/1y6zozr/where_is_mopes_in_blackmaw_hold/" },
      { label: "Uncas’s boss footage · 4:29", url: "https://www.youtube.com/watch?v=JubnKi_VDsk&t=269s" }
    ]
  },
  {
    slug: "shapers-terrace",
    name: "Shaper’s Terrace",
    atlasId: 60,
    level: 60,
    levelRange: "60",
    zone: "Un’Goro Crater",
    objective: "For Nanaya, pool 15 red, 15 blue, 15 green and 15 yellow crystals. One player turns in each full stack.",
    basis: "Forever launch route through the four Archival Panels.",
    stops: [
      { place: "Pond to red panel", pull: "Drop together into the pond. From the abandoned camp follow the left rim uphill. Clear the fire elementals, spend 15 red, kill Cinder.", skip: "Leave the plains herds outside the uphill path." },
      { place: "Blue waterfall", pull: "Return to Titanosaur’s road. Wait for his patrol, then slip behind the left of the twin waterfalls. Clear the cave, spend 15 blue, kill Snowtalon.", skip: "Pass Titanosaur when the road is clear. Keep the group together." },
      { place: "Green vestibule", pull: "Take the rising dirt path by the paired Ravasaur Hunters to the gate. If they block the party, control one. Spend 15 green inside for Vitrix.", skip: "Bypass Thunderhoof and Direhorn Matriarch out on the plains." },
      { place: "Yellow tar pits", pull: "At the Achromatic Crystal turn south toward Venomridge. Clear tar packs in your lane and Venomridge if it blocks the panel. Spend 15 yellow for Bolt.", skip: "Leave Tar Walkers and Lurkers off the approach." },
      { place: "Pillar of Assimilation", pull: "After all four panels, clear the Stone Guardians on the central platform and use the Titan Panel for Nanaya.", skip: "Pass roaming dinosaurs and King Op, the rare white gorilla. He unlocks no panel." }
    ],
    bosses: [
      { name: "Cinder · red", cue: "Face away. Cover second threat during Conflagration." },
      { name: "Snowtalon · blue", cue: "Face away. Keep healer clear of silencing crystals." },
      { name: "Vitrix · green", cue: "Keep the party away from the tank’s poison splash." },
      { name: "Bolt · yellow", cue: "Spread for Chain Lightning." },
      { name: "Nanaya", cue: "Face away. Leave clouds and Blizzard. Spread for lightning." },
      { name: "Titanosaur / Venomridge", cue: "Titanosaur fears. Venomridge poisons the party." },
      { name: "Izha’Rel & Tor’Rel", cue: "Control Izha’Rel. Focus Tor’Rel." },
      { name: "Thunderhoof / Matriarch", cue: "Move Thunderhoof out of clouds. Stand beside the Matriarch." },
      { name: "King Op · rare", cue: "For a loot pull, isolate the gorilla first." }
    ],
    sources: [
      { label: "Uncas’s crystal run · 2:39", url: "https://www.youtube.com/watch?v=psH-OLIwSqk&t=159s" },
      { label: "Panel landmarks", url: "https://www.playermanual.com/games/world-of-warcraft/forever/dungeons-raids/shapers-terrace/" },
      { label: "Crystal panel approaches", url: "https://www.warcrafttavern.com/forever/guides/shapers-terrace/" },
      { label: "Trash and boss abilities", url: "https://mmonerds.com/guides/the-shapers-terrace-guide-wow-forever/" }
    ]
  }
];
