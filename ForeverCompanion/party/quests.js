// Alliance quest preparation keyed by the dungeon slugs in routes.js.
const partyQuestPrep = {
  "hall-of-thanes": [
    {
      name: "Old Ironforge Incursion",
      start: "Start Farsen’s Watch at Earthseer Farsen’s camp above Gol’Bolar Quarry, Dun Morogh. Beldin Steelgrill east of Kharanos has an optional breadcrumb. During Nip ’Em in the Bud, use the Dark Iron Map dropped by the spies. Turn in Underground Map to Farsen for the dungeon quest.",
      inside: "Loot Durgen Dirgehammer’s head and take it to King Magni at the High Seat in Ironforge.",
      source: "https://wow-forever.gg/guides/dungeons/the-hall-of-thanes/"
    },
    {
      name: "Important Heirlooms",
      start: "Thom Filch waits by the bridge leading down to Old Ironforge (Ironforge 32.6, 44.6).",
      inside: "Look for eight Dwarven Heirlooms in urns, chests and on platforms. Return to Thom.",
      source: "https://wow-forever.gg/guides/dungeons/the-hall-of-thanes/"
    },
    {
      name: "The Restless Dead",
      start: "Find Afadra Dunwall up the stairs near the Old Ironforge descent below the High Seat.",
      inside: "Kill Enraged Apparitions and Tormented Souls and put Anvilmar’s spirit to rest.",
      source: "https://wow-forever.gg/guides/dungeons/the-hall-of-thanes/"
    }
  ],
  "ruins-of-lordaeron": [
    {
      name: "Abominable Creatures",
      start: "Speak to Captain Truman just inside the portal, on the left.",
      inside: "Loot the Baron’s head and turn it in to Truman before you leave.",
      source: "https://dsgamix.com/en/guides/wow-forever-ruins-of-lordaeron-alliance-quests/"
    },
    {
      name: "Remember That I Love You",
      start: "Read the Blood-Stained Letter by Edward Heartweaver’s body in the graveyard near Rath’mael.",
      inside: "Bring the letter to Orphan Matron Nightingale in Stormwind’s Cathedral Square. Her follow-up goes to Avette Fellwood in Darkshire, Duskwood.",
      source: "https://dsgamix.com/en/guides/wow-forever-ruins-of-lordaeron-alliance-quests/"
    }
  ],
  "the-deadmines": [
    {
      name: "The Defias Brotherhood and Red Silk Bandanas",
      start: "Start with Gryan Stoutmantle at Sentinel Hill in Westfall. Finish the outdoor chain through the Defias Traitor escort, then pick up the VanCleef quest from Gryan and Red Silk Bandanas from Scout Riell nearby.",
      inside: "Loot Edwin VanCleef’s head and the bandanas from Defias enemies. Keep VanCleef’s An Unsent Letter for the Stockade chain.",
      source: "https://willocompanion.com/articles/deadmines-quests-wow-forever"
    },
    {
      name: "Destruction in Deadmines",
      start: "Start Testing the Wells with Alba Fairmoon at Sentinel Hill in Westfall. Follow her chain through the dynamite errands to unlock Destruction in Deadmines.",
      inside: "Plant the explosives on the Goblin Smelting Pot after Gilnid and meet Alba at the exit.",
      source: "https://gitm.gg/guides/wow-forever-deadmines-quests/"
    }
  ],
  "blackfathom-deeps": [
    {
      name: "In Search of Thaelrid and Blackfathom Villainy",
      start: "Pick up In Search of Thaelrid from Dawnwatcher Shaedlass in Darnassus (55.5, 24.6).",
      inside: "Turn it in to Argent Guard Thaelrid in the south tunnels and accept Blackfathom Villainy before you kill Kelris. Loot the Head of Kelris and take it to Dawnwatcher Selgorm in Darnassus (55.9, 24.4).",
      source: "https://space4games.com/en/games-en/wow-forever-blackfathom-deeps-quests/"
    },
    {
      name: "Twilight Falls",
      start: "Pick it up from Argent Guard Manados in Darnassus (55.2, 23.9).",
      inside: "Loot ten Twilight Pendants from the Twilight’s Hammer and return them to Manados.",
      source: "https://space4games.com/en/games-en/wow-forever-blackfathom-deeps-quests/"
    },
    {
      name: "Researching the Corruption",
      start: "Pick it up from Gershala Nightwhisper in Auberdine, Darkshore (38.3, 43.1).",
      inside: "Loot eight Corrupted Brain Stems from naga and satyrs and return them to Gershala.",
      source: "https://space4games.com/en/games-en/wow-forever-blackfathom-deeps-quests/"
    },
    {
      name: "Knowledge in the Deeps",
      start: "Pick it up from Gerrig Bonegrip in Ironforge (50.5, 5.8).",
      inside: "Dive on the north side of the Pool of Ask’ar for the Lorgalis Manuscript and return it to Gerrig.",
      source: "https://space4games.com/en/games-en/wow-forever-blackfathom-deeps-quests/"
    }
  ],
  "the-stockade": [
    {
      name: "The Stockade Riots",
      start: "Loot An Unsent Letter from Edwin VanCleef in the Deadmines. Take it to Baros Alexston in Stormwind’s Cathedral Square. Turn in Baros’s Bazil Thredd quest to Warden Thelwater outside the Stockade (Stormwind 41.2, 58.0) to unlock The Stockade Riots.",
      inside: "Bring Bazil Thredd’s head back to Thelwater.",
      source: "https://mobalytics.gg/wow-forever/dungeons/the-stockade-dungeon-quests"
    },
    {
      name: "Quell the Uprising",
      start: "Pick it up from Warden Thelwater outside the Stockade in Stormwind.",
      inside: "Kill the required Defias prisoners, convicts and insurgents, then report back to Thelwater.",
      source: "https://mobalytics.gg/wow-forever/dungeons/the-stockade-dungeon-quests"
    }
  ],
  "excavation-site-wetlands": [
    {
      name: "Horrors in the Highland",
      start: "Find Rethiel the Greenwarden in the Wetlands (56.2, 40.4). Complete Tramping Paws, Fire Taboo and Blisters on the Land from Rethiel before picking up the dungeon quest.",
      inside: "Look for Highland Horror by the campsite past Shadetooth.",
      source: "https://www.icy-veins.com/wow-forever/excavation-site-wetlands-quests/"
    },
    {
      name: "Songblade Search",
      start: "Pick it up from Dorin Songblade, the armorer in Lakeshire, Redridge Mountains.",
      inside: "Look for Daewyn Songblade in a campsite hut after Shadetooth.",
      source: "https://www.wowhead.com/forever/guide/excavation-site-wetlands-dungeon-overview-location-rewards"
    }
  ],
  "city-of-dalaran": [
    {
      name: "Heart of Disruption",
      start: "Pick up An Alarming Request from Emissary Jacques in Southshore, Hillsbrad Foothills. Report to the Image of Archmage Modera beside the sewer gate on Lordamere Lake’s shore. Accept Heart of Disruption there for the Dalaran Sewer Key.",
      inside: "Loot the Arcane Mote from the Shade of the Archmage.",
      source: "https://www.icy-veins.com/wow-forever/city-of-dalaran-quests/"
    },
    {
      name: "Power Overwhelming",
      start: "Visit High Sorcerer Andromath in Stormwind’s Mage Quarter (48.8, 87.6).",
      inside: "Defeat the Arcanic Enigma.",
      source: "https://www.icy-veins.com/wow-forever/city-of-dalaran-quests/"
    }
  ],
  "gnomeregan": [
    {
      name: "The Grand Betrayal",
      start: "Visit High Tinker Mekkatorque in Tinker Town, Ironforge (69.0, 49.0).",
      inside: "Defeat Mekgineer Thermaplugg and return to Mekkatorque.",
      source: "https://mmonster.co/wow-forever/guides/dungeons/gnomeregan"
    },
    {
      name: "Gnogaine and The Only Cure is More Green Glow",
      start: "Visit Ozzie Togglevolt in Kharanos, Dun Morogh. Gnoarn in Ironforge offers the breadcrumb The Day After. Turn in Gnogaine to Ozzie before taking The Only Cure is More Green Glow.",
      inside: "Fill the first vial from a living Irradiated Invader or Pillager before the portal. For the follow-up, use the heavy vial on a living Irradiated Slime inside.",
      source: "https://mobalytics.gg/wow-forever/dungeons/gnomeregan-dungeon-quests"
    }
  ],
  "the-drowned-city": [
    {
      name: "Take Two With Water and Magics of the Drowned City",
      start: "Start with Brother Nimetz at Rebel Camp in Stranglethorn Vale. Complete Kurzen’s Mystery and Troll Witchery, then take An Acquaintance in Southshore to Loremaster Dibbs in Hillsbrad Foothills for both dungeon quests.",
      inside: "Find the four tablets spread across the dungeon and loot I’lalai Fetishes from the trolls.",
      source: "https://mobalytics.gg/wow-forever/dungeons/the-drowned-city-dungeon-quests"
    },
    {
      name: "Shady Saltseers and The Saltseer Captain",
      start: "Pick up both from Krazek on the top floor of the Booty Bay inn in Stranglethorn Vale.",
      inside: "Kill Captain Dreadrise and three Saltseer Coroners, and loot Voodoo-Infused Artifacts from the pirates.",
      source: "https://mobalytics.gg/wow-forever/dungeons/the-drowned-city-dungeon-quests"
    }
  ],
  "scarlet-monastery-cathedral": [
    {
      name: "In the Name of the Light",
      start: "Get Brother Anton from Brother Crowley in Stormwind’s Cathedral of Light. Complete both parts of Down the Scarlet Path from Brother Anton in Desolace. Pick up the dungeon quest from Raleigh the Devout in Southshore.",
      inside: "Kill Mograine and Whitemane in Cathedral, Herod in Armory and Houndmaster Loksey in Library. Doan’s Strongbox in Library holds the Scarlet Key for the locked Armory and Cathedral doors.",
      source: "https://www.wofwforever.com/en/dungeons/scarlet-monastery/"
    }
  ],
  "kroldok-stronghold": [
    {
      name: "Eye of Mugg",
      start: "Start Saving Sunnyglade with Demar Brant at Farholde Keep, Riverglades. Use the Field Marshal’s Log dropped by Twilight mobs. Follow The Western Front to Sergeant Riftan and finish Bring Me His Head. Turn in News to Farholde to Demar for Eye of Mugg.",
      inside: "Loot the eye from Overlord Mugg.",
      source: "https://www.method.gg/wow-forever/full-quest-guide-for-kroldok-stronghold-in-wow-forever-how-to-get-and-complete-all-quests"
    },
    {
      name: "Vengeance of the Highborne",
      start: "Pick it up from Ranath Nightstride at the inn in Dalaran, Alterac Mountains (17.8, 66.0).",
      inside: "Find and kill Zalfan Moonshadow near Nar’gurk.",
      source: "https://www.method.gg/wow-forever/full-quest-guide-for-kroldok-stronghold-in-wow-forever-how-to-get-and-complete-all-quests"
    }
  ],
  "uldaman": [
    {
      name: "The Lost Dwarves and The Hidden Chamber",
      start: "Pick up The Lost Dwarves from Prospector Stormpike in Ironforge’s Hall of Explorers.",
      inside: "Turn in to Baelog, pick up The Hidden Chamber in the dwarves’ room and read his journal. Have one player combine the chest’s medallion with Revelosh’s shaft to open Ironaya’s chamber.",
      source: "https://www.wowhead.com/forever/guide/uldaman-dungeon-overview-location-rewards"
    },
    {
      name: "Reclaimed Treasures",
      start: "Visit Krom Stoutarm in Ironforge’s Hall of Explorers (74, 9).",
      inside: "Before the portal, look for Krom’s chest among the troggs in the North Common Hall.",
      source: "https://www.wowhead.com/forever/guide/uldaman-dungeon-overview-location-rewards"
    }
  ],
  "zulfarrak": [
    {
      name: "The Prophecy of Mosh’aru",
      start: "Start Screecher Spirits with Yeh’kinya at Steamwheedle Port, Tanaris. Finish the Feralas objectives and return to Yeh’kinya for The Prophecy of Mosh’aru.",
      inside: "Loot the two tablets from Theka the Martyr and Hydromancer Velratha. Turn them in to advance the chain for Sunken Temple.",
      source: "https://www.wowhead.com/forever/guide/zulfarrak-dungeon-overview-location-rewards"
    },
    {
      name: "Gahz’rilla",
      start: "Get the quest from Wizzle Brassbolts at the Shimmering Flats racetrack in Thousand Needles. One party member needs the Mallet of Zul’Farrak. In the Hinterlands, loot the Sacred Mallet from Qiaga at the Altar of Zul and use it at the altar atop Jintha’Alor.",
      inside: "Use the mallet on the gong to summon Gahz’rilla, then loot the Electrified Scale for Wizzle.",
      source: "https://www.wowhead.com/forever/guide/zulfarrak-dungeon-overview-location-rewards"
    }
  ],
  "alcaz-prison": [
    {
      name: "The Secret Prison and A Bit of Wet Work",
      start: "Get Our Man in Theramore from Master Mathias Shaw at SI:7 in Stormwind’s Old Town. Follow Sully McCleary’s Watch Yer Back and The Return of the King? in Theramore, then pick up both dungeon quests from Sully behind the graveyard.",
      inside: "Kill the Strashaz targets and loot Tidemistress Ca’zass’s head. After Blazeroar, find out what happened to Varian and pick up Somber News.",
      source: "https://www.zockify.com/forever/dungeons/alcaz-prison/"
    },
    {
      name: "The Man in the Iron Chains",
      start: "Leave the Questioner alive on the way in. After defeating Blazeroar, take the quest from Mason Connery in his cell.",
      inside: "Double back to the Questioner for the Ornate Shackle Key and return to Mason for his follow-up.",
      source: "https://www.method.gg/wow-forever/full-quest-guide-for-alcaz-prison-in-wow-forever-how-to-get-and-complete-all-quests"
    }
  ],
  "sunken-temple": [
    {
      name: "The God Hakkar",
      start: "Begin with Screecher Spirits from Yeh’kinya at Steamwheedle Port, Tanaris. Finish The Prophecy of Mosh’aru in Zul’Farrak and The Ancient Egg at Jintha’Alor in the Hinterlands. Return to Yeh’kinya for The God Hakkar.",
      inside: "Use the Egg of Hakkar in the Sanctum of the Fallen God to start the Avatar event. Use the Avatar’s essence to fill the egg.",
      source: "https://www.zockify.com/forever/dungeons/sunken-temple/"
    },
    {
      name: "Into the Depths and Secret of the Circle",
      start: "Get The Sunken Temple from Angelas Moonbreeze in Feathermoon Stronghold, Feralas. Marvon Rivetseeker at the Broken Pillar in Tanaris sends you to Ratchet for The Stone Circle. Bring it back to unlock both quests.",
      inside: "Find the Altar of Hakkar and solve the statue puzzle in the lower temple.",
      source: "https://www.zockify.com/forever/dungeons/sunken-temple/"
    }
  ],
  "blackrock-depths-prison": [
    {
      name: "Marshal Windsor",
      start: "Start Dragonkin Menace with Helendis Riverhorn at Morgan’s Vigil, Burning Steppes. Finish The True Masters and pick up Marshal Windsor from Marshal Maxwell at Morgan’s Vigil.",
      inside: "Find Windsor in the prison cells and take Abandoned Hope back to Maxwell. Later visits cover the Crumpled Up Note and Jail Break! steps.",
      source: "https://www.icy-veins.com/wow-forever/blackrock-depths-quests"
    },
    {
      name: "Dark Iron Legacy",
      start: "Speak to Franclorn Forgewright as a ghost at Forgewright’s Tomb on the central rock in Blackrock Mountain. Finish his opening conversation and accept the follow-up before entering.",
      inside: "This goes beyond the prison cells. Loot Ironfel from Fineous Darkvire and bring it to the statue in the Shrine of Thaurissan for the Shadowforge Key.",
      source: "https://www.icy-veins.com/wow-forever/blackrock-depths-quests"
    }
  ],
  "blackmaw-hold": [
    {
      name: "Get to the Roots of It",
      start: "Get Beneath Nordrassil from Commander Truesong at Talrendis Point, Azshara. Take it to Mathrengyl Bearwalker in Darnassus’s Cenarion Enclave and accept the dungeon follow-up.",
      inside: "Gather ten Nordrassil Root Caps and return them to Mathrengyl.",
      source: "https://www.wowhead.com/forever/guide/blackmaw-hold-dungeon-overview-location-rewards"
    },
    {
      name: "The Twin Bears",
      start: "Speak to Lorekeeper Nok in Ursolan, Azshara (41.5, 20.0).",
      inside: "Find the Totems of Ursoc and Ursol.",
      source: "https://mobalytics.gg/wow-forever/dungeons/blackmaw-hold-dungeon-quests"
    }
  ],
  "shapers-terrace": [
    {
      name: "Mapping the Way Forward",
      start: "Each player should pick up the quest from Curator Thorius in Ironforge’s Hall of Explorers.",
      inside: "Use the map at the Pillar of Assimilation, Achromatic Crystal, Western Gates, Regrowth Vestibule and Unearthed Stone Watcher.",
      source: "https://mobalytics.gg/wow-forever/dungeons/the-shapers-terrace-guide"
    },
    {
      name: "Panic at the Digsite",
      start: "Pick it up from Curator Thorius in Ironforge’s Hall of Explorers.",
      inside: "Kill the required Ravasaur Matriarchs and Ironhide Ravasaurs, plus Venomridge.",
      source: "https://wowforeveratlas.com/shapers-terrace-guide"
    }
  ]
};
