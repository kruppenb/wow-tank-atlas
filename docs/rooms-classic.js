// Named pulls, route sections and optional branches for the nine Classic dungeons.
// Historical NPC positions: ForeverDungeons, build 1.60.1.70450; route geometry: DungeonRoutes.
// The six idol coordinates use AzerothCore db_world/gameobject.sql, map 109, objects 148830–148835.
// Encounter references are listed on the corresponding dungeon sheets.
globalThis.roomRoutes ||= {};
Object.assign(globalThis.roomRoutes, {
  20: [
    {
      id: "mine-tunnels",
      name: "Defias mine tunnels",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,11],
      goal: "Follow the sloping track to the first heavy door.",
      calls: [
        { type: "pull", title: "Evokers and Watchmen", text: "Tag the closest group and bring the ranged mobs around the bend. Stop Flamestrike.", at: [0.3722,0.3409], mobs: ["Defias Evoker"] },
        { type: "skip", title: "Side pockets", text: "Leave miners down dead ends when the last party member can clear the turn.", at: [0.3638,0.3643], mobs: ["Defias Miner"] }
      ],
      bosses: [],
      z: [45,65]
    },
    {
      id: "overseers-door",
      name: "Foreman’s door",
      stage: 1,
      floor: 0,
      path: 0,
      span: [11,15],
      goal: "Pull the ogre into the tunnel you just cleared.",
      calls: [
        { type: "boss", title: "Rhahk’Zor", text: "Tag him on his forward patrol. If either Watchman joins, control it while the tank is stunned.", at: [0.5788,0.6088], mobs: ["Rhahk'Zor"] },
        { type: "move", title: "New patrol", text: "Once the door opens, face back down the mine and collect any incoming Defias before moving on.", at: [0.5501,0.6132] }
      ],
      bosses: [0],
      z: [48,59]
    },
    {
      id: "johnsons-shaft",
      name: "Miner Johnson’s shaft",
      stage: 1,
      floor: 0,
      path: 1,
      span: [0,4],
      goal: "At the fork beyond the heavy door, pass the short side shaft unless the rare is up.",
      calls: [
        { type: "skip", title: "Miner Johnson", text: "The shaft dead-ends. For his loot, pull his miners back to the mouth before taking him.", at: [0.7906,0.5038], mobs: ["Miner Johnson"] }
      ],
      bosses: [1],
      detour: true,
      z: [45,56]
    },
    {
      id: "mast-room",
      name: "Mast Room",
      stage: 2,
      floor: 0,
      path: 0,
      span: [15,22],
      goal: "Follow the main tunnel into the sawmill. Clear a pocket broad enough for fear.",
      calls: [
        { type: "pull", title: "Goblin Woodcarvers", text: "Bring the nearest cutters out first and turn their cleave away from the group.", at: [0.6886,0.8384], mobs: ["Goblin Woodcarver"] },
        { type: "boss", title: "Sneed’s Shredder", text: "Tank the machine in the clearing. Pick Sneed up when he jumps out.", at: [0.7393,0.8711], mobs: ["Sneed's Shredder"] },
        { type: "skip", title: "Distant cutters", text: "Leave the southwest cutters only if the entire party can stay clear during Sneed’s fear.", at: [0.665,0.9232], mobs: ["Goblin Woodcarver"] }
      ],
      bosses: [2],
      z: [42,55]
    },
    {
      id: "foundry",
      name: "Foundry catwalks and forge",
      stage: 3,
      floor: 0,
      path: 0,
      span: [22,36],
      goal: "Wind down the catwalks to Gilnid’s forge and take the passage behind it.",
      calls: [
        { type: "pull", title: "Engineers and Craftsmen", text: "Bring each group around a corner. Pick up the Engineers’ mechanical adds.", at: [0.8753,0.7012], mobs: ["Goblin Engineer"] },
        { type: "skip", title: "Far-side workers", text: "Leave the eastern workstations beyond the catwalk. Regroup before turning each bend.", at: [0.9828,0.6283], mobs: ["Goblin Craftsman"] },
        { type: "boss", title: "Gilnid", text: "Gather his workers before the healer moves up. Remove the Molten Metal slow if possible.", at: [0.9041,0.5705], mobs: ["Gilnid"] }
      ],
      bosses: [3],
      z: [15,53]
    },
    {
      id: "powder-cannon",
      name: "Powder store and cannon",
      stage: 4,
      floor: 1,
      path: 0,
      span: [0,5],
      goal: "Pick up Defias Gunpowder in the side passage, then use it on the cannon facing the heavy door.",
      calls: [
        { type: "pull", title: "Gun crew", text: "Clear between the storeroom and the cannon so the powder carrier can reach it.", at: [0.2072,0.5931] },
        { type: "move", title: "Blasted door", text: "Gather behind the cannon and let the responding Defias come through the opening.", at: [0.298,0.532] }
      ],
      bosses: [],
      z: [10,25]
    },
    {
      id: "cove-docks",
      name: "Ironclad Cove docks",
      stage: 4,
      floor: 1,
      path: 0,
      span: [5,15],
      goal: "Follow the dock around the cove to the foot of the ship’s gangplank.",
      calls: [
        { type: "pull", title: "Pirate and Squallshaper packs", text: "Break the caster’s line of sight and catch the pirate’s parrot before advancing.", at: [0.6573,0.2641], mobs: ["Defias Squallshaper"] },
        { type: "skip", title: "Side piers", text: "Stay on the gangplank approach and leave off-route shipbuilders at their stations.", at: [0.5039,0.345], mobs: ["Goblin Shipbuilder"] }
      ],
      bosses: [],
      z: [0,24]
    },
    {
      id: "smite",
      name: "Smite’s gangplank",
      stage: 4,
      floor: 1,
      path: 0,
      span: [15,18],
      goal: "Stop on the approach and pull the gangplank guards down to the tank.",
      calls: [
        { type: "pull", title: "Two Blackguards", text: "Two stealthed guards join at the gangplank. Kill them before Smite’s first weapon swap.", at: [0.841,0.265] },
        { type: "boss", title: "Mr. Smite", text: "Hold him on cleared dock through the stomps. Move up only after both guards and Smite die.", at: [0.841,0.2649], mobs: ["Mr. Smite"] }
      ],
      bosses: [4],
      z: [14,25]
    },
    {
      id: "cookie",
      name: "Cookie’s lower deck",
      stage: 5,
      floor: 1,
      path: 1,
      span: [0,1],
      goal: "At the ship, use the ramps toward the upper deck. Cookie is a lower-deck detour.",
      calls: [
        { type: "skip", title: "Cookie", text: "Watch the patrol. Step off the branch if you only want VanCleef. If fought, interrupt Cookie’s Cooking.", at: [0.9841,0.5267], mobs: ["Cookie"] }
      ],
      bosses: [5],
      detour: true,
      z: [12,23]
    },
    {
      id: "upper-deck",
      name: "Deck ramps and captain’s cabin",
      stage: 5,
      floor: 1,
      path: 0,
      span: [18,30],
      goal: "Climb the outside ramps, pull Greenskin down the last ramp, then go up to VanCleef.",
      calls: [
        { type: "pull", title: "Greenskin’s escort", text: "Separate the captain’s group from the cabin. Gather the Pirate and his Companion and interrupt the Squallshaper.", at: [0.8709,0.3986], mobs: ["Defias Squallshaper","Defias Pirate"] },
        { type: "boss", title: "Captain Greenskin", text: "Turn him away from the ramp to point his cleave out of the party.", at: [0.8732,0.4035], mobs: ["Captain Greenskin"] },
        { type: "boss", title: "Edwin VanCleef", text: "Kill the starting Blackguards. Grab the second pair when he reaches half health.", at: [0.909,0.4588], mobs: ["Edwin VanCleef"] }
      ],
      bosses: [6,7],
      z: [20,45]
    }
  ],
  25: [
    {
      id: "entry",
      name: "Entrance stairs and guard hall",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,3],
      goal: "Hold the foot of the stairs and draw prison packs into the hall one doorway at a time.",
      calls: [
        { type: "pull", title: "Hall prisoners", text: "Bring the first patrol back to the stairs. Stun fleeing Defias before they reach an occupied cell.", at: [0.761,0.5519], mobs: ["Defias Prisoner"] },
        { type: "skip", title: "Unneeded cells", text: "Pass cells without a quest target if your last player has room to follow.", at: [0.6316,0.5421], mobs: ["Defias Prisoner"] }
      ],
      bosses: []
    },
    {
      id: "targorr",
      name: "Targorr’s cell check",
      stage: 1,
      floor: 0,
      path: 1,
      span: [0,1],
      goal: "Check the cells off the first hall and the room ahead of the T for Targorr.",
      calls: [
        { type: "boss", title: "Targorr the Dread", text: "His cell can vary. Pull its inmates into the cleared hall, then hold him through enrage.", at: [0.748,0.2422], mobs: ["Targorr the Dread"] },
        { type: "skip", title: "Empty quest cells", text: "Look in from the doorway before committing the party." }
      ],
      bosses: [0]
    },
    {
      id: "left-cells",
      name: "Left cellblock",
      stage: 2,
      floor: 0,
      path: 2,
      span: [0,1],
      goal: "Turn left at the T for Dextren. Pull across thresholds into cleared space.",
      calls: [
        { type: "pull", title: "Convicts in the hall", text: "Take one occupied doorway at a time. Clear the patrol before getting close to the far room.", at: [0.6669,0.3618], mobs: ["Defias Convict"] },
        { type: "skip", title: "Cells behind your line", text: "Leave side-cell packs outside fear range unless you still need quest kills.", at: [0.4355,0.4465], mobs: ["Defias Inmate"] }
      ],
      bosses: []
    },
    {
      id: "rare-cell",
      name: "Bruegal’s side cell",
      stage: 2,
      floor: 0,
      path: 3,
      span: [0,2],
      goal: "Check the left-wing side cells only if the group wants the rare.",
      calls: [
        { type: "skip", title: "Bruegal Ironknuckle", text: "Check the marked side cell. The rare can also appear in the opposite cell.", at: [0.4309,0.4459] },
        { type: "skip", title: "Alternate rare cell", text: "One historical run recorded Bruegal here. Check both doors before passing the wing.", at: [0.5716,0.2403], mobs: ["Bruegal Ironknuckle"] }
      ],
      bosses: [5],
      detour: true
    },
    {
      id: "dextren",
      name: "Dextren’s end room",
      stage: 2,
      floor: 0,
      path: 2,
      span: [1,2],
      goal: "Clear the left wing’s end room and retreat lane before tagging Dextren.",
      calls: [
        { type: "pull", title: "Adjacent Defias", text: "Clear doorway packs that a feared player could run into.", at: [0.3185,0.2551], mobs: ["Defias Inmate"] },
        { type: "boss", title: "Dextren Ward", text: "Bring him into the emptied hall. After the kill, retrace this wing to the T.", at: [0.2183,0.2136], mobs: ["Dextren Ward"] }
      ],
      bosses: [1]
    },
    {
      id: "right-block",
      name: "Right cellblock and Kam",
      stage: 3,
      floor: 0,
      path: 0,
      span: [4,5],
      goal: "Cross the T into the right wing. Check its side rooms as you pass.",
      calls: [
        { type: "pull", title: "Right-wing patrol", text: "Kill the patrol in the junction before the group crosses the next cell mouth.", at: [1.0089,0.3192], mobs: ["Defias Insurgent"] },
        { type: "skip", title: "Other inmates", text: "Leave the other wing closed once you have Dextren and any desired rare." }
      ],
      bosses: []
    },
    {
      id: "kam",
      name: "Kam’s side cell",
      stage: 3,
      floor: 0,
      path: 4,
      span: [0,1],
      goal: "Pull the cell with Kam out into the hall. His room can vary.",
      calls: [
        { type: "boss", title: "Kam Deepfury", text: "Control his cellmates. Give the tank room for the stun.", at: [1.038,0.3093], mobs: ["Kam Deepfury"] },
        { type: "skip", title: "Other side cells", text: "Walk past closed-off groups once Kam and any quest prisoners are dead.", at: [0.9917,0.4989], mobs: ["Defias Convict"] }
      ],
      bosses: [2]
    },
    {
      id: "hamhock",
      name: "Round end room",
      stage: 4,
      floor: 0,
      path: 0,
      span: [5,6],
      goal: "Hold the last doorway and pull Hamhock’s group out before approaching Bazil.",
      calls: [
        { type: "pull", title: "Hamhock’s group", text: "Gather his Defias in the hall and spread ranged.", at: [1.1726,0.4566], mobs: ["Hamhock"] },
        { type: "boss", title: "Hamhock", text: "Interrupt Chain Lightning. Leave Bazil’s cell alone during the pull.", at: [1.1726,0.4566], mobs: ["Hamhock"] }
      ],
      bosses: [3]
    },
    {
      id: "bazil",
      name: "Bazil’s cell",
      stage: 4,
      floor: 0,
      path: 0,
      span: [5,6],
      goal: "Enter the cell beyond Hamhock after the round room is clear.",
      calls: [
        { type: "boss", title: "Bazil Thredd", text: "Hold the doorway. Re-establish threat after Smoke Bomb.", at: [1.2521,0.5004], mobs: ["Bazil Thredd"] },
        { type: "skip", title: "Remaining cells", text: "Only return to uncleared cells for bandanas or missing quest kills.", at: [1.2643,0.3211], mobs: ["Defias Inmate"] }
      ],
      bosses: [4]
    }
  ],
  27: [
    {
      id: "entrance-cave",
      name: "Entrance cave",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,3],
      goal: "Follow the cave south from the entrance to the drowned ruins.",
      calls: [
        { type: "pull", title: "Murkshallow Snapclaw", text: "Take it alone near the entrance. It hits hard and can disarm you.", at: [0.7639,0.1541], mobs: ["Murkshallow Snapclaw"] },
        { type: "pull", title: "Blindlight Murlocs", text: "Draw them back up the path. Their Sunder Armor stacks up on a slow kill.", at: [0.794,0.283], mobs: ["Blindlight Murloc", "Skittering Crustacean"] }
      ],
      bosses: [],
      z: [-58,-45]
    },
    {
      id: "drowned-sacellum",
      name: "Drowned Sacellum",
      stage: 1,
      floor: 0,
      path: 0,
      span: [3,8],
      goal: "Turn west through the ruins toward the large pool.",
      calls: [
        { type: "skip", title: "Eastern water", text: "Leave the murlocs in the deep water behind the ruins.", at: [0.882,0.393], mobs: ["Blindlight Murloc"] },
        { type: "pull", title: "Snapclaws at the pool", text: "Pull these back into the ruins. Save a stun for the disarm.", at: [0.632,0.44], mobs: ["Murkshallow Snapclaw"] }
      ],
      bosses: [],
      z: [-73,-45]
    },
    {
      id: "manuscript",
      name: "Sunken north side",
      stage: 2,
      floor: 0,
      walk: [[0.6596,0.4331],[0.6088,0.4819],[0.55,0.5],[0.505,0.465],[0.4935,0.412]],
      goal: "Dive here only for Gerrig Bonegrip’s quest, Knowledge in the Deeps.",
      calls: [
        { type: "pull", title: "Submerged naga", text: "Clear the Myrmidons and Sea Witches around the ruins before anyone loots.", at: [0.528,0.405], mobs: ["Blackfathom Myrmidon", "Blackfathom Sea Witch"] },
        { type: "move", title: "Lorgalis Manuscript", text: "Everyone on the quest loots it from the pool floor. Watch your breath.", at: [0.4935,0.412] }
      ],
      bosses: [],
      detour: true,
      z: [-78,-60]
    },
    {
      id: "ghamoo-ra",
      name: "Ghamoo-ra’s island",
      stage: 2,
      floor: 0,
      path: 0,
      span: [8,11],
      goal: "Cross to the raised middle of the pool and clear space around the turtle.",
      calls: [
        { type: "pull", title: "Aku’mai Fishers", text: "Take the turtles near his pocket first so Trample has nothing extra to pull in.", at: [0.473,0.637], mobs: ["Aku'mai Fisher"] },
        { type: "boss", title: "Ghamoo-ra", text: "Use Sunder Armor or Faerie Fire. Face him away and pick him up again after Trample.", at: [0.494,0.602], mobs: ["Ghamoo-ra"] }
      ],
      bosses: [0],
      z: [-58,-45]
    },
    {
      id: "sarevess",
      name: "Lady Sarevess’s alcove",
      stage: 2,
      floor: 0,
      path: 0,
      span: [11,16],
      goal: "Follow the pool’s west side to the naga alcove at its far end.",
      calls: [
        { type: "pull", title: "Naga approach", text: "Break the Sea Witches’ line of sight. Fight away from Frost Nova range of the next pack.", at: [0.279,0.451], mobs: ["Blackfathom Sea Witch", "Blackfathom Myrmidon"] },
        { type: "pull", title: "North-side pair", text: "Clear these before the boss so she has no help within reach.", at: [0.304,0.367], mobs: ["Blackfathom Myrmidon", "Blackfathom Sea Witch"] },
        { type: "boss", title: "Lady Sarevess", text: "Hold all three. Control one add and kill the other first. Point Forked Lightning at an empty wall.", at: [0.159,0.37], mobs: ["Lady Sarevess"] }
      ],
      bosses: [1],
      z: [-60,-45]
    },
    {
      id: "thaelrid",
      name: "Thaelrid’s ledge",
      stage: 3,
      floor: 0,
      path: 0,
      span: [16,31],
      goal: "Retrace from Sarevess, then follow the west side south to Thaelrid.",
      calls: [
        { type: "move", title: "Argent Guard Thaelrid", text: "Turn in In Search of Thaelrid. Everyone takes Blackfathom Villainy before Kelris dies.", at: [0.312,0.753], mobs: ["Argent Guard Thaelrid"] },
        { type: "skip", title: "Sunken naga", text: "Stay out of the water beside the path. More naga wait below.", at: [0.362,0.592] }
      ],
      bosses: [],
      z: [-56,-45]
    },
    {
      id: "south-gallery",
      name: "South gallery",
      stage: 3,
      floor: 0,
      path: 0,
      span: [31,43],
      goal: "Go east from Thaelrid and south to the mouth of the long tunnel.",
      calls: [
        { type: "pull", title: "Myrmidon pack", text: "Pull the naga north into cleared space. They disarm for eight seconds.", at: [0.439,0.898], mobs: ["Blackfathom Myrmidon"] },
        { type: "pull", title: "Stealthed satyr", text: "Expect a Shadowstalker with this group. Remove Curse of Weakness if you can.", at: [0.44,0.865], mobs: ["Fallenroot Shadowstalker"] }
      ],
      bosses: [],
      z: [-56,-45]
    },
    {
      id: "satyr-tunnel",
      name: "Satyr tunnel",
      stage: 3,
      floor: 0,
      path: 0,
      span: [43,61],
      goal: "Work east through the tunnel, then north to the cave fork.",
      calls: [
        { type: "pull", title: "Sea Witches and satyr", text: "Use the bend to gather the casters. Kill one Witch at a time.", at: [0.609,0.929], mobs: ["Blackfathom Sea Witch", "Fallenroot Shadowstalker"] },
        { type: "pull", title: "Hellcaller patrol", text: "Wait for the patrol, then pull it back. Interrupt or stun Mana Burn before your healer runs dry.", at: [0.8,0.89], mobs: ["Fallenroot Hellcaller", "Fallenroot Shadowstalker"] },
        { type: "pull", title: "Tunnel exit", text: "Clear the satyrs at the last bend before stepping into the fork.", at: [0.855,0.812], mobs: ["Fallenroot Hellcaller", "Fallenroot Shadowstalker"] }
      ],
      bosses: [],
      z: [-60,-43]
    },
    {
      id: "gelihast",
      name: "Gelihast’s cave",
      stage: 3,
      floor: 0,
      path: 0,
      span: [61,66],
      goal: "From the fork, go north into the murloc cave for Gelihast and the shrine buff.",
      calls: [
        { type: "pull", title: "Oracles and Muckdwellers", text: "Pull one or two at a time. Interrupt Oracle heals. Empty the cave before the boss.", at: [0.845,0.573], mobs: ["Blindlight Oracle", "Blindlight Muckdweller"] },
        { type: "boss", title: "Gelihast", text: "Hold him in the cleared cave. Net roots its target for up to ten seconds.", at: [0.784,0.551], mobs: ["Gelihast"] },
        { type: "move", title: "Shrine", text: "Click the shrine behind him for a buff, then retrace to the fork.", at: [0.7962,0.5283] }
      ],
      bosses: [2],
      detour: true,
      z: [-52,-44]
    },
    {
      id: "temple-crossroads",
      name: "Temple crossroads",
      stage: 3,
      floor: 0,
      path: 0,
      span: [70,73],
      goal: "Turn east at the fork and clear to the foot of the Moonshrine climb.",
      calls: [
        { type: "pull", title: "Fork patrol", text: "Catch the Hellcaller near the fork before starting the larger group.", at: [0.859,0.756], mobs: ["Fallenroot Hellcaller", "Blackfathom Sea Witch"] },
        { type: "pull", title: "Crossroads group", text: "Naga and satyrs stand close together. Pull back west and keep ranged behind the corner.", at: [0.928,0.728], mobs: ["Fallenroot Hellcaller", "Blackfathom Sea Witch", "Blackfathom Myrmidon"] }
      ],
      bosses: [],
      z: [-46,-37]
    },
    {
      id: "lorgus-spur",
      name: "Lorgus’s north spur",
      stage: 4,
      floor: 1,
      walk: [[0.587,0.3135],[0.584,0.283],[0.582,0.201],[0.584,0.283],[0.635,0.283],[0.655,0.268],[0.661,0.232]],
      goal: "Check north of the crossroads only if you want Lorgus and he is not on the climb.",
      calls: [
        { type: "boss", title: "Lorgus Jett · north", text: "One of his three recorded positions. Clear the Sea Witch and Shadowstalker first.", at: [0.582,0.201], mobs: ["Lorgus Jett"] },
        { type: "boss", title: "Lorgus Jett · east", text: "Another recorded position, beside a Hellcaller and a Shadowstalker.", at: [0.661,0.232], mobs: ["Lorgus Jett"] }
      ],
      bosses: [],
      alsoBosses: [3],
      detour: true,
      z: [-46,-30]
    },
    {
      id: "moonshrine-climb",
      name: "Moonshrine climb",
      stage: 4,
      floor: 1,
      path: 0,
      span: [0,8],
      goal: "Head south from the crossroads and up around the outer ruins.",
      calls: [
        { type: "pull", title: "Lower Sea Witches", text: "Draw both casters down the path and out of sight.", at: [0.584,0.406], mobs: ["Blackfathom Sea Witch"] },
        { type: "boss", title: "Lorgus Jett · climb", text: "If he is here, clear the pack beside him first. Kill him before moving on.", at: [0.531,0.483], mobs: ["Lorgus Jett"] },
        { type: "pull", title: "Upper bend", text: "Interrupt the Hellcaller. Clear this bend before looking into the ruins.", at: [0.501,0.562], mobs: ["Fallenroot Hellcaller", "Blackfathom Sea Witch"] }
      ],
      bosses: [3],
      z: [-36,-15]
    },
    {
      id: "moonshrine-ruins",
      name: "Moonshrine Ruins",
      stage: 4,
      floor: 1,
      path: 0,
      span: [8,18],
      goal: "Enter from the west and cross the ruins through the first Twilight’s Hammer packs.",
      calls: [
        { type: "pull", title: "Last satyrs", text: "Take the Hellcallers at the entrance before any cultist joins.", at: [0.469,0.602], mobs: ["Fallenroot Hellcaller"] },
        { type: "pull", title: "Loreseekers and Reavers", text: "Turn Reavers away from the party for Arcing Smash. Kill Loreseekers before Slow drags the fight out.", at: [0.506,0.651], mobs: ["Twilight Loreseeker", "Twilight Reaver"] },
        { type: "pull", title: "North platform", text: "Stop the Acolyte’s heal. Aquamancers cast Frostbolt and summon an Aqua Guardian.", at: [0.583,0.605], mobs: ["Twilight Acolyte", "Twilight Aquamancer", "Twilight Loreseeker"] }
      ],
      bosses: [],
      z: [-41,-28]
    },
    {
      id: "south-temple",
      name: "South temple halls",
      stage: 4,
      floor: 1,
      path: 0,
      span: [18,25],
      goal: "Follow the west hall south, then turn east toward the sanctum. Collect ten Twilight Pendants as you go.",
      calls: [
        { type: "pull", title: "West hall", text: "Pull north into the cleared ruins. Watch for the Reaver on patrol.", at: [0.612,0.725], mobs: ["Twilight Reaver", "Twilight Acolyte"] },
        { type: "pull", title: "South corner", text: "Several Aquamancers share this corner. Break line of sight and interrupt the Acolyte.", at: [0.61,0.815], mobs: ["Twilight Aquamancer", "Twilight Acolyte"] },
        { type: "skip", title: "Fathom Stone", text: "This is a Horde quest objective. Pass it." }
      ],
      bosses: [],
      z: [-33,-28]
    },
    {
      id: "forgotten-pool",
      name: "Forgotten Pool",
      stage: 4,
      floor: 2,
      path: 0,
      span: [0,6],
      goal: "For Old Serra’kis, jump into the temple water and swim under the shrine to the pool beyond.",
      calls: [
        { type: "pull", title: "Threshfins", text: "Kill them near the way in. Surface together after each pull.", at: [0.84,0.572], mobs: ["Deep Pool Threshfin"] },
        { type: "boss", title: "Old Serra’kis", text: "Start on full breath. Drag him upward and surface before anyone runs out.", at: [0.91,0.312], mobs: ["Old Serra'kis"] }
      ],
      bosses: [4],
      detour: true,
      z: [-55,-34]
    },
    {
      id: "kelris",
      name: "Moonshrine Sanctum",
      stage: 5,
      floor: 1,
      path: 0,
      span: [24,27],
      goal: "Use the wall beside the entrance to clear every cultist before Kelris.",
      calls: [
        { type: "pull", title: "Shadowmages first", text: "Break line of sight at the doorway. Kill Shadowmages before Dominate Mind takes a player.", at: [0.69,0.795], mobs: ["Twilight Shadowmage"] },
        { type: "pull", title: "Elementalists", text: "Take the side groups one at a time and spread the shock damage.", at: [0.727,0.78], mobs: ["Twilight Elementalist"] },
        { type: "boss", title: "Twilight Lord Kelris", text: "Start with everyone healthy. Expect steady Mind Blasts on you and Sleep on anyone else.", at: [0.778,0.816], mobs: ["Twilight Lord Kelris"] }
      ],
      bosses: [5],
      z: [-29,-20]
    },
    {
      id: "braziers",
      name: "Four braziers",
      stage: 5,
      floor: 1,
      path: 0,
      span: [26,28],
      goal: "Light all four braziers, one wave at a time, to open the door east.",
      calls: [
        { type: "move", title: "One brazier at a time", text: "Agree on one person to click. Mobs arrive from both sides, so stand between them.", at: [0.7917,0.8389] },
        { type: "pull", title: "Four different waves", text: "Expect Servants, Snapjaws, Barbed Crustaceans and a swarm of Softshells. Keep area threat ready for the swarm." }
      ],
      bosses: [],
      spawns: false
    },
    {
      id: "akumai",
      name: "Aku’mai’s Lair",
      stage: 5,
      floor: 1,
      path: 0,
      span: [27,31],
      goal: "Go through the opened door and follow the passage east to the hydra.",
      calls: [
        { type: "pull", title: "Passage Snapjaws", text: "Pull the turtles back in ones and twos. Ravage stuns.", at: [0.911,0.806], mobs: ["Aku'mai Snapjaw"] },
        { type: "pull", title: "Lair Snapjaws", text: "Clear these so you have room to leave poison.", at: [1.196,0.846], mobs: ["Aku'mai Snapjaw"] },
        { type: "boss", title: "Aku’mai", text: "Move out of each Poison Cloud. Use a defensive when Frenzied Rage speeds up his attacks.", at: [1.284,0.866], mobs: ["Aku'mai"] },
        { type: "move", title: "Altar of the Deeps", text: "Click the altar behind him for Blessing of Blackfathom.", at: [1.3037,0.9255] }
      ],
      bosses: [6],
      z: [-38,-24]
    }
  ],
  34: [
    {
      id: "clockwerk-run",
      name: "The Clockwerk Run",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,5],
      goal: "Follow the upper walkway from the front portal to the first broad gear room.",
      calls: [
        { type: "pull", title: "Caverndeep troggs", text: "Bring the closest group to the walkway. Keep the whole party on the same side.", at: [0.8039,0.3644], mobs: ["Caverndeep Ambusher"] },
        { type: "skip", title: "Gear ledge", text: "Use the walkway to Emi or the Dormitory. The gear drop separates pets and can collect the floor below.", at: [0.869,0.493] }
      ],
      bosses: [],
      z: [-185,-143]
    },
    {
      id: "emi",
      name: "Emi’s two cave mouths",
      stage: 1,
      floor: 0,
      path: 0,
      span: [5,13],
      goal: "For Grubbis, take the southeast spur and speak to Emi when the group is ready.",
      calls: [
        { type: "pull", title: "Trogg waves", text: "Follow Emi between cave mouths. Catch each wave at the rocks before it reaches her.", at: [1.2287,0.651], mobs: ["Blastmaster Emi Shortfuse"] },
        { type: "boss", title: "Grubbis and Chomper", text: "Gather both at the last cave, focus one, then retrace the spur.", at: [1.162,0.671] }
      ],
      bosses: [0],
      detour: true,
      z: [-166,-140]
    },
    {
      id: "upper-dorm",
      name: "Dormitory and Clean Zone stairs",
      stage: 2,
      floor: 0,
      path: 0,
      span: [13,21],
      goal: "From the gear room take the southwest passage. Descend through the Dormitory to the friendly Clean Zone.",
      calls: [
        { type: "pull", title: "Irradiated Pillagers", text: "Pull the next group back before taking the stairs. Check that pets followed the turn.", at: [0.6488,0.5961], mobs: ["Irradiated Pillager"] },
        { type: "skip", title: "Side dormitories", text: "Leave the dormitories to one side unless the party wants Kernobee’s escort. His cell can vary.", at: [0.891,0.6864], mobs: ["Kernobee"] },
        { type: "move", title: "Floor change", text: "Take the Clean Zone stairs together.", at: [0.529,0.647] }
      ],
      bosses: [],
      z: [-208,-153]
    },
    {
      id: "fallout",
      name: "Lower Hall of Gears",
      stage: 2,
      floor: 1,
      path: 0,
      span: [0,8],
      goal: "Leave the Clean Zone through the lower Dormitory and turn onto the ooze floor.",
      calls: [
        { type: "skip", title: "Holdout camp", text: "The Holdout gnomes are friendly. Pass their workstations.", at: [0.9625,0.5662], mobs: ["Holdout Technician"] },
        { type: "pull", title: "Irradiated Horrors", text: "Clear the nearest Horror from the floor before intercepting the roaming boss.", at: [1.1175,0.4911], mobs: ["Irradiated Horror"] },
        { type: "boss", title: "Viscous Fallout", text: "Pull the boss back to that cleared patch and let the tank get the first hit.", at: [1.2656,0.4469], mobs: ["Viscous Fallout"] }
      ],
      bosses: [1],
      z: [-215,-185]
    },
    {
      id: "launch-ring",
      name: "Launch Bay outer ring",
      stage: 3,
      floor: 1,
      path: 0,
      span: [8,24],
      goal: "Take the west tunnel out of the ooze room and follow the outside of the launch pit.",
      calls: [
        { type: "pull", title: "Technicians and Sentries", text: "Draw the group blocking your stretch of ramp back to the tunnel.", at: [0.4363,0.5208], mobs: ["Leprous Technician"] },
        { type: "skip", title: "Opposite ring", text: "Keep the party out of the pit and leave the packs across it.", at: [0.3483,0.8473], mobs: ["Leprous Technician"] }
      ],
      bosses: [],
      z: [-264,-206]
    },
    {
      id: "electrocutioner",
      name: "Electrocutioner’s platform",
      stage: 3,
      floor: 1,
      path: 0,
      span: [24,29],
      goal: "Climb the platform ramp, clear a patch of deck and pull the Electrocutioner there.",
      calls: [
        { type: "boss", title: "Electrocutioner 6000", text: "Spread the party and face him away. Loot the Workshop Key for a future back-door run.", at: [0.3683,0.6844], mobs: ["Electrocutioner 6000"] },
        { type: "move", title: "Southeast passage", text: "Follow the outer ring toward Engineering Labs after everyone has the key.", at: [0.4278,0.7262] }
      ],
      bosses: [2],
      z: [-265,-207]
    },
    {
      id: "labs",
      name: "Engineering Labs",
      stage: 4,
      floor: 2,
      path: 0,
      span: [0,8],
      goal: "Take the lab approach from Launch Bay. Pull alarm bots before they warn a larger pack.",
      calls: [
        { type: "pull", title: "Mobile Alert System", text: "Focus a roaming alarm before it leaves for help.", at: [0.5906,0.6409], mobs: ["Mobile Alert System"] },
        { type: "skip", title: "Workshop back door", text: "The keyed entrance joins near the Labs. Leave its side corridor on this front-door route.", at: [1.2932,0.4801] }
      ],
      bosses: [],
      z: [-282,-210]
    },
    {
      id: "pummeler",
      name: "Crowd Pummeler’s lab",
      stage: 4,
      floor: 2,
      path: 0,
      span: [8,16],
      goal: "Take the lab spur if the group wants the Pummeler. Rejoin the passage to the court after the kill.",
      calls: [
        { type: "pull", title: "Mechanical guards", text: "Bring the group on the spur into the cleared approach.", at: [0.7779,0.8021], mobs: ["Mechanized Sentry"] },
        { type: "boss", title: "Crowd Pummeler 9-60", text: "Back to a wall and point the cleave away from the party.", at: [0.6575,0.8651], mobs: ["Crowd Pummeler 9-60"] }
      ],
      bosses: [3],
      detour: true,
      z: [-285,-252]
    },
    {
      id: "agent-hall",
      name: "Dark Iron passage",
      stage: 5,
      floor: 3,
      path: 0,
      span: [0,12],
      goal: "Take the upper side of the long passage toward Tinkers’ Court.",
      calls: [
        { type: "pull", title: "Dark Iron Agents", text: "Bring one pack back before crossing to the next. Move the group off the planted mines.", at: [0.6447,0.7091], mobs: ["Dark Iron Agent"] },
        { type: "skip", title: "Lower lane", text: "Leave the parallel lane. Kill an approaching alarm before it joins the next group.", at: [0.667,0.7161], mobs: ["Mobile Alert System"] }
      ],
      bosses: [],
      z: [-318,-265]
    },
    {
      id: "ambassador",
      name: "Ambassador’s patrol",
      stage: 5,
      floor: 3,
      path: 0,
      span: [11,14],
      goal: "Check the last stretch of the agent hall for the rare Ambassador.",
      calls: [
        { type: "skip", title: "Dark Iron Ambassador", text: "This is a recorded point on his patrol. Pass when clear, or interrupt Fireball and gather his servant.", at: [0.6602,0.5878], mobs: ["Dark Iron Ambassador"] }
      ],
      bosses: [4],
      detour: true,
      z: [-323,-265]
    },
    {
      id: "thermaplugg",
      name: "Tinkers’ Court",
      stage: 5,
      floor: 3,
      path: 0,
      span: [14,15],
      goal: "Step into the final chamber together. Assign the wall buttons before engaging.",
      calls: [
        { type: "boss", title: "Mekgineer Thermaplugg", text: "Keep the boss with the tank. A runner presses the button beneath an active bomb chute.", at: [0.47,0.2997], mobs: ["Mekgineer Thermaplugg"] },
        { type: "move", title: "Bombs", text: "Call a chute as soon as it starts producing bombs. Keep the runner’s path clear." }
      ],
      bosses: [5],
      z: [-342,-304]
    }
  ],
  40: [
    {
      id: "garden-entry",
      name: "Garden gate",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,6],
      goal: "Pass through the entrance corridor and pull the guards nearest the lower fountain.",
      calls: [
        { type: "pull", title: "Garden guards", text: "Bring the near Scarlet pack back through the entrance. Stop runners before they reach another group.", at: [0.7357,0.7935], mobs: ["Scarlet Centurion"] },
        { type: "skip", title: "Far garden", text: "Keep the group on the same side of the fountain.", at: [0.6536,0.7458], mobs: ["Scarlet Myrmidon"] }
      ],
      bosses: []
    },
    {
      id: "lower-fountain",
      name: "Lower fountain and right stair",
      stage: 1,
      floor: 0,
      path: 0,
      span: [6,11],
      goal: "Follow the right bank of the lower fountain to the staircase on that side.",
      calls: [
        { type: "pull", title: "Caster and patrol", text: "Pull the next patrol down before climbing. Break sight around the stair if a caster stays back.", at: [0.819,0.755], mobs: ["Scarlet Sorcerer"] },
        { type: "skip", title: "Opposite stair", text: "Leave the other staircase and the garden behind it.", at: [0.6537,0.6809], mobs: ["Scarlet Defender"] }
      ],
      bosses: []
    },
    {
      id: "upper-garden",
      name: "Upper terrace",
      stage: 2,
      floor: 0,
      path: 0,
      span: [11,17],
      goal: "From the top of the right stair, follow the inner edge of the upper garden and cut toward the chapel.",
      calls: [
        { type: "pull", title: "Upper terrace pack", text: "Mark the healer or caster and bring the group back to the stair landing.", at: [0.7808,0.4316], mobs: ["Scarlet Chaplain"] },
        { type: "skip", title: "Far terrace", text: "Leave patrols on the other side of the fountain unless they cross the approach.", at: [0.617,0.5621], mobs: ["Scarlet Wizard"] }
      ],
      bosses: []
    },
    {
      id: "church-steps",
      name: "Chapel steps and doors",
      stage: 3,
      floor: 0,
      path: 0,
      span: [17,19],
      goal: "Clear the exterior door guards. Station the party outside and use the stone doorway for ranged pulls.",
      calls: [
        { type: "pull", title: "Door guards", text: "Tag one pack and step out of sight so the casters follow.", at: [0.6967,0.4231], mobs: ["Scarlet Wizard"] },
        { type: "skip", title: "Mograine at the altar", text: "Keep ranged attacks and pets off him while any pack inside is alive.", at: [0.7371,0.2718], mobs: ["Scarlet Commander Mograine"] }
      ],
      bosses: []
    },
    {
      id: "nave",
      name: "Nave, side aisles and chapels",
      stage: 3,
      floor: 0,
      path: 0,
      span: [19,21],
      goal: "Sweep the aisles and both side rooms in short pulls before approaching the altar.",
      calls: [
        { type: "pull", title: "Abbots and Wizards", text: "Interrupt the Abbots’ heals. Pull the casters around the doorway and finish fleeing enemies.", at: [0.7446,0.3471], mobs: ["Scarlet Abbot"] },
        { type: "pull", title: "Remaining chapel guards", text: "Check behind pillars and in the side rooms. Mograine calls the surviving chapel packs.", at: [0.8576,0.3062], mobs: ["Scarlet Wizard"] }
      ],
      bosses: []
    },
    {
      id: "altar",
      name: "Mograine and Whitemane’s altar",
      stage: 4,
      floor: 0,
      path: 0,
      span: [21,23],
      goal: "Start Mograine only after the chapel is empty. Hold the same room for Whitemane.",
      calls: [
        { type: "boss", title: "Scarlet Commander Mograine", text: "Take him first and be ready to pick him up again when he is resurrected.", at: [0.7371,0.2718], mobs: ["Scarlet Commander Mograine"] },
        { type: "boss", title: "High Inquisitor Whitemane", text: "After the party sleep, interrupt her heals and finish her before Mograine.", at: [0.7356,0.1688], mobs: ["High Inquisitor Whitemane"] }
      ],
      bosses: [0,1]
    },
    {
      id: "fairbanks",
      name: "Fairbanks’s hidden chamber",
      stage: 4,
      floor: 0,
      path: 1,
      span: [0,4],
      goal: "Facing the altar, take the right-hand side room and use the wall torch to open the hidden chamber.",
      calls: [
        { type: "skip", title: "Hidden door", text: "Leave the torch alone if your group only wants the altar pair.", at: [0.826,0.247] },
        { type: "boss", title: "High Inquisitor Fairbanks", text: "Stop his heal and remove his curse where possible.", at: [0.8312,0.2611], mobs: ["High Inquisitor Fairbanks"] }
      ],
      bosses: [2],
      detour: true
    }
  ],
  46: [
    {
      id: "digs",
      name: "Entrance and Dig One",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,8],
      goal: "Take the main tunnel to the first fork. Keep the party in the tunnel while clearing the dig approach.",
      calls: [
        { type: "pull", title: "Stonevault troggs", text: "Bring the forward pack around the bend. Interrupt Geomancers where present.", at: [0.9316,0.7528], mobs: ["Stonevault Rockchewer"] },
        { type: "skip", title: "Off-route dig pockets", text: "Leave the dig behind you as soon as the full party can pass.", at: [0.935,0.6361], mobs: ["Stonevault Rockchewer"] }
      ],
      bosses: [],
      z: [-55,-30]
    },
    {
      id: "lost-dwarves",
      name: "Dig Two and the Lost Dwarves",
      stage: 1,
      floor: 0,
      path: 0,
      span: [8,18],
      goal: "For Ironaya, take the left fork to the Alliance camp. Loot the medallion from the dwarves’ chest and retrace.",
      calls: [
        { type: "move", title: "Baelog’s camp", text: "Baelog, Eric and Olaf are friendly to Alliance. Take the chest piece for the Staff of Prehistoria.", at: [0.8861,0.9354], mobs: ["Baelog"] },
        { type: "skip", title: "Medallion detour", text: "At the fork, bypass the dwarves’ dead-end camp if the group is passing the Map Chamber.", at: [0.8573,0.7596] }
      ],
      bosses: [],
      detour: true,
      z: [-55,-35]
    },
    {
      id: "revelosh",
      name: "Revelosh’s hall",
      stage: 1,
      floor: 0,
      path: 0,
      span: [18,21],
      goal: "Return to the main hall and clear beside Revelosh before engaging him.",
      calls: [
        { type: "pull", title: "Stonevault Rockchewers", text: "Control or gather his two Rockchewers. Keep the rest of the tunnel out of the fight.", at: [0.785,0.7258], mobs: ["Stonevault Rockchewer"] },
        { type: "boss", title: "Revelosh", text: "Interrupt chain lightning and loot the shaft for Ironaya.", at: [0.8122,0.7216], mobs: ["Revelosh"] }
      ],
      bosses: [0],
      z: [-55,-35]
    },
    {
      id: "map-chamber",
      name: "Map Chamber and Ironaya’s vault",
      stage: 2,
      floor: 0,
      path: 0,
      span: [21,26],
      goal: "Combine the medallion and shaft. Use the staff on the model in the Map Chamber, then leave by the north passage.",
      calls: [
        { type: "move", title: "Floor model", text: "Activate the model when everyone is ready to fight.", at: [0.675,0.733] },
        { type: "boss", title: "Ironaya", text: "Back to a wall and turn her away. For the direct route, bypass the model altogether.", at: [0.5591,0.7369], mobs: ["Ironaya"] }
      ],
      bosses: [1],
      detour: true,
      z: [-55,-35]
    },
    {
      id: "cavern",
      name: "Cavern and back-door fork",
      stage: 3,
      floor: 0,
      path: 0,
      span: [26,33],
      goal: "Follow the north tunnel to the back-door fork. Keep the group together on the chosen branch.",
      calls: [
        { type: "pull", title: "Bats and scorpids", text: "Clear the group directly on the bend before bringing the next one through.", at: [0.4902,0.531], mobs: ["Shrike Bat"] },
        { type: "skip", title: "Back entrance", text: "The Sentinel spur leads toward the Badlands back entrance. Keep to the deeper passage for the Keeper.", at: [0.4296,0.6928] }
      ],
      bosses: [],
      z: [-65,-25]
    },
    {
      id: "obsidian",
      name: "Obsidian Sentinel spur",
      stage: 3,
      floor: 0,
      path: 0,
      span: [32,36],
      goal: "Visit the back-door spur only for Sentinel loot or when entering from that side.",
      calls: [
        { type: "boss", title: "Obsidian Sentinel", text: "Pull the sentinel away from the tunnel patrol. Gather the shards it sheds.", at: [0.4316,0.6178], mobs: ["Obsidian Sentinel"] },
        { type: "move", title: "Rejoin the hall", text: "Return to the fork for the Stone Keeper.", at: [0.4891,0.5389] }
      ],
      bosses: [2],
      detour: true,
      z: [-50,-25]
    },
    {
      id: "stone-keeper",
      name: "Ancient Stone Keeper’s chamber",
      stage: 3,
      floor: 0,
      path: 0,
      span: [36,47],
      goal: "At the fork take the right passage. Clear room along the wall before catching the Keeper on patrol.",
      calls: [
        { type: "pull", title: "Earthen Sculptors", text: "Kill or control Sculptors while the Keeper is away. Give the group room to move out of sandstorms.", at: [0.7225,0.4857], mobs: ["Earthen Sculptor"] },
        { type: "boss", title: "Ancient Stone Keeper", text: "Pull him alone into the cleared half of the chamber.", at: [0.7114,0.4074], mobs: ["Ancient Stone Keeper"] }
      ],
      bosses: [3],
      z: [-60,-35]
    },
    {
      id: "galgann",
      name: "Dig Three and Galgann’s nook",
      stage: 4,
      floor: 0,
      path: 0,
      span: [47,56],
      goal: "Follow the northwest fork to the Shadowforge camp. Hold the turn so ranged mobs come away from the dig.",
      calls: [
        { type: "pull", title: "Shadowforge Sharpshooters", text: "Bring the ranged dwarves back around the bend. Leave groups outside the approach to Galgann.", at: [0.439,0.3372], mobs: ["Shadowforge Sharpshooter"] },
        { type: "boss", title: "Galgann Firehammer", text: "Control his two Geologists or kill them first. Pull the trio away from other Shadowforge dwarves.", at: [0.3867,0.3604], mobs: ["Galgann Firehammer"] }
      ],
      bosses: [4],
      z: [-58,-35]
    },
    {
      id: "grimlok",
      name: "Grimlok’s cave",
      stage: 4,
      floor: 0,
      path: 0,
      span: [56,65],
      goal: "Go north from Dig Three and follow the cave to Grimlok’s group.",
      calls: [
        { type: "pull", title: "Stonevault defenders", text: "Fight the nearest troggs on the approach before moving up to the boss.", at: [0.4466,0.2499], mobs: ["Stonevault Brawler"] },
        { type: "boss", title: "Grimlok", text: "Kill his basilisk and dispel its sleep before finishing the boss.", at: [0.3186,0.2477], mobs: ["Grimlok"] }
      ],
      bosses: [5],
      z: [-55,-25]
    },
    {
      id: "stone-vault",
      name: "Stone Vault and keeper altar",
      stage: 5,
      floor: 0,
      path: 0,
      span: [65,75],
      goal: "Turn back into the northeast Titan halls. Find the altar surrounded by dormant Stone Keepers.",
      calls: [
        { type: "pull", title: "Awakened keepers", text: "Three players channel the altar. Gather each keeper as it wakes and kill it to open the way onward.", at: [0.6332,0.1452], mobs: ["Stone Keeper"] },
        { type: "skip", title: "Side dig tunnels", text: "Stay in the Titan hall. Extra trogg caves do not open this door.", at: [0.6413,0.3258], mobs: ["Stonevault Mauler"] }
      ],
      bosses: [],
      z: [-45,-18]
    },
    {
      id: "crafters",
      name: "Hall of the Crafters",
      stage: 5,
      floor: 0,
      path: 0,
      span: [75,80],
      goal: "Follow the newly opened passage downward to the next floor.",
      calls: [
        { type: "pull", title: "Earthen on the descent", text: "Hold the front of the group and catch each active pack before the healer walks past.", at: [0.7129,0.1445], mobs: ["Earthen Stonebreaker"] },
        { type: "move", title: "Floor change", text: "Take the passage down to Khaz’goroth’s Seat.", at: [0.7245,0.214] }
      ],
      bosses: [],
      z: [-45,-18]
    },
    {
      id: "archaedas",
      name: "Khaz’goroth’s Seat and vault",
      stage: 5,
      floor: 1,
      path: 0,
      span: [0,4],
      goal: "Bring everyone into the circular chamber before three players use the altar.",
      calls: [
        { type: "boss", title: "Archaedas", text: "Collect the waking statues. Keep the boss steady through the last large adds.", at: [0.8308,0.5063], mobs: ["Archaedas"] },
        { type: "move", title: "Vault exit", text: "After the kill, enter the vault for the Discs of Norgannon and quest credit.", at: [0.7556,0.3307] }
      ],
      bosses: [6],
      z: [-60,-45]
    }
  ],
  48: [
    {
      id: "plaza",
      name: "Entrance plaza and east fork",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,6],
      goal: "Keep right at the first fork. Work up the east side to the scarab yard.",
      calls: [
        { type: "pull", title: "Sandfury Witch Doctors", text: "Bring packs back down the cleared lane. Interrupt heals and control Shadowhunters.", at: [0.8684,0.6093], mobs: ["Sandfury Witch Doctor"] },
        { type: "skip", title: "Western road", text: "Leave the pool-side loop for the return trip.", at: [0.7107,0.4837], mobs: ["Sandfury Blood Drinker"] }
      ],
      bosses: []
    },
    {
      id: "scarabs",
      name: "Theka’s scarab yard",
      stage: 1,
      floor: 0,
      path: 0,
      span: [6,10],
      goal: "Edge into the scarab yard without touching the tunnel to Antu’sul.",
      calls: [
        { type: "pull", title: "Scarab pocket", text: "Clear space beside the troll. Keep area attacks inside the cleared edge of the yard.", at: [0.8061,0.2466], mobs: ["Scarab"] },
        { type: "boss", title: "Theka the Martyr", text: "Collect his scarabs before they reach the healer. Move back to the road after the fight.", at: [0.8299,0.297], mobs: ["Theka the Martyr"] }
      ],
      bosses: [0]
    },
    {
      id: "antusul",
      name: "Antu’sul’s cave",
      stage: 1,
      floor: 0,
      path: 1,
      span: [0,3],
      goal: "Bypass the cave on the normal pyramid route. For the optional fight, clear the cave approach first.",
      calls: [
        { type: "skip", title: "Cave mouth", text: "The boss engages as you approach his cave. Give its entrance a wide berth.", at: [1.0351,0.256], mobs: ["Antu'sul"] },
        { type: "boss", title: "Antu’sul", text: "Collect his basilisks and kill his wards. Clear the last additions before returning to the scarab yard.", at: [1.0265,0.2541], mobs: ["Sul'lithuz Hatchling"] }
      ],
      bosses: [],
      detour: true,
      alsoBosses: [0]
    },
    {
      id: "graves",
      name: "Zum’rah’s graveyard",
      stage: 2,
      floor: 0,
      path: 0,
      span: [10,12],
      goal: "Follow the lane northwest. Clear near the graveyard entrance before approaching the witch doctor.",
      calls: [
        { type: "skip", title: "Shallow graves", text: "Leave the graves closed. Opening them can release more undead." },
        { type: "boss", title: "Witch Doctor Zum’rah", text: "Pull him onto cleared ground. Kill the ward, collect zombies and interrupt heals.", at: [0.6602,0.1516], mobs: ["Witch Doctor Zum'rah"] }
      ],
      bosses: [1]
    },
    {
      id: "pyramid",
      name: "Pyramid steps and cages",
      stage: 3,
      floor: 0,
      path: 0,
      span: [12,16],
      goal: "Clear the foot of the pyramid, climb to the cages and kill the Executioner for the key.",
      calls: [
        { type: "pull", title: "Sandfury Executioner", text: "Loot the key and open the cages only when the healer is ready.", at: [0.3634,0.1791], mobs: ["Sandfury Executioner"] },
        { type: "move", title: "Stairhead", text: "Stay up with Weegli and the prisoners. Pull incoming waves to the landing.", at: [0.3553,0.1853], mobs: ["Weegli Blastfuse"] }
      ],
      bosses: []
    },
    {
      id: "waves",
      name: "Pyramid wave fight",
      stage: 3,
      floor: 0,
      path: 0,
      span: [15,16],
      goal: "Hold the upper stairs. Let the final pair reach the party after the smaller waves.",
      calls: [
        { type: "pull", title: "Stair waves", text: "Hold the landing for the waves. Collect loose trolls without chasing them downhill.", at: [0.4454,0.1625] },
        { type: "boss", title: "Nekrum and Sezz’ziz", text: "Tank both at the landing and interrupt Sezz’ziz’s heals.", at: [0.472,0.178] }
      ],
      bosses: [2]
    },
    {
      id: "demolition",
      name: "Weegli’s gate",
      stage: 4,
      floor: 0,
      path: 0,
      span: [16,19],
      goal: "Speak to Weegli after the waves and wait for the chief’s gate to open.",
      calls: [
        { type: "move", title: "Weegli Blastfuse", text: "Ask him to open the door before anyone challenges Bly for the Divino-matic Rod.", at: [0.4569,0.1761] }
      ],
      bosses: []
    },
    {
      id: "bly",
      name: "Bly’s prisoner party",
      stage: 4,
      floor: 0,
      path: 2,
      span: [0,2],
      goal: "If anyone needs the Divino-matic Rod, challenge Bly only after Weegli has opened the chief’s gate.",
      calls: [
        { type: "skip", title: "Quest challenge", text: "Leave the prisoners friendly if the rod is unnecessary. Their position can change after the waves.", at: [0.3532,0.1833], mobs: ["Sergeant Bly"] },
        { type: "boss", title: "Sergeant Bly", text: "After the gate opens, speak to Bly. Control Oro and focus Murta’s heals.", at: [0.3311,0.1596] }
      ],
      bosses: [4],
      detour: true
    },
    {
      id: "gate",
      name: "Chief’s court",
      stage: 4,
      floor: 0,
      path: 0,
      span: [19,20],
      goal: "Enter the demolished gate and pull each group back before reaching the chief and Ruuzlu.",
      calls: [
        { type: "pull", title: "Courtyard guards", text: "Clear a pocket inside the gate before taking the paired trolls.", at: [0.6517,0.3079], mobs: ["Sandfury Guardian"] },
        { type: "boss", title: "Chief Ukorz and Ruuzlu", text: "Face both away. Focus Ruuzlu first.", at: [0.6579,0.3525], mobs: ["Chief Ukorz Sandscalp"] }
      ],
      bosses: [3]
    },
    {
      id: "sacred-pool",
      name: "Sacred pool and gong",
      stage: 5,
      floor: 0,
      path: 3,
      span: [0,7],
      goal: "On the return loop, take the pool branch. Clear Velratha’s patrol before ringing the gong.",
      calls: [
        { type: "pull", title: "Hydromancer Velratha", text: "Interrupt her heal and clear the bank where the group will fight.", at: [0.4492,0.3834], mobs: ["Hydromancer Velratha"] },
        { type: "boss", title: "Gahz’rilla", text: "Use the Mallet of Zul’Farrak on the gong. Tank under the arch to limit the launch.", at: [0.469,0.407] },
        { type: "skip", title: "Pool branch", text: "If the chief was your finish, retrace the cleared route out.", at: [0.4833,0.2225] }
      ],
      bosses: [5],
      detour: true
    }
  ],
  54: [
    {
      id: "upper-stairs",
      name: "Entrance stairs",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,4],
      goal: "At the entrance take the second passage from the left to start the upper defender route. For the optional idol, visit the basement first.",
      calls: [
        { type: "move", title: "Upper gallery", text: "Take the upward branch and gather at the first landing.", at: [0.776,0.139] },
        { type: "skip", title: "Lower serpent gallery", text: "Keep the group out of the lower stairway unless doing the idol detour." }
      ],
      bosses: [],
      spawns: false
    },
    {
      id: "lower-serpents",
      name: "Lower serpent gallery",
      stage: 1,
      floor: 0,
      path: 0,
      span: [1,4],
      goal: "Optional basement branch from the entrance stair. Take it before the upper sweep or on a separate quest run.",
      calls: [
        { type: "skip", title: "Serpent and statue galleries", text: "On a Shade run, bypass this whole lower level. For the idol, clear worms and maggots along the ring.", at: [0.7771,0.2462], mobs: ["Murk Worm"] },
        { type: "boss", title: "Spawn of Hakkar", text: "Isolate the serpent if you meet it on patrol. The dot shows one recorded position.", at: [0.7709,0.2474], mobs: ["Spawn of Hakkar"] }
      ],
      bosses: [5],
      detour: true,
      walk: [[0.751,0.178],[0.742,0.25],[0.771,0.247]],
      schematic: true,
      z: [-157,-139],
      branch: "idol"
    },
    {
      id: "idol-gallery",
      name: "Six serpent statues",
      stage: 1,
      floor: 0,
      path: 0,
      span: [1,4],
      goal: "Clear the ring, then assign players to balconies. Click in the numbered order and wait for each green light.",
      calls: [
        { type: "move", title: "1 · South", text: "Click first and call the green light.", at: [0.7498,0.562] },
        { type: "move", title: "2 · North", text: "Click after south.", at: [0.7515,0.3555] },
        { type: "move", title: "3 · Southwest", text: "Click after north.", at: [0.6619,0.5099] },
        { type: "move", title: "4 · Southeast", text: "Click after southwest.", at: [0.8401,0.5101] },
        { type: "move", title: "5 · Northwest", text: "Click after southeast.", at: [0.6616,0.4073] },
        { type: "move", title: "6 · Northeast", text: "Click last to summon Atal’alarion in the pit.", at: [0.8393,0.4063] }
      ],
      bosses: [],
      detour: true,
      walk: [[0.751,0.257],[0.852,0.277],[0.917,0.352],[0.947,0.456],[0.917,0.57],[0.848,0.635],[0.751,0.66],[0.648,0.636],[0.573,0.566],[0.55,0.456],[0.579,0.353],[0.651,0.277],[0.751,0.257]],
      schematic: true,
      branch: "idol",
      z: [-154,-142]
    },
    {
      id: "statues",
      name: "Pit of Refuse",
      stage: 1,
      floor: 0,
      path: 0,
      span: [5,9],
      goal: "After the six green lights, descend to the Pit of Refuse and clear the water around Atal’alarion.",
      calls: [
        { type: "boss", title: "Atal’alarion", text: "Bring the summoned guardian to a wall so his knockback keeps you inside the room.", at: [0.7501,0.4561], mobs: ["Atal'alarion"] },
        { type: "move", title: "Idol of Hakkar", text: "Collect quest credit at the idol, then return to the entrance for the upper route.", at: [0.75,0.457] }
      ],
      bosses: [6],
      detour: true,
      walk: [[0.751,0.358],[0.75,0.414],[0.75,0.457]],
      schematic: true,
      z: [-199,-180],
      branch: "idol"
    },
    {
      id: "loro",
      name: "Loro’s eastern balcony",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,4],
      goal: "Take the outer stair to the east balcony. Bring its guards back onto the landing.",
      calls: [
        { type: "pull", title: "Witch Doctor at the east stair", text: "Draw the pack onto the landing. Interrupt the Witch Doctor and keep runners out of the next group.", at: [0.9438,0.4907], mobs: ["Atal'ai Witch Doctor"] },
        { type: "boss", title: "Loro", text: "Defeat this defender for the barrier. Return by the same stair.", at: [0.8988,0.4576], mobs: ["Loro"] }
      ],
      bosses: [0],
      walk: [[0.75,0.25],[0.86,0.25],[0.918,0.306],[0.956,0.39],[0.95,0.46],[0.899,0.458]],
      schematic: true,
      z: [-74,-48]
    },
    {
      id: "gasher",
      name: "Gasher’s southeast balcony",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,4],
      goal: "Follow the gallery clockwise and take the inner stair to Gasher.",
      calls: [
        { type: "pull", title: "Southeast guard pack", text: "Pull the Warrior’s group from the inner stair and clear room to return after Gasher.", at: [0.8205,0.6442], mobs: ["Atal'ai Warrior"] },
        { type: "boss", title: "Gasher", text: "Defeat this defender for the barrier. Return by the same stair.", at: [0.8272,0.5888], mobs: ["Gasher"] }
      ],
      bosses: [],
      walk: [[0.899,0.458],[0.95,0.46],[0.948,0.551],[0.908,0.608],[0.85,0.651],[0.827,0.589]],
      schematic: true,
      z: [-74,-48],
      alsoBosses: [0]
    },
    {
      id: "zolo",
      name: "Zolo’s southwest balcony",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,4],
      goal: "Continue around the southern arc. Take the outer stair, kill Zolo, then return to the ring.",
      calls: [
        { type: "pull", title: "Southwest Witch Doctors", text: "Bring the nearest group around the turn and interrupt the Witch Doctor.", at: [0.6514,0.6501], mobs: ["Atal'ai Witch Doctor"] },
        { type: "boss", title: "Zolo", text: "Kill his Skeleton Summoning Totem and spread for Chain Lightning.", at: [0.6746,0.5902], mobs: ["Zolo"] }
      ],
      bosses: [],
      walk: [[0.827,0.589],[0.85,0.651],[0.75,0.657],[0.656,0.654],[0.675,0.59]],
      schematic: true,
      z: [-74,-48],
      alsoBosses: [0]
    },
    {
      id: "zul-lor",
      name: "Zul’Lor’s western balcony",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,4],
      goal: "From the southwest stop, follow the ring west. Take the inner stair for Zul’Lor.",
      calls: [
        { type: "pull", title: "West balcony guards", text: "Stand at the inner stair, tag the Witch Doctor and break its line of sight.", at: [0.5473,0.4757], mobs: ["Atal'ai Witch Doctor"] },
        { type: "boss", title: "Zul’Lor", text: "Defeat this defender for the barrier. Return by the same stair.", at: [0.5973,0.458], mobs: ["Zul'Lor"] }
      ],
      bosses: [],
      walk: [[0.675,0.59],[0.656,0.654],[0.598,0.617],[0.551,0.548],[0.55,0.455],[0.597,0.458]],
      schematic: true,
      z: [-74,-48],
      alsoBosses: [0]
    },
    {
      id: "mijan",
      name: "Mijan’s northwest balcony",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,4],
      goal: "Climb the outside stair at the northwest stop. Save a quick hit for the healing ward.",
      calls: [
        { type: "pull", title: "Undead and slaves", text: "Clear the pack on the northwest outer stair. Pull it away from the adjacent balcony.", at: [0.6455,0.2712], mobs: ["Unliving Atal'ai"] },
        { type: "boss", title: "Mijan", text: "Destroy his Greater Healing Ward as soon as it drops.", at: [0.6727,0.3259], mobs: ["Mijan"] }
      ],
      bosses: [],
      walk: [[0.597,0.458],[0.55,0.455],[0.555,0.394],[0.608,0.312],[0.664,0.26],[0.673,0.326]],
      schematic: true,
      z: [-74,-48],
      alsoBosses: [0]
    },
    {
      id: "hukku",
      name: "Hukku’s northeast balcony",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,4],
      goal: "Follow the northern arc to the last outer stair. Kill Hukku before dropping to the middle level.",
      calls: [
        { type: "pull", title: "Corpse Eaters", text: "Clear the last outer stair so the party can handle Hukku’s demon adds.", at: [0.8499,0.2713], mobs: ["Atal'ai Corpse Eater"] },
        { type: "boss", title: "Hukku", text: "Control the demon adds. The last defender opens the barrier to Jammal’an.", at: [0.8251,0.3245], mobs: ["Hukku"] }
      ],
      bosses: [],
      walk: [[0.673,0.326],[0.664,0.26],[0.751,0.251],[0.85,0.26],[0.825,0.325]],
      schematic: true,
      z: [-74,-48],
      alsoBosses: [0]
    },
    {
      id: "central-ring",
      name: "Pit of Sacrifice",
      stage: 2,
      floor: 0,
      path: 0,
      span: [3,10],
      goal: "From an upper balcony drop to the middle floor, tank first. Sweep both sides of the central ring.",
      calls: [
        { type: "pull", title: "Whelps and dragonkin", text: "Clear every dragonkin pack, including the stair tunnel. Eranikus calls the survivors.", at: [0.7885,0.4389], mobs: ["Nightmare Whelp"] },
        { type: "skip", title: "Central hole", text: "Follow the ledge. Dropping into the hole takes you below the dragonkin floor.", at: [0.75,0.457] }
      ],
      bosses: [],
      z: [-100,-84]
    },
    {
      id: "prophets-entry",
      name: "Eastern troll passage",
      stage: 3,
      floor: 0,
      path: 0,
      span: [10,22],
      goal: "Take the eastern opening to the Lair of the Chosen once the six-defender barrier is down.",
      calls: [
        { type: "pull", title: "Atal’ai priests", text: "Pull trolls around the corner and interrupt their heals.", at: [1.1601,0.4561], mobs: ["Atal'ai High Priest"] },
        { type: "pull", title: "Atal’ai Deathwalkers", text: "Take one pack at a time and move away from the shade left when a Deathwalker dies.", at: [1.0875,0.5107], mobs: ["Atal'ai Deathwalker"] }
      ],
      bosses: [],
      z: [-100,-84]
    },
    {
      id: "prophet",
      name: "Lair of the Chosen",
      stage: 3,
      floor: 0,
      path: 0,
      span: [22,32],
      goal: "Clear the Prophet’s whole room before drawing Jammal’an and Ogom into the emptied space.",
      calls: [
        { type: "pull", title: "Remaining troll packs", text: "Check the walls and both corners before engaging the pair.", at: [1.1167,0.4415], mobs: ["Atal'ai Deathwalker"] },
        { type: "boss", title: "Jammal’an and Ogom", text: "Hold both. Stop heals and give a hexed teammate room to be kited.", at: [1.1406,0.3701], mobs: ["Jammal'an the Prophet"] }
      ],
      bosses: [1],
      z: [-100,-84]
    },
    {
      id: "ritual",
      name: "Sanctum of the Fallen God",
      stage: 3,
      floor: 0,
      path: 1,
      span: [0,18],
      goal: "Optional western wing from the central ring. Take it only with the item to start the Avatar ritual.",
      calls: [
        { type: "skip", title: "Western ritual hall", text: "Pass the western opening on a Shade-only run.", at: [0.6176,0.5306] },
        { type: "boss", title: "Avatar of Hakkar", text: "Use the Egg. Kill Suppressors and use Bloodkeeper blood on all four flames.", at: [0.359,0.451] }
      ],
      bosses: [7],
      detour: true,
      z: [-100,-84]
    },
    {
      id: "drake-ring",
      name: "Pit ring after Jammal’an",
      stage: 4,
      floor: 0,
      path: 0,
      span: [44,57],
      goal: "Retrace the east passage to the middle ring. Separate the two patrolling drakes as they pass.",
      calls: [
        { type: "boss", title: "Dreamscythe and Weaver", text: "Take one at a time. Back to a wall for knockback.", at: [0.7719,0.5475], mobs: ["Dreamscythe"] },
        { type: "pull", title: "Straggling dragonkin", text: "Check the sections missed on the inbound sweep before heading south.", at: [0.6182,0.5539], mobs: ["Nightmare Wyrmkin"] }
      ],
      bosses: [2],
      z: [-100,-84]
    },
    {
      id: "dreamer-gate",
      name: "Dreamer’s chamber threshold",
      stage: 4,
      floor: 0,
      path: 0,
      span: [57,64],
      goal: "Go south along the ring into the last chamber and stop short of the Shade.",
      calls: [
        { type: "boss", title: "Hazzas and Morphaz", text: "Gather the pair, face their fronts away and focus one drake at a time.", at: [0.7974,0.8988], mobs: ["Morphaz"] },
        { type: "pull", title: "Last dragonkin", text: "Sweep the entrance corridor for whelps before anyone engages the Shade.", at: [0.7449,0.7567], mobs: ["Nightmare Whelp"] }
      ],
      bosses: [3],
      z: [-100,-84]
    },
    {
      id: "shade",
      name: "Chamber of the Dreamer",
      stage: 4,
      floor: 0,
      path: 0,
      span: [64,69],
      goal: "Gather at the back of the cleared chamber once the four drakes and all dragonkin are dead.",
      calls: [
        { type: "boss", title: "Shade of Eranikus", text: "Have a backup ready to take the boss when the tank sleeps.", at: [1.029,0.8737], mobs: ["Shade of Eranikus"] }
      ],
      bosses: [4],
      z: [-100,-84]
    }
  ],
  56: [
    {
      id: "prison-entry",
      name: "Entry arches",
      stage: 1,
      floor: 0,
      path: 0,
      span: [0,2],
      goal: "Take the right-hand arch to the Detention Block. Set the first fight just inside the entrance.",
      calls: [
        { type: "pull", title: "Wardens and bloodhounds", text: "Tag the nearest guard group. Take the roaming hounds separately before they cross the party.", at: [0.6327,0.7241], mobs: ["Bloodhound"] },
        { type: "skip", title: "Shadowforge gates", text: "Leave the locked gates on the left. This prison route uses the open arch." }
      ],
      bosses: [],
      z: [-90,-58]
    },
    {
      id: "cell-ring",
      name: "First cell ring",
      stage: 2,
      floor: 0,
      path: 0,
      span: [2,3],
      goal: "Follow the near ring from the right arch to the passage cutting across the prison.",
      calls: [
        { type: "pull", title: "Anvilrage Warden packs", text: "Bring the jailers toward the last cleared cell mouth. Stop fleeing guards before they reach another pack.", at: [0.6571,0.7571], mobs: ["Anvilrage Warden"] },
        { type: "skip", title: "Houndmaster and arena branch", text: "Leave Grebmar below the arena and Roccor’s patrol for a longer run. Follow the prison ring.", at: [0.7432,0.6173], mobs: ["Houndmaster Grebmar"] }
      ],
      bosses: [],
      z: [-88,-58]
    },
    {
      id: "interrogation",
      name: "Interrogation room",
      stage: 3,
      floor: 0,
      path: 0,
      span: [3,5],
      goal: "Take the southern room off the middle passage. Empty the fear lane before tagging Gerstahn.",
      calls: [
        { type: "pull", title: "Interrogator’s guards", text: "Clear the surrounding packs, then draw Gerstahn and any linked guards into the cleared corner.", at: [0.7299,0.9303], mobs: ["Anvilrage Warden"] },
        { type: "boss", title: "High Interrogator Gerstahn", text: "Interrupt Mana Burn. Recover in cleared space after fear and loot the Prison Cell Key.", at: [0.7128,0.934], mobs: ["High Interrogator Gerstahn"] }
      ],
      bosses: [0],
      z: [-82,-58]
    },
    {
      id: "windsor",
      name: "Marshal Windsor’s cell",
      stage: 4,
      floor: 0,
      path: 0,
      span: [5,7],
      goal: "Use the Prison Cell Key on Windsor’s cell along the southeast hallway if your group has his quest.",
      calls: [
        { type: "move", title: "Marshal Windsor", text: "Talk to him inside the cell and check for quest completion.", at: [0.7973,0.9278], mobs: ["Marshal Windsor"] },
        { type: "skip", title: "Jail Break!", text: "Leave the escort for a prepared group. It is separate from this prison visit." }
      ],
      bosses: [],
      detour: true,
      z: [-85,-64]
    },
    {
      id: "kharan",
      name: "Kharan’s cell and exit",
      stage: 4,
      floor: 0,
      path: 0,
      span: [7,11],
      goal: "Continue along the ring to Kharan’s cell for the Alliance quest, then take the entrance arch back out.",
      calls: [
        { type: "move", title: "Kharan Mighthammer", text: "Unlock his cell if needed. Follow the conversation through to the quest objective.", at: [0.7811,0.8194], mobs: ["Kharan Mighthammer"] },
        { type: "skip", title: "Other prisoner cells", text: "Keep the other cells shut. Retrace through cleared guards to the entrance.", at: [0.662,0.7542] }
      ],
      bosses: [],
      z: [-87,-55]
    }
  ]
});
