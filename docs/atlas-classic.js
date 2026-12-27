globalThis.classicSheets = [
  // Listed before the Stockade so the main route wins their level 29 tie in the party planner.
  {
    slug: "blackfathom-deeps",
    name: "Blackfathom Deeps",
    atlasId: 27,
    level: 29,
    levelRange: "24–32",
    optional: true,
    zone: "Ashenvale",
    objective: "Loop the Pool of Ask’ar, then climb through the Moonshrine to Kelris and Aku’mai. Collect the Darnassus, Auberdine and Ironforge quests before you travel.",
    basis: "Forever encounter guides, traced dungeon route and historical NPC positions. The Alliance has no quest for Baron Aquanis, so his Horde summon is left out.",
    stops: [
      { place: "Drowned Sacellum", pull: "Pull the Snapclaw off the entrance path, then bring murlocs back to dry ground. Keep a stun ready while you are disarmed.", skip: "Leave crustaceans and murlocs in the deep water off the path." },
      { place: "Pool of Ask’ar", pull: "Take Ghamoo-ra in the raised middle of the pool. Follow the west side to Lady Sarevess and clear her naga approach before pulling her.", noteLabel: "Quest", skip: "Dive on the pool’s north side for the Lorgalis Manuscript. Naga and satyrs drop the Corrupted Brain Stems." },
      { place: "South tunnels", pull: "Retrace from Sarevess and go south. Fight naga and satyr packs in cleared tunnel. Expect stealthed Shadowstalkers beside them.", noteLabel: "Quest", skip: "Speak to Argent Guard Thaelrid for Blackfathom Villainy. Gelihast’s murloc cave is an optional dead end." },
      { place: "Moonshrine Ruins", pull: "Check for Lorgus Jett on the climb. Pull Twilight’s Hammer packs around corners and interrupt Acolyte heals.", skip: "Pass the underwater Forgotten Pool unless someone wants Old Serra’kis." },
      { place: "Sanctum to Aku’mai", pull: "Clear Kelris’s room from the doorway before engaging him. Light one brazier at a time and kill its wave. Go through the opened door to Aku’mai.", noteLabel: "Watch", skip: "Loot the Head of Kelris before touching a brazier. Drink between waves." }
    ],
    bosses: [
      { name: "Ghamoo-ra", cue: "Reduce his armor. Face him away and reset after Trample." },
      { name: "Lady Sarevess", cue: "Kill both adds first. Face Forked Lightning away." },
      { name: "Gelihast · optional", cue: "Clear every murloc first. Expect Net." },
      { name: "Lorgus Jett · position varies", cue: "Clear nearby packs, then burn him through Lightning Shield." },
      { name: "Old Serra’kis · optional", cue: "Underwater fight. Surface before breath runs low." },
      { name: "Twilight Lord Kelris", cue: "Clear the room. Stay healthy in case the healer is slept." },
      { name: "Aku’mai", cue: "Leave Poison Cloud. Save a defensive for Frenzied Rage." }
    ],
    sources: [
      { label: "Method’s encounters and trash", url: "https://www.method.gg/wow-forever/dungeons/blackfathom-deeps" },
      { label: "Warcraft Tavern’s boss guide", url: "https://www.warcrafttavern.com/forever/guides/blackfathom-deeps/" },
      { label: "Quest list and shrine buff", url: "https://space4games.com/en/games-en/wow-forever-blackfathom-deeps-quests/" }
    ]
  },
  {
    slug: "the-stockade",
    name: "The Stockade",
    atlasId: 25,
    level: 29,
    levelRange: "24–32",
    zone: "Stormwind City",
    objective: "Sweep both wings once and finish at Bazil Thredd. For Bazil alone, turn right at the T.",
    basis: "Forever encounter guide and prison map.",
    stops: [
      { place: "Entrance hall", pull: "Tag the patrol from the stairs. Check the first hall’s cells for Targorr and pull his prisoners into the cleared hall.", skip: "Pass other cells unless you need bandanas or prisoner kills." },
      { place: "Left wing · Dextren", pull: "At the T, turn left. Clear the end room and nearby doorways before bringing Dextren back into the hall.", skip: "Leave distant cells alone. Keep a cleared lane for his fear." },
      { place: "Right wing · Kam", pull: "Retrace to the T and go straight across. Check the side cells for Kam. Pull his cell back through its doorway.", skip: "Pass cells without Kam or a quest target. Bruegal is a rare bonus." },
      { place: "Far end · Bazil", pull: "At the round room, pull Hamhock’s group back first. Take Bazil from the cell beyond him once the doorway is clear.", skip: "Leave the other end cells unless your kill quest still needs prisoners." }
    ],
    bosses: [
      { name: "Targorr the Dread", cue: "Hold his cellmates. Save a stun for enrage." },
      { name: "Dextren Ward", cue: "Fight on cleared ground for fear." },
      { name: "Kam Deepfury", cue: "Expect a short tank stun." },
      { name: "Hamhock", cue: "Interrupt Chain Lightning. Spread ranged." },
      { name: "Bazil Thredd", cue: "Ranged stay out. Reclaim him after Smoke Bomb." },
      { name: "Bruegal Ironknuckle · rare", cue: "Isolate his cell and hold him." }
    ],
    sources: [
      { label: "Method’s Stockade map and encounters", url: "https://www.method.gg/wow-forever/dungeons/the-stockade" }
    ]
  },
  {
    slug: "gnomeregan",
    name: "Gnomeregan",
    atlasId: 34,
    level: 35,
    levelRange: "29–38",
    zone: "Dun Morogh",
    objective: "Take the front entrance for the boss route. On repeat runs, the Workshop Key opens the back entrance near Engineering Labs.",
    basis: "Forever encounter guide with Classic floor directions.",
    stops: [
      { place: "Upper Hall of Gears", pull: "Take the southeast spur for Grubbis. Speak to Emi and catch the trogg waves at each cave mouth.", skip: "For a shorter run, pass Emi and take the southwest passage toward the Dormitory." },
      { place: "Dormitory & lower hall", pull: "Descend through the Dormitory. Clear an Irradiated Horror on the floor before tagging the roaming Viscous Fallout.", skip: "Leave side rooms and the Kernobee escort unless questing." },
      { place: "Launch Bay", pull: "Take the west tunnel from the ooze floor. Follow the outer ring to the ramp up to Electrocutioner. Loot the Workshop Key.", skip: "Pass packs across the pit. Kill any Mobile Alert System approaching your lane." },
      { place: "Engineering Labs", pull: "Leave the ring by the southeast passage. Take the Labs spur for Crowd Pummeler and pull him back against a wall.", skip: "Pass the Labs spur for a Thermaplugg-only finish." },
      { place: "Tinkers’ Court", pull: "Follow the long hall on the upper side. Bring Dark Iron Agents back one group at a time. Move off their mines.", skip: "Stay clear of the lower lane. Leave the rare Ambassador unless his patrol crosses yours." }
    ],
    bosses: [
      { name: "Grubbis & Chomper", cue: "Hold both. Focus one at a time." },
      { name: "Viscous Fallout", cue: "Pull alone. Stun the heavy nature hits." },
      { name: "Electrocutioner 6000", cue: "Face away. Spread for chain lightning." },
      { name: "Crowd Pummeler 9-60", cue: "Back to wall. Face cleave away." },
      { name: "Dark Iron Ambassador · rare", cue: "Interrupt Fireball. Pick up the servant." },
      { name: "Mekgineer Thermaplugg", cue: "Assign bomb buttons. Taunt after knockback." }
    ],
    sources: [
      { label: "Method’s Forever maps and encounters", url: "https://www.method.gg/wow-forever/dungeons/gnomeregan" },
      { label: "Gnomeregan floor route", url: "https://rabblesreadyraiders.com/forever/dungeons/gnomeregan" }
    ]
  },
  {
    slug: "scarlet-monastery-cathedral",
    name: "Scarlet Monastery: Cathedral",
    atlasId: 40,
    level: 36,
    levelRange: "30–46 (all wings)",
    zone: "Tirisfal Glades",
    objective: "Open the second portal from the left with the Scarlet Key from Library. Clear a single garden lane to the chapel.",
    basis: "Forever encounters with the Classic fountain route.",
    stops: [
      { place: "Lower fountain", pull: "Clear straight to the water. Take the right edge around the fountain, pulling the packs between you and that staircase.", skip: "Leave the opposite garden and its stairs. Stop fleeing Scarlets before they reach them." },
      { place: "Upper terrace", pull: "Climb the same-side stairs. Cut toward the upper fountain, then clear the patrol and packs between you and the chapel doors.", skip: "Leave the far terrace once the party has room to fight at the doors." },
      { place: "Chapel doors & aisles", pull: "Pull each chapel pack outside around the doorframe. Interrupt Abbots’ heals, then kill Wizards. Sweep both aisles and side rooms.", skip: "Keep Mograine untouched until every ordinary mob inside is dead. He calls the room." },
      { place: "Altar", pull: "Engage Mograine. Pick him up again after Whitemane resurrects him. For Fairbanks, click the wall torch in the room right of the altar.", skip: "Leave the torch alone if you only came for Mograine and Whitemane." }
    ],
    bosses: [
      { name: "Scarlet Commander Mograine", cue: "Kill once. Reclaim him after resurrection." },
      { name: "High Inquisitor Whitemane", cue: "After party sleep, kill her first. Interrupt heals." },
      { name: "High Inquisitor Fairbanks · optional", cue: "Interrupt Heal. Dispel his curse." }
    ],
    sources: [
      { label: "Method’s Forever chapel guide", url: "https://www.method.gg/wow-forever/dungeons/scarlet-monastery-cathedral" },
      { label: "Classic garden route", url: "https://www.icy-veins.com/wow-classic/scarlet-monastery-cathedral-dungeon-guide" }
    ]
  },
  {
    slug: "uldaman",
    name: "Uldaman",
    atlasId: 46,
    level: 47,
    levelRange: "41–51",
    zone: "Badlands",
    objective: "Front door for a first clear. For Archaedas alone, enter the Badlands back tunnel by Obsidian Sentinel and join the deeper route.",
    basis: "Forever encounters with Classic tunnel directions.",
    stops: [
      { place: "Lost Dwarves & Revelosh", pull: "Take the left tunnel to the friendly dwarves. Loot the medallion in their chest. Return to the Titan hall and pull Revelosh with both Rockchewers.", skip: "Leave the dwarves’ room if skipping Ironaya and its quests." },
      { place: "Map Chamber", pull: "Combine Revelosh’s shaft with the medallion. Use the staff on the model to release Ironaya. Return to the main hall and head north.", skip: "Pass the model and take the north tunnel immediately for the deeper bosses." },
      { place: "Stone Keeper fork", pull: "Take the right fork. Pull nearby Earthen away from the roaming Ancient Stone Keeper. Focus Sculptors to limit stacking fire damage.", skip: "The back-entrance spur leads to Obsidian Sentinel. Visit only if wanted." },
      { place: "Galgann & Grimlok", pull: "Take the northwest tunnel to Galgann’s nook, then north to Grimlok’s room. Interrupt Relic Hunters’ heals and control extra casters.", skip: "Bypass the two boss rooms for an Archaedas-only run. Regroup in the northeast Titan halls." },
      { place: "Keeper altars", pull: "Three players channel the first altar. Kill each awakened keeper. Descend through the Earthen corridor and use three players at Archaedas’s altar.", skip: "Leave the vault loot and the Discs of Norgannon until after the kill." }
    ],
    bosses: [
      { name: "Revelosh", cue: "Control Rockchewers. Interrupt chain lightning." },
      { name: "Ironaya · optional", cue: "Back to wall. Face smash away." },
      { name: "Obsidian Sentinel · optional", cue: "Gather and kill the shards." },
      { name: "Ancient Stone Keeper", cue: "Move out of sandstorms." },
      { name: "Galgann Firehammer", cue: "Control or kill both Geologists first." },
      { name: "Grimlok", cue: "Kill the basilisk. Dispel its sleep." },
      { name: "Archaedas", cue: "Catch waking statues. Burn boss through final wave." }
    ],
    sources: [
      { label: "Method’s Forever maps and encounters", url: "https://www.method.gg/wow-forever/dungeons/uldaman" },
      { label: "Classic tunnel route", url: "https://www.icy-veins.com/wow-classic/uldaman-dungeon-guide" },
      { label: "Keeper and Archaedas altars", url: "https://www.playermanual.com/games/world-of-warcraft/forever/answers/how-many-players-uldaman-altar/" }
    ]
  },
  {
    slug: "zulfarrak",
    name: "Zul’Farrak",
    atlasId: 48,
    level: 50,
    levelRange: "44–54",
    zone: "Tanaris",
    objective: "Take the eastern loop to the pyramid. Keep Weegli alive to reach Chief Ukorz. Add the pool on your way out if wanted.",
    basis: "Forever boss guide and a recorded Protection Warrior run.",
    stops: [
      { place: "East fork & scarabs", pull: "Turn right at the first fork. Pull Sandfury packs back into the lane. Interrupt Witch Doctors and control Shadowhunters. Take Theka at the scarab yard.", skip: "Keep away from Antu’sul’s cave mouth unless pulling him. His basilisks join immediately." },
      { place: "Graveyard", pull: "Continue northwest past Theka. Clear the approach before walking up to Zum’rah. Fight on cleared ground as zombies arrive.", skip: "Leave shallow graves closed. Opening them can spawn extra undead." },
      { place: "Pyramid stairs", pull: "Clear the base, climb and kill the Executioner. Use his key on the cages. Hold the stairhead with the prisoners until the last wave.", skip: "Let the waves come up. Chasing trolls downhill splits the group from Weegli." },
      { place: "Demolished gate", pull: "Speak to Weegli after the waves. Wait for the gate to blow, clear inside, then take Ruuzlu and Chief Ukorz together.", skip: "Leave Bly friendly unless someone needs his rod. Challenge him only after the gate opens." },
      { place: "Sacred pool · optional", pull: "On the return loop, clear Velratha’s patrol. With the Mallet of Zul’Farrak, ring the gong for Gahz’rilla.", skip: "Pass the pool for a chief-only finish. Without the mallet, take Velratha alone." }
    ],
    bosses: [
      { name: "Theka / Antu’sul", cue: "Catch Theka’s scarabs. Kill Antu’sul’s basilisks and wards." },
      { name: "Witch Doctor Zum’rah", cue: "Break ward. Catch zombies. Interrupt heals." },
      { name: "Nekrum & Sezz’ziz", cue: "Hold both. Interrupt Sezz’ziz’s heals." },
      { name: "Chief Ukorz & Ruuzlu", cue: "Face both away. Kill Ruuzlu first." },
      { name: "Sergeant Bly · quest", cue: "Control Oro. Kill Murta the healer." },
      { name: "Velratha / Gahz’rilla · optional", cue: "Interrupt her heal. Tank the hydra under the archway." }
    ],
    sources: [
      { label: "Forever encounter strategies", url: "https://www.wowhead.com/forever/guide/zulfarrak-dungeon-overview-location-rewards" },
      { label: "Protection Warrior’s Forever run", url: "https://www.youtube.com/watch?v=3dtB00TOJh8" },
      { label: "Pyramid, gates and pool route", url: "https://forevertome.com/dungeons/zulfarrak" }
    ]
  },
  {
    slug: "blackrock-depths-prison",
    name: "Blackrock Depths (prison)",
    atlasId: 56,
    level: 55,
    levelRange: "52–60 (whole dungeon)",
    zone: "Blackrock Mountain",
    objective: "Get Gerstahn’s Prison Cell Key and visit the Alliance prisoners. The run ends back at the entrance.",
    basis: "Forever prison route and recorded Gerstahn encounter.",
    stops: [
      { place: "Entrance · right arch", pull: "Take the right-hand route into the Detention Block. Pull the nearest Anvilrage guards back to the arch. Pick off crossing bloodhounds.", skip: "Leave the locked Shadowforge gates on the left. The prison needs no entry key." },
      { place: "Cell-block ring", pull: "Follow the first ring on the right to the passage cutting through its middle. Draw each Warden pack into the hall you just cleared.", skip: "Pass closed cells on the way in. Leave the second ring and the Ring of Law alone." },
      { place: "Interrogation room", pull: "Enter the southern room off the middle passage. Clear packs in fear range, then pull Gerstahn and her guards into the cleared corner.", skip: "Leave distant packs beyond the cell block. Loot the Prison Cell Key before leaving." },
      { place: "Prison cells & exit", pull: "Retrace the ring. Open Marshal Windsor’s or Kharan Mighthammer’s cell for the quest in your log, then return by the entrance arch.", skip: "Leave Jail Break! for a prepared escort run. Visiting Windsor’s cell alone completes the introductory visit." }
    ],
    bosses: [
      { name: "High Interrogator Gerstahn", cue: "Fight in a cleared corner for fear. Interrupt Mana Burn." }
    ],
    sources: [
      { label: "Forever Detention Block route", url: "https://www.wowhead.com/forever/guide/blackrock-depths-dungeon-overview-location-rewards" },
      { label: "Prison objectives and Gerstahn footage", url: "https://www.playermanual.com/games/world-of-warcraft/forever/dungeons-raids/blackrock-depths-objectives/" }
    ]
  }
];
