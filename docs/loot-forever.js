Object.assign(globalThis.atlasLoot ??= {}, {
  "hall-of-thanes": {
    sources: [
      { label: "ForeverBuilds AtlasLoot catalog", url: "https://foreverbuilds.io/catalog.json" },
      { label: "NorgannonDB DungeonJournal table", url: "https://github.com/zmarotrix/NorgannonDB/blob/main/data/world.lua" },
      { label: "Hall player loot records", url: "https://wowcensus.io/forever/dungeons/hall-of-thanes" },
      { label: "WoWSims live item data", url: "https://www.wowsims.com/forever/" },
      { label: "WowDB live item cache", url: "https://wowdb.dev/" }
    ],
    note: "Live player records confirm a featured drop from every boss; the remaining choices come from the DungeonJournal tables.",
    bosses: [
      { name: "Faldrim Anvilmar", room: "anvilmars-rest", items: [
        { id: 271096, name: "Aetherwisp Bracers", quality: "rare", type: "Cloth wrists", level: 13, ilvl: 18, details: ["45 total armor", "+3 spell power"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/271096" },
        { id: 271097, name: "Spiritwraith Drape", quality: "rare", type: "Back", level: 13, ilvl: 18, details: ["17 armor", "+3 Agility", "+4 Spirit"], fits: ["Druid · Feral (cat)", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety"], source: "https://wowdb.dev/item/271097" }
      ] },
      { name: "Magmatus", room: "ingress", items: [
        { id: 270230, name: "Kindlegem Girdle", quality: "rare", type: "Mail waist", level: 13, ilvl: 18, details: ["100 armor", "+7 Stamina"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Holy / Protection / Retribution"], source: "https://wowdb.dev/item/270230" },
        { id: 271095, name: "Fang of Magmatus", quality: "rare", type: "Main-hand dagger", level: 13, ilvl: 18, details: ["9–18 damage · Speed 1.70", "8.2 DPS", "+4 Intellect", "+18 spell damage · +18 healing"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction", "Shaman · Elemental / Restoration"], source: "https://wowdb.dev/item/271095" }
      ] },
      { name: "Plunder", room: "throne-hall", items: [
        { id: 270228, name: "Golemheart Stave", quality: "rare", type: "Two-hand staff", level: 13, ilvl: 18, details: ["30–46 damage · Speed 3.20", "11.9 DPS", "+18 spell damage · +18 healing", "+9 Fire Resistance"], fits: ["Druid · Balance / Restoration", "Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction", "Shaman · Elemental / Restoration"], source: "https://wowdb.dev/item/270228" },
        { id: 270229, name: "Treads of the Protector Golem", quality: "rare", type: "Mail feet", level: 13, ilvl: 18, details: ["122 armor · +50 bonus armor", "+5 Strength"], fits: ["Warrior · Protection", "Paladin · Protection"], source: "https://wowdb.dev/item/270229" },
        { id: 271098, name: "Golemguard Chest", quality: "rare", type: "Mail chest", level: 13, ilvl: 18, details: ["178 armor · +60 bonus armor", "+6 Stamina"], fits: ["Warrior · Protection", "Paladin · Protection"], source: "https://wowdb.dev/item/271098" }
      ] },
      { name: "Durgen Dirgehammer", room: "reliquary", items: [
        { id: 270256, name: "Durgen's Crescent Axe", quality: "rare", type: "Main-hand axe", level: 13, ilvl: 18, details: ["20–39 damage · Speed 2.40", "12.3 DPS", "+4 Strength"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution", "Shaman · Enhancement"], source: "https://wowdb.dev/item/270256" },
        { id: 270260, name: "Direhammer Leggings", quality: "rare", type: "Leather legs", level: 13, ilvl: 18, details: ["72 armor", "+4 Agility", "+7 Stamina"], fits: ["Rogue · Assassination / Combat / Subtlety", "Druid · Feral (cat / tank)", "Hunter · Beast Mastery / Marksmanship / Survival", "Shaman · Enhancement"], source: "https://wowdb.dev/item/270260" },
        { id: 270261, name: "Robes of the Disgraced Thane", quality: "rare", type: "Cloth chest", level: 13, ilvl: 18, details: ["35 armor", "+8 spell power", "+4 Spirit"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/270261" }
      ] }
    ]
  },

  "ruins-of-lordaeron": {
    sources: [
      { label: "ForeverBuilds AtlasLoot catalog", url: "https://foreverbuilds.io/catalog.json" },
      { label: "NorgannonDB DungeonJournal table", url: "https://github.com/zmarotrix/NorgannonDB/blob/main/data/world.lua" },
      { label: "Forever Assist logged drops", url: "https://www.forever-assist.com/en/dungeons/drops" },
      { label: "WoWSims live item data", url: "https://www.wowsims.com/forever/" },
      { label: "WowDB live item cache", url: "https://wowdb.dev/" }
    ],
    note: "Player logs cover only part of the table; the remaining picks use DungeonJournal. The friendly Alliance Lordaeron Captain is not treated as a route boss.",
    bosses: [
      { name: "Witherfang", room: "witherfangs-lane", items: [
        { id: 271202, name: "Witherbite Bracers", quality: "rare", type: "Leather wrists", level: 15, ilvl: 20, details: ["37 armor", "+4 Agility", "+5 spell power"], fits: ["Druid · Feral / Balance / Restoration", "Hunter · Beast Mastery / Marksmanship / Survival", "Shaman · Enhancement / Elemental / Restoration", "Rogue · Assassination / Combat / Subtlety"], source: "https://wowdb.dev/item/271202" },
        { id: 271203, name: "Segmented Spider Leg", quality: "rare", type: "Two-hand staff", level: 15, ilvl: 20, details: ["50–76 damage · Speed 3.60", "17.6 DPS", "+9 Agility", "+5 Spirit"], fits: ["Druid · Feral (cat / tank)", "Hunter · Beast Mastery / Survival"], source: "https://wowdb.dev/item/271203" }
      ] },
      { name: "The Baron", room: "the-barons-bend", items: [
        { id: 271204, name: "Meathook Slicer", quality: "rare", type: "One-hand dagger", level: 15, ilvl: 20, details: ["17–32 damage · Speed 1.80", "13.6 DPS", "+5 Stamina"], fits: ["Rogue · Assassination / Combat / Subtlety", "Hunter · Survival", "Warrior · Fury"], source: "https://wowdb.dev/item/271204" },
        { id: 271205, name: "Abomination Bones", quality: "rare", type: "Mail chest", level: 15, ilvl: 20, details: ["184 armor", "+8 Strength", "+5 Shadow Resistance"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution"], source: "https://wowdb.dev/item/271205" }
      ] },
      { name: "Viktor the Vile", room: "the-ruined-fireplace", items: [
        { id: 271212, name: "Bloodied Chestwraps", quality: "rare", type: "Leather chest", level: 17, ilvl: 22, details: ["89 armor", "+7 Agility", "+9 Spirit"], fits: ["Druid · Feral (cat)", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety"], source: "https://wowdb.dev/item/271212" },
        { id: 271218, name: "Vileblood Scimitar", quality: "rare", type: "One-hand sword", level: 17, ilvl: 22, details: ["26–50 damage · Speed 2.60", "14.6 DPS", "+5 Spirit"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution", "Rogue · Combat"], source: "https://wowdb.dev/item/271218" }
      ] },
      { name: "The Abandoned", room: "market-square-statue", items: [
        { id: 271207, name: "Rotmender's Leggings", quality: "rare", type: "Cloth legs", level: 17, ilvl: 22, details: ["35 armor", "+5 Stamina", "+4 mana per 5 sec", "Part of Rotmender's Raiment"], fits: ["Priest · Discipline / Holy", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/271207" },
        { id: 271216, name: "Scepter of the Abandoned", quality: "rare", type: "Main-hand mace", level: 17, ilvl: 22, details: ["17–33 damage · Speed 2.60", "9.6 DPS", "+24 spell damage · +24 healing", "+5 Shadow Resistance"], fits: ["Paladin · Holy", "Shaman · Elemental / Restoration", "Druid · Balance / Restoration"], source: "https://wowdb.dev/item/271216" }
      ] },
      { name: "Bjork", room: "bjorks-ghoul-street", items: [
        { id: 271209, name: "Bonerust Leggings", quality: "rare", type: "Mail legs", level: 16, ilvl: 21, details: ["164 armor", "+9 Agility", "+4 Strength"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution"], source: "https://wowdb.dev/item/271209" },
        { id: 271217, name: "Corpse Chopper", quality: "rare", type: "Two-hand axe", level: 16, ilvl: 21, details: ["52–79 damage · Speed 3.60", "18.2 DPS", "Use: chop a Humanoid or Undead corpse to restore 150 Health, 150 Mana and 15 Rage · 7 min cooldown"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution"], source: "https://wowdb.dev/item/271217" }
      ] },
      { name: "Rath'mael", room: "rathmaels-yard", items: [
        { id: 271213, name: "Mirror of Rath'mael", quality: "rare", type: "Shield", level: 19, ilvl: 24, details: ["547 armor", "+5 Strength", "+5 block rating"], fits: ["Warrior · Protection", "Paladin · Protection", "Shaman · Enhancement"], source: "https://wowdb.dev/item/271213" },
        { id: 271215, name: "Coldspire Staff", quality: "rare", type: "Two-hand staff", level: 19, ilvl: 24, details: ["43–66 damage · Speed 3.60", "15.2 DPS", "+32 Frost spell damage", "+13 Frost Resistance"], fits: ["Mage · Frost", "Shaman · Elemental"], source: "https://wowdb.dev/item/271215" }
      ] }
    ]
  },

  "excavation-site-wetlands": {
    sources: [
      { label: "ForeverBuilds AtlasLoot catalog", url: "https://foreverbuilds.io/catalog.json" },
      { label: "NorgannonDB DungeonJournal table", url: "https://github.com/zmarotrix/NorgannonDB/blob/main/data/world.lua" },
      { label: "Forever Assist logged drops", url: "https://www.forever-assist.com/en/dungeons/drops" },
      { label: "WoWSims live item data", url: "https://www.wowsims.com/forever/" },
      { label: "WowDB live item cache", url: "https://wowdb.dev/" }
    ],
    note: "DungeonJournal and AtlasLoot agree on the three loot bosses, and player logs confirm examples from each. Highland Horror is a quest target with no direct gear table.",
    bosses: [
      { name: "Saltspine", room: "saltspines-lakeshore", items: [
        { id: 273022, name: "Supple Bellyskin Leggings", quality: "rare", type: "Leather legs", level: 26, ilvl: 31, details: ["92 armor", "+6 Strength", "+14 Stamina"], fits: ["Druid · Feral (cat / tank)", "Hunter · Beast Mastery / Survival", "Shaman · Enhancement", "Rogue · Combat"], source: "https://wowdb.dev/item/273022" },
        { id: 273024, name: "Glinteye Slippers", quality: "rare", type: "Cloth feet", level: 26, ilvl: 31, details: ["33 armor", "+9 Stamina", "+7 spell power", "+6 Spirit"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/273024" }
      ] },
      { name: "Shadetooth", room: "shadetooths-patrol", items: [
        { id: 273026, name: "Garb of Florid Feathers", quality: "rare", type: "Leather chest", level: 26, ilvl: 31, details: ["105 armor", "+9 Agility", "+15 Intellect"], fits: ["Druid · Feral / Balance / Restoration", "Hunter · Beast Mastery / Marksmanship / Survival", "Shaman · Enhancement / Elemental / Restoration"], source: "https://wowdb.dev/item/273026" },
        { id: 273027, name: "Raptor's Gaze", quality: "rare", type: "Held in off-hand", level: 26, ilvl: 31, details: ["+4 Intellect", "+4 Stamina", "+8 spell power"], fits: ["Druid · Balance / Restoration", "Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction", "Shaman · Elemental / Restoration"], source: "https://wowdb.dev/item/273027" }
      ] },
      { name: "Relic Guardian", room: "site-of-the-guardian", items: [
        { id: 273028, name: "Reliquary Mantle", quality: "rare", type: "Mail shoulders", level: 28, ilvl: 33, details: ["171 armor", "+12 Stamina", "+4 hit rating"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution"], source: "https://wowdb.dev/item/273028" },
        { id: 273029, name: "Golemsight Long Gun", quality: "rare", type: "Gun", level: 28, ilvl: 33, details: ["29–54 damage · Speed 2.50", "16.6 DPS", "+6 Agility"], fits: ["Hunter · Beast Mastery / Marksmanship / Survival", "Warrior · Arms / Fury / Protection", "Rogue · Assassination / Combat / Subtlety"], source: "https://wowdb.dev/item/273029" },
        { id: 273030, name: "Ring of Power Regulation", quality: "rare", type: "Finger", level: 28, ilvl: 33, details: ["+6 spell power", "+3 mana per 5 sec"], fits: ["Druid · Balance / Restoration", "Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction", "Paladin · Holy", "Shaman · Elemental / Restoration"], source: "https://wowdb.dev/item/273030" }
      ] }
    ]
  },

  "city-of-dalaran": {
    sources: [
      { label: "ForeverBuilds AtlasLoot catalog", url: "https://foreverbuilds.io/catalog.json" },
      { label: "NorgannonDB DungeonJournal table", url: "https://github.com/zmarotrix/NorgannonDB/blob/main/data/world.lua" },
      { label: "Forever Assist logged drops", url: "https://www.forever-assist.com/en/dungeons/drops" },
      { label: "WoWSims live item data", url: "https://www.wowsims.com/forever/" },
      { label: "WowDB live item cache", url: "https://wowdb.dev/" }
    ],
    note: "Player logs confirm only part of the table; the remaining picks use DungeonJournal. Trash-only Violet Sorcerer pieces are excluded.",
    bosses: [
      { name: "Atrexis the Grave Knight", room: "grave-knights-chamber", items: [
        { id: 273033, name: "Gravespike Repeater", quality: "rare", type: "Crossbow", level: 26, ilvl: 31, details: ["28–43 damage · Speed 2.30", "15.4 DPS", "+8 attack power", "+9 attack power versus Humanoids"], fits: ["Hunter · Beast Mastery / Marksmanship / Survival", "Warrior · Arms / Fury", "Rogue · Assassination / Combat / Subtlety"], source: "https://wowdb.dev/item/273033" },
        { id: 273036, name: "Graveweave Bindings", quality: "rare", type: "Cloth wrists", level: 26, ilvl: 31, details: ["21 armor", "+6 Strength", "+5 spell power", "+2 mana per 5 sec"], fits: ["Paladin · Holy", "Shaman · Enhancement / Elemental / Restoration"], source: "https://wowdb.dev/item/273036" }
      ] },
      { name: "Lyn the Ignored", room: "purple-summoning-circle", items: [
        { id: 273053, name: "Tendonscraper Dagger", quality: "rare", type: "Main-hand dagger", level: 28, ilvl: 33, details: ["16–30 damage · Speed 1.60", "14.4 DPS", "+5 Stamina", "+8 health per 5 sec"], fits: ["Rogue · Assassination / Combat / Subtlety", "Hunter · Survival", "Warrior · Fury"], source: "https://wowdb.dev/item/273053" },
        { id: 273055, name: "Bonepile Gaze", quality: "rare", type: "Shield", level: 28, ilvl: 33, details: ["718 armor", "+5 Strength", "+5 Stamina"], fits: ["Warrior · Protection", "Paladin · Protection", "Shaman · Enhancement"], source: "https://wowdb.dev/item/273055" }
      ] },
      { name: "Mana Devourer", room: "the-violet-hold", items: [
        { id: 273040, name: "Spine of the Devourer", quality: "rare", type: "Two-hand staff", level: 28, ilvl: 33, details: ["59–90 damage · Speed 3.60", "20.7 DPS", "+14 Stamina", "+36 spell damage · +36 healing", "+3 spell penetration"], fits: ["Druid · Balance / Restoration", "Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction", "Shaman · Elemental / Restoration"], source: "https://wowdb.dev/item/273040" },
        { id: 273042, name: "Manascale Treads", quality: "rare", type: "Mail feet", level: 28, ilvl: 33, details: ["157 armor", "+7 Strength", "+7 Intellect", "+7 crit rating"], fits: ["Paladin · Holy / Retribution"], source: "https://wowdb.dev/item/273042" }
      ] },
      { name: "Arcane Anomaly", room: "krasus-landing", items: [
        { id: 273031, name: "Runemender's Seal", quality: "rare", type: "Finger", level: 27, ilvl: 32, details: ["+6 Intellect", "+6 Spirit", "+3 spell damage", "+9 healing"], fits: ["Priest · Discipline / Holy", "Druid · Restoration", "Paladin · Holy", "Shaman · Restoration"], source: "https://wowdb.dev/item/273031" },
        { id: 273034, name: "Ephemeral Grips", quality: "rare", type: "Cloth hands", level: 27, ilvl: 32, details: ["31 armor", "+7 Intellect", "+7 Stamina", "+9 Arcane damage", "+9 Shadow damage"], fits: ["Mage · Arcane", "Priest · Shadow", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/273034" }
      ] },
      { name: "Arcanic Enigma", room: "south-bank-garden", items: [
        { id: 273043, name: "Wand of Mana Concentration", quality: "rare", type: "Wand", level: 27, ilvl: 32, details: ["37–69 Arcane damage · Speed 1.70", "31.2 DPS", "+4 Intellect", "+2 mana per 5 sec"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/273043" },
        { id: 273044, name: "Violet Sorcerer's Robes", quality: "rare", type: "Cloth chest", level: 27, ilvl: 32, details: ["49 armor", "+15 Intellect", "+9 spell power", "Chance when damaged to briefly reduce threat"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/273044" }
      ] },
      { name: "Unstable Sentinel", room: "magus-commerce-exchange", items: [
        { id: 273046, name: "Guardian's Dualblade", quality: "rare", type: "Two-hand axe", level: 28, ilvl: 33, details: ["78–117 damage · Speed 3.50", "27.9 DPS", "Chance when damaged to gain 1,080 armor for 12 sec"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution", "Shaman · Enhancement"], source: "https://wowdb.dev/item/273046" },
        { id: 273047, name: "Unstable Crystalline Shoulderpads", quality: "rare", type: "Leather shoulders", level: 28, ilvl: 33, details: ["81 armor", "+9 Agility", "+6 Stamina", "+2 mana per 5 sec"], fits: ["Druid · Feral (cat / tank)", "Hunter · Beast Mastery / Marksmanship / Survival", "Shaman · Enhancement"], source: "https://wowdb.dev/item/273047" }
      ] },
      { name: "Fel Ancient", room: "runeweaver-square", items: [
        { id: 273037, name: "Felbough Arm", quality: "rare", type: "Two-hand polearm", level: 29, ilvl: 34, details: ["69–104 damage · Speed 3.00", "28.8 DPS", "+10 Agility", "+10 hit rating", "+9 Nature Resistance"], fits: ["Hunter · Beast Mastery / Marksmanship / Survival", "Warrior · Arms", "Paladin · Retribution"], source: "https://wowdb.dev/item/273037" },
        { id: 273038, name: "Garb of Fallen Felbark", quality: "rare", type: "Leather chest", level: 29, ilvl: 34, details: ["110 armor", "+13 Intellect", "+9 Agility", "+7 Stamina"], fits: ["Druid · Feral / Balance / Restoration", "Hunter · Beast Mastery / Marksmanship / Survival", "Shaman · Enhancement / Elemental / Restoration"], source: "https://wowdb.dev/item/273038" }
      ] },
      { name: "Shade of the Archmage", room: "violet-citadel-and-purple-parlor", items: [
        { id: 273049, name: "Archmagister's Faceted Pendant", quality: "rare", type: "Neck", level: 30, ilvl: 35, details: ["+6 Intellect", "+12 attack power", "Use: +10% experience from Undead kills for 5 min · 6 hr cooldown"], fits: ["Paladin · Retribution", "Shaman · Enhancement", "Hunter · Beast Mastery / Survival", "Druid · Feral (cat)"], source: "https://wowdb.dev/item/273049" },
        { id: 273051, name: "Violet Sorcerer's Mantle", quality: "rare", type: "Cloth shoulders", level: 30, ilvl: 35, details: ["38 armor", "+9 Intellect", "+4 spell penetration"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/273051" }
      ] }
    ]
  },

  "the-drowned-city": {
    sources: [
      { label: "ForeverBuilds AtlasLoot catalog", url: "https://foreverbuilds.io/catalog.json" },
      { label: "Forever Assist logged drops", url: "https://www.forever-assist.com/en/dungeons/drops" },
      { label: "Wowhead Drowned City journal", url: "https://www.wowhead.com/forever/zone=16550/the-drowned-city" },
      { label: "WoWSims live item data", url: "https://www.wowsims.com/forever/" },
      { label: "WowDB live item cache", url: "https://wowdb.dev/" }
    ],
    note: "AtlasLoot supplies the main tables; Wowhead’s live dungeon journal supplies the three rare encounters. Player logs remain sparse, and the reviewed NorgannonDB snapshot has no Drowned City entry.",
    bosses: [
      { name: "Zul'Alai", room: "zulalais-hill", items: [
        { id: 274598, name: "Bloodslash Axe", quality: "rare", type: "One-hand axe", level: 34, ilvl: 39, details: ["46–87 damage · Speed 2.50", "26.6 DPS", "+5 Strength", "+5 Stamina", "+6 health per 5 sec"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution", "Shaman · Enhancement"], source: "https://wowdb.dev/item/274598" },
        { id: 274600, name: "Berserker Shackles", quality: "rare", type: "Mail wrists", level: 34, ilvl: 39, details: ["109 armor", "+7 Strength", "+6 defense rating"], fits: ["Warrior · Protection", "Paladin · Protection"], source: "https://wowdb.dev/item/274600" }
      ] },
      { name: "Var'Taka", room: "vartakas-stairs-and-pearl", items: [
        { id: 274601, name: "Harpoon of Command", quality: "rare", type: "Two-hand polearm", level: 35, ilvl: 40, details: ["97–146 damage · Speed 3.40", "35.7 DPS", "+15 Stamina", "+12 dodge rating", "+5 hit rating"], fits: ["Hunter · Beast Mastery / Marksmanship / Survival", "Warrior · Arms", "Paladin · Retribution"], source: "https://wowdb.dev/item/274601" },
        { id: 274602, name: "Brinebelly Leggings", quality: "rare", type: "Leather legs", level: 35, ilvl: 40, details: ["106 armor", "+15 Agility", "+11 Stamina", "+9 Spirit"], fits: ["Druid · Feral (cat / tank)", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety"], source: "https://wowdb.dev/item/274602" }
      ] },
      { name: "Primeval Elemental", room: "offering-chamber", items: [
        { id: 274611, name: "Robe of the Drowned", quality: "rare", type: "Cloth chest", level: 35, ilvl: 40, details: ["58 armor", "+15 Stamina", "+11 Intellect", "+4 mana per 5 sec"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/274611" },
        { id: 274612, name: "Waterlogged Burial Shroud", quality: "rare", type: "Back", level: 35, ilvl: 40, details: ["29 armor", "+7 Stamina", "+7 crit rating", "+12 attack power"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety", "Druid · Feral (cat)", "Shaman · Enhancement"], source: "https://wowdb.dev/item/274612" }
      ] },
      { name: "Captain Dreadrise", room: "captain-dreadrise-and-pearl", items: [
        { id: 274603, name: "Dreadfrost Saber", quality: "rare", type: "Main-hand sword", level: 35, ilvl: 40, details: ["46–86 damage · Speed 2.40", "27.5 DPS", "+8 Stamina", "Adds 1 Frost damage to melee attacks"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution", "Rogue · Combat"], source: "https://wowdb.dev/item/274603" },
        { id: 274605, name: "Briny Sash", quality: "rare", type: "Cloth waist", level: 35, ilvl: 40, details: ["33 armor · +30 bonus armor", "+9 Intellect", "+9 spell damage", "+26 healing"], fits: ["Priest · Discipline / Holy", "Druid · Restoration", "Paladin · Holy", "Shaman · Restoration"], source: "https://wowdb.dev/item/274605" }
      ] },
      { name: "Deathless Marrow", room: "deathless-marrows-chamber", items: [
        { id: 274614, name: "Knucklebone Ring", quality: "rare", type: "Finger", level: 36, ilvl: 41, details: ["+7 Stamina", "+2 physical damage"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety", "Druid · Feral (cat / tank)", "Shaman · Enhancement"], source: "https://wowdb.dev/item/274614" }
      ] },
      { name: "Min'loth the Serpent", room: "minloths-inner-chamber", items: [
        { id: 274608, name: "Maw of Min'loth", quality: "rare", type: "Shield", level: 37, ilvl: 42, details: ["1,287 armor", "+8 Stamina", "10% chance when struck in melee to steal 40 life"], fits: ["Warrior · Protection", "Paladin · Protection", "Shaman · Enhancement"], source: "https://wowdb.dev/item/274608" },
        { id: 274609, name: "Serpentbane Crown", quality: "rare", type: "Mail head", level: 37, ilvl: 42, details: ["213 armor", "+16 Stamina", "+8 Nature Resistance", "Use: 89–112 Fire damage plus 225 over 10 sec; double versus Beasts and Serpentine targets · 5 min cooldown"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution"], source: "https://wowdb.dev/item/274609" }
      ] },
      { name: "Gill", items: [
        { id: 286646, name: "Gill's Gills", quality: "rare", type: "Trinket", level: 35, ilvl: 40, details: ["+12 attack power", "+10 Frost Resistance", "Underwater Breath lasts 50% longer"], fits: ["Warrior · Arms / Fury", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety", "Druid · Feral (cat)", "Shaman · Enhancement"], source: "https://wowdb.dev/item/286646" },
        { id: 286649, name: "Tidebound Dagger", quality: "rare", type: "Main-hand dagger", level: 35, ilvl: 40, details: ["21–40 damage · Speed 1.70", "18.3 DPS", "+7 Intellect", "+6 Spirit", "+56 Frost spell damage"], fits: ["Mage · Frost"], source: "https://wowdb.dev/item/286649" }
      ] },
      { name: "Umbra", items: [
        { id: 286658, name: "Umbral Scaled Belt", quality: "rare", type: "Mail waist", level: 35, ilvl: 40, details: ["143 armor", "+12 Intellect", "+14 attack power"], fits: ["Paladin · Retribution"], source: "https://wowdb.dev/item/286658" },
        { id: 286662, name: "Deep-Dweller's Grips", quality: "rare", type: "Cloth hands", level: 35, ilvl: 40, details: ["36 armor", "+4 Stamina", "+10 hit rating", "+11 Spirit"], fits: ["Priest · Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/286662" }
      ] },
      { name: "Pyromancer Braxton", items: [
        { id: 286650, name: "Pyromancer's Baton", quality: "rare", type: "One-hand mace", level: 35, ilvl: 40, details: ["46–86 damage · Speed 2.40", "27.5 DPS", "Chance on hit: 30 Fire damage every 3 sec for 9 sec"], fits: ["Paladin · Protection / Retribution", "Shaman · Enhancement"], source: "https://wowdb.dev/item/286650" },
        { id: 286651, name: "Flamestarter's Signet", quality: "rare", type: "Finger", level: 35, ilvl: 40, details: ["+10 Intellect", "+9 Fire spell damage"], fits: ["Mage · Fire", "Warlock · Destruction"], source: "https://wowdb.dev/item/286651" }
      ] }
    ]
  },

  "kroldok-stronghold": {
    sources: [
      { label: "ForeverBuilds AtlasLoot catalog", url: "https://foreverbuilds.io/catalog.json" },
      { label: "NorgannonDB DungeonJournal table", url: "https://github.com/zmarotrix/NorgannonDB/blob/main/data/world.lua" },
      { label: "WoWSims live item data", url: "https://www.wowsims.com/forever/" },
      { label: "WowDB live item cache", url: "https://wowdb.dev/" }
    ],
    note: "DungeonJournal and AtlasLoot agree on the six route encounters; the newer table adds a few items absent from the public NorgannonDB snapshot. Faction and Eye of Mugg quest rewards are excluded.",
    bosses: [
      { name: "Slavecrusher Grox", room: "groxs-quarry", items: [
        { id: 274995, name: "Slavecrusher Scepter", quality: "rare", type: "One-hand mace", level: 39, ilvl: 44, details: ["54–101 damage · Speed 2.60", "29.8 DPS", "+6 Strength", "+9 Stamina"], fits: ["Warrior · Fury / Protection", "Paladin · Protection / Retribution", "Shaman · Enhancement"], source: "https://wowdb.dev/item/274995" },
        { id: 274997, name: "Chain of Binding", quality: "rare", type: "Mail waist", level: 39, ilvl: 44, details: ["152 armor", "+15 Stamina", "+12 spell power"], fits: ["Paladin · Holy"], source: "https://wowdb.dev/item/274997" }
      ] },
      { name: "Twilight Commander Zarmok", room: "training-yard", items: [
        { id: 274998, name: "Shadowlight Athame", quality: "rare", type: "Main-hand dagger", level: 40, ilvl: 45, details: ["25–48 damage · Speed 1.80", "20.3 DPS", "+9 Stamina", "+5 Intellect", "+52 spell damage · +52 healing"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction", "Shaman · Elemental / Restoration"], source: "https://wowdb.dev/item/274998" },
        { id: 275000, name: "Zarmok's Plated Signet", quality: "rare", type: "Finger", level: 40, ilvl: 45, details: ["+9 Stamina", "+5 hit rating", "+11 block value"], fits: ["Warrior · Protection", "Paladin · Protection"], source: "https://wowdb.dev/item/275000" }
      ] },
      { name: "War Handler Ashka", room: "upper-road-and-wolf-pen", items: [
        { id: 275001, name: "Bloodied Gutslicer", quality: "rare", type: "Two-hand sword", level: 40, ilvl: 45, details: ["114–171 damage · Speed 3.60", "39.6 DPS", "+14 Agility", "+17 Stamina", "+10 Spirit"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution", "Hunter · Survival"], source: "https://wowdb.dev/item/275001" },
        { id: 275002, name: "War Handler's Gaze", quality: "rare", type: "Leather head", level: 40, ilvl: 45, details: ["109 armor", "+11 Agility", "+17 Stamina", "+10 Intellect"], fits: ["Druid · Feral (cat / tank)", "Hunter · Beast Mastery / Marksmanship / Survival", "Shaman · Enhancement", "Rogue · Assassination / Combat / Subtlety"], source: "https://wowdb.dev/item/275002" }
      ] },
      { name: "Nar'gurk", room: "nargurks-ritual", items: [
        { id: 275005, name: "Krol'dok Warplate Chest", quality: "rare", type: "Plate chest", level: 41, ilvl: 46, details: ["490 armor", "+10 Strength", "+10 Stamina", "+13 defense rating"], fits: ["Warrior · Protection", "Paladin · Protection"], source: "https://wowdb.dev/item/275005" },
        { id: 275006, name: "Krol'dok Warplate Helmet", quality: "rare", type: "Plate head", level: 41, ilvl: 46, details: ["398 armor", "+19 Strength", "+10 Stamina", "+10 Spirit"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution"], source: "https://wowdb.dev/item/275006" }
      ] },
      { name: "Bossman Toof", room: "bridge-gauntlet", items: [
        { id: 286428, name: "Band of Bossman", quality: "rare", type: "Finger", level: 40, ilvl: 45, details: ["+6 Stamina", "+5 Spirit", "+7 spell damage", "+22 healing"], fits: ["Priest · Discipline / Holy", "Druid · Restoration", "Paladin · Holy", "Shaman · Restoration"], source: "https://wowdb.dev/item/286428" },
        { id: 286430, name: "Toofbreaker", quality: "rare", type: "One-hand mace", level: 40, ilvl: 45, details: ["40–75 damage · Speed 1.90", "30.3 DPS", "+7 Strength", "+5 Stamina", "Chance on hit: 42 Physical damage; double from the front"], fits: ["Warrior · Fury / Protection", "Paladin · Protection / Retribution", "Shaman · Enhancement"], source: "https://wowdb.dev/item/286430" }
      ] },
      { name: "Overlord Mugg", room: "muggs-house", items: [
        { id: 275007, name: "Mugg's Jabber", quality: "rare", type: "Fist weapon", level: 42, ilvl: 47, details: ["57–107 damage · Speed 2.60", "31.5 DPS", "+5 Agility", "+6 Stamina", "+18 attack power versus Humanoids"], fits: ["Rogue · Combat", "Shaman · Enhancement", "Hunter · Survival", "Warrior · Fury"], source: "https://wowdb.dev/item/275007" },
        { id: 275009, name: "Emblem of Slamming", quality: "rare", type: "Trinket", level: 42, ilvl: 47, details: ["+14 attack power", "Use: stun the target and yourself for 3 sec; Ogres are stunned 5 sec and refund half the cooldown · 15 min cooldown"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety", "Druid · Feral (cat)", "Shaman · Enhancement"], source: "https://wowdb.dev/item/275009" }
      ] }
    ]
  },

  "alcaz-prison": {
    sources: [
      { label: "ForeverBuilds AtlasLoot catalog", url: "https://foreverbuilds.io/catalog.json" },
      { label: "NorgannonDB DungeonJournal table", url: "https://github.com/zmarotrix/NorgannonDB/blob/main/data/world.lua" },
      { label: "Observed Beastbond Robe record", url: "https://wowcensus.io/forever/item/276745" },
      { label: "WoWSims live item data", url: "https://www.wowsims.com/forever/" },
      { label: "WowDB live item cache", url: "https://wowdb.dev/" }
    ],
    note: "AtlasLoot has the fullest table; NorgannonDB corroborates only part of it. Zarla’s two drops come from current WoWSims source data and an observed item record. Faction quests, trash and prisoner rewards are excluded.",
    bosses: [
      { name: "Tidemistress Ca'zass", room: "cazasss-round-room", items: [
        { id: 276735, name: "Tidesong Wand", quality: "rare", type: "Wand", level: 47, ilvl: 52, details: ["71–133 Frost damage · Speed 2.00", "51.0 DPS", "+4 Intellect", "+3 Stamina", "+7 crit rating"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/276735" },
        { id: 276736, name: "Seascale Bracers", quality: "rare", type: "Mail wrists", level: 47, ilvl: 52, details: ["136 armor", "+8 Stamina", "+10 spell damage", "+3 spell penetration"], fits: ["Paladin · Holy", "Shaman · Elemental"], source: "https://wowdb.dev/item/276736" }
      ] },
      { name: "Overseer Wrex", room: "wrexs-cleared-chamber", items: [
        { id: 276732, name: "Alcaz Willcrusher", quality: "rare", type: "Two-hand mace", level: 47, ilvl: 52, details: ["115–173 damage · Speed 3.20", "45.0 DPS", "+20 Strength", "+12 dodge rating", "+14 crit rating"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution", "Shaman · Enhancement"], source: "https://wowdb.dev/item/276732" },
        { id: 276733, name: "Grips of Control", quality: "rare", type: "Plate hands", level: 47, ilvl: 52, details: ["342 armor", "+12 Intellect", "+12 Stamina", "+5 mana per 5 sec"], fits: ["Paladin · Holy / Protection"], source: "https://wowdb.dev/item/276733" }
      ] },
      { name: "Katerina the Cleaner", room: "katerinas-room", items: [
        { id: 276738, name: "Katerina's Shanker", quality: "rare", type: "One-hand dagger", level: 49, ilvl: 54, details: ["42–79 damage · Speed 1.70", "35.6 DPS", "+7 Agility", "+6 dodge rating", "+21 attack power versus Humanoids"], fits: ["Rogue · Assassination / Combat / Subtlety", "Hunter · Survival", "Warrior · Fury"], source: "https://wowdb.dev/item/276738" },
        { id: 276739, name: "Cutthroat Chestguard", quality: "rare", type: "Mail chest", level: 49, ilvl: 54, details: ["322 armor", "+20 Stamina", "+10 hit rating", "+32 attack power"], fits: ["Hunter · Beast Mastery / Marksmanship / Survival", "Shaman · Enhancement", "Warrior · Arms / Fury", "Paladin · Retribution"], source: "https://wowdb.dev/item/276739" }
      ] },
      { name: "Zarla Ober / Blazeroar", room: "zarlas-hall-and-masons-cell", items: [
        { id: 276744, name: "Zarla's Snack Pouch", quality: "rare", type: "Trinket", level: 50, ilvl: 55, details: ["+11 spell power", "+13 Nature Resistance", "Use: summon a Black Dragon Whelp for a short time · 15 min cooldown"], fits: ["Druid · Balance / Restoration", "Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction", "Paladin · Holy", "Shaman · Elemental / Restoration"], source: "https://wowdb.dev/item/276744" },
        { id: 276745, name: "Beastbond Robe", quality: "rare", type: "Cloth chest", level: 50, ilvl: 55, details: ["78 armor", "+16 Intellect", "+16 Spirit", "+5 spell penetration"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowcensus.io/forever/item/276745" }
      ] },
      { name: "The Questioner", room: "the-questioners-chamber", items: [
        { id: 276742, name: "Girdle of Extracted Answers", quality: "rare", type: "Plate waist", level: 48, ilvl: 53, details: ["313 armor", "+12 Strength", "+15 Stamina", "Deals 20–30 Physical damage whenever you block"], fits: ["Warrior · Protection", "Paladin · Protection"], source: "https://wowdb.dev/item/276742" },
        { id: 276743, name: "Fingerbreaker Stamp", quality: "rare", type: "Trinket", level: 48, ilvl: 53, details: ["+6 defense rating", "+38 Strength while affected by a Bleed"], fits: ["Warrior · Protection", "Paladin · Protection", "Druid · Feral (tank)"], source: "https://wowdb.dev/item/276743" }
      ] }
    ]
  },

  "blackmaw-hold": {
    sources: [
      { label: "ForeverBuilds AtlasLoot catalog", url: "https://foreverbuilds.io/catalog.json" },
      { label: "NorgannonDB DungeonJournal table", url: "https://github.com/zmarotrix/NorgannonDB/blob/main/data/world.lua" },
      { label: "Blackmaw encounter journal", url: "https://www.wowhead.com/forever/guide/blackmaw-hold-dungeon-overview-location-rewards" },
      { label: "Mopes observed loot", url: "https://www.wowhead.com/forever/npc=247412/mopes" },
      { label: "WoWSims live item data", url: "https://www.wowsims.com/forever/" },
      { label: "WowDB live item cache", url: "https://wowdb.dev/" }
    ],
    note: "NorgannonDB names the encounters but its public Blackmaw loot arrays are empty. Drops use AtlasLoot 1.3.8 plus live Wowhead records for Clawbert’s shared kill and Mopes. Trash is excluded.",
    bosses: [
      { name: "Impaan the Imprisoner", room: "defiled-peak", items: [
        { id: 280056, name: "Flameslash Crescent", quality: "rare", type: "Two-hand axe", level: 54, ilvl: 59, details: ["145–219 damage · Speed 3.60", "50.6 DPS", "+19 Strength", "+8 Intellect", "+15 hit rating", "+14 crit rating"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution", "Shaman · Enhancement"], source: "https://wowdb.dev/item/280056" },
        { id: 280057, name: "Robes of Dark Summons", quality: "rare", type: "Cloth chest", level: 54, ilvl: 59, details: ["84 armor", "+14 Stamina", "+18 hit rating", "+21 spell power"], fits: ["Priest · Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/280057" }
      ] },
      { name: "Withermaw", room: "festering-grotto", items: [
        { id: 280063, name: "Bloodfur Bulwark", quality: "rare", type: "Shield", level: 55, ilvl: 60, details: ["2,057 armor", "+10 Stamina", "+10 block rating", "+15 block value"], fits: ["Warrior · Protection", "Paladin · Protection", "Shaman · Enhancement"], source: "https://wowdb.dev/item/280063" },
        { id: 280064, name: "Withering Grips", quality: "rare", type: "Leather hands", level: 55, ilvl: 60, details: ["106 armor", "+12 Intellect", "+14 Stamina", "+16 spell power"], fits: ["Druid · Balance / Restoration"], source: "https://wowdb.dev/item/280064" }
      ] },
      { name: "Bonesnout the Unbroken", room: "bonesnouts-thicket", items: [
        { id: 280059, name: "Tuskblade Halberd", quality: "rare", type: "Two-hand polearm", level: 55, ilvl: 60, details: ["148–222 damage · Speed 3.60", "51.4 DPS", "+14 Agility", "+18 Stamina"], fits: ["Hunter · Beast Mastery / Marksmanship / Survival", "Warrior · Arms", "Paladin · Retribution"], source: "https://wowdb.dev/item/280059" },
        { id: 280060, name: "Lucky Shovelnose Tuft", quality: "rare", type: "Trinket", level: 55, ilvl: 60, details: ["+11 Strength", "+11 Spirit", "Use: +5% dodge for 15 sec · 5 min cooldown"], fits: ["Warrior · Protection", "Paladin · Protection", "Druid · Feral (tank)"], source: "https://wowdb.dev/item/280060" }
      ] },
      { name: "Unbound Spirit", room: "bramblesnaps-ritual", items: [
        { id: 280071, name: "Flamebreak Talisman", quality: "rare", type: "Trinket", level: 56, ilvl: 61, details: ["+17 Fire Resistance", "Use: +33 Agility for 30 sec, plus another 33 near an Elemental · 5 min cooldown"], fits: ["Druid · Feral (cat)", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety", "Shaman · Enhancement"], source: "https://wowdb.dev/item/280071" },
        { id: 280072, name: "Cowl of Dark Ambition", quality: "rare", type: "Cloth head", level: 56, ilvl: 61, details: ["70 armor", "+18 Stamina", "+16 Intellect", "+21 spell damage"], fits: ["Priest · Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/280072" }
      ] },
      { name: "Elder Shaman Bloodmane", room: "bloodmanes-ritual-room", items: [
        { id: 280068, name: "Bloody Claws of Attack", quality: "rare", type: "Fist weapon", level: 56, ilvl: 61, details: ["73–136 damage · Speed 2.60", "40.2 DPS", "+7 crit rating", "+8 attack power", "+1 Fist Weapons skill"], fits: ["Rogue · Combat", "Shaman · Enhancement", "Hunter · Survival", "Warrior · Fury"], source: "https://wowdb.dev/item/280068" },
        { id: 280070, name: "Veilpiercer Girdle", quality: "rare", type: "Leather waist", level: 56, ilvl: 61, details: ["97 armor", "+8 Agility", "+13 Stamina", "+8 Spirit", "+9 defense rating"], fits: ["Druid · Feral (tank)", "Rogue · Combat / Subtlety"], source: "https://wowdb.dev/item/280070" }
      ] },
      { name: "Clawbert & the Blackmaw Behemoth", room: "clawberts-chamber", items: [
        { id: 280065, name: "Behemoth Bones", quality: "rare", type: "Trinket", level: 56, ilvl: 61, details: ["+34 attack power", "Use: heal yourself and your nearest ally for 480–530 · 5 min cooldown"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety", "Shaman · Enhancement", "Druid · Feral (cat)"], source: "https://wowdb.dev/item/280065" },
        { id: 280067, name: "Blackmaw Chain Belt", quality: "rare", type: "Mail waist", level: 56, ilvl: 61, details: ["202 armor", "+17 Agility", "+12 Stamina", "+12 dodge rating"], fits: ["Hunter · Beast Mastery / Marksmanship / Survival", "Shaman · Enhancement", "Warrior · Arms / Fury"], source: "https://wowdb.dev/item/280067" }
      ] },
      { name: "Varrox Bleakhoof", room: "varroxs-pool", items: [
        { id: 280074, name: "Scalding Flamehoof", quality: "rare", type: "Trinket", level: 57, ilvl: 62, details: ["+4 all attributes", "Use: +14% movement speed but +14% Fire damage taken for 20 sec · 5 min cooldown"], fits: ["Warrior · Protection", "Paladin · Protection", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety", "Druid · Feral (cat / tank)", "Shaman · Enhancement"], source: "https://wowdb.dev/item/280074" },
        { id: 280076, name: "Horns of Varrox", quality: "rare", type: "Leather head", level: 57, ilvl: 62, details: ["141 armor", "+18 Stamina", "+48 attack power", "+12 Shadow Resistance"], fits: ["Druid · Feral (cat / tank)", "Rogue · Assassination / Combat / Subtlety"], source: "https://wowdb.dev/item/280076" }
      ] },
      { name: "Moontouched Wanderer", room: "thicket-rare-branch", items: [
        { id: 280079, name: "Lunarlight Robe", quality: "rare", type: "Leather chest", level: 52, ilvl: 57, details: ["163 armor", "+17 Stamina", "+14 Spirit", "+6 spell penetration"], fits: ["Druid · Balance / Restoration", "Shaman · Elemental / Restoration"], source: "https://wowdb.dev/item/280079" },
        { id: 280080, name: "Claymore of Two Moons", quality: "rare", type: "Two-hand sword", level: 52, ilvl: 57, details: ["121–182 damage · Speed 3.10", "48.9 DPS", "+17 Stamina", "Attacks can deal 189 Arcane damage or grant 40 Strength for 10 sec"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution"], source: "https://wowdb.dev/item/280080" }
      ] },
      { name: "Tunnelweb Matriarch", room: "thicket-rare-branch", items: [
        { id: 280085, name: "Tunnelweb Pincer", quality: "rare", type: "One-hand dagger", level: 52, ilvl: 57, details: ["42–78 damage · Speed 1.60", "37.5 DPS", "+7 Agility", "+8 Stamina", "+6 crit rating"], fits: ["Rogue · Assassination / Combat / Subtlety", "Hunter · Survival", "Warrior · Fury"], source: "https://wowdb.dev/item/280085" },
        { id: 280086, name: "Octofinger Gauntlets", quality: "rare", type: "Plate hands", level: 52, ilvl: 57, details: ["373 armor", "+16 Stamina", "+12 dodge rating", "+8 hit rating"], fits: ["Warrior · Protection", "Paladin · Protection"], source: "https://wowdb.dev/item/280086" }
      ] },
      { name: "Gortek the Apprentice", room: "forbidden-magic-rare", items: [
        { id: 280077, name: "Fist of Revelation", quality: "rare", type: "Fist weapon", level: 52, ilvl: 57, details: ["38–72 damage · Speed 2.20", "25.1 DPS", "+6 Stamina", "+9 Spirit", "+41 spell damage", "+124 healing", "+6 hit rating"], fits: ["Shaman · Elemental / Restoration", "Druid · Balance / Restoration"], source: "https://wowdb.dev/item/280077" },
        { id: 280078, name: "Apprentice's Protective Treads", quality: "rare", type: "Leather feet", level: 52, ilvl: 57, details: ["112 armor", "+11 Agility", "+12 Stamina", "+14 crit rating"], fits: ["Druid · Feral (cat / tank)", "Rogue · Assassination / Combat / Subtlety"], source: "https://wowdb.dev/item/280078" }
      ] },
      { name: "Mopes", room: "forbidden-magic-rare", items: [
        { id: 280082, name: "Staff of Sorrow", quality: "rare", type: "Two-hand staff", level: 52, ilvl: 57, details: ["104–157 damage · Speed 3.60", "36.5 DPS", "+15 Intellect", "+21 Spirit", "+66 spell damage · +66 healing", "+15 hit rating"], fits: ["Druid · Balance / Restoration", "Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction", "Shaman · Elemental / Restoration"], source: "https://wowdb.dev/item/280082" },
        { id: 280081, name: "Sad-Sack Sandals", quality: "rare", type: "Cloth feet", level: 52, ilvl: 57, details: ["56 armor", "+13 Stamina", "+7 crit rating", "Reduces the hit chance of Fear effects against you by 8%"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/280081" }
      ] }
    ]
  },

  "shapers-terrace": {
    sources: [
      { label: "ForeverBuilds AtlasLoot catalog", url: "https://foreverbuilds.io/catalog.json" },
      { label: "NorgannonDB DungeonJournal table", url: "https://github.com/zmarotrix/NorgannonDB/blob/main/data/world.lua" },
      { label: "WoWSims live item data", url: "https://www.wowsims.com/forever/" },
      { label: "WowDB live item cache", url: "https://wowdb.dev/" }
    ],
    note: "The newer AtlasLoot table supplies the full set; NorgannonDB currently corroborates only part of it. Maker’s Spark and trash are excluded, and no direct King Op gear is confirmed.",
    bosses: [
      { name: "Cinder", room: "red-hillside", items: [
        { id: 280029, name: "Cinderedge Crescent", quality: "rare", type: "One-hand axe", level: 58, ilvl: 63, details: ["69–129 damage · Speed 2.40", "41.3 DPS", "+10 Stamina", "+14 attack power", "+7 crit rating"], fits: ["Warrior · Fury / Protection", "Paladin · Protection / Retribution", "Shaman · Enhancement"], source: "https://wowdb.dev/item/280029" }
      ] },
      { name: "Snowtalon", room: "waterfall-cave", items: [
        { id: 280026, name: "Albinofur Grips", quality: "rare", type: "Mail hands", level: 58, ilvl: 63, details: ["231 armor", "+12 Agility", "+18 Stamina"], fits: ["Hunter · Beast Mastery / Marksmanship / Survival", "Shaman · Enhancement", "Warrior · Arms / Fury"], source: "https://wowdb.dev/item/280026" }
      ] },
      { name: "Vitrix", room: "regrowth-vestibule", items: [
        { id: 280027, name: "Crownroar Chestplate", quality: "rare", type: "Plate chest", level: 58, ilvl: 63, details: ["657 armor", "+21 Spirit", "+14 crit rating", "+13 spell damage", "+40 healing"], fits: ["Paladin · Holy"], source: "https://wowdb.dev/item/280027" }
      ] },
      { name: "Bolt", room: "yellow-wall-panel", items: [
        { id: 280031, name: "Sparklance Wand", quality: "rare", type: "Wand", level: 58, ilvl: 63, details: ["76–142 Nature damage · Speed 1.70", "64.1 DPS", "+4 Spirit", "+7 Arcane spell damage", "+7 crit rating"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/280031" }
      ] },
      { name: "Nanaya", room: "pillar-of-assimilation", items: [
        { id: 280023, name: "Nanaya's Control Spire", quality: "rare", type: "Two-hand staff", level: 58, ilvl: 63, details: ["102–154 damage · Speed 3.20", "40.1 DPS", "+19 Intellect", "+72 spell damage · +72 healing", "+7 mana per 5 sec", "+6 spell penetration"], fits: ["Druid · Balance / Restoration", "Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction", "Shaman · Elemental / Restoration"], source: "https://wowdb.dev/item/280023" },
        { id: 280024, name: "Legplates of Reinforced Crystal", quality: "rare", type: "Plate legs", level: 58, ilvl: 63, details: ["575 armor", "+18 Strength", "+22 Stamina", "+14 crit rating"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution"], source: "https://wowdb.dev/item/280024" },
        { id: 280025, name: "Leggings of Curation", quality: "rare", type: "Cloth legs", level: 58, ilvl: 63, details: ["78 armor", "+19 Stamina", "+22 spell power", "+7 mana per 5 sec"], fits: ["Priest · Discipline / Holy / Shadow", "Mage · Arcane / Fire / Frost", "Warlock · Affliction / Demonology / Destruction"], source: "https://wowdb.dev/item/280025" }
      ] },
      { name: "Titanosaur", room: "titanosaurs-road", items: [
        { id: 280009, name: "Titanosaur Scale Pendant", quality: "rare", type: "Neck", level: 58, ilvl: 63, details: ["+10 Stamina", "+8 Spirit", "+4 all spell resistances"], fits: ["Warrior · Protection", "Paladin · Protection", "Druid · Feral (tank)", "Shaman · Enhancement"], source: "https://wowdb.dev/item/280009" },
        { id: 280010, name: "Gargantuan Wristguards", quality: "rare", type: "Plate wrists", level: 58, ilvl: 63, details: ["287 armor", "+11 Stamina", "+5 Spirit", "+20 attack power", "+8 hit rating"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution"], source: "https://wowdb.dev/item/280010" }
      ] },
      { name: "Venomridge", room: "titanosaurs-road", items: [
        { id: 280015, name: "Venomvessel Ring", quality: "rare", type: "Finger", level: 58, ilvl: 63, details: ["+11 Stamina", "+9 Spirit", "+11 hit rating"], fits: ["Warrior · Arms / Fury / Protection", "Paladin · Protection / Retribution", "Hunter · Beast Mastery / Marksmanship / Survival", "Rogue · Assassination / Combat / Subtlety", "Druid · Feral (cat / tank)", "Shaman · Enhancement"], source: "https://wowdb.dev/item/280015" },
        { id: 280016, name: "Spiderchitin Wrap", quality: "rare", type: "Leather chest", level: 58, ilvl: 63, details: ["176 armor", "+18 Strength", "+24 Stamina", "+1 Feral Combat skill"], fits: ["Druid · Feral (cat / tank)"], source: "https://wowdb.dev/item/280016" }
      ] },
      { name: "Izha'Rel and Tor'Rel", room: "hunting-grounds", items: [
        { id: 280012, name: "Talon of Tor'Rel", quality: "rare", type: "One-hand sword", level: 58, ilvl: 63, details: ["52–97 damage · Speed 1.80", "41.4 DPS", "+5 Stamina", "+16 attack power", "+2 physical damage"], fits: ["Warrior · Fury / Protection", "Paladin · Protection / Retribution", "Rogue · Combat"], source: "https://wowdb.dev/item/280012" },
        { id: 280013, name: "Frostfang Mail Vest", quality: "rare", type: "Mail chest", level: 58, ilvl: 63, details: ["370 armor", "+17 Stamina", "+8 mana per 5 sec", "+13 spell damage", "+40 healing"], fits: ["Shaman · Restoration", "Paladin · Holy"], source: "https://wowdb.dev/item/280013" },
        { id: 280014, name: "Raptorscale Bulwark", quality: "rare", type: "Shield", level: 58, ilvl: 63, details: ["2,153 armor", "+12 Strength", "+10 Nature Resistance", "+9 parry rating"], fits: ["Warrior · Protection", "Paladin · Protection"], source: "https://wowdb.dev/item/280014" }
      ] },
      { name: "Thunderhoof", room: "outer-plains", items: [
        { id: 280018, name: "Hammer of Thundering Hooves", quality: "rare", type: "Two-hand mace", level: 58, ilvl: 63, details: ["142–214 damage · Speed 3.30", "53.9 DPS", "+24 Strength", "+17 Stamina", "+14 crit rating"], fits: ["Warrior · Arms / Fury", "Paladin · Retribution", "Shaman · Enhancement"], source: "https://wowdb.dev/item/280018" },
        { id: 280019, name: "Dinofrill Casque", quality: "rare", type: "Mail head", level: 58, ilvl: 63, details: ["301 armor", "+17 Agility", "+24 Stamina", "+14 crit rating"], fits: ["Hunter · Beast Mastery / Marksmanship / Survival", "Shaman · Enhancement", "Warrior · Arms / Fury"], source: "https://wowdb.dev/item/280019" }
      ] },
      { name: "Direhorn Matriarch", room: "outer-plains", items: [
        { id: 280021, name: "Tooth of the Matriarch", quality: "rare", type: "One-hand dagger", level: 58, ilvl: 63, details: ["49–92 damage · Speed 1.70", "41.5 DPS", "+10 Agility", "+7 Nature Resistance", "+7 crit rating"], fits: ["Rogue · Assassination / Combat / Subtlety", "Hunter · Survival", "Warrior · Fury"], source: "https://wowdb.dev/item/280021" },
        { id: 280022, name: "Scaleguard Scimitar", quality: "rare", type: "One-hand sword", level: 58, ilvl: 63, details: ["63–119 damage · Speed 2.20", "41.4 DPS", "+8 Stamina", "+14 attack power", "+12 block value"], fits: ["Warrior · Protection", "Paladin · Protection"], source: "https://wowdb.dev/item/280022" }
      ] }
    ]
  }
});
