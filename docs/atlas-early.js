globalThis.earlySheets = [
  {
    slug: "hall-of-thanes",
    name: "Hall of Thanes",
    atlasId: 16,
    level: 15,
    levelRange: "13–18",
    zone: "Old Ironforge",
    objective: "Take the tomb’s right-hand stairs to the Dark Iron tunnels. Finish at Durgen in the Reliquary of Kings.",
    basis: "Forever route checked against Hearthproof’s live run and Method’s encounter guide.",
    stops: [
      { place: "Anvilmar’s Rest", rooms: ["entrance", "junction", "west-gallery", "west-tombs", "anvilmars-rest"], pull: "Take the left corridor, then the first right stairs into the tomb. For the Ghostly Attendant’s quest, visit her farther up the gallery first. Catch Faldrim on the cleared south side.", skip: "Pass the dead-end west burial wing. Leave the far-side ghosts unless you need quest kills." },
      { place: "Dark Iron Ingress", rooms: ["east-gallery", "east-tombs", "ingress"], pull: "Leave the tomb by the southeast stairs. Cross the east burial hall and turn north into the cavern. Pull the patrolling Summoner around a corner before taking Magmatus.", skip: "Leave the outer cavern packs if the path to the western tunnel is clear." },
      { place: "Five-throne hall", rooms: ["tunnel", "throne-hall"], pull: "Climb the tunnel. Pull the Dark Irons at the top back into it. Catch Plunder on patrol and fight in a cleared corner.", skip: "Leave the far throne packs outside knockback range." },
      { place: "Reliquary of Kings", rooms: ["bridge", "guard-passage", "reliquary"], pull: "Take the near bridge golem, then check the far end for a pair. Clear the three guards in the passage and the Looters on the room’s rim before pulling Durgen.", noteLabel: "Watch", skip: "Leave the two bodyguards beside Durgen until the boss pull. They’re linked." }
    ],
    bosses: [
      { name: "Faldrim Anvilmar", room: "anvilmars-rest", cue: "Interrupt Mind Blast. Fight on cleared ground." },
      { name: "Magmatus", room: "ingress", cue: "Kill the Summoner. Keep Fire Nova away from ranged." },
      { name: "Plunder", room: "throne-hall", cue: "Back to the wall for Knock Away." },
      { name: "Durgen Dirgehammer", room: "reliquary", cue: "Hold both golems. Burn Durgen before fear." }
    ],
    sources: [
      { label: "Hearthproof’s mapped run", url: "https://hearthproof.com/dungeons/hall-of-thanes/" },
      { label: "Method’s trash and boss guide", url: "https://www.method.gg/wow-forever/dungeons/hall-of-thanes" }
    ]
  },
  {
    slug: "ruins-of-lordaeron",
    name: "Ruins of Lordaeron",
    atlasId: 18,
    level: 22,
    levelRange: "15–22",
    optional: true,
    zone: "Tirisfal Glades",
    objective: "Follow the streets from King’s Alley to Rath’mael. Take the two wave events only if the group wants their bosses.",
    basis: "Six encounters on the recorded Alliance route. The rare Lordaeron Captain is friendly to Alliance.",
    stops: [
      { place: "King’s Alley", pull: "Pull one spider pack back to the doorway. Catch Witherfang with both spiderlings when the lane is empty.", skip: "Leave the spiders beyond the cleared stretch of the patrol." },
      { place: "The Baron’s bend", pull: "Take the right-hand street. Pull the skeletal soldiers and mages away from the bend, then bring the Baron to a wall.", skip: "Pass side rooms and rooftops unless hunting the Crest." },
      { place: "Lordamere Overlook", pull: "Follow the street around to the ruined house. Take crossing Flesh Golems alone, with a wall behind you.", skip: "Pass the fireplace to skip Viktor’s waves. In Market Square, skirt the statue to skip the Abandoned." },
      { place: "Bjork’s patrol", pull: "Continue into the ghoul streets. Pull a single group back, kill the Ragged Ghoul first, then catch Bjork away from the next group.", skip: "Leave the side packs clear of Bjork’s knockback lane." },
      { place: "Rath’mael’s yard", pull: "Follow the street around the fence to its opening. Clear the approach and bring Rath’mael into the yard with room to step out of fire.", skip: "Stay on the street. The rooftop search is a quest detour." }
    ],
    bosses: [
      { name: "Witherfang", cue: "Hold the spiders. Cleanse tank poison." },
      { name: "The Baron", cue: "Back to wall. Reclaim threat after Knockout." },
      { name: "Viktor the Vile · fireplace", cue: "Catch five waves. Save mana for Viktor." },
      { name: "The Abandoned · statue", cue: "Catch three waves. Stop Life Drain." },
      { name: "Bjork", cue: "Back to cleared ground. Wait out magic shield." },
      { name: "Rath’mael", cue: "Step out of Flamestrike." }
    ],
    sources: [
      { label: "Method’s map and encounters", url: "https://www.method.gg/wow-forever/dungeons/ruins-of-lordaeron" },
      { label: "Alliance run footage", url: "https://www.youtube.com/watch?v=uz-PFw077QM&t=180s" },
      { label: "Captain and faction notes", url: "https://wowcensus.io/forever/dungeons/ruins-of-lordaeron/" }
    ]
  },
  {
    slug: "the-deadmines",
    name: "The Deadmines",
    atlasId: 20,
    level: 21,
    levelRange: "17–26",
    zone: "Westfall",
    objective: "Follow the mine to the cannon, then climb the ship to VanCleef’s cabin. Pick up gunpowder after Gilnid.",
    basis: "Forever encounter guide and recorded Moonbrook mine route.",
    stops: [
      { place: "Mine door", pull: "Follow the Defias tunnel to Rhahk’Zor. Tag him as he steps forward. Check behind you for patrols after each boss door opens.", skip: "Leave the Watchmen if they stay put. Pass Miner Johnson’s side tunnel unless he’s wanted." },
      { place: "Mast room", pull: "Face Woodcarvers away. Clear the floor around Sneed’s shredder so a feared player can run safely.", skip: "Pass miners in dead-end pockets outside fear range." },
      { place: "Goblin Foundry", pull: "Follow the walkways down to Gilnid. Pull Engineers to a cleared corner. Gather their mechanical adds.", skip: "Leave the far walkways if the group can pass together." },
      { place: "Cannon & gangplank", pull: "Past Gilnid, take the gunpowder side passage. Use the powder at the cannon. Catch the Defias at the blasted door, then pull Mr. Smite from the ramp.", skip: "Leave off-route dock packs. Stay out of the water." },
      { place: "Deck to captain’s cabin", pull: "Climb the outer deck ramps. Bring Greenskin and his escort down away from the cabin, then go inside for VanCleef.", skip: "Pass Cookie on the lower deck. Double back only if wanted." }
    ],
    bosses: [
      { name: "Rhahk’Zor", cue: "Expect a stun. Control any Watchmen." },
      { name: "Miner Johnson · rare", cue: "Pull out of the miner pack." },
      { name: "Sneed’s Shredder", cue: "Fear space first. Pick up Sneed when he ejects." },
      { name: "Gilnid", cue: "Gather workers. Dispel the Molten Metal slow." },
      { name: "Mr. Smite", cue: "Kill both Blackguards before the stomps." },
      { name: "Cookie · optional", cue: "Interrupt Cookie’s Cooking." },
      { name: "Captain Greenskin", cue: "Face cleave away. Gather the escort." },
      { name: "Edwin VanCleef", cue: "Kill first guards. Catch two more at half health." }
    ],
    sources: [
      { label: "Method’s Forever encounter guide", url: "https://www.method.gg/wow-forever/dungeons/the-deadmines" },
      { label: "Cannon door and ship route", url: "https://www.playermanual.com/games/world-of-warcraft/forever/dungeons-raids/deadmines-ironclad-cove/" }
    ]
  }
];
