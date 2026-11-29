// Room directions follow the dungeon sheets and the mapped route landmarks in atlas-maps.js.
// A coordinate marks a tank decision, a named encounter or a documented sighting.
// Names in mobs link a call to matching nearby units in the Ruins of Lordaeron NPC recording.
// Additional walkthrough: https://www.method.gg/wow-forever/dungeons/excavation-site-wetlands
// Drowned City rares: https://www.icy-veins.com/wow-forever/drowned-city-guide
// Tunnelweb sighting: https://www.wowhead.com/forever/npc=250034/tunnelweb-matriarch
// Mopes sighting: https://www.reddit.com/r/wowforever/comments/1y6zozr/where_is_mopes_in_blackmaw_hold/
// Panel approaches: https://www.warcrafttavern.com/forever/guides/shapers-terrace/
globalThis.roomRoutes ||= {};
Object.assign(globalThis.roomRoutes, {
  18: [
    {
      id: "kings-alley-entrance", name: "King’s Alley entrance",
      stage: 1, floor: 0, path: 0, span: [0,8],
      goal: "Gather inside the entrance, then turn onto the long spider lane.",
      calls: [
        { type: "pull", title: "Nearest spider pack", text: "Bring the first Venom Lurkers and Broodwidows back to the doorway. A second pack patrols the lane.", at: [1.0416,0.2315], mobs: ["Venom Lurker","Broodwidow"] },
        { type: "skip", title: "Farther spider packs", text: "Let the moving pack pass before the party follows you into the alley." },
      ],
    },
    {
      id: "witherfangs-lane", name: "Witherfang’s lane",
      stage: 1, floor: 0, path: 0, span: [8,9],
      bosses: [0],
      goal: "Make a fighting pocket beside the lane, then wait for the large spider.",
      calls: [
        { type: "pull", title: "Patrol lane", text: "Clear the spiders nearest your pull spot. Check both directions for fast patrols.", at: [1.0466,0.3537], mobs: ["Deep Widow","Venom Lurker","Broodwidow"] },
        { type: "boss", title: "Witherfang and two spiderlings", text: "Tag the patrol as a group. Cleanse Leech Poison from the tank.", at: [1.0518,0.3953] },
        { type: "skip", title: "Far side of the alley", text: "Leave distant spiders alone once your party can pass together.", at: [0.9985,0.3432], mobs: ["Deep Widow"] },
      ],
    },
    {
      id: "the-barons-bend", name: "The Baron’s bend",
      stage: 2, floor: 0, path: 0, span: [9,13],
      bosses: [1],
      goal: "Follow the street to the bend and fight with a wall behind the tank.",
      calls: [
        { type: "pull", title: "Skeletal Soldiers and Mages", text: "Draw one pack of three back from the bend. Pull any crossing Shrieking Banshee separately.", at: [0.9519,0.6381], mobs: ["Skeletal Soldier","Skeletal Mage"] },
        { type: "boss", title: "The Baron", text: "Top off the tank before Knockout. Reclaim him as the stun ends.", at: [0.8833,0.7013] },
        { type: "skip", title: "Crest search", text: "Pass the side rooms unless someone wants to search for the Crest." },
        { type: "skip", title: "Living Monstrosity", text: "Stay on the street and leave the Monstrosity on the outside of the bend.", at: [1.0337,0.6973], mobs: ["Living Monstrosity"] },
      ],
    },
    {
      id: "lordamere-overlook", name: "Lordamere Overlook",
      stage: 3, floor: 0, path: 0, span: [13,20],
      goal: "Follow the street around the rubble to the ruined house.",
      calls: [
        { type: "pull", title: "Flesh Golem patrol", text: "Tag it alone. Stand against a wall so its knockback cannot reach the next pack.", at: [0.6907,0.6911], mobs: ["Flesh Golem"] },
        { type: "move", title: "Street junction", text: "Continue along the street for Market Square, or enter the house for Viktor.", at: [0.631,0.6443] },
      ],
    },
    {
      id: "the-ruined-fireplace", name: "The ruined fireplace",
      stage: 3, floor: 0, path: 0, span: [20,22],
      bosses: [2],
      detour: true,
      goal: "Take the short spur to the house only for the fireplace encounter.",
      calls: [
        { type: "skip", title: "Fireplace", text: "Walk past without clicking to bypass the event.", at: [0.5645,0.6437] },
        { type: "boss", title: "Viktor the Vile", text: "Start with full mana. Catch five waves, then pick up Viktor.", at: [0.564,0.6442] },
        { type: "move", title: "Back to the street", text: "Retrace the house spur to the Overlook junction.", at: [0.631,0.6443] },
      ],
    },
    {
      id: "market-square-statue", name: "Market Square statue",
      stage: 3, floor: 0, path: 0, span: [23,26],
      bosses: [3],
      optionalBoss: true,
      goal: "Stay wide of the statue on the way through, or approach for the wave event.",
      calls: [
        { type: "skip", title: "Statue trigger", text: "Before the statue, steer the whole party around the outside of the square to bypass the wave trigger.", at: [0.6269,0.564] },
        { type: "boss", title: "The Abandoned", text: "If you approach the statue, gather three waves and then stun Life Drain.", at: [0.6123,0.5198] },
      ],
    },
    {
      id: "bjorks-ghoul-street", name: "Bjork’s ghoul street",
      stage: 4, floor: 0, path: 0, span: [26,31],
      bosses: [4],
      goal: "Clear enough of the ghoul street to catch Bjork alone on patrol.",
      calls: [
        { type: "pull", title: "Ragged Ghoul pack", text: "Tag one group back to the last corner. Focus the Ragged Ghoul before the ordinary Ghouls.", at: [0.6099,0.3655], mobs: ["Ghoul","Ragged Ghoul"] },
        { type: "boss", title: "Bjork", text: "Bring him to cleared ground and wait out his short Anti-Magic Shield.", at: [0.6035,0.3514] },
        { type: "skip", title: "Adjacent ghoul groups", text: "Leave them once the party and the tank’s knockback lane are clear.", at: [0.6611,0.4145], mobs: ["Ghoul","Ragged Ghoul"] },
      ],
    },
    {
      id: "rathmaels-yard", name: "Rath’mael’s yard",
      stage: 5, floor: 0, path: 0, span: [31,38],
      bosses: [5],
      goal: "Return to the street fork and follow the fence to the opening into the yard.",
      calls: [
        { type: "move", title: "Fence opening", text: "Keep the party on the street until you can walk into the yard.", at: [0.6528,0.4389] },
        { type: "pull", title: "Ghouls by the fence", text: "Pull the nearest ghouls back to the opening if they block the group.", at: [0.6724,0.4773], mobs: ["Ghoul","Ragged Ghoul"] },
        { type: "skip", title: "Rooftop detour", text: "Leave the gargoyle rooftops for a separate Crest search." },
        { type: "boss", title: "Rath’mael", text: "Pull into open space. Step out of Flamestrike, then bring him back to you.", at: [0.6958,0.6223], mobs: ["Rath'mael"] },
      ],
    },
  ],
  28: [
    {
      id: "lost-marsh-trail", name: "Lost Marsh trail",
      stage: 1, floor: 0, path: 0, span: [0,15],
      goal: "Follow the entrance trail to the first stretch of open marsh.",
      calls: [
        { type: "pull", title: "Young Riptooths", text: "Pull each blocking trio back along the trail. Focus one crocolisk at a time.", at: [1.231,0.2299] },
        { type: "move", title: "Lakeshore", text: "Regroup at the shore before entering Saltspine’s patrol.", at: [1.0635,0.2875] },
      ],
    },
    {
      id: "saltspines-lakeshore", name: "Saltspine’s lakeshore",
      stage: 1, floor: 0, path: 0, span: [15,23],
      bosses: [0],
      goal: "Clear a pocket on the near bank while Saltspine is farther along the shore.",
      calls: [
        { type: "pull", title: "Marsh Skulkers and Elder Crocolisks", text: "Pull the nearest group back to this bank. Finish it before Saltspine returns.", at: [1.0446,0.3306] },
        { type: "boss", title: "Saltspine", text: "Tag him alone. Ranged stay clear of Dust Storm while the tank holds through the slow.", at: [0.8204,0.3953] },
        { type: "skip", title: "Opposite shore", text: "Stay on your bank and leave the distant crocolisks." },
      ],
    },
    {
      id: "stalkers-thicket", name: "Stalker’s Thicket",
      stage: 2, floor: 0, path: 0, span: [23,34],
      goal: "Turn west from the lake and clear a lane through the tall grass.",
      calls: [
        { type: "pull", title: "Hidden Thicket Lurkers and Stalkers", text: "Probe one patch at a time. Raptors hide in trios and can drag more into combat.", at: [0.6956,0.4686] },
        { type: "skip", title: "Outer grass", text: "Leave patches beyond fear range once the party has a cleared retreat." },
      ],
    },
    {
      id: "shadetooths-patrol", name: "Shadetooth’s patrol",
      stage: 2, floor: 0, path: 0, span: [34,38],
      bosses: [1],
      goal: "Wait on the cleared thicket trail for the raptor and his two escorts.",
      calls: [
        { type: "boss", title: "Shadetooth and two Thicket Hunters", text: "Gather all three, kill the Hunters, then stun Shadetooth’s low-health enrage.", at: [0.4761,0.4714] },
        { type: "move", title: "Toward the dig", text: "Check that a feared player cannot run into uncleared grass before engaging.", at: [0.4452,0.4496] },
      ],
    },
    {
      id: "lost-dig-site", name: "Lost Dig Site",
      stage: 3, floor: 0, path: 0, span: [38,49],
      goal: "Follow the trail through the dig to the northern fork.",
      calls: [
        { type: "pull", title: "Oil Slimes", text: "Bring the slimes crossing the trail back toward the dig before taking the northern fork.", at: [0.1719,0.4788] },
        { type: "skip", title: "Daewyn’s tent", text: "Visit for Songblade Search if needed, then rejoin the trail." },
        { type: "move", title: "Northern fork", text: "Take the short northern branch for Horrors in the Highland, otherwise continue past it.", at: [0.125,0.4689] },
      ],
    },
    {
      id: "highland-horror-clearing", name: "Highland Horror clearing",
      stage: 3, floor: 0, path: 1, span: [0,4],
      bosses: [2],
      detour: true,
      goal: "Turn north from the dig only for the Alliance quest, then double back.",
      calls: [
        { type: "pull", title: "Slimes around the Horror", text: "Bring the nearest slimes back down the spur before tagging the quest boss.", at: [0.1217,0.4244] },
        { type: "boss", title: "Highland Horror", text: "Interrupt Wild Regeneration. Stay in healing range through the group root.", at: [0.1217,0.3734] },
        { type: "skip", title: "Northern clearing", text: "The Guardian route bypasses this branch entirely." },
      ],
    },
    {
      id: "guardian-approach", name: "Guardian approach",
      stage: 4, floor: 0, path: 0, span: [49,65],
      goal: "Curve around from the dig toward the raised wooden platform.",
      calls: [
        { type: "pull", title: "Dragonmaw in your lane", text: "Pull blocking Warders and Saboteurs back down the approach. Move out of bomb throws.", at: [0.3217,0.7291] },
        { type: "move", title: "Wooden platform", text: "Regroup with Ardin Grassman on the platform if anyone needs Heartwoven.", at: [0.4497,0.6989] },
      ],
    },
    {
      id: "site-of-the-guardian", name: "Site of the Guardian",
      stage: 4, floor: 0, path: 0, span: [65,70],
      bosses: [3],
      goal: "Clear the platform before anyone touches the construct’s control panel.",
      calls: [
        { type: "move", title: "Archival Panel", text: "Use the panel beside the column on the construct’s right after the group is ready.", at: [0.4752,0.6603] },
        { type: "boss", title: "Relic Guardian", text: "Face Arcing Smash away. Reestablish threat after knockback and keep ranged out of Stomp.", at: [0.5053,0.6589] },
        { type: "skip", title: "Quest tents", text: "Go back to the tents only if the group still needs their items." },
      ],
    },
  ],
  31: [
    {
      id: "underbelly-entrance", name: "Underbelly entrance",
      stage: 1, floor: 0, path: 0, span: [0,11],
      goal: "Unlock the grate and follow the sewer bends, pulling casters back around each corner.",
      calls: [
        { type: "move", title: "Locked grate", text: "Get the key from Modera after Southshore’s An Alarming Request before entering.", at: [0.2812,0.8375] },
        { type: "pull", title: "Fallen Mages and Warriors", text: "Break line of sight on a bend so the Frostbolt casters join the melee pack.", at: [0.6414,0.6123] },
      ],
    },
    {
      id: "grave-knights-chamber", name: "Grave Knight’s chamber",
      stage: 1, floor: 0, path: 0, span: [11,17],
      bosses: [0],
      goal: "Hold at the near doorway while the Grave Knight patrols past the necromancers.",
      calls: [
        { type: "pull", title: "Kirin Tor Necromancers", text: "Pull nearby necromancers toward the entrance bend while Atrexis patrols away. Collect raised skeletons.", at: [0.7458,0.5504] },
        { type: "boss", title: "Atrexis the Grave Knight", text: "Hold the first skeletons and finish Atrexis before he raises another wave.", at: [0.8056,0.5124] },
      ],
    },
    {
      id: "purple-summoning-circle", name: "Purple summoning circle",
      stage: 1, floor: 0, path: 1, span: [0,16],
      bosses: [1],
      detour: true,
      goal: "Follow the side passage across from Atrexis only if the party has a Tome of Dalaran.",
      calls: [
        { type: "skip", title: "Tome chamber", text: "Leave this side passage alone on a direct run.", at: [0.8056,0.5124] },
        { type: "boss", title: "Lyn the Ignored", text: "Use the tome at the circle. Collect skeletons and remove Curse of Thorns.", at: [1.0282,0.1757] },
        { type: "move", title: "Sewer junction", text: "Return by the same passage to Atrexis’s chamber.", at: [0.8056,0.5124] },
      ],
    },
    {
      id: "sewer-exit", name: "Sewer exit",
      stage: 1, floor: 0, path: 0, span: [17,22],
      goal: "Continue through the sewer passage to the way up into the city.",
      calls: [
        { type: "pull", title: "Undead blocking the passage", text: "Bring spellcasters back around a bend before the party moves up.", at: [0.9319,0.5728] },
        { type: "move", title: "Surface exit", text: "Regroup at the street exit. Take the left-hand route to the Violet Hold.", at: [1.1031,0.5461] },
      ],
    },
    {
      id: "sewer-mouth-to-violet-hold", name: "Sewer mouth to Violet Hold",
      stage: 2, floor: 1, path: 0, span: [0,7],
      walk: [[0.8174,0.754],[0.8262,0.7678],[0.785,0.8095],[0.7515,0.767],[0.7573,0.7476]],
      goal: "Leave the Underbelly and turn left toward the hold at the street junction.",
      calls: [
        { type: "move", title: "Street junction", text: "Keep the group on your side of the street as you head for the hold.", at: [0.7573,0.7476] },
        { type: "skip", title: "Krasus’ Landing", text: "Save the landing patrol for the return trip." },
      ],
    },
    {
      id: "the-violet-hold", name: "The Violet Hold",
      stage: 2, floor: 1, path: 0, span: [6,14],
      bosses: [2],
      goal: "From the sewer exit take the left street to the hold, then clear inside from the doorway.",
      calls: [
        { type: "pull", title: "All mobs in the hold", text: "Finish every group inside before the boss. Survivors join Mana Devourer.", at: [0.6719,0.735] },
        { type: "boss", title: "Mana Devourer", text: "Start with the healer full on mana and burn through Debilitate.", at: [0.6212,0.7262] },
        { type: "skip", title: "Side streets", text: "Leave the buildings away from the hold’s approach." },
      ],
    },
    {
      id: "krasus-landing", name: "Krasus’ Landing",
      stage: 3, floor: 1, path: 0, span: [14,3],
      bosses: [3],
      goal: "Retrace the street from the Violet Hold to the open landing.",
      calls: [
        { type: "pull", title: "Landing approach", text: "Make space around the platform before pulling. Keep ranged players clear of street packs.", at: [0.7515,0.767] },
        { type: "boss", title: "Arcane Anomaly", text: "Stay close enough to circle around the rotating Focal Blast.", at: [0.7983,0.8375] },
        { type: "skip", title: "Outer street packs", text: "Dodge around the boss on the landing itself." },
      ],
    },
    {
      id: "landing-to-runeweaver-square", name: "Landing to Runeweaver Square",
      stage: 4, floor: 1, path: 0, span: [3,26],
      walk: [[0.7983,0.8371],[0.7853,0.8197],[0.785,0.8095],[0.7515,0.767],[0.7573,0.7476],[0.7531,0.7382],[0.711,0.735],[0.6996,0.7262],[0.6843,0.7263],[0.6773,0.7008],[0.6861,0.694],[0.7062,0.6952],[0.7377,0.6653],[0.7295,0.6525],[0.7311,0.6166],[0.7556,0.5946],[0.7531,0.5752],[0.7847,0.5467]],
      goal: "Retrace to the hold junction and head north through the streets to Runeweaver Square.",
      calls: [
        { type: "move", title: "North street", text: "From the hold approach take the street north toward the square.", at: [0.7377,0.6653] },
        { type: "skip", title: "Grindle’s barrier", text: "Pass the square for now and continue toward the garden.", at: [0.7847,0.5467] },
      ],
    },
    {
      id: "south-bank-garden", name: "South-bank garden",
      stage: 4, floor: 1, path: 0, span: [26,34],
      bosses: [4],
      goal: "Cross Runeweaver Square and follow the street to the garden near the southern bank.",
      calls: [
        { type: "move", title: "Runeweaver Square", text: "Pass Grindle on this leg. Return here after the exchange.", at: [0.7847,0.5467] },
        { type: "pull", title: "Two Mana Phantoms", text: "Both start with Mana Burn. Assign interrupts before taking the patrol." },
        { type: "boss", title: "Arcanic Enigma", text: "Pick up the Manalings while the party kills the Phantoms.", at: [1.0107,0.5051] },
      ],
    },
    {
      id: "magus-commerce-exchange", name: "Magus Commerce Exchange",
      stage: 4, floor: 1, path: 0, span: [34,38],
      bosses: [5],
      goal: "Leave the garden and take the street into the trade quarter.",
      calls: [
        { type: "pull", title: "Fragmented Sentries on the street", text: "Turn their Arcing Smash away from the group if one blocks your way." },
        { type: "boss", title: "Unstable Sentinel", text: "Face it away. Back out of pulsing Malfunction or stun the cast.", at: [0.9228,0.4187] },
        { type: "skip", title: "Shop interiors", text: "Use the street to reach the square again." },
      ],
    },
    {
      id: "runeweaver-square", name: "Runeweaver Square",
      stage: 5, floor: 1, path: 0, span: [38,26],
      walk: [[0.9228,0.4191],[0.9258,0.4537],[0.9258,0.4572],[0.9069,0.4848],[0.9051,0.5036],[0.8114,0.5054],[0.7854,0.5342],[0.7847,0.5467]],
      bosses: [6],
      goal: "Return to the barrier in the square and regroup before speaking to Grindle Firespark.",
      calls: [
        { type: "move", title: "Grindle Firespark", text: "Speak to him to drop the barrier around the ancient.", at: [0.7847,0.5467] },
        { type: "boss", title: "Fel Ancient", text: "Move out of green pools immediately. Free an ally rooted in one.", at: [0.7779,0.5534] },
      ],
    },
    {
      id: "square-to-the-citadel-approach", name: "Square to the citadel approach",
      stage: 5, floor: 1, path: 0, span: [26,37],
      walk: [[0.7847,0.5467],[0.7854,0.5342],[0.8114,0.5054],[0.9051,0.5036],[0.9069,0.4848],[0.9258,0.4572],[0.9258,0.4537]],
      goal: "Leave the square, follow the street back toward the exchange and turn onto the citadel approach.",
      calls: [
        { type: "move", title: "Citadel turn", text: "Use the street past the exchange for the steps up to Modera.", at: [0.9258,0.4537] },
        { type: "skip", title: "Garden and exchange rooms", text: "Leave the cleared encounters behind." },
      ],
    },
    {
      id: "violet-citadel-and-purple-parlor", name: "Violet Citadel and Purple Parlor",
      stage: 5, floor: 1, path: 0, span: [38,46],
      bosses: [7],
      goal: "Head up the citadel steps. The whole party enters the portal Modera opens.",
      calls: [
        { type: "skip", title: "Side sanctum", text: "Stay on the approach to the citadel." },
        { type: "move", title: "Modera’s portal", text: "Gather before entering. The Shade appears as you step into the parlor.", at: [0.7691,0.2196] },
        { type: "boss", title: "Shade of the Archmage", text: "Move him off returning orbs. Step out before Arcane Explosion.", at: [0.7691,0.2196] },
      ],
    },
  ],
  38: [
    {
      id: "entrance-cave", name: "Entrance cave",
      stage: 1, floor: 0, path: 0, span: [0,3],
      goal: "Follow the cave up to dry ground. Separate the crab pulls before climbing.",
      calls: [
        { type: "pull", title: "Makrura Snappers", text: "Wait for Sunder Armor stacks to fall before adding hard-hitting Crawlers." },
        { type: "pull", title: "Chasm Crawlers", text: "Bring one pack back to the cleared cave. Keep it separate from the Snappers.", at: [1.1755,0.4495] },
      ],
    },
    {
      id: "zulalais-hill", name: "Zul’Alai’s hill",
      stage: 1, floor: 0, path: 0, span: [3,8],
      bosses: [0],
      goal: "Climb to the first hilltop and clear space around the troll.",
      calls: [
        { type: "pull", title: "Risen Sentries", text: "If Sentries block the climb, stay close to prevent their knockback charge." },
        { type: "boss", title: "Zul’Alai", text: "Leave the slam as he winds up. Save a defensive for his final 30%.", at: [1.0767,0.5622] },
        { type: "skip", title: "Central shark pool", text: "Stay out of the water with Zin’aka on the way to the naga stairs." },
      ],
    },
    {
      id: "naga-approach", name: "Naga approach",
      stage: 2, floor: 0, path: 0, span: [8,15],
      alsoBosses: [6],
      optionalBosses: [6],
      goal: "Follow the left rim of the central pool toward the naga stairs.",
      calls: [
        { type: "pull", title: "Brinescale Sorceresses", text: "Stop Fear before it sends a player into the neighboring packs.", at: [0.8293,0.7157] },
        { type: "skip", title: "Central pool and side groups", text: "Keep the group on the rim through the bend." },
        { type: "skip", title: "Gill", text: "Leave the rare alone when circling the pool. Move away from dynamite on a loot pull.", at: [0.9024,0.6164] },
      ],
    },
    {
      id: "vartakas-stairs-and-pearl", name: "Var’Taka’s stairs and pearl",
      stage: 2, floor: 0, path: 0, span: [15,20],
      bosses: [1],
      goal: "Use one of the stair pillars to bring both Priestesses to the tank.",
      calls: [
        { type: "pull", title: "Two Brinescale Priestesses", text: "Pull them back to a stair pillar to keep the left and right packs clear.", at: [0.7647,0.7286] },
        { type: "boss", title: "Var’Taka", text: "Turn his cleave away from the party before he harpoons someone.", at: [0.7719,0.7057] },
        { type: "move", title: "First Glowing Pearl", text: "Click it after the fight to weaken the western barrier.", at: [0.7716,0.7061] },
      ],
    },
    {
      id: "deep-archives-dive", name: "Deep Archives dive",
      stage: 3, floor: 0, path: 1, span: [0,1],
      alsoBosses: [6],
      detour: true,
      branch: "Deep Archives",
      optionalBosses: [6],
      goal: "For the underwater detour, enter the water by Var’Taka’s stairs and dive into the passage.",
      calls: [
        { type: "skip", title: "Underwater spur", text: "Pass the dive and take the rim to the wreck on a direct run.", at: [0.8833,0.6281] },
        { type: "move", title: "Ataal’Byzal passage", text: "Make sure everyone has breath before the group goes under.", at: [0.8613,0.6091] },
        { type: "skip", title: "Umbra’s murlocs", text: "Stay out of the murloc pocket. If hunting Umbra, clear the murlocs first." },
      ],
    },
    {
      id: "offering-chamber", name: "Offering chamber",
      stage: 3, floor: 1, path: 0, span: [0,11],
      bosses: [2],
      detour: true,
      branch: "Deep Archives",
      goal: "Follow the underwater passage until you find the Undying Offerings.",
      calls: [
        { type: "pull", title: "All Undying Offerings", text: "Sweep this end of the underwater passage for every Offering to awaken the elemental.", at: [0.9376,0.4947] },
        { type: "boss", title: "Primeval Elemental", text: "Fight close enough to reach the air opening overhead. Return to the surface by the same tunnel.", at: [1.0079,0.5578] },
      ],
    },
    {
      id: "pirate-wreck-approach", name: "Pirate wreck approach",
      stage: 4, floor: 0, path: 0, span: [20,44],
      bosses: [6],
      optionalBoss: true,
      goal: "Round the pool toward the wreck. Stop before entering Dreadrise’s patrol.",
      calls: [
        { type: "pull", title: "Saltseer Coroners", text: "Focus a Coroner and interrupt Healing Wave or Chain Lightning while the captain is away.", at: [0.8675,0.4248] },
        { type: "skip", title: "Pyromancer Braxton", text: "Keep clear of the rare by the wreck. For a loot pull, be ready for his stun.", at: [0.7734,0.347] },
      ],
    },
    {
      id: "captain-dreadrise-and-pearl", name: "Captain Dreadrise and pearl",
      stage: 4, floor: 0, path: 0, span: [43,47],
      bosses: [3],
      goal: "Catch Dreadrise away from the other pirates and finish the pearl pair.",
      calls: [
        { type: "boss", title: "Captain Dreadrise", text: "Break Abyssal Bubble on the trapped player. Interrupt Waterbolt Volley.", at: [0.8174,0.3602] },
        { type: "move", title: "Second Glowing Pearl", text: "Click it at the wreck, then head to the western barrier.", at: [0.8178,0.3605] },
      ],
    },
    {
      id: "western-barrier", name: "Western barrier",
      stage: 5, floor: 0, path: 0, span: [47,65],
      goal: "Use the dry route from the wreck to the western entrance. Both pearls must be active.",
      calls: [
        { type: "pull", title: "Profane Necromancers on the approach", text: "Interrupt Conjure Spirit before the summon completes." },
        { type: "move", title: "Barrier check", text: "If the way is closed, check both the wreck pearl and the naga pearl.", at: [0.6018,0.5241] },
      ],
    },
    {
      id: "deathless-marrows-chamber", name: "Deathless Marrow’s chamber",
      stage: 5, floor: 0, path: 0, span: [65,69],
      bosses: [4],
      goal: "Gather on the orb so the first wave can be cleaved while the group damages it.",
      calls: [
        { type: "pull", title: "Deathless Guardians and Sorcerers", text: "Collect the first wave on the orb. Prioritize the shield-stunning Guardians." },
        { type: "boss", title: "Deathless Marrow", text: "Commit damage to the orb when the first wave is under control.", at: [0.5201,0.5168] },
      ],
    },
    {
      id: "minloths-inner-chamber", name: "Min’loth’s inner chamber",
      stage: 5, floor: 0, path: 0, span: [69,76],
      bosses: [5],
      goal: "Follow the passage behind the orb into the last chamber.",
      calls: [
        { type: "move", title: "Inner passage", text: "Regroup before approaching the final troll.", at: [0.3851,0.5387] },
        { type: "boss", title: "Min’loth the Serpent", text: "Heal Deluge before the transformation. Cleanse the serpent’s party poison.", at: [0.3003,0.5051] },
      ],
    },
  ],
  43: [
    {
      id: "quarry-road", name: "Quarry road",
      stage: 1, floor: 0, path: 0, span: [0,4],
      goal: "Take the second right into the quarry. Watch the long road before pulling.",
      calls: [
        { type: "pull", title: "Mounted Twilight Outriders", text: "Let the three-rider patrol pass or bring it back by itself." },
        { type: "move", title: "Quarry turn", text: "Take the side road to the prisoners. The main gate comes later.", at: [0.3254,0.7263] },
      ],
    },
    {
      id: "groxs-quarry", name: "Grox’s quarry",
      stage: 1, floor: 0, path: 0, span: [4,12],
      bosses: [0],
      goal: "Open a pocket among the prisoners while Grox is patrolling elsewhere.",
      calls: [
        { type: "pull", title: "Redridge Prisoners", text: "Clear the nearest section and leave room to gather any further prisoner he calls.", at: [0.4334,0.7397] },
        { type: "boss", title: "Slavecrusher Grox", text: "Pick up the prisoners forced into the fight. Kill them before Bloodlust compounds the damage.", at: [0.4408,0.7365] },
        { type: "skip", title: "Far quarry groups", text: "Stay in the cleared pocket rather than clearing every work crew." },
      ],
    },
    {
      id: "training-yard", name: "Training yard",
      stage: 2, floor: 0, path: 0, span: [12,21],
      bosses: [1],
      goal: "Rejoin the road and pull from the edge of Zarmok’s training yard.",
      calls: [
        { type: "pull", title: "Twilight Peons and Grunts", text: "Stop a Peon running for help. Pull the Grunts while their commander walks away.", at: [0.4825,0.5988] },
        { type: "boss", title: "Twilight Commander Zarmok", text: "Step out of Rending Whirl and keep a defensive for 30%.", at: [0.6225,0.716] },
        { type: "skip", title: "Locked gate", text: "Use the uphill road past the gate. The gate is a return shortcut." },
      ],
    },
    {
      id: "upper-road-and-wolf-pen", name: "Upper road and wolf pen",
      stage: 3, floor: 0, path: 0, span: [22,39],
      bosses: [2],
      goal: "Follow the uphill road to the pen fork and take Ashka’s side.",
      calls: [
        { type: "pull", title: "Peon at the fence", text: "Kill the Peon on the pen approach before it alerts nearby packs.", at: [0.9219,0.5705] },
        { type: "boss", title: "Ashka, Snarlfang and Terrorhowl", text: "Take both wolves with Ashka. Stun the fixating wolf and kill the pets first.", at: [0.9448,0.5534] },
        { type: "move", title: "Pen fork", text: "Return to the fork after the wolves unless the party wants Tunk.", at: [0.9113,0.5971] },
      ],
    },
    {
      id: "tunks-forge", name: "Tunk’s forge",
      stage: 3, floor: 0, path: 1, span: [0,6],
      detour: true,
      goal: "Only follow the short forge branch if someone is doing Tunk’s moulding quest.",
      calls: [
        { type: "skip", title: "Forge detour", text: "Leave Tunk and the forge lane for a boss-only run.", at: [1.0166,0.489] },
        { type: "move", title: "Wolf pen fork", text: "After the quest interaction, return the same way.", at: [0.9448,0.5534] },
      ],
    },
    {
      id: "summoning-circle-approach", name: "Summoning circle approach",
      stage: 4, floor: 0, path: 0, span: [39,59],
      goal: "Backtrack from the pen fork and climb to Nar’gurk’s ritual grounds.",
      calls: [
        { type: "move", title: "Ritual approach", text: "Leave the wolf pen fork and take the upper path toward the circle.", at: [0.7231,0.511] },
        { type: "pull", title: "Krol’dok Shamans", text: "When a Shaman blocks the approach, pull it around a bend to group its Lightning Bolts." },
        { type: "skip", title: "Zalfan Moonshadow", text: "Leave the quest encounter alone unless the group needs Vengeance of the Highborne." },
      ],
    },
    {
      id: "nargurks-ritual", name: "Nar’gurk’s ritual",
      stage: 4, floor: 0, path: 0, span: [57,62],
      bosses: [3],
      goal: "Control or pull away the ritual casters before starting the boss.",
      calls: [
        { type: "pull", title: "Curseweaver and two Warlocks", text: "Isolate what you can. Assign crowd control to the remaining casters." },
        { type: "boss", title: "Nar’gurk", text: "Lower the converted ally to half health carefully to break the control.", at: [0.561,0.5725] },
      ],
    },
    {
      id: "bridge-gauntlet", name: "Bridge gauntlet",
      stage: 5, floor: 0, path: 0, span: [63,72],
      bosses: [4],
      goal: "Rejoin the upper road. Start the bridge only after the party has mana.",
      calls: [
        { type: "pull", title: "Two entrance Centurions", text: "Aggro at the bridge starts the gauntlet. Face them away and advance once they die.", at: [0.6495,0.5549] },
        { type: "pull", title: "Pairs of Krol’dok Brutes", text: "Pick up each pair as it reaches you and keep moving toward Toof.", at: [0.8172,0.535] },
        { type: "boss", title: "Bossman Toof and two Shamans", text: "Control or kill the Shamans first. Finish Toof to stop the Brute waves.", at: [0.9169,0.4495] },
      ],
    },
    {
      id: "muggs-house", name: "Mugg’s house",
      stage: 5, floor: 0, path: 0, span: [72,89],
      bosses: [5],
      goal: "Past the far end of the bridge, follow the climb to Mugg’s house.",
      calls: [
        { type: "pull", title: "Two Krol’dok Centurions", text: "Both guard Mugg. Control one or focus them down to reduce tank damage." },
        { type: "boss", title: "Overlord Mugg", text: "Pick him up on the floor with room for the party to spread between leaps.", at: [1.0195,0.1523] },
      ],
    },
  ],
  51: [
    {
      id: "prison-entrance-and-naga-hall", name: "Prison entrance and naga hall",
      stage: 1, floor: 0, path: 0, span: [0,6],
      goal: "At the entrance crossroad, go straight down the long hall to the naga wing.",
      calls: [
        { type: "pull", title: "Strashaz Soldiers", text: "Stack close on a Soldier pull to deny its long-range charge and knockback.", at: [0.5346,0.2656] },
        { type: "skip", title: "Side cells", text: "Only add extra naga if a player needs A Bit of Wet Work." },
      ],
    },
    {
      id: "cazasss-round-room", name: "Ca’zass’s round room",
      stage: 1, floor: 0, path: 0, span: [6,8],
      bosses: [0],
      goal: "At the end of the long hall, assign control and interrupts before pulling.",
      calls: [
        { type: "pull", title: "Two Strashaz Enchantresses", text: "Control one and stop the other’s Volley. Dispel Polymorph." },
        { type: "boss", title: "Tidemistress Ca’zass", text: "Rotate interrupts on Frostbolt Volley. Break roots and get out of Blizzard.", at: [0.5083,0.6881] },
        { type: "move", title: "Return corridor", text: "Go back toward the entrance crossroad after the boss.", at: [0.5167,0.5091] },
      ],
    },
    {
      id: "wrexs-central-hub", name: "Wrex’s central hub",
      stage: 2, floor: 0, path: 0, span: [9,18],
      walk: [[0.5335,0.4003],[0.5352,0.3344],[0.5573,0.3529],[0.5938,0.3485],[0.6543,0.3529],[0.6667,0.3412],[0.7008,0.3353],[0.7619,0.3342],[0.84,0.3368]],
      goal: "Facing down the naga hall, turn left at the entrance crossroad. Bring the party to the approach corridor outside Wrex’s round room.",
      calls: [
        { type: "pull", title: "Alcaz Jailers", text: "Bring guards out to the corridor and face their cleaves away. Stop fleeing targets.", at: [0.84,0.3368] },
        { type: "skip", title: "Wrex on patrol", text: "Wait for him to enter another room before every trash pull." },
        { type: "move", title: "Round room entrance", text: "Park the party here, well back from the hub. Wrex patrols through all three side rooms.", at: [0.84,0.3368] },
      ],
    },
    {
      id: "wrex-left-guard-room", name: "Wrex’s left guard room",
      stage: 2, floor: 0, path: 0, span: [17,20],
      walk: [[0.84,0.3368],[0.893,0.3375],[0.965,0.3375],[0.965,0.2075],[0.965,0.3375],[0.893,0.3375],[0.84,0.3368]],
      goal: "Facing the round chamber from the entrance corridor, the first spoke is on your left. Start with whichever room Wrex has just left.",
      calls: [
        { type: "pull", title: "Left cell block", text: "Tag available guards here and pull them all the way back to the entrance corridor.", at: [0.965,0.2075] },
        { type: "move", title: "Fallback corridor", text: "Finish fleeing guards here before Wrex returns.", at: [0.84,0.3368] },
      ],
    },
    {
      id: "wrex-far-guard-room", name: "Wrex’s far guard room",
      stage: 2, floor: 0, path: 0, span: [17,20],
      walk: [[0.84,0.3368],[0.893,0.3375],[0.965,0.3375],[1.105,0.3375],[0.965,0.3375],[0.893,0.3375],[0.84,0.3368]],
      goal: "The far spoke is directly opposite the entrance corridor. Let Wrex patrol elsewhere before entering.",
      calls: [
        { type: "pull", title: "Far cell block", text: "Tag the far room’s guards and retreat through the hub into your cleared corridor.", at: [1.105,0.3375] },
        { type: "move", title: "Fallback corridor", text: "Face cleaving Jailers away and stop any guard fleeing back into the hub.", at: [0.84,0.3368] },
      ],
    },
    {
      id: "wrex-right-guard-room", name: "Wrex’s right guard room",
      stage: 2, floor: 0, path: 0, span: [17,20],
      walk: [[0.84,0.3368],[0.893,0.3375],[0.965,0.3375],[0.965,0.47],[0.965,0.3375],[0.893,0.3375],[0.84,0.3368]],
      goal: "Facing into the hub, take the spoke on the right. Check it even if Wrex has already passed through.",
      calls: [
        { type: "pull", title: "Right cell block", text: "Bring the guards out of this room and back to the same safe corridor.", at: [0.965,0.47] },
        { type: "move", title: "Fallback corridor", text: "Once this spoke is empty, sweep the central chamber for survivors.", at: [0.84,0.3368] },
      ],
    },
    {
      id: "wrexs-cleared-chamber", name: "Wrex’s cleared chamber",
      stage: 2, floor: 0, path: 0, span: [17,20],
      walk: [[0.84,0.3368],[0.893,0.3375],[0.965,0.3375]],
      bosses: [1],
      goal: "Confirm that all three spokes and the round hub are empty. Then intercept Wrex as he returns.",
      calls: [
        { type: "pull", title: "Central chamber", text: "Kill any remaining guards in the round chamber before you tag Wrex.", at: [0.965,0.3375] },
        { type: "boss", title: "Overseer Wrex", text: "His guard call reaches the hub and all three rooms. Loot the keyring after the kill.", at: [0.965,0.3375] },
      ],
    },
    {
      id: "keyed-doors-and-stairwell", name: "Keyed doors and stairwell",
      stage: 3, floor: 0, path: 0, span: [20,37],
      goal: "Return to the crossroad. Facing the naga hall, take the right branch and use Wrex’s key.",
      calls: [
        { type: "skip", title: "The Questioner", text: "Leave him alive for Mason’s quest. Turn toward the stairs instead.", at: [0.3589,0.3342] },
        { type: "move", title: "Maximum Security stairs", text: "Group up before descending to the lower pavilion.", at: [0.3589,0.3953] },
      ],
    },
    {
      id: "katerinas-room", name: "Katerina’s room",
      stage: 3, floor: 1, path: 0, span: [0,6],
      bosses: [2],
      goal: "Follow the lower corridor to Katerina with both of her healers.",
      calls: [
        { type: "pull", title: "Two Alcaz Chaplains", text: "Control one and interrupt heals from the other." },
        { type: "boss", title: "Katerina the Cleaner", text: "Heal the Garrote victim above 90% and cleanse the tank’s poison.", at: [0.5714,0.5344] },
        { type: "skip", title: "Commander Folkar", text: "Pass the Horde quest giver in the cell behind Katerina." },
      ],
    },
    {
      id: "maximum-security-passage", name: "Maximum Security passage",
      stage: 4, floor: 1, path: 0, span: [6,14],
      goal: "Take the passage on to Zarla’s larger hall at the end of the lower floor.",
      calls: [
        { type: "pull", title: "Alcaz guards in the passage", text: "Use the last cleared bend for each pull. Face Jailers away and interrupt Chaplain heals.", at: [0.6549,0.7027] },
        { type: "skip", title: "Folkar’s cell spur", text: "Stay on the passage to Zarla rather than doubling back into the side cell." },
      ],
    },
    {
      id: "zarlas-hall-and-masons-cell", name: "Zarla’s hall and Mason’s cell",
      stage: 4, floor: 1, path: 0, span: [14,17],
      bosses: [3],
      goal: "Use one of the torch pillars to make the caster step out of her Flamestrike.",
      calls: [
        { type: "boss", title: "Zarla Ober → Blazeroar", text: "At 30% turn the dragon away and keep her breath off the party.", at: [0.9873,0.7086] },
        { type: "move", title: "Mason Connery’s cell", text: "After the kill, everyone takes Mason’s quest before leaving the hall.", at: [0.987,0.7083] },
        { type: "skip", title: "Prisoner quest return", text: "If the group only wanted Blazeroar, its boss run ends here." },
      ],
    },
    {
      id: "back-to-the-upper-pavilion", name: "Back to the upper pavilion",
      stage: 5, floor: 1, path: 0, span: [17,31],
      goal: "Retrace the lower passage past Katerina and climb the cleared stairwell.",
      calls: [
        { type: "move", title: "Maximum Security exit", text: "Follow your original corridor back up. Bring everyone with the prisoner quest.", at: [0.3931,0.5432] },
        { type: "skip", title: "Cleared side cells", text: "Use the return lane and leave the other cells closed." },
      ],
    },
    {
      id: "the-questioners-chamber", name: "The Questioner’s chamber",
      stage: 5, floor: 0, path: 1, span: [0,7],
      bosses: [4],
      goal: "At the upper landing take the north hall to the Questioner.",
      calls: [
        { type: "pull", title: "Interrogation guards", text: "Thin the room with separate pulls before tagging the boss.", at: [0.3545,0.2308] },
        { type: "boss", title: "The Questioner", text: "Interrupt Drain Life. Loot the Ornate Shackle Key.", at: [0.3692,0.1449] },
        { type: "move", title: "Return key to Mason", text: "Retrace to Maximum Security and use the key at Mason’s cell in Zarla’s hall.", at: [0.3589,0.3953] },
      ],
    },
  ],
  58: [
    {
      id: "blackmaw-grove", name: "Blackmaw Grove",
      stage: 1, floor: 0, path: 0, span: [0,4],
      walk: [[0.3105,0.6706],[0.4307,0.5307],[0.4645,0.513],[0.5809,0.4744],[0.6192,0.4396],[0.7383,0.4261],[0.7571,0.4243]],
      goal: "Use the grove trail to reach the outdoor junction before entering the hold.",
      calls: [
        { type: "pull", title: "Bloated Grizzlies on the trail", text: "Stop beside cleared ground. Have melee back off before a dying grizzly explodes." },
        { type: "move", title: "Outdoor junction", text: "For Withermaw, take the trail to Festering Grotto. For Varrox, continue toward the eastern bridge.", at: [0.7571,0.4243] },
      ],
    },
    {
      id: "defiled-peak", name: "Defiled Peak",
      stage: 1, floor: 0, path: 2, span: [0,1],
      bosses: [0],
      alsoBosses: [8],
      detour: true,
      optionalBosses: [8],
      goal: "Optional uphill branch for Impaan. Return to the grove to continue.",
      calls: [
        { type: "skip", title: "Peak trail", text: "Bypass the climb on the route to Varrox." },
        { type: "boss", title: "Impaan the Imprisoner", text: "Interrupt the tank-targeted bolts. When three imps appear, kill all three to remove the shield.", at: [0.6461,0.7116] },
        { type: "skip", title: "Mopes", text: "A player found this rare near Impaan. Pass him on the way to the peak, or interrupt Shadow Bolt for a loot pull." },
      ],
    },
    {
      id: "grotto-cave-approach", name: "Grotto cave approach",
      stage: 1, floor: 0, path: 1, span: [2,0],
      detour: true,
      branch: "Festering Grotto",
      goal: "At the grove junction, take the north trail for the Withermaw detour. The same trail returns you to Bonesnout’s route.",
      calls: [
        { type: "move", title: "Cave entrance", text: "Enter Festering Grotto for Withermaw and the beast quest.", at: [0.7221,0.3192] },
      ],
    },
    {
      id: "festering-grotto", name: "Festering Grotto",
      stage: 1, floor: 1, path: 0, span: [4,19],
      bosses: [1],
      alsoBosses: [7],
      detour: true,
      branch: "Festering Grotto",
      optionalBosses: [7],
      goal: "Enter the grotto and follow its winding passage to Withermaw. The map starts just inside the entrance. Retrace the passage after the fight.",
      calls: [
        { type: "pull", title: "Grotto approach", text: "Clear back along the last bend so Withermaw’s fear cannot reach a fresh pack.", at: [0.4839,0.4744] },
        { type: "boss", title: "Withermaw", text: "Collect the Flesh Maggots and clear them regularly. Keep the healer protected through fear.", at: [0.3516,0.4773] },
        { type: "skip", title: "Grotto branch", text: "On a Varrox run, stay outside and head for Bonesnout’s Thicket." },
        { type: "skip", title: "Tunnelweb Matriarch", text: "A stealthed Matriarch has been seen by the pit of rats on the way to Withermaw. Cleanse poison if she appears." },
      ],
    },
    {
      id: "bonesnouts-thicket", name: "Bonesnout’s Thicket",
      stage: 2, floor: 0, path: 1, span: [2,8],
      bosses: [2],
      optionalBoss: true,
      goal: "Reach the clearing before the suspension bridge. Watch Bonesnout’s patrol before committing.",
      calls: [
        { type: "pull", title: "Four Legashi Ritualists", text: "Stage on the approach to the clearing. Kill all four Ritualists while Bonesnout patrols away.", at: [0.9408,0.5504] },
        { type: "boss", title: "Bonesnout the Unbroken", text: "Take him only after all four buffs are gone. Ranged stay clear of Stomp.", at: [0.9581,0.5769] },
        { type: "skip", title: "Shielded boar", text: "For the bridge alone, let Bonesnout move clear of your crossing." },
      ],
    },
    {
      id: "thicket-rare-branch", name: "Thicket rare branch",
      stage: 2, floor: 0, path: 3, span: [0,1],
      bosses: [7],
      detour: true,
      goal: "Leave the outdoor rare branch unless the party wants a detour.",
      calls: [
        { type: "skip", title: "Moontouched Wanderer", text: "If up, bypass the rare’s spur. For a loot pull, dispel Moonfire.", at: [1.002,0.675] },
      ],
    },
    {
      id: "eastern-suspension-bridge", name: "Eastern suspension bridge",
      stage: 2, floor: 0, path: 1, span: [8,10],
      goal: "Cross together and use the entrance to the underground hold.",
      calls: [
        { type: "move", title: "Hold entrance", text: "Finish any pursuing outdoor mob before crossing the threshold.", at: [1.1718,0.5095] },
        { type: "skip", title: "Outdoor side paths", text: "Keep the party together on the crossing and leave the other outdoor rare spurs behind." },
      ],
    },
    {
      id: "hollow-trunk-bridge", name: "Hollow-trunk bridge",
      stage: 3, floor: 2, path: 0, span: [1,24],
      goal: "Inside the Fallen Grove, take the left-hand corridor across the hollow trunk.",
      calls: [
        { type: "pull", title: "Blackmaw Champions", text: "Take a Champion back to cleared ground before its fear sends players running." },
        { type: "pull", title: "Blackmaw Headhunters", text: "Move into melee when one fires from range. Cleanse its poison." },
        { type: "move", title: "Inner tunnels", text: "Continue around the bend on the same level to reach the fork for Bramblesnap and the Elders.", at: [0.4454,0.6574] },
      ],
    },
    {
      id: "fallen-grove-junction", name: "Fallen Grove junction",
      stage: 3, floor: 2, path: 1, span: [4,5],
      walk: [[0.4454,0.6574],[0.4683,0.6618],[0.4935,0.6538],[0.5167,0.6386],[0.5339,0.6194],[0.545,0.5932],[0.549,0.572],[0.549,0.5477],[0.547,0.5295],[0.5436,0.5153]],
      goal: "Follow the curving wooden passage to the three-way junction. The side passage reaches Bramblesnap. The other passage leads to the Elders.",
      calls: [
        { type: "skip", title: "Spirit branch", text: "Turn along the outer passage only for Elder Bramblesnap’s ritual.", at: [0.5436,0.5153] },
        { type: "move", title: "Crossing", text: "Bring the party around the curve together before choosing a branch.", at: [0.5399,0.6113] },
      ],
    },
    {
      id: "bramblesnaps-ritual", name: "Bramblesnap’s ritual",
      stage: 3, floor: 2, path: 1, span: [4,7],
      bosses: [3],
      detour: true,
      goal: "From the fork, follow the marked passage to its last visible threshold. Continue in-game to Bramblesnap for the ritual, then return to the fork.",
      calls: [
        { type: "skip", title: "Bramblesnap’s event", text: "Pass this branch if you are going straight down. Speaking to the elder starts the event.", at: [0.5436,0.5153] },
        { type: "boss", title: "Unbound Spirit", text: "Marker shows the approach. At the elder, protect him and kill the Profane Totem he channels on. Repeat for all three.", at: [0.6975,0.4448] },
      ],
    },
    {
      id: "passage-into-the-elders", name: "Passage into the Elders",
      stage: 4, floor: 2, path: 1, span: [4,0],
      goal: "At the three-way junction, follow the inner passage to the floor change for the Depths of the Elders.",
      calls: [
        { type: "move", title: "Elders entrance", text: "Take the passage here and continue downhill with the wall on your right.", at: [0.5391,0.366] },
      ],
    },
    {
      id: "elders-tunnel", name: "Elders’ tunnel",
      stage: 4, floor: 3, path: 0, span: [28,16],
      goal: "Follow the passage down and check the right-hand branch for Bloodmane.",
      calls: [
        { type: "pull", title: "Champion packs", text: "Fight at the last cleared bend so Terrifying Roar has somewhere safe to send the party.", at: [0.9204,0.1898] },
        { type: "skip", title: "Bloodmane’s branch", text: "Pass the room if the group needs neither the ritual totem nor boss loot." },
      ],
    },
    {
      id: "bloodmanes-ritual-room", name: "Bloodmane’s ritual room",
      stage: 4, floor: 3, path: 0, span: [16,15],
      bosses: [4],
      detour: true,
      goal: "Thin the non-elite worshippers before tagging the shaman.",
      calls: [
        { type: "pull", title: "Blackmaw Devotees", text: "Pull the Devotees back toward the entrance before tagging Bloodmane.", at: [0.6891,0.3163] },
        { type: "boss", title: "Elder Shaman Bloodmane", text: "Pick up both Feral Spirits before damage starts. Kick Chain Lightning.", at: [0.6461,0.3529] },
      ],
    },
    {
      id: "lasher-passage-and-burrow-ramp", name: "Lasher passage and burrow ramp",
      stage: 5, floor: 3, path: 0, span: [15,0],
      goal: "Follow the descending passage past the Flesh-Eating Lasher to the burrow.",
      calls: [
        { type: "pull", title: "Flesh-Eating Lasher", text: "Clear the passage when the lasher blocks the descent. Fight from already cleared ground." },
        { type: "move", title: "Burrow entrance", text: "Regroup before the ramp and take the right-hand way toward Behemoth.", at: [0.6855,0.8551] },
      ],
    },
    {
      id: "clawberts-chamber", name: "Clawbert’s chamber",
      stage: 5, floor: 4, path: 1, span: [23,8],
      bosses: [5],
      goal: "Approach the two bosses together on the lower route. Leave space around the tank.",
      calls: [
        { type: "boss", title: "Clawbert and Blackmaw Behemoth", text: "Kill Clawbert first. Interrupt the roar and step out of Whirlwind.", at: [0.8468,0.3514] },
        { type: "move", title: "Drop to Varrox", text: "Gather the whole group at the hole in the room. Send the tank down first." },
      ],
    },
    {
      id: "drop-to-forbidden-magic", name: "Drop to Forbidden Magic",
      stage: 5, floor: 4, path: 1, span: [8,0],
      goal: "After Behemoth dies, gather at the hole in his room and drop to the pool together.",
      calls: [
        { type: "move", title: "Pool drop", text: "Send the tank through the hole first and regroup below.", at: [0.9785,0.2855] },
      ],
    },
    {
      id: "varroxs-pool", name: "Varrox’s pool",
      stage: 5, floor: 5, path: 0, span: [5,7],
      bosses: [6],
      goal: "Land together in the pool beneath Behemoth and move the boss toward the edge.",
      calls: [
        { type: "boss", title: "Varrox Bleakhoof", text: "When he grips a player, everyone else moves away to give the explosion room.", at: [0.873,0.5681] },
      ],
    },
    {
      id: "forbidden-magic-rare", name: "Forbidden Magic rare",
      stage: 5, floor: 5, path: 0, span: [6,7],
      bosses: [8],
      detour: true,
      goal: "The route map places Gortek’s possible sighting south of Varrox. Stay at the pool to finish the direct run.",
      calls: [
        { type: "skip", title: "Gortek the Apprentice", text: "Leave Gortek unless the group wants the rare. Interrupt Lightning Bolt if fighting.", at: [0.8951,0.6501] },
      ],
    },
  ],
  60: [
    {
      id: "pond-and-abandoned-camp", name: "Pond and abandoned camp",
      stage: 1, floor: 0, path: 0, span: [0,2],
      walk: [[0.0366,0.3953],[0.1406,0.3949],[0.2832,0.4384],[0.2754,0.4422]],
      goal: "Drop into the pond together and regroup at the abandoned camp before choosing the red hillside.",
      calls: [
        { type: "move", title: "Abandoned camp", text: "Pool 15 crystals of each color. One player must hold all 15 at each panel.", at: [0.1406,0.3949] },
        { type: "skip", title: "Open plains herds", text: "Keep to the road and southern hillside rather than crossing the herds." },
      ],
    },
    {
      id: "red-hillside", name: "Red hillside",
      stage: 1, floor: 0, path: 1, span: [0,6],
      bosses: [0],
      goal: "Climb the slope south of the waterfall to the Red Archival Panel.",
      calls: [
        { type: "pull", title: "Fire elementals", text: "Clear the slope and the space at the panel before the red stack is spent.", at: [0.3497,0.5155] },
        { type: "boss", title: "Cinder", text: "Spend 15 red crystals. Cover the second-threat player when the tank is incapacitated.", at: [0.2373,0.675] },
      ],
    },
    {
      id: "red-hillside-descent", name: "Red hillside descent",
      stage: 2, floor: 0, path: 1, span: [6,0],
      goal: "Retrace the cleared slope from the red panel to the road where Titanosaur patrols.",
      calls: [
        { type: "move", title: "Road junction", text: "Hold the party together at the foot of the slope and look for the devilsaur.", at: [0.2754,0.4422] },
      ],
    },
    {
      id: "titanosaurs-road", name: "Titanosaur’s road",
      stage: 2, floor: 0, path: 0, span: [1,3],
      walk: [[0.2754,0.4422],[0.2832,0.4384],[0.369,0.4376],[0.4386,0.4228]],
      bosses: [5],
      optionalBoss: true,
      goal: "Cross the wide road together and turn north at the fork toward the twin waterfalls.",
      calls: [
        { type: "skip", title: "Titanosaur patrol", text: "Wait for a safe gap and cross as a group. Its fear can send players into packs.", at: [0.2754,0.4422] },
        { type: "pull", title: "Devilsaur blocking the road", text: "If a pull is necessary, fight in the cleared patch with room behind the tank." },
      ],
    },
    {
      id: "waterfall-cave", name: "Waterfall cave",
      stage: 2, floor: 0, path: 0, span: [32,34],
      walk: [[0.4386,0.4228],[0.3095,0.3239],[0.2172,0.2178],[0.1992,0.1977]],
      bosses: [1],
      goal: "From the road fork, go north behind the left waterfall and enter the cave with the Blue Archival Panel.",
      calls: [
        { type: "pull", title: "Cave guards", text: "Regroup at the waterfall approach. Clear the cave before anyone uses the panel.", at: [0.2172,0.2178] },
        { type: "boss", title: "Snowtalon", text: "Spend 15 blue. Face Snowtalon away and keep the healer clear of silencing crystals.", at: [0.1992,0.1977] },
      ],
    },
    {
      id: "waterfall-to-main-road", name: "Waterfall to the main road",
      stage: 3, floor: 0, path: 0, span: [34,32],
      walk: [[0.1992,0.1977],[0.2172,0.2178],[0.3095,0.3239],[0.4386,0.4228]],
      goal: "Leave the blue panel by the same waterfall. Return to the wide road and turn east.",
      calls: [
        { type: "move", title: "Waterfall exit", text: "Retrace through the spray with everyone together.", at: [0.2172,0.2178] },
        { type: "move", title: "Paved road", text: "Turn east at the fork toward the hunting raptors.", at: [0.4386,0.4228] },
      ],
    },
    {
      id: "path-to-the-northern-gate", name: "Path to the northern gate",
      stage: 3, floor: 0, path: 0, span: [3,7],
      walk: [[0.4386,0.4228],[0.5383,0.3635],[0.6015,0.3542],[0.6903,0.3541],[0.8866,0.3681]],
      goal: "Follow the road east, then take the rising dirt trail toward the hunting raptors and the mountain gate.",
      calls: [
        { type: "pull", title: "Paired Ravasaur Hunters", text: "If they block the trail, control one. Focus the other before the damage stacks up.", at: [0.6903,0.3541] },
        { type: "skip", title: "Stealthed side raptors", text: "Use the cleared trail and let fast Juveniles pass before a pull.", at: [0.8866,0.3681] },
      ],
    },
    {
      id: "hunting-grounds", name: "Hunting grounds",
      stage: 3, floor: 0, path: 0, span: [7,9],
      bosses: [6],
      detour: true,
      goal: "On the rising trail, stay clear of the two named raptors if the party can reach the gate around their patrol.",
      calls: [
        { type: "skip", title: "Izha’Rel and Tor’Rel", text: "Leave the pair if the road is clear. They pull together if engaged.", at: [0.9594,0.3807] },
        { type: "boss", title: "Paired raptors", text: "Control Izha’Rel. Focus Tor’Rel and watch the low-health berserk." },
      ],
    },
    {
      id: "regrowth-vestibule", name: "Regrowth Vestibule",
      stage: 3, floor: 0, path: 0, span: [39,38],
      walk: [[0.8866,0.3681],[0.8955,0.3621],[0.7975,0.3217],[0.7924,0.3119]],
      bosses: [2],
      goal: "Turn off the hunting trail at the mountainside gate. Enter the vestibule and go to the Green Archival Panel.",
      calls: [
        { type: "boss", title: "Vitrix", text: "Spend 15 green. Face the poison burst away and keep everyone else clear of the tank.", at: [0.7924,0.3119] },
      ],
    },
    {
      id: "green-gate-to-east-trail", name: "Green gate to the eastern trail",
      stage: 3, floor: 0, path: 0, span: [7,12],
      walk: [[0.7924,0.3119],[0.7975,0.3217],[0.8955,0.3621],[0.8866,0.3681],[1.068,0.3975],[1.1572,0.4239],[1.2054,0.4504],[1.2507,0.5035],[1.26,0.541]],
      goal: "Leave the green panel through the gate and continue east. Pass the branch to the central platform and follow the crater rim.",
      calls: [
        { type: "skip", title: "Central platform branch", text: "Save the Pillar of Assimilation for after the yellow panel.", at: [1.068,0.3975] },
        { type: "move", title: "Eastern rim", text: "Pass the herd together and follow the lane around the lake.", at: [1.26,0.541] },
      ],
    },
    {
      id: "outer-plains", name: "Outer plains",
      stage: 3, floor: 0, path: 0, span: [12,23],
      bosses: [7],
      optionalBoss: true,
      goal: "Follow the rim past the Matriarch, then skirt the lake on the southern trail toward Thunderhoof. Keep the party on the inside of the narrow crossing.",
      calls: [
        { type: "skip", title: "Direhorn Matriarch", text: "If fighting the Matriarch on the eastern edge, stand beside her to avoid charge and tail.", at: [1.2553,0.5886] },
        { type: "skip", title: "Thunderhoof", text: "Pass the southern-rim patrol. On a loot pull, move the boss out of Lightning Cloud.", at: [0.9507,0.7174] },
      ],
    },
    {
      id: "southeastern-rare-sighting", name: "Southeastern rare sighting",
      stage: 3, floor: 0, path: 0, span: [15,17],
      bosses: [8],
      detour: true,
      goal: "King Op’s mapped sighting lies beyond the southeastern herd. Stay on the platform route for Nanaya.",
      calls: [
        { type: "skip", title: "King Op", text: "Leave the white gorilla unless the group wants the rare. Isolate him for a loot pull.", at: [1.3989,0.8785] },
      ],
    },
    {
      id: "tar-pits", name: "Tar pits",
      stage: 4, floor: 0, path: 0, span: [23,27],
      alsoBosses: [5],
      optionalBosses: [5],
      goal: "Follow the dirt trail into the tar pits and look for the colorless Achromatic Crystal. Head south from it toward Venomridge.",
      calls: [
        { type: "pull", title: "Tar Lurkers and Tar Walkers", text: "Pull the blocking tar pack back along this approach. Dispel roots and cleanse Black Sludge.", at: [0.7837,0.6479] },
        { type: "skip", title: "Venomridge", text: "Pass if the yellow panel is accessible. If it blocks the group, isolate it and cleanse the party poison.", at: [0.6329,0.6691] },
      ],
    },
    {
      id: "yellow-wall-panel", name: "Yellow wall panel",
      stage: 4, floor: 0, path: 0, span: [27,28],
      walk: [[0.6419,0.6657],[0.6519,0.6483],[0.6621,0.6471]],
      bosses: [3],
      goal: "Take the group to the panel behind Venomridge and clear the space along the wall.",
      calls: [
        { type: "move", title: "Yellow Archival Panel", text: "Give the yellow stack to the player operating the panel before activating it.", at: [0.6621,0.6471] },
        { type: "boss", title: "Bolt", text: "Spend 15 yellow. Spread away from one another for Chain Lightning.", at: [0.6621,0.6471] },
      ],
    },
    {
      id: "yellow-panel-to-road", name: "Yellow panel to the main road",
      stage: 5, floor: 0, path: 0, span: [28,32],
      walk: [[0.6621,0.6471],[0.6519,0.6483],[0.6461,0.6397],[0.5182,0.5481],[0.4917,0.5143],[0.4386,0.4228]],
      goal: "Leave the yellow panel and take the lane northwest from the tar pits to the wide road.",
      calls: [
        { type: "pull", title: "Tar-pit exit", text: "Pull any blocking tar pack back to the cleared lane.", at: [0.5182,0.5481] },
        { type: "move", title: "Wide-road fork", text: "Turn east toward the central platform branch you passed after Vitrix.", at: [0.4386,0.4228] },
      ],
    },
    {
      id: "road-to-pillar-turn", name: "Main road to the pillar turn",
      stage: 5, floor: 0, path: 0, span: [4,8],
      walk: [[0.4386,0.4228],[0.5383,0.3635],[0.6015,0.3542],[0.6903,0.3541],[0.8866,0.3681],[1.068,0.3975],[1.0555,0.4125]],
      goal: "Follow the main road east again and turn toward the Pillar of Assimilation at the central platform branch.",
      calls: [
        { type: "skip", title: "Raptor trail", text: "Keep to the cleared road and let roaming dinosaurs pass.", at: [0.6903,0.3541] },
        { type: "move", title: "Platform turn", text: "Leave the eastern rim here and take the platform approach.", at: [1.0555,0.4125] },
      ],
    },
    {
      id: "pillar-of-assimilation", name: "Pillar of Assimilation",
      stage: 5, floor: 0, path: 0, span: [40,44],
      bosses: [4],
      goal: "Follow the approach all the way onto the crystal platform and clear the Stone Guardians.",
      calls: [
        { type: "pull", title: "Stone Guardians", text: "Clear the approach and the platform before touching the Titan Panel.", at: [1.0968,0.4493] },
        { type: "boss", title: "Nanaya", text: "Use the Titan Panel. Face her away, avoid the frost and poison ground effects, and spread for lightning.", at: [1.1001,0.5695] },
      ],
    },
  ],
});
