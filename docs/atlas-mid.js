globalThis.midSheets = [
  {
    slug: "excavation-site-wetlands",
    name: "Excavation Site: Wetlands",
    atlasId: 28,
    level: 31,
    levelRange: "26–33",
    zone: "Wetlands",
    objective: "Reach the Relic Guardian. Take the north branch only for the Highland Horror quest.",
    basis: "Forever Alliance run and encounter guide",
    stops: [
      { place: "Lost Marsh", pull: "Follow the lakeshore. Clear one patch of crocolisks, then tag Saltspine as his patrol passes.", skip: "Leave crocolisks on the far shore." },
      { place: "Stalker’s Thicket", pull: "Follow the trail west. Sweep the near bushes for hidden raptors, then pull Shadetooth back into the cleared den.", skip: "Leave the outer grass alone once the whole group has room for a fear." },
      { place: "Lost Dig Site", pull: "Clear Oil Slimes on the path through the dig. For Horrors in the Highland, turn north, kill the Horror, then return.", skip: "Pass the northern slime pocket if nobody needs the quest." },
      { place: "Guardian platform", pull: "Head to the wooden platform and clear the approach. Use the Archival Panel on the construct’s right when everyone is ready.", skip: "Leave the quest tents once your group has its items." }
    ],
    bosses: [
      { name: "Saltspine", cue: "Hold still through Tendon Rip. Ranged stay outside Dust Storm." },
      { name: "Shadetooth", cue: "Kill the two Hunters first. Stun the low-health enrage." },
      { name: "Highland Horror (quest)", cue: "Interrupt Wild Regeneration. Expect group roots." },
      { name: "Relic Guardian", cue: "Brace for knockback. Stun during heavy tank damage." }
    ],
    sources: [
      { label: "Dlonem’s Alliance run", url: "https://dlonem.com/wow-forever/dungeons/excavation-site-wetlands/" },
      { label: "Method’s room and trash guide", url: "https://www.method.gg/wow-forever/dungeons/excavation-site-wetlands" },
      { label: "Neryssa’s boss guide", url: "https://www.icy-veins.com/wow-forever/excavation-site-wetlands-guide" }
    ]
  },
  {
    slug: "city-of-dalaran",
    name: "City of Dalaran",
    atlasId: 31,
    level: 33,
    levelRange: "28–35",
    zone: "Silverpine Forest",
    objective: "Take the sewer key from Modera via Southshore’s An Alarming Request. Finish at the Violet Citadel.",
    basis: "Recorded Alliance clear and encounter guide",
    stops: [
      { place: "Sewer grate", pull: "Draw Fallen Mages around corners. Kill nearby Kirin Tor Necromancers while Atrexis patrols away, then tag him.", skip: "Across from Atrexis, bypass the purple-circle room unless someone has the Tome of Dalaran for Lyn." },
      { place: "Violet Hold", pull: "Climb out of the sewers and turn left to the hold. Clear its entire room before pulling Mana Devourer.", skip: "Leave the street packs outside your path. Everything inside the hold joins the boss." },
      { place: "Krasus’ Landing", pull: "Leave the hold and cross to the landing. Clear fighting space around Arcane Anomaly before engaging.", skip: "Stay on the platform when dodging the beam to avoid the outer packs." },
      { place: "Garden and exchange", pull: "Take Arcanic Enigma and his two Mana Phantoms in the south-bank garden. Continue to Unstable Sentinel in Magus Commerce Exchange.", skip: "Use the streets between bosses and pass the side buildings." },
      { place: "Square to citadel", pull: "In Runeweaver Square, speak to Grindle Firespark to release Fel Ancient. At the citadel steps, speak to Modera for the Shade’s portal.", skip: "Pass the side sanctum and go straight up the steps." }
    ],
    bosses: [
      { name: "Atrexis the Grave Knight", cue: "Gather raised skeletons. Burn Atrexis." },
      { name: "Lyn the Ignored (tome)", cue: "Collect skeletons. Remove Curse of Thorns." },
      { name: "Mana Devourer", cue: "Start with healer mana full. Burn through the drain." },
      { name: "Arcane Anomaly", cue: "Stay close. Circle with the sweeping beam." },
      { name: "Arcanic Enigma", cue: "Stop Mana Burn. Kill both Phantoms first." },
      { name: "Unstable Sentinel", cue: "Face away. Back out of Malfunction." },
      { name: "Fel Ancient", cue: "Leave green pools immediately. Break roots." },
      { name: "Shade of the Archmage", cue: "Move off returning orbs. Range Arcane Explosion." }
    ],
    sources: [
      { label: "Dlonem’s filmed clear", url: "https://dlonem.com/wow-forever/dungeons/city-of-dalaran/" },
      { label: "Method encounters", url: "https://www.method.gg/wow-forever/dungeons/city-of-dalaran" },
      { label: "Street route", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran/" }
    ]
  },
  {
    slug: "the-drowned-city",
    name: "The Drowned City",
    atlasId: 38,
    level: 40,
    levelRange: "35–42",
    zone: "Stranglethorn Vale",
    objective: "Click both Glowing Pearls to open the western barrier. Walk around the central shark pool.",
    basis: "Forever boss route and tank map",
    stops: [
      { place: "Cave to hilltop", pull: "Climb to Zul’Alai. Separate Makrura Snappers from Chasm Crawlers. Let Sunder Armor fall before taking the next pack.", skip: "Leave the level 45 shark Zin’aka in the central pool." },
      { place: "Left wing · naga stairs", pull: "Follow the left rim. Interrupt the Sorceresses’ Fear. Pull Var’Taka and his two Priestesses around a stair pillar. Click the first pearl.", skip: "Leave the flank packs if everyone can fight behind the pillar." },
      { place: "Deep Archives detour", pull: "For Primeval Elemental, dive beside Var’Taka’s stairs and kill all Undying Offerings. Surface for air above the chamber, then retrace.", skip: "Pass the underwater tunnel and rare spawns on a direct run." },
      { place: "Right wing · wreck", pull: "Walk the rim to the pirate wreck. Kill Saltseer Coroners first. Pull Dreadrise when his patrol separates and click the second pearl.", skip: "Leave outlying pirate packs beyond his patrol." },
      { place: "Western altar", pull: "Pass the opened barrier and regroup before Deathless Marrow. Follow the passage behind the orb to Min’loth.", skip: "Ignore fresh add waves once the weakened orb is about to die." }
    ],
    bosses: [
      { name: "Zul’Alai", cue: "Step out of Slam. Save a defensive for 30%." },
      { name: "Var’Taka", cue: "Face away. Kill or control both Priestesses." },
      { name: "Primeval Elemental (detour)", cue: "Watch breath. Surface above the room." },
      { name: "Captain Dreadrise", cue: "Break the player’s bubble. Interrupt Waterbolt Volley." },
      { name: "Deathless Marrow", cue: "Stack adds on orb. Cleave Guards, then burn orb." },
      { name: "Min’loth the Serpent", cue: "Heal Deluge. Cleanse poison in serpent form." },
      { name: "Rares (optional)", cue: "Clear Umbra’s murlocs. Dodge Gill’s dynamite. Brace for Braxton’s stun." }
    ],
    sources: [
      { label: "Method encounters", url: "https://www.method.gg/wow-forever/dungeons/the-drowned-city" },
      { label: "Icy Veins rare encounters", url: "https://www.icy-veins.com/wow-forever/drowned-city-guide" },
      { label: "Annotated tank map", url: "https://wowtanks.optimpixel.com/en/dungeons/the-drowned-city/" }
    ]
  },
  {
    slug: "kroldok-stronghold",
    name: "Krol’dok Stronghold",
    atlasId: 43,
    level: 44,
    levelRange: "40–47",
    zone: "The Riverglades",
    objective: "Take the quarry and wolf-pen branches on the climb to Mugg. Save healer mana for Toof’s bridge.",
    basis: "Player-mapped route and Forever encounter guide",
    stops: [
      { place: "Quarry", pull: "Take the second right into the quarry. Clear prisoners from one section, then pull patrolling Grox into that space.", skip: "Leave distant prisoner groups outside his call for help." },
      { place: "Lower yard", pull: "Return to the main road. Catch Twilight Peons before they run for help. Separate Zarmok from nearby packs on his patrol.", skip: "Pass the locked shortcut gate and follow the uphill road." },
      { place: "Wolf pen", pull: "Take the pen branch for Ashka and both wolves. Kill the Peon by the fence before the boss.", skip: "Leave Tunk at the nearby forge unless you want his moulding quest." },
      { place: "Summoning circle", pull: "Backtrack to the fork and climb to Nar’gurk. Control the Curseweaver and two Warlocks before focusing the boss.", skip: "Pass Zalfan Moonshadow unless the group needs Vengeance of the Highborne." },
      { place: "Bridge to Mugg’s house", pull: "Start full on mana. Pull the two Centurions, advance through pairs of Brutes to Toof, then climb to Mugg and his two guards.", skip: "Keep advancing between waves. Brutes keep coming while Toof lives." }
    ],
    bosses: [
      { name: "Slavecrusher Grox", cue: "Pick up called prisoners. Kill them before Bloodlust." },
      { name: "Twilight Commander Zarmok", cue: "Melee out of Whirl. Defensive at 30%." },
      { name: "War Handler Ashka", cue: "Stun and kill the two fixating wolves first." },
      { name: "Nar’gurk", cue: "Control casters. Bring the converted ally to 50%." },
      { name: "Bossman Toof", cue: "Kill or control both Shamans first." },
      { name: "Overlord Mugg", cue: "Control Centurions. Spread for leaps." }
    ],
    sources: [
      { label: "Player’s marked route", url: "https://www.reddit.com/r/classicwow/comments/1xsaour/kroldok_stronghold_map/" },
      { label: "Method encounters", url: "https://www.method.gg/wow-forever/dungeons/kroldok-stronghold" }
    ]
  }
];
