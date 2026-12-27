// Curated WoW Forever boss loot. Current item facts come from build 1.60.1 data and live Forever tooltips.
Object.assign(globalThis.atlasLoot ??= {}, {
  "the-deadmines": {
    "sources": [
      {
        "label": "WoW Forever build 1.60.1 current item records",
        "url": "https://github.com/wowsims/forever/tree/master/assets/database"
      },
      {
        "label": "AtlasLoot Forever boss tables",
        "url": "https://www.curseforge.com/wow/addons/atlasloot-forever"
      },
      {
        "label": "Live Forever tooltips",
        "url": "https://wowdb.dev/"
      },
      {
        "label": "NorgannonDB community boss catalog",
        "url": "https://github.com/zmarotrix/NorgannonDB"
      }
    ],
    "note": "Boss drops only. Miner Johnson and Cookie are optional; Sneed and Sneed's Shredder have separate tables.",
    "bosses": [
      {
        "name": "Rhahk'Zor",
        "room": "overseers-door",
        "items": [
          {
            "id": 872,
            "name": "Rockslicer",
            "quality": "rare",
            "type": "Two-hand Axe",
            "level": 18,
            "ilvl": 23,
            "details": [
              "52–78 damage · 19.7 dps",
              "3.3 speed",
              "+7 Strength",
              "+7 Nature Resistance"
            ],
            "fits": [
              "Paladin · Retribution",
              "Shaman · Enhancement",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/872"
          },
          {
            "id": 5187,
            "name": "Rhahk'Zor's Hammer",
            "quality": "rare",
            "type": "Two-hand Mace",
            "level": 16,
            "ilvl": 21,
            "details": [
              "47–71 damage · 18.4 dps",
              "3.2 speed",
              "+8 Stamina",
              "+8 Spell Power"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Paladin · Holy/Retribution",
              "Shaman · Enhancement/Restoration"
            ],
            "source": "https://wowdb.dev/item/5187"
          },
          {
            "id": 273289,
            "name": "Ogre Loincloth",
            "quality": "rare",
            "type": "Legs · Cloth",
            "level": 17,
            "ilvl": 22,
            "details": [
              "35 Armor",
              "+4 Strength",
              "+6 Stamina",
              "+18 Healing",
              "+6 Spell Damage"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/273289"
          }
        ]
      },
      {
        "name": "Miner Johnson",
        "room": "johnsons-shaft",
        "items": [
          {
            "id": 5443,
            "name": "Gold-plated Buckler",
            "quality": "rare",
            "type": "Off-hand Shield",
            "level": 17,
            "ilvl": 22,
            "details": [
              "509 Armor",
              "+2 Agility",
              "+5 Stamina",
              "+10 Block Value"
            ],
            "fits": [
              "Paladin · Protection",
              "Warrior · Protection"
            ],
            "source": "https://wowdb.dev/item/5443"
          },
          {
            "id": 5444,
            "name": "Miner's Cape",
            "quality": "rare",
            "type": "Back",
            "level": 17,
            "ilvl": 22,
            "details": [
              "20 Armor",
              "+5 Stamina",
              "+4 Attack Power"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Paladin · Retribution",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury"
            ],
            "source": "https://wowdb.dev/item/5444"
          }
        ]
      },
      {
        "name": "Sneed's Shredder",
        "room": "mast-room",
        "items": [
          {
            "id": 1937,
            "name": "Buzz Saw",
            "quality": "rare",
            "type": "One-hand Sword",
            "level": 18,
            "ilvl": 23,
            "details": [
              "24–46 damage · 15.2 dps",
              "2.3 speed",
              "+3 Agility",
              "+3 Stamina"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Rogue · Combat",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/1937"
          },
          {
            "id": 2169,
            "name": "Buzzer Blade",
            "quality": "rare",
            "type": "Main-hand Dagger",
            "level": 16,
            "ilvl": 21,
            "details": [
              "9–18 damage · 9.0 dps",
              "1.5 speed",
              "+22 Spell Power"
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/2169"
          },
          {
            "id": 285292,
            "name": "Dull Sawblade",
            "quality": "rare",
            "type": "Thrown",
            "level": 16,
            "ilvl": 21,
            "details": [
              "15–28 damage · 12.6 dps",
              "1.7 speed",
              "+2 Stamina",
              "+6 Attack Power"
            ],
            "fits": [
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/285292"
          }
        ]
      },
      {
        "name": "Sneed",
        "room": "mast-room",
        "items": [
          {
            "id": 273293,
            "name": "Bandsaw Wristbands",
            "quality": "rare",
            "type": "Wrist · Mail",
            "level": 16,
            "ilvl": 21,
            "details": [
              "82 Armor",
              "+5 Stamina"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/273293"
          },
          {
            "id": 5194,
            "name": "Taskmaster Axe",
            "quality": "rare",
            "type": "Two-hand Axe",
            "level": 18,
            "ilvl": 23,
            "details": [
              "31–48 damage · 14.6 dps",
              "2.7 speed",
              "+8 Stamina",
              "+8 Spirit",
              "+45 Healing",
              "+15 Spell Damage"
            ],
            "fits": [
              "Paladin · Holy/Retribution",
              "Shaman · Enhancement/Restoration"
            ],
            "source": "https://wowdb.dev/item/5194"
          },
          {
            "id": 5195,
            "name": "Gold-flecked Gloves",
            "quality": "rare",
            "type": "Hands · Cloth",
            "level": 17,
            "ilvl": 22,
            "details": [
              "25 Armor",
              "+7 Strength",
              "+5 Fire Resistance"
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/5195"
          }
        ]
      },
      {
        "name": "Gilnid",
        "room": "foundry",
        "items": [
          {
            "id": 1156,
            "name": "Lavishly Jeweled Ring",
            "quality": "rare",
            "type": "Finger",
            "level": 17,
            "ilvl": 22,
            "details": [
              "+2 Agility",
              "+6 Intellect"
            ],
            "fits": [
              "Druid · Balance",
              "Mage · Arcane/Fire/Frost",
              "Priest · Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/1156"
          },
          {
            "id": 273297,
            "name": "Goblin Hammer",
            "quality": "rare",
            "type": "Main-hand Mace",
            "level": 18,
            "ilvl": 23,
            "details": [
              "21–40 damage · 15.3 dps",
              "2 speed",
              "+4 Stamina",
              "+20 Bonus Armor"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Shaman · Enhancement",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/273297"
          },
          {
            "id": 5199,
            "name": "Smelting Pants",
            "quality": "rare",
            "type": "Legs · Leather",
            "level": 16,
            "ilvl": 21,
            "details": [
              "76 Armor",
              "+7 Stamina",
              "+5 Spirit"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/5199"
          }
        ]
      },
      {
        "name": "Mr. Smite",
        "room": "smite",
        "items": [
          {
            "id": 284715,
            "name": "First Mate Band",
            "quality": "rare",
            "type": "Finger",
            "level": 17,
            "ilvl": 22,
            "details": [
              "+4 Strength",
              "+5 Stamina"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Paladin · Retribution",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury"
            ],
            "source": "https://wowdb.dev/item/284715"
          },
          {
            "id": 5192,
            "name": "Thief's Blade",
            "quality": "rare",
            "type": "One-hand Sword",
            "level": 17,
            "ilvl": 22,
            "details": [
              "17–32 damage · 14.4 dps",
              "1.7 speed",
              "+4 Agility"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Rogue · Combat",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/5192"
          },
          {
            "id": 5196,
            "name": "Smite's Reaver",
            "quality": "rare",
            "type": "One-hand Axe",
            "level": 17,
            "ilvl": 21,
            "details": [
              "18–35 damage · 13.9 dps",
              "1.9 speed",
              "+3 Strength",
              "+3 Spirit"
            ],
            "fits": [
              "Hunter · Survival",
              "Shaman · Enhancement",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/5196"
          },
          {
            "id": 7230,
            "name": "Smite's Mighty Hammer",
            "quality": "rare",
            "type": "Two-hand Mace",
            "level": 18,
            "ilvl": 23,
            "details": [
              "55–83 damage · 19.7 dps",
              "3.5 speed",
              "+11 Strength",
              "+4 Agility"
            ],
            "fits": [
              "Druid · Feral",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/7230"
          }
        ]
      },
      {
        "name": "Cookie",
        "room": "cookie",
        "items": [
          {
            "id": 273298,
            "name": "Lookie's Spyglass",
            "quality": "rare",
            "type": "Trinket",
            "level": 18,
            "ilvl": 23,
            "details": [
              "+1 Spirit"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Paladin · Retribution",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury"
            ],
            "source": "https://wowdb.dev/item/273298"
          },
          {
            "id": 5197,
            "name": "Cookie's Tenderizer",
            "quality": "rare",
            "type": "One-hand Mace",
            "level": 16,
            "ilvl": 21,
            "details": [
              "27–51 damage · 13.9 dps",
              "2.8 speed",
              "+4 Spirit"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Shaman · Enhancement",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/5197"
          },
          {
            "id": 5198,
            "name": "Cookie's Stirring Rod",
            "quality": "rare",
            "type": "Wand",
            "level": 17,
            "ilvl": 22,
            "details": [
              "20–38 damage · 22.3 dps",
              "1.3 speed"
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/5198"
          }
        ]
      },
      {
        "name": "Captain Greenskin",
        "room": "upper-deck",
        "items": [
          {
            "id": 10403,
            "name": "Blackened Defias Belt",
            "quality": "rare",
            "type": "Waist · Leather",
            "level": 17,
            "ilvl": 22,
            "details": [
              "50 Armor",
              "+18 Attack Power"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/10403"
          },
          {
            "id": 5200,
            "name": "Impaling Harpoon",
            "quality": "rare",
            "type": "Two-hand Polearm",
            "level": 17,
            "ilvl": 22,
            "details": [
              "36–55 damage · 19.0 dps",
              "2.4 speed",
              "+9 Agility",
              "+5 Intellect"
            ],
            "fits": [
              "Hunter · Survival",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/5200"
          },
          {
            "id": 5201,
            "name": "Emberstone Staff",
            "quality": "rare",
            "type": "Two-hand Staff",
            "level": 17,
            "ilvl": 22,
            "details": [
              "34–51 damage · 14.2 dps",
              "3 speed",
              "+8 Stamina",
              "+24 Spell Power",
              "+8 Fire Resistance"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/5201"
          }
        ]
      },
      {
        "name": "Edwin VanCleef",
        "room": "upper-deck",
        "items": [
          {
            "id": 10399,
            "name": "Blackened Defias Armor",
            "quality": "rare",
            "type": "Chest · Leather",
            "level": 17,
            "ilvl": 22,
            "details": [
              "89 Armor",
              "+4 Strength",
              "+3 Agility",
              "+10 Stamina"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/10399"
          },
          {
            "id": 5191,
            "name": "Cruel Barb",
            "quality": "rare",
            "type": "One-hand Sword",
            "level": 19,
            "ilvl": 24,
            "details": [
              "30–57 damage · 15.5 dps",
              "2.8 speed",
              "+12 Attack Power"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Rogue · Combat",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/5191"
          },
          {
            "id": 5193,
            "name": "Cape of the Brotherhood",
            "quality": "rare",
            "type": "Back",
            "level": 19,
            "ilvl": 24,
            "details": [
              "21 Armor",
              "+5 Agility",
              "+3 Stamina"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Paladin · Retribution",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury"
            ],
            "source": "https://wowdb.dev/item/5193"
          },
          {
            "id": 5202,
            "name": "Corsair's Overshirt",
            "quality": "rare",
            "type": "Chest · Cloth",
            "level": 17,
            "ilvl": 22,
            "details": [
              "40 Armor",
              "+5 Stamina",
              "+8 Spirit",
              "+11 Healing",
              "+3 Spell Damage"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/5202"
          }
        ]
      }
    ]
  },
  "the-stockade": {
    "sources": [
      {
        "label": "WoW Forever build 1.60.1 current item records",
        "url": "https://github.com/wowsims/forever/tree/master/assets/database"
      },
      {
        "label": "AtlasLoot Forever boss tables",
        "url": "https://www.curseforge.com/wow/addons/atlasloot-forever"
      },
      {
        "label": "Live Forever tooltips",
        "url": "https://wowdb.dev/"
      },
      {
        "label": "NorgannonDB community boss catalog",
        "url": "https://github.com/zmarotrix/NorgannonDB"
      }
    ],
    "note": "Forever's reworked Stockade tables. These are the named-boss drops, not legacy quest rewards or generic prison trash.",
    "bosses": [
      {
        "name": "Targorr the Dread",
        "room": "targorr",
        "items": [
          {
            "id": 273804,
            "name": "Executioner Mantle",
            "quality": "rare",
            "type": "Shoulder · Leather",
            "level": 21,
            "ilvl": 26,
            "details": [
              "72 Armor",
              "+9 Spirit",
              "+10 Attack Power"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/273804"
          },
          {
            "id": 273805,
            "name": "Blackrock Harness",
            "quality": "rare",
            "type": "Chest · Leather",
            "level": 21,
            "ilvl": 26,
            "details": [
              "96 Armor",
              "+8 Stamina",
              "+14 Attack Power",
              "+4 Defense"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/273805"
          },
          {
            "id": 273806,
            "name": "Dark Horde Band",
            "quality": "rare",
            "type": "Finger",
            "level": 21,
            "ilvl": 26,
            "details": [
              "+6 Stamina",
              "+6 Spell Power"
            ],
            "fits": [
              "Druid · Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/273806"
          }
        ]
      },
      {
        "name": "Dextren Ward",
        "room": "dextren",
        "items": [
          {
            "id": 273817,
            "name": "Graverobber's Shovel",
            "quality": "rare",
            "type": "Two-hand Mace",
            "level": 23,
            "ilvl": 28,
            "details": [
              "68–102 damage · 23.0 dps",
              "3.7 speed",
              "+10 Stamina",
              "+12 Attack Power"
            ],
            "fits": [
              "Druid · Feral",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/273817"
          },
          {
            "id": 273819,
            "name": "Boneslicer",
            "quality": "rare",
            "type": "Two-hand Polearm",
            "level": 23,
            "ilvl": 28,
            "details": [
              "36–55 damage · 22.8 dps",
              "2 speed"
            ],
            "fits": [
              "Hunter · Survival",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/273819"
          }
        ]
      },
      {
        "name": "Kam Deepfury",
        "room": "kam",
        "items": [
          {
            "id": 2280,
            "name": "Kam's Walking Stick",
            "quality": "rare",
            "type": "Two-hand Staff",
            "level": 24,
            "ilvl": 29,
            "details": [
              "39–60 damage · 17.7 dps",
              "2.8 speed",
              "+10 Agility",
              "+3 Intellect",
              "+32 Spell Power"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/2280"
          },
          {
            "id": 273807,
            "name": "Demolition Girdle",
            "quality": "rare",
            "type": "Waist · Leather",
            "level": 24,
            "ilvl": 29,
            "details": [
              "57 Armor",
              "+8 Strength",
              "+9 Spell Damage"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/273807"
          },
          {
            "id": 273808,
            "name": "Bridgebreaker Bindings",
            "quality": "rare",
            "type": "Wrist · Cloth",
            "level": 24,
            "ilvl": 29,
            "details": [
              "20 Armor",
              "+9 Healing",
              "+3 Spell Damage",
              "+7 Fire Resistance"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/273808"
          }
        ]
      },
      {
        "name": "Hamhock",
        "room": "hamhock",
        "items": [
          {
            "id": 273809,
            "name": "Hamhock's Cleaver",
            "quality": "rare",
            "type": "Main-hand Axe",
            "level": 25,
            "ilvl": 30,
            "details": [
              "29–54 damage · 18.9 dps",
              "2.2 speed",
              "+4 Strength",
              "+8 Attack Power"
            ],
            "fits": [
              "Hunter · Survival",
              "Shaman · Enhancement",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/273809"
          },
          {
            "id": 273810,
            "name": "Ogre Grips",
            "quality": "rare",
            "type": "Hands · Mail",
            "level": 25,
            "ilvl": 30,
            "details": [
              "136 Armor",
              "+4 Strength",
              "+10 Stamina"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/273810"
          },
          {
            "id": 273811,
            "name": "Repurposed Rack",
            "quality": "rare",
            "type": "Off-hand Shield",
            "level": 25,
            "ilvl": 30,
            "details": [
              "661 Armor",
              "+6 Strength",
              "+7 Spell Power",
              "+14 Block Value"
            ],
            "fits": [
              "Paladin · Holy/Protection",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/273811"
          }
        ]
      },
      {
        "name": "Bazil Thredd",
        "room": "bazil",
        "items": [
          {
            "id": 273824,
            "name": "Defias Jailbreakers",
            "quality": "rare",
            "type": "Hands · Leather",
            "level": 26,
            "ilvl": 31,
            "details": [
              "65 Armor",
              "+6 Agility",
              "+7 Stamina"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/273824"
          },
          {
            "id": 273825,
            "name": "Red Wool Cloak",
            "quality": "rare",
            "type": "Back",
            "level": 26,
            "ilvl": 31,
            "details": [
              "24 Armor",
              "+9 Healing",
              "+3 Spell Damage",
              "+3 mana per 5 sec"
            ],
            "fits": [
              "Druid · Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/273825"
          },
          {
            "id": 273827,
            "name": "Debt Collector",
            "quality": "rare",
            "type": "Main-hand Sword",
            "level": 26,
            "ilvl": 31,
            "details": [
              "21–39 damage · 13.0 dps",
              "2.3 speed",
              "+34 Spell Power",
              "Equip: Grants 6 health and 2 mana every 5 sec for 15 sec when one of your spells is resisted."
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/273827"
          },
          {
            "id": 273829,
            "name": "Concealed Hand Crossbow",
            "quality": "rare",
            "type": "Crossbow",
            "level": 26,
            "ilvl": 31,
            "details": [
              "24–37 damage · 15.3 dps",
              "2 speed",
              "+12 Ranged Attack Power"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival"
            ],
            "source": "https://wowdb.dev/item/273829"
          }
        ]
      },
      {
        "name": "Bruegal Ironknuckle",
        "room": "rare-cell",
        "items": [
          {
            "id": 2941,
            "name": "Prison Shank",
            "quality": "rare",
            "type": "One-hand Dagger",
            "level": 23,
            "ilvl": 28,
            "details": [
              "22–42 damage · 17.8 dps",
              "1.8 speed",
              "+6 Agility",
              "+2 Stamina"
            ],
            "fits": [
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/2941"
          },
          {
            "id": 2942,
            "name": "Iron Knuckles",
            "quality": "rare",
            "type": "One-hand Fist Weapon",
            "level": 23,
            "ilvl": 28,
            "details": [
              "21–39 damage · 17.6 dps",
              "1.7 speed",
              "Chance on hit: Pummel the target for 25 damage and interrupt the spell being cast for 5 sec."
            ],
            "fits": [
              "Rogue · Combat",
              "Shaman · Enhancement",
              "Warrior · Fury"
            ],
            "source": "https://wowdb.dev/item/2942"
          },
          {
            "id": 3228,
            "name": "Jimmied Handcuffs",
            "quality": "rare",
            "type": "Wrist · Mail",
            "level": 23,
            "ilvl": 28,
            "details": [
              "92 Armor",
              "+3 Strength",
              "+8 Stamina"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/3228"
          }
        ]
      }
    ]
  },
  "blackfathom-deeps": {
    "sources": [
      {
        "label": "WoW Forever build 1.60.1 current item records",
        "url": "https://github.com/wowsims/forever/tree/master/assets/database"
      },
      {
        "label": "Method’s boss loot tables",
        "url": "https://www.method.gg/wow-forever/dungeons/blackfathom-deeps"
      },
      {
        "label": "ForeverDungeons loot records",
        "url": "https://www.foreverdungeons.com/dungeons/blackfathom-deeps/#loot"
      },
      {
        "label": "Live Forever tooltips",
        "url": "https://wowdb.dev/"
      },
      {
        "label": "Polestar’s recorded player drops",
        "url": "https://github.com/fitzforge/polestar/blob/main/data/codex/recorded.json"
      }
    ],
    "note": "Boss drops only. Gelihast and Old Serra'kis are optional. Written guides disagree on Lorgus Jett's drops, but Polestar's player recordings confirm these three.",
    "bosses": [
      {
        "name": "Ghamoo-ra",
        "room": "ghamoo-ra",
        "items": [
          {
            "id": 6907,
            "name": "Tortoise Armor",
            "quality": "rare",
            "type": "Chest · Mail",
            "level": 22,
            "ilvl": 27,
            "details": [
              "208 Armor · +40 bonus armor",
              "Equip: Spell damage received is reduced by 5."
            ],
            "fits": [
              "Paladin · Protection",
              "Warrior · Protection"
            ],
            "source": "https://wowdb.dev/item/6907"
          },
          {
            "id": 6908,
            "name": "Ghamoo-ra's Bind",
            "quality": "rare",
            "type": "Waist · Cloth",
            "level": 22,
            "ilvl": 27,
            "details": [
              "25 Armor",
              "+7 Stamina",
              "+8 Spell Power"
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/6908"
          },
          {
            "id": 273839,
            "name": "Spiked Shell Band",
            "quality": "rare",
            "type": "Finger",
            "level": 22,
            "ilvl": 27,
            "details": [
              "+5 Stamina",
              "Equip: When struck in combat, inflicts 2 Nature damage to the attacker."
            ],
            "fits": [
              "Druid · Feral",
              "Paladin · Protection",
              "Warrior · Protection"
            ],
            "source": "https://wowdb.dev/item/273839"
          }
        ]
      },
      {
        "name": "Lady Sarevess",
        "room": "sarevess",
        "items": [
          {
            "id": 888,
            "name": "Naga Battle Gloves",
            "quality": "rare",
            "type": "Hands · Leather",
            "level": 22,
            "ilvl": 27,
            "details": [
              "61 Armor",
              "+4 Strength",
              "+4 Stamina",
              "+15 Healing",
              "+5 Spell Damage"
            ],
            "fits": [
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/888"
          },
          {
            "id": 3078,
            "name": "Naga Heartpiercer",
            "quality": "rare",
            "type": "Bow",
            "level": 22,
            "ilvl": 27,
            "details": [
              "22–42 damage · 13.3 dps",
              "2.4 speed",
              "Chance on hit: 42 damage. Stuns Naga for 2 sec."
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival"
            ],
            "source": "https://wowdb.dev/item/3078"
          },
          {
            "id": 11121,
            "name": "Darkwater Talwar",
            "quality": "rare",
            "type": "Main-hand Sword",
            "level": 22,
            "ilvl": 27,
            "details": [
              "26–49 damage · 17.0 dps",
              "2.2 speed",
              "Chance on hit: 28 Shadow damage."
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Rogue · Combat",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/11121"
          }
        ]
      },
      {
        "name": "Gelihast",
        "room": "gelihast",
        "items": [
          {
            "id": 6905,
            "name": "Reef Axe",
            "quality": "rare",
            "type": "Two-hand Axe",
            "level": 22,
            "ilvl": 27,
            "details": [
              "59–89 damage · 22.4 dps",
              "3.3 speed",
              "+8 Strength",
              "+24 Healing",
              "+8 Spell Damage"
            ],
            "fits": [
              "Paladin · Retribution",
              "Shaman · Enhancement",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/6905"
          },
          {
            "id": 6906,
            "name": "Algae Fists",
            "quality": "rare",
            "type": "Hands · Mail",
            "level": 23,
            "ilvl": 28,
            "details": [
              "132 Armor",
              "+8 Strength",
              "+5 Stamina",
              "+5 Nature Resistance"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/6906"
          },
          {
            "id": 273840,
            "name": "Cursed Murloc Eye",
            "quality": "rare",
            "type": "Trinket",
            "level": 24,
            "ilvl": 29,
            "details": [
              "Equip: Spells and attacks deal 2 Shadow damage, or 4 times as much to Murlocs."
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Fury"
            ],
            "source": "https://wowdb.dev/item/273840"
          }
        ]
      },
      {
        "name": "Lorgus Jett",
        "room": "moonshrine-climb",
        "items": [
          {
            "id": 273841,
            "name": "Twilight Maul",
            "quality": "rare",
            "type": "Two-hand Mace",
            "level": 23,
            "ilvl": 28,
            "details": [
              "60–91 damage · 22.9 dps",
              "3.3 speed",
              "+12 Spell Power",
              "Chance on hit: Lightning Bolt for 70 Nature damage."
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Paladin · Retribution",
              "Shaman · Elemental/Enhancement"
            ],
            "source": "https://wowdb.dev/item/273841"
          },
          {
            "id": 273842,
            "name": "Treacherous Treads",
            "quality": "rare",
            "type": "Feet · Mail",
            "level": 23,
            "ilvl": 28,
            "details": [
              "145 Armor",
              "+5 Strength",
              "+7 Stamina",
              "Equip: Increases all threat generated by 1%."
            ],
            "fits": [
              "Paladin · Protection",
              "Warrior · Protection"
            ],
            "source": "https://wowdb.dev/item/273842"
          },
          {
            "id": 273843,
            "name": "Fallenroot Longbow",
            "quality": "rare",
            "type": "Bow",
            "level": 23,
            "ilvl": 28,
            "details": [
              "21–40 damage · 13.9 dps",
              "2.2 speed",
              "+2 Agility",
              "+4 Stamina"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival"
            ],
            "source": "https://wowdb.dev/item/273843"
          }
        ]
      },
      {
        "name": "Old Serra'kis",
        "room": "forgotten-pool",
        "items": [
          {
            "id": 6901,
            "name": "Glowing Thresher Cape",
            "quality": "rare",
            "type": "Back",
            "level": 24,
            "ilvl": 29,
            "details": [
              "23 Armor",
              "+8 Spirit",
              "+7 Healing",
              "+3 Spell Damage"
            ],
            "fits": [
              "Druid · Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/6901"
          },
          {
            "id": 6902,
            "name": "Bands of Serra'kis",
            "quality": "rare",
            "type": "Wrist · Leather",
            "level": 22,
            "ilvl": 27,
            "details": [
              "43 Armor",
              "+6 Strength",
              "+3 Stamina"
            ],
            "fits": [
              "Druid · Feral",
              "Rogue · Assassination/Combat/Subtlety",
              "Shaman · Enhancement"
            ],
            "source": "https://wowdb.dev/item/6902"
          },
          {
            "id": 6904,
            "name": "Bite of Serra'kis",
            "quality": "rare",
            "type": "One-hand Dagger",
            "level": 23,
            "ilvl": 28,
            "details": [
              "16–30 damage · 17.7 dps",
              "1.3 speed",
              "+2 Nature Resistance",
              "Chance on hit: 14 Nature damage every 3 sec for 9 sec."
            ],
            "fits": [
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/6904"
          }
        ]
      },
      {
        "name": "Twilight Lord Kelris",
        "room": "kelris",
        "items": [
          {
            "id": 1155,
            "name": "Rod of the Sleepwalker",
            "quality": "rare",
            "type": "Two-hand Staff",
            "level": 24,
            "ilvl": 29,
            "details": [
              "39–60 damage · 17.7 dps",
              "2.8 speed",
              "+11 Spirit",
              "+32 Spell Power",
              "Equip: Reduces the hit chance of Sleep effects against you by 5%."
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/1155"
          },
          {
            "id": 6903,
            "name": "Gaze Dreamer Pants",
            "quality": "rare",
            "type": "Legs · Cloth",
            "level": 23,
            "ilvl": 28,
            "details": [
              "40 Armor",
              "+9 Spirit",
              "+12 Spell Power"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/6903"
          },
          {
            "id": 273846,
            "name": "Twilight Lord Girdle",
            "quality": "rare",
            "type": "Waist · Mail",
            "level": 25,
            "ilvl": 30,
            "details": [
              "123 Armor",
              "+8 Strength",
              "+6 Block Value",
              "+5 Shadow Resistance"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/273846"
          }
        ]
      },
      {
        "name": "Aku'mai",
        "room": "akumai",
        "items": [
          {
            "id": 6909,
            "name": "Strike of the Hydra",
            "quality": "rare",
            "type": "Two-hand Sword",
            "level": 26,
            "ilvl": 31,
            "details": [
              "67–102 damage · 25.6 dps",
              "3.3 speed",
              "Chance on hit: 42 Fire and 14 Frost damage, slows by 50% for 5 sec, reduces armor by 50, and deals 7 Nature damage every 3 sec for 12 sec."
            ],
            "fits": [
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/6909"
          },
          {
            "id": 6910,
            "name": "Leech Pants",
            "quality": "rare",
            "type": "Legs · Cloth",
            "level": 24,
            "ilvl": 29,
            "details": [
              "41 Armor",
              "+5 Stamina",
              "+5 Spell Power",
              "+5 mana per 5 sec",
              "+5 health per 5 sec"
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/6910"
          },
          {
            "id": 6911,
            "name": "Moss Cinch",
            "quality": "rare",
            "type": "Waist · Leather",
            "level": 25,
            "ilvl": 30,
            "details": [
              "58 Armor",
              "+5 Stamina",
              "+12 Spell Damage"
            ],
            "fits": [
              "Druid · Balance",
              "Shaman · Elemental"
            ],
            "source": "https://wowdb.dev/item/6911"
          }
        ]
      }
    ]
  },
  "gnomeregan": {
    "sources": [
      {
        "label": "WoW Forever build 1.60.1 current item records",
        "url": "https://github.com/wowsims/forever/tree/master/assets/database"
      },
      {
        "label": "AtlasLoot Forever boss tables",
        "url": "https://www.curseforge.com/wow/addons/atlasloot-forever"
      },
      {
        "label": "Live Forever tooltips",
        "url": "https://wowdb.dev/"
      },
      {
        "label": "NorgannonDB community boss catalog",
        "url": "https://github.com/zmarotrix/NorgannonDB"
      }
    ],
    "note": "Boss gear only; Workshop Key, schematics, punch cards and trash-world drops are excluded.",
    "bosses": [
      {
        "name": "Grubbis",
        "room": "emi",
        "items": [
          {
            "id": 274042,
            "name": "Skullduggery Belt",
            "quality": "rare",
            "type": "Waist · Leather",
            "level": 29,
            "ilvl": 34,
            "details": [
              "62 Armor",
              "+7 Spirit",
              "+16 Attack Power"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/274042"
          },
          {
            "id": 274043,
            "name": "Irradiated Shield",
            "quality": "rare",
            "type": "Off-hand Shield",
            "level": 29,
            "ilvl": 34,
            "details": [
              "738 Armor",
              "+9 Spirit",
              "+14 Nature Spell Damage",
              "+16 Block Value"
            ],
            "fits": [
              "Paladin · Holy/Protection",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/274043"
          },
          {
            "id": 9445,
            "name": "Grubbis Paws",
            "quality": "rare",
            "type": "Hands · Mail",
            "level": 29,
            "ilvl": 34,
            "details": [
              "144 Armor",
              "+6 Strength",
              "+5 Agility",
              "+9 Spirit"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/9445"
          }
        ]
      },
      {
        "name": "Viscous Fallout",
        "room": "fallout",
        "items": [
          {
            "id": 9452,
            "name": "Hydrocane",
            "quality": "rare",
            "type": "Two-hand Staff",
            "level": 27,
            "ilvl": 32,
            "details": [
              "44–67 damage · 19.8 dps",
              "2.8 speed",
              "+36 Spell Power",
              "+15 Frost Resistance",
              "Equip: Underwater Breath lasts 50% longer than normal."
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/9452"
          },
          {
            "id": 9453,
            "name": "Toxic Revenger",
            "quality": "rare",
            "type": "One-hand Dagger",
            "level": 27,
            "ilvl": 32,
            "details": [
              "27–51 damage · 20.5 dps",
              "1.9 speed",
              "Chance on hit: Deals 14 Nature damage every 3 sec to nearby enemies for 12 sec."
            ],
            "fits": [
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/9453"
          },
          {
            "id": 9454,
            "name": "Acidic Walkers",
            "quality": "rare",
            "type": "Feet · Cloth",
            "level": 27,
            "ilvl": 32,
            "details": [
              "34 Armor",
              "+8 Intellect",
              "+4 Spirit",
              "+5 Spell Power",
              "+5 Nature Resistance",
              "Equip: Increases damage and healing done by magical spells and effects by up to 5."
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/9454"
          }
        ]
      },
      {
        "name": "Electrocutioner 6000",
        "room": "electrocutioner",
        "items": [
          {
            "id": 9446,
            "name": "Electrocutioner Leg",
            "quality": "rare",
            "type": "Main-hand Sword",
            "level": 29,
            "ilvl": 34,
            "details": [
              "26–49 damage · 22.1 dps",
              "1.7 speed",
              "Chance on hit: Blasts a target for 15 Nature damage."
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Rogue · Combat",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/9446"
          },
          {
            "id": 9447,
            "name": "Electrocutioner Lagnut",
            "quality": "rare",
            "type": "Finger",
            "level": 29,
            "ilvl": 34,
            "details": [
              "+4 Stamina",
              "+7 Spirit",
              "+9 Healing",
              "+3 Spell Damage"
            ],
            "fits": [
              "Druid · Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/9447"
          },
          {
            "id": 9448,
            "name": "Spidertank Oilrag",
            "quality": "rare",
            "type": "Wrist · Cloth",
            "level": 29,
            "ilvl": 34,
            "details": [
              "22 Armor",
              "+9 Spell Power",
              "+3 mana per 5 sec",
              "Equip: Restores 3 mana per 5 sec."
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/9448"
          }
        ]
      },
      {
        "name": "Crowd Pummeler 9-60",
        "room": "pummeler",
        "items": [
          {
            "id": 274068,
            "name": "Thermaplugg Medal of Honor",
            "quality": "rare",
            "type": "Neck",
            "level": 29,
            "ilvl": 34,
            "details": [
              "+6 Stamina",
              "+6 Spirit",
              "+10 Attack Power"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Paladin · Retribution",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury"
            ],
            "source": "https://wowdb.dev/item/274068"
          },
          {
            "id": 9449,
            "name": "Manual Crowd Pummeler",
            "quality": "rare",
            "type": "Two-hand Mace",
            "level": 29,
            "ilvl": 34,
            "details": [
              "46–70 damage · 29.0 dps",
              "2 speed",
              "+16 Strength",
              "+5 Agility",
              "Use: Increases your attack speed by 50% for 30 sec."
            ],
            "fits": [
              "Druid · Feral",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/9449"
          },
          {
            "id": 9450,
            "name": "Gnomebot Operating Boots",
            "quality": "rare",
            "type": "Feet · Leather",
            "level": 29,
            "ilvl": 34,
            "details": [
              "76 Armor",
              "+12 Stamina",
              "+11 Healing",
              "+4 Spell Damage"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/9450"
          }
        ]
      },
      {
        "name": "Dark Iron Ambassador",
        "room": "ambassador",
        "items": [
          {
            "id": 9455,
            "name": "Emissary Cuffs",
            "quality": "rare",
            "type": "Wrist · Leather",
            "level": 30,
            "ilvl": 35,
            "details": [
              "49 Armor",
              "+6 Arcane Resistance",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Druid · Feral (Agility/Stamina roll)",
              "Hunter · Beast Mastery/Survival (Agility roll)",
              "Rogue · Combat (Agility/Strength roll)"
            ],
            "source": "https://wowdb.dev/item/9455"
          },
          {
            "id": 9456,
            "name": "Glass Shooter",
            "quality": "rare",
            "type": "Gun",
            "level": 30,
            "ilvl": 35,
            "details": [
              "36–68 damage · 17.9 dps",
              "2.9 speed",
              "+12 Attack Power"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival"
            ],
            "source": "https://wowdb.dev/item/9456"
          },
          {
            "id": 9457,
            "name": "Royal Diplomatic Scepter",
            "quality": "rare",
            "type": "Main-hand Mace",
            "level": 30,
            "ilvl": 35,
            "details": [
              "24–46 damage · 15.2 dps",
              "2.3 speed",
              "+3 Stamina",
              "+7 Spirit",
              "+75 Healing",
              "+25 Spell Damage"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/9457"
          }
        ]
      },
      {
        "name": "Mekgineer Thermaplugg",
        "room": "thermaplugg",
        "items": [
          {
            "id": 9458,
            "name": "Thermaplugg's Central Core",
            "quality": "rare",
            "type": "Off-hand Shield",
            "level": 31,
            "ilvl": 36,
            "details": [
              "776 Armor",
              "+3 Spirit",
              "+17 Block Value",
              "Equip: When struck in combat has a 5% chance of inflicting 50 Nature damage to the attacker."
            ],
            "fits": [
              "Paladin · Protection",
              "Warrior · Protection"
            ],
            "source": "https://wowdb.dev/item/9458"
          },
          {
            "id": 9459,
            "name": "Thermaplugg's Left Arm",
            "quality": "rare",
            "type": "Two-hand Axe",
            "level": 31,
            "ilvl": 36,
            "details": [
              "67–102 damage · 31.3 dps",
              "2.7 speed",
              "+17 Strength",
              "+5 Stamina",
              "+4 Intellect"
            ],
            "fits": [
              "Paladin · Holy/Retribution",
              "Shaman · Enhancement/Restoration"
            ],
            "source": "https://wowdb.dev/item/9459"
          },
          {
            "id": 9461,
            "name": "Charged Gear",
            "quality": "rare",
            "type": "Finger",
            "level": 31,
            "ilvl": 36,
            "details": [
              "+5 Arcane Resistance",
              "+5 Nature Resistance",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Warrior · Arms/Fury (Strength roll)",
              "Rogue · Combat (Agility roll)",
              "Mage · Arcane/Fire/Frost (Intellect roll)"
            ],
            "source": "https://wowdb.dev/item/9461"
          },
          {
            "id": 9492,
            "name": "Electromagnetic Gigaflux Reactivator",
            "quality": "rare",
            "type": "Head · Cloth",
            "level": 31,
            "ilvl": 36,
            "details": [
              "43 Armor",
              "+8 Intellect",
              "+9 Spirit",
              "+8 Spell Power",
              "Use: Channels a bolt of lightning and hurls it towards all enemies in front of the caster causing 162 Nature damage. The caster is then surrounded by a barrier of electricity for 5 min."
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/9492"
          }
        ]
      }
    ]
  },
  "scarlet-monastery-cathedral": {
    "sources": [
      {
        "label": "WoW Forever build 1.60.1 current item records",
        "url": "https://github.com/wowsims/forever/tree/master/assets/database"
      },
      {
        "label": "AtlasLoot Forever boss tables",
        "url": "https://www.curseforge.com/wow/addons/atlasloot-forever"
      },
      {
        "label": "Live Forever tooltips",
        "url": "https://wowdb.dev/"
      },
      {
        "label": "NorgannonDB community boss catalog",
        "url": "https://github.com/zmarotrix/NorgannonDB"
      }
    ],
    "note": "Cathedral wing only. The Scarlet Leggings entry is Mograine's named-boss table, not a trash attribution.",
    "bosses": [
      {
        "name": "Scarlet Commander Mograine",
        "room": "altar",
        "items": [
          {
            "id": 10330,
            "name": "Scarlet Leggings",
            "quality": "rare",
            "type": "Legs · Mail",
            "level": 39,
            "ilvl": 44,
            "details": [
              "236 Armor",
              "+21 Strength",
              "+10 Stamina"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/10330"
          },
          {
            "id": 7723,
            "name": "Mograine's Might",
            "quality": "rare",
            "type": "Two-hand Mace",
            "level": 39,
            "ilvl": 44,
            "details": [
              "105–159 damage · 38.8 dps",
              "3.4 speed",
              "+8 Strength",
              "+14 Stamina",
              "+16 Intellect"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Paladin · Holy/Retribution",
              "Shaman · Enhancement/Restoration"
            ],
            "source": "https://wowdb.dev/item/7723"
          },
          {
            "id": 7724,
            "name": "Gauntlets of Divinity",
            "quality": "rare",
            "type": "Hands · Mail",
            "level": 39,
            "ilvl": 44,
            "details": [
              "168 Armor",
              "+7 Stamina",
              "+32 Attack Power"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/7724"
          },
          {
            "id": 7726,
            "name": "Aegis of the Scarlet Commander",
            "quality": "rare",
            "type": "Off-hand Shield",
            "level": 39,
            "ilvl": 44,
            "details": [
              "1548 Armor",
              "+7 Strength",
              "+8 Stamina",
              "+23 Block Value"
            ],
            "fits": [
              "Paladin · Protection",
              "Warrior · Protection"
            ],
            "source": "https://wowdb.dev/item/7726"
          }
        ]
      },
      {
        "name": "High Inquisitor Whitemane",
        "room": "altar",
        "items": [
          {
            "id": 7720,
            "name": "Whitemane's Chapeau",
            "quality": "rare",
            "type": "Head · Cloth",
            "level": 39,
            "ilvl": 44,
            "details": [
              "52 Armor",
              "+9 Stamina",
              "+10 Intellect",
              "+12 Spirit",
              "+20 Healing",
              "+7 Spell Damage"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/7720"
          },
          {
            "id": 7721,
            "name": "Hand of Righteousness",
            "quality": "rare",
            "type": "Main-hand Mace",
            "level": 39,
            "ilvl": 44,
            "details": [
              "37–70 damage · 19.8 dps",
              "2.7 speed",
              "+7 Stamina",
              "+8 Spirit",
              "+94 Healing",
              "+31 Spell Damage",
              "Equip: Increases healing done by spells and effects by up to 15."
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/7721"
          },
          {
            "id": 7722,
            "name": "Triune Amulet",
            "quality": "rare",
            "type": "Neck",
            "level": 39,
            "ilvl": 44,
            "details": [
              "+7 Stamina",
              "+7 Spirit",
              "+8 Spell Power"
            ],
            "fits": [
              "Druid · Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/7722"
          }
        ]
      },
      {
        "name": "High Inquisitor Fairbanks",
        "room": "fairbanks",
        "items": [
          {
            "id": 19507,
            "name": "Inquisitor's Shawl",
            "quality": "rare",
            "type": "Shoulder · Cloth",
            "level": 37,
            "ilvl": 42,
            "details": [
              "46 Armor",
              "+13 Intellect",
              "+22 Healing",
              "+7 Spell Damage",
              "Equip: Increases damage and healing done by magical spells and effects by up to 9."
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/19507"
          },
          {
            "id": 19508,
            "name": "Branded Leather Bracers",
            "quality": "rare",
            "type": "Wrist · Leather",
            "level": 37,
            "ilvl": 42,
            "details": [
              "55 Armor",
              "+6 Stamina",
              "+20 Attack Power"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/19508"
          },
          {
            "id": 19509,
            "name": "Dusty Mail Boots",
            "quality": "rare",
            "type": "Feet · Mail",
            "level": 37,
            "ilvl": 42,
            "details": [
              "180 Armor",
              "+14 Stamina",
              "+90 Bonus Armor"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/19509"
          }
        ]
      }
    ]
  },
  "uldaman": {
    "sources": [
      {
        "label": "WoW Forever build 1.60.1 current item records",
        "url": "https://github.com/wowsims/forever/tree/master/assets/database"
      },
      {
        "label": "AtlasLoot Forever boss tables",
        "url": "https://www.curseforge.com/wow/addons/atlasloot-forever"
      },
      {
        "label": "Live Forever tooltips",
        "url": "https://wowdb.dev/"
      },
      {
        "label": "NorgannonDB community boss catalog",
        "url": "https://github.com/zmarotrix/NorgannonDB"
      }
    ],
    "note": "Named-boss gear only. The Lost Dwarves are kept separate because their loot attribution is known.",
    "bosses": [
      {
        "name": "Revelosh",
        "room": "revelosh",
        "items": [
          {
            "id": 9387,
            "name": "Revelosh's Boots",
            "quality": "rare",
            "type": "Feet · Plate",
            "level": 40,
            "ilvl": 42,
            "details": [
              "257 Armor",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Warrior · Arms/Fury/Protection (Strength/Stamina roll)",
              "Paladin · Holy/Protection/Retribution (matching roll)"
            ],
            "source": "https://wowdb.dev/item/9387"
          },
          {
            "id": 9388,
            "name": "Revelosh's Armguards",
            "quality": "rare",
            "type": "Wrist · Mail",
            "level": 37,
            "ilvl": 42,
            "details": [
              "115 Armor",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Warrior · Arms/Fury/Protection (Strength/Stamina roll)",
              "Paladin · Holy/Protection/Retribution (matching roll)"
            ],
            "source": "https://wowdb.dev/item/9388"
          },
          {
            "id": 9389,
            "name": "Revelosh's Spaulders",
            "quality": "rare",
            "type": "Shoulder · Leather",
            "level": 37,
            "ilvl": 42,
            "details": [
              "95 Armor",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Druid · Feral (Agility/Strength roll)",
              "Hunter · Beast Mastery/Survival (Agility roll)",
              "Rogue · Assassination/Combat (Agility roll)"
            ],
            "source": "https://wowdb.dev/item/9389"
          },
          {
            "id": 9390,
            "name": "Revelosh's Gloves",
            "quality": "rare",
            "type": "Hands · Cloth",
            "level": 37,
            "ilvl": 42,
            "details": [
              "38 Armor",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost (Intellect roll)",
              "Priest · Discipline/Holy/Shadow (Intellect/Spirit roll)",
              "Warlock · Affliction/Demonology/Destruction (Intellect/Stamina roll)"
            ],
            "source": "https://wowdb.dev/item/9390"
          }
        ]
      },
      {
        "name": "Ironaya",
        "room": "map-chamber",
        "items": [
          {
            "id": 9407,
            "name": "Stoneweaver Leggings",
            "quality": "rare",
            "type": "Legs · Cloth",
            "level": 37,
            "ilvl": 42,
            "details": [
              "53 Armor",
              "+9 Stamina",
              "+8 Intellect",
              "+12 Spirit",
              "+20 Healing",
              "+7 Spell Damage"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/9407"
          },
          {
            "id": 9408,
            "name": "Ironshod Bludgeon",
            "quality": "rare",
            "type": "Two-hand Staff",
            "level": 37,
            "ilvl": 42,
            "details": [
              "74–112 damage · 37.2 dps",
              "2.5 speed",
              "+8 Strength",
              "+20 Stamina"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Survival"
            ],
            "source": "https://wowdb.dev/item/9408"
          },
          {
            "id": 9409,
            "name": "Ironaya's Bracers",
            "quality": "rare",
            "type": "Wrist · Mail",
            "level": 37,
            "ilvl": 42,
            "details": [
              "115 Armor",
              "+50 Bonus Armor",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Warrior · Arms/Fury/Protection (Strength/Stamina roll)",
              "Paladin · Holy/Protection/Retribution (matching roll)"
            ],
            "source": "https://wowdb.dev/item/9409"
          }
        ]
      },
      {
        "name": "Obsidian Sentinel",
        "room": "obsidian",
        "items": [
          {
            "id": 274425,
            "name": "White Obsidian Wand",
            "quality": "rare",
            "type": "Wand",
            "level": 39,
            "ilvl": 44,
            "details": [
              "49–92 damage · 41.5 dps",
              "1.7 speed",
              "+6 Spell Power"
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/274425"
          }
        ]
      },
      {
        "name": "Ancient Stone Keeper",
        "room": "stone-keeper",
        "items": [
          {
            "id": 9410,
            "name": "Cragfists",
            "quality": "rare",
            "type": "Hands · Plate",
            "level": 41,
            "ilvl": 46,
            "details": [
              "306 Armor",
              "+5 Defense",
              "Random suffix: secondary stats vary with the roll.",
              "Equip: Increased Defense +5."
            ],
            "fits": [
              "Warrior · Arms/Fury/Protection (matching roll)",
              "Paladin · Holy/Protection/Retribution (matching roll)"
            ],
            "source": "https://wowdb.dev/item/9410"
          },
          {
            "id": 9411,
            "name": "Rockshard Pauldrons",
            "quality": "rare",
            "type": "Shoulder · Mail",
            "level": 41,
            "ilvl": 46,
            "details": [
              "209 Armor",
              "+3 Strength",
              "+13 Intellect",
              "+6 Spirit",
              "+12 Spell Power"
            ],
            "fits": [
              "Paladin · Holy",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/9411"
          }
        ]
      },
      {
        "name": "Galgann Firehammer",
        "room": "galgann",
        "items": [
          {
            "id": 11310,
            "name": "Flameseer Mantle",
            "quality": "rare",
            "type": "Shoulder · Cloth",
            "level": 42,
            "ilvl": 47,
            "details": [
              "51 Armor",
              "+10 Spirit",
              "+14 Fire Spell Damage",
              "Equip: Increases damage done by Fire spells and effects by up to 14."
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/11310"
          },
          {
            "id": 11311,
            "name": "Emberscale Cape",
            "quality": "rare",
            "type": "Back",
            "level": 42,
            "ilvl": 47,
            "details": [
              "34 Armor",
              "+14 Stamina",
              "+4 Fire Resistance"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Paladin · Retribution",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury"
            ],
            "source": "https://wowdb.dev/item/11311"
          },
          {
            "id": 9412,
            "name": "Galgann's Fireblaster",
            "quality": "rare",
            "type": "Gun",
            "level": 42,
            "ilvl": 47,
            "details": [
              "44–84 damage · 24.6 dps",
              "2.6 speed",
              "Equip: Chance to strike your ranged target with a Fire Blast for 28 Fire damage."
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival"
            ],
            "source": "https://wowdb.dev/item/9412"
          },
          {
            "id": 9419,
            "name": "Galgann's Firehammer",
            "quality": "rare",
            "type": "Main-hand Mace",
            "level": 42,
            "ilvl": 47,
            "details": [
              "32–60 damage · 20.9 dps",
              "2.2 speed",
              "+54 Spell Power",
              "Chance on hit: Blasts a target for 77 Fire damage."
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/9419"
          }
        ]
      },
      {
        "name": "Grimlok",
        "room": "grimlok",
        "items": [
          {
            "id": 9414,
            "name": "Oilskin Leggings",
            "quality": "rare",
            "type": "Legs · Leather",
            "level": 42,
            "ilvl": 47,
            "details": [
              "122 Armor",
              "+18 Agility",
              "+11 Spirit"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/9414"
          },
          {
            "id": 9415,
            "name": "Grimlok's Tribal Vestments",
            "quality": "rare",
            "type": "Chest · Cloth",
            "level": 42,
            "ilvl": 47,
            "details": [
              "68 Armor",
              "+10 Stamina",
              "+5 Intellect",
              "+14 Spirit",
              "+29 Healing",
              "+10 Spell Damage"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/9415"
          },
          {
            "id": 9416,
            "name": "Grimlok's Charge",
            "quality": "rare",
            "type": "Two-hand Polearm",
            "level": 42,
            "ilvl": 47,
            "details": [
              "88–133 damage · 40.9 dps",
              "2.7 speed",
              "+10 Strength",
              "+15 Agility",
              "+15 Stamina"
            ],
            "fits": [
              "Hunter · Survival",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/9416"
          }
        ]
      },
      {
        "name": "Archaedas",
        "room": "archaedas",
        "items": [
          {
            "id": 11118,
            "name": "Archaedic Stone",
            "quality": "rare",
            "type": "Finger",
            "level": 42,
            "ilvl": 47,
            "details": [
              "+50 Bonus Armor",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Warrior · Arms/Fury (Strength roll)",
              "Rogue · Combat (Agility roll)",
              "Mage · Arcane/Fire/Frost (Intellect roll)"
            ],
            "source": "https://wowdb.dev/item/11118"
          },
          {
            "id": 9413,
            "name": "The Rockpounder",
            "quality": "rare",
            "type": "Two-hand Mace",
            "level": 44,
            "ilvl": 49,
            "details": [
              "126–190 damage · 42.7 dps",
              "3.7 speed",
              "+5 Strength",
              "+2% Melee Critical Strike",
              "Equip: Improves your chance to get a critical strike with melee attacks by 2%."
            ],
            "fits": [
              "Druid · Feral",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/9413"
          },
          {
            "id": 9418,
            "name": "Stoneslayer",
            "quality": "rare",
            "type": "Two-hand Sword",
            "level": 44,
            "ilvl": 49,
            "details": [
              "133–200 damage · 42.7 dps",
              "3.9 speed",
              "Chance on hit: Rend earth and stone, dealing 196 Physical damage. Deals 3 times as much damage to Earth Elementals, Golems, and Titan-forged."
            ],
            "fits": [
              "Hunter · Survival",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/9418"
          }
        ]
      }
    ]
  },
  "zulfarrak": {
    "sources": [
      {
        "label": "WoW Forever build 1.60.1 current item records",
        "url": "https://github.com/wowsims/forever/tree/master/assets/database"
      },
      {
        "label": "AtlasLoot Forever boss tables",
        "url": "https://www.curseforge.com/wow/addons/atlasloot-forever"
      },
      {
        "label": "Live Forever tooltips",
        "url": "https://wowdb.dev/"
      },
      {
        "label": "NorgannonDB community boss catalog",
        "url": "https://github.com/zmarotrix/NorgannonDB"
      }
    ],
    "note": "Named-boss gear only. The paired encounters are separated where AtlasLoot has separate ownership; Ruuzlu has no distinct gear table in the cited Forever dataset.",
    "bosses": [
      {
        "name": "Theka the Martyr",
        "room": "scarabs",
        "items": [
          {
            "id": 274638,
            "name": "Sandfury Pauldrons",
            "quality": "rare",
            "type": "Shoulder · Mail",
            "level": 42,
            "ilvl": 47,
            "details": [
              "213 Armor",
              "+7 Intellect",
              "+11 Spirit",
              "+15 Spell Power"
            ],
            "fits": [
              "Paladin · Holy",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/274638"
          },
          {
            "id": 274639,
            "name": "Sacrificial Chain Vest",
            "quality": "rare",
            "type": "Chest · Mail",
            "level": 42,
            "ilvl": 47,
            "details": [
              "284 Armor",
              "+6 Intellect",
              "+16 Spirit",
              "+34 Attack Power"
            ],
            "fits": [
              "Paladin · Holy",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/274639"
          },
          {
            "id": 274641,
            "name": "Theka's Last Breath",
            "quality": "rare",
            "type": "Trinket",
            "level": 42,
            "ilvl": 47,
            "details": [
              "+6 mana per 5 sec"
            ],
            "fits": [
              "Druid · Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/274641"
          }
        ]
      },
      {
        "name": "Antu'sul",
        "room": "antusul",
        "items": [
          {
            "id": 9379,
            "name": "Sang'thraze the Deflector",
            "quality": "rare",
            "type": "One-hand Sword",
            "level": 45,
            "ilvl": 50,
            "details": [
              "39–74 damage · 33.2 dps",
              "1.7 speed",
              "Equip: Increases your chance to parry an attack by 1%."
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Rogue · Combat",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/9379"
          },
          {
            "id": 9639,
            "name": "The Hand of Antu'sul",
            "quality": "rare",
            "type": "Main-hand Mace",
            "level": 45,
            "ilvl": 50,
            "details": [
              "63–117 damage · 33.3 dps",
              "2.7 speed",
              "Chance on hit: Blasts nearby enemies with thunder increasing the time between their attacks by 11% for 10 sec and doing 42 Nature damage to them. Will affect up to $i targets."
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Shaman · Enhancement",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/9639"
          },
          {
            "id": 9640,
            "name": "Vice Grips",
            "quality": "rare",
            "type": "Hands · Plate",
            "level": 45,
            "ilvl": 50,
            "details": [
              "330 Armor",
              "+14 Attack Power",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Warrior · Arms/Fury/Protection (Strength/Stamina roll)",
              "Paladin · Holy/Protection/Retribution (matching roll)"
            ],
            "source": "https://wowdb.dev/item/9640"
          },
          {
            "id": 9641,
            "name": "Lifeblood Amulet",
            "quality": "rare",
            "type": "Neck",
            "level": 45,
            "ilvl": 50,
            "details": [
              "+14 Stamina"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Paladin · Retribution",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury"
            ],
            "source": "https://wowdb.dev/item/9641"
          }
        ]
      },
      {
        "name": "Witch Doctor Zum'rah",
        "room": "graves",
        "items": [
          {
            "id": 18082,
            "name": "Zum'rah's Vexing Cane",
            "quality": "rare",
            "type": "Two-hand Staff",
            "level": 43,
            "ilvl": 48,
            "details": [
              "67–101 damage · 31.1 dps",
              "2.7 speed",
              "+10 Stamina",
              "+10 Intellect",
              "+54 Spell Power",
              "Equip: Increases damage and healing done by magical spells and effects by up to 21."
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/18082"
          },
          {
            "id": 18083,
            "name": "Jumanza Grips",
            "quality": "rare",
            "type": "Hands · Cloth",
            "level": 43,
            "ilvl": 48,
            "details": [
              "43 Armor",
              "+10 Stamina",
              "+7 Intellect",
              "+18 Healing",
              "+6 Spell Damage",
              "+4 mana per 5 sec"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/18083"
          },
          {
            "id": 274642,
            "name": "Blood Ritual Ring",
            "quality": "rare",
            "type": "Finger",
            "level": 43,
            "ilvl": 48,
            "details": [
              "+13 Stamina",
              "+3 Defense"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Paladin · Retribution",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury"
            ],
            "source": "https://wowdb.dev/item/274642"
          }
        ]
      },
      {
        "name": "Nekrum Gutchewer",
        "room": "waves",
        "items": [
          {
            "id": 274643,
            "name": "Gutcutter Hatchet",
            "quality": "rare",
            "type": "Thrown",
            "level": 43,
            "ilvl": 48,
            "details": [
              "40–76 damage · 29.0 dps",
              "2 speed",
              "+6 Stamina",
              "+12 Attack Power"
            ],
            "fits": [
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/274643"
          },
          {
            "id": 274644,
            "name": "Undying Headdress",
            "quality": "rare",
            "type": "Head · Mail",
            "level": 43,
            "ilvl": 48,
            "details": [
              "235 Armor",
              "+17 Stamina",
              "+8 Intellect",
              "+26 Attack Power"
            ],
            "fits": [
              "Paladin · Holy",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/274644"
          },
          {
            "id": 274645,
            "name": "Desert Ziggurat Drape",
            "quality": "rare",
            "type": "Back",
            "level": 43,
            "ilvl": 48,
            "details": [
              "34 Armor",
              "+9 Stamina",
              "+7 Fire Resistance",
              "+7 Nature Resistance"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Paladin · Retribution",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury"
            ],
            "source": "https://wowdb.dev/item/274645"
          }
        ]
      },
      {
        "name": "Shadowpriest Sezz'ziz",
        "room": "waves",
        "items": [
          {
            "id": 9470,
            "name": "Bad Mojo Mask",
            "quality": "rare",
            "type": "Head · Cloth",
            "level": 44,
            "ilvl": 49,
            "details": [
              "57 Armor",
              "+21 Intellect",
              "+20 Shadow Spell Damage",
              "Equip: Increases damage done by Shadow spells and effects by up to 14."
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/9470"
          },
          {
            "id": 9473,
            "name": "Jinxed Hoodoo Skin",
            "quality": "rare",
            "type": "Chest · Leather",
            "level": 44,
            "ilvl": 49,
            "details": [
              "144 Armor",
              "+10 Strength",
              "+20 Stamina",
              "+8 Spirit"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/9473"
          },
          {
            "id": 9474,
            "name": "Jinxed Hoodoo Kilt",
            "quality": "rare",
            "type": "Legs · Leather",
            "level": 44,
            "ilvl": 49,
            "details": [
              "126 Armor",
              "+10 Intellect",
              "+19 Spirit",
              "+24 Healing",
              "+8 Spell Damage"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/9474"
          },
          {
            "id": 9475,
            "name": "Diabolic Skiver",
            "quality": "rare",
            "type": "Two-hand Polearm",
            "level": 44,
            "ilvl": 49,
            "details": [
              "99–149 damage · 42.8 dps",
              "2.9 speed",
              "Chance on hit: Delivers a fatal wound for 174 Physical damage. Deals 50% increased damage to targets below 25% health."
            ],
            "fits": [
              "Hunter · Survival",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/9475"
          }
        ]
      },
      {
        "name": "Sergeant Bly",
        "room": "bly",
        "items": [
          {
            "id": 274646,
            "name": "Arch of the Covenant",
            "quality": "rare",
            "type": "Bow",
            "level": 42,
            "ilvl": 47,
            "details": [
              "44–84 damage · 24.6 dps",
              "2.6 speed",
              "+5 Agility",
              "+6 Nature Resistance"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival"
            ],
            "source": "https://wowdb.dev/item/274646"
          },
          {
            "id": 274647,
            "name": "Farraki Kris",
            "quality": "rare",
            "type": "Main-hand Dagger",
            "level": 42,
            "ilvl": 47,
            "details": [
              "23–44 damage · 20.9 dps",
              "1.6 speed",
              "+54 Spell Power",
              "+2 Spell Penetration"
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/274647"
          }
        ]
      },
      {
        "name": "Hydromancer Velratha",
        "room": "sacred-pool",
        "items": [
          {
            "id": 274651,
            "name": "Zealot Plate",
            "quality": "rare",
            "type": "Chest · Plate",
            "level": 43,
            "ilvl": 48,
            "details": [
              "509 Armor",
              "+13 Strength"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/274651"
          },
          {
            "id": 274652,
            "name": "Wall of Water",
            "quality": "rare",
            "type": "Off-hand Shield",
            "level": 43,
            "ilvl": 48,
            "details": [
              "1676 Armor",
              "+14 Spell Power",
              "+27 Block Value",
              "+3 mana per 5 sec"
            ],
            "fits": [
              "Paladin · Holy/Protection",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/274652"
          },
          {
            "id": 274653,
            "name": "Deep Ritual Girdle",
            "quality": "rare",
            "type": "Waist · Mail",
            "level": 43,
            "ilvl": 48,
            "details": [
              "163 Armor",
              "+11 Strength",
              "+12 Spirit",
              "+16 Healing",
              "+6 Spell Damage"
            ],
            "fits": [
              "Paladin · Holy",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/274653"
          }
        ]
      },
      {
        "name": "Gahz'rilla",
        "room": "sacred-pool",
        "items": [
          {
            "id": 9467,
            "name": "Gahz'rilla Fang",
            "quality": "rare",
            "type": "One-hand Dagger",
            "level": 43,
            "ilvl": 48,
            "details": [
              "40–76 damage · 32.2 dps",
              "1.8 speed",
              "Chance on hit: Deal 84 Nature damage, increased by 2% per stack of Static Electricity. Deals 2 times as much damage to Aquatic enemies."
            ],
            "fits": [
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/9467"
          },
          {
            "id": 9469,
            "name": "Gahz'rilla Scale Armor",
            "quality": "rare",
            "type": "Chest · Mail",
            "level": 43,
            "ilvl": 48,
            "details": [
              "290 Armor",
              "+10 Stamina",
              "+16 Spirit",
              "+33 Healing",
              "+11 Spell Damage"
            ],
            "fits": [
              "Paladin · Holy",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/9469"
          },
          {
            "id": 274657,
            "name": "Hydra Leather Legs",
            "quality": "rare",
            "type": "Legs · Leather",
            "level": 43,
            "ilvl": 48,
            "details": [
              "124 Armor",
              "+11 Stamina",
              "+12 Spirit",
              "+22 Spell Power"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/274657"
          }
        ]
      },
      {
        "name": "Chief Ukorz Sandscalp",
        "room": "gate",
        "items": [
          {
            "id": 9477,
            "name": "The Chief's Enforcer",
            "quality": "rare",
            "type": "Two-hand Staff",
            "level": 45,
            "ilvl": 50,
            "details": [
              "118–178 damage · 43.5 dps",
              "3.4 speed",
              "Chance on hit: Stuns target for 3 sec."
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/9477"
          },
          {
            "id": 9478,
            "name": "Ripsaw",
            "quality": "rare",
            "type": "Main-hand Axe",
            "level": 45,
            "ilvl": 50,
            "details": [
              "63–117 damage · 33.3 dps",
              "2.7 speed",
              "+10 Attack Power",
              "Chance on hit: Wounds the target for 75 damage."
            ],
            "fits": [
              "Hunter · Survival",
              "Shaman · Enhancement",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/9478"
          },
          {
            "id": 274654,
            "name": "Sandfury Guillotine",
            "quality": "rare",
            "type": "Two-hand Axe",
            "level": 43,
            "ilvl": 47,
            "details": [
              "112–168 damage · 41.2 dps",
              "3.4 speed",
              "+47 Healing",
              "+16 Spell Damage",
              "+1% Critical Strike"
            ],
            "fits": [
              "Paladin · Holy/Retribution",
              "Shaman · Enhancement/Restoration"
            ],
            "source": "https://wowdb.dev/item/274654"
          },
          {
            "id": 274655,
            "name": "Peacekeeper Wand",
            "quality": "rare",
            "type": "Wand",
            "level": 43,
            "ilvl": 48,
            "details": [
              "60–113 damage · 45.5 dps",
              "1.9 speed",
              "+4 Spell Power",
              "+3 mana per 5 sec"
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/274655"
          }
        ]
      }
    ]
  },
  "sunken-temple": {
    "sources": [
      {
        "label": "WoW Forever build 1.60.1 current item records",
        "url": "https://github.com/wowsims/forever/tree/master/assets/database"
      },
      {
        "label": "AtlasLoot Forever boss tables",
        "url": "https://www.curseforge.com/wow/addons/atlasloot-forever"
      },
      {
        "label": "Live Forever tooltips",
        "url": "https://wowdb.dev/"
      },
      {
        "label": "NorgannonDB community boss catalog",
        "url": "https://github.com/zmarotrix/NorgannonDB"
      }
    ],
    "note": "Boss gear only. The four Dreamer drakes use one shared table in AtlasLoot Forever; the six balcony defenders likewise share one table.",
    "bosses": [
      {
        "name": "Gasher / Loro / Hukku / Zolo / Mijan / Zul'Lor",
        "items": [
          {
            "id": 10783,
            "name": "Atal'ai Spaulders",
            "quality": "rare",
            "type": "Shoulder · Leather",
            "level": 47,
            "ilvl": 52,
            "details": [
              "113 Armor",
              "+80 Bonus Armor",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Druid · Balance/Feral/Restoration (matching roll)",
              "Rogue · Assassination/Combat (Agility roll)"
            ],
            "source": "https://wowdb.dev/item/10783"
          },
          {
            "id": 10784,
            "name": "Atal'ai Breastplate",
            "quality": "rare",
            "type": "Chest · Mail",
            "level": 47,
            "ilvl": 52,
            "details": [
              "311 Armor",
              "+22 Attack Power",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Shaman · Enhancement"
            ],
            "source": "https://wowdb.dev/item/10784"
          },
          {
            "id": 10785,
            "name": "Atal'ai Leggings",
            "quality": "uncommon",
            "type": "Legs · Leather",
            "level": 47,
            "ilvl": 52,
            "details": [
              "120 Armor",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Druid · Balance/Feral/Restoration (matching roll)",
              "Rogue · Assassination/Combat (Agility roll)"
            ],
            "source": "https://wowdb.dev/item/10785"
          }
        ]
      },
      {
        "name": "Jammal'an the Prophet",
        "room": "prophet",
        "items": [
          {
            "id": 10806,
            "name": "Vestments of the Atal'ai Prophet",
            "quality": "rare",
            "type": "Chest · Cloth",
            "level": 50,
            "ilvl": 55,
            "details": [
              "78 Armor",
              "+22 Spirit",
              "+13 Spell Power",
              "+3 Spell Penetration"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/10806"
          },
          {
            "id": 10807,
            "name": "Kilt of the Atal'ai Prophet",
            "quality": "rare",
            "type": "Legs · Cloth",
            "level": 50,
            "ilvl": 55,
            "details": [
              "69 Armor",
              "+9 Stamina",
              "+18 Intellect",
              "+18 Spirit",
              "+9 Healing",
              "+3 Spell Damage"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/10807"
          },
          {
            "id": 10808,
            "name": "Gloves of the Atal'ai Prophet",
            "quality": "rare",
            "type": "Hands · Cloth",
            "level": 50,
            "ilvl": 55,
            "details": [
              "49 Armor",
              "+6 Stamina",
              "+20 Spirit",
              "+13 Healing",
              "+4 Spell Damage"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/10808"
          }
        ]
      },
      {
        "name": "Ogom the Wretched",
        "room": "prophet",
        "items": [
          {
            "id": 10803,
            "name": "Blade of the Wretched",
            "quality": "rare",
            "type": "Main-hand Sword",
            "level": 49,
            "ilvl": 54,
            "details": [
              "52–98 damage · 35.7 dps",
              "2.1 speed",
              "Chance on hit: Corrupts the target, causing 90 damage over 3 sec."
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Rogue · Combat",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/10803"
          },
          {
            "id": 10804,
            "name": "Fist of the Damned",
            "quality": "rare",
            "type": "One-hand Mace",
            "level": 49,
            "ilvl": 54,
            "details": [
              "47–89 damage · 35.8 dps",
              "1.9 speed",
              "+2 Defense",
              "Chance on hit: Steals 56 life from target enemy."
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Shaman · Enhancement",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/10804"
          },
          {
            "id": 10805,
            "name": "Eater of the Dead",
            "quality": "rare",
            "type": "Main-hand Axe",
            "level": 49,
            "ilvl": 54,
            "details": [
              "55–103 damage · 35.9 dps",
              "2.2 speed",
              "+16 Attack Power"
            ],
            "fits": [
              "Hunter · Survival",
              "Shaman · Enhancement",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/10805"
          }
        ]
      },
      {
        "name": "Dreamscythe / Weaver / Hazzas / Morphaz",
        "items": [
          {
            "id": 10797,
            "name": "Firebreather",
            "quality": "rare",
            "type": "One-hand Sword",
            "level": 48,
            "ilvl": 53,
            "details": [
              "54–101 damage · 35.2 dps",
              "2.2 speed",
              "Chance on hit: Hurls a fiery ball that causes 77 Fire damage and an additional 14 damage over 7 sec."
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Rogue · Combat",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/10797"
          },
          {
            "id": 12243,
            "name": "Smoldering Claw",
            "quality": "rare",
            "type": "Two-hand Polearm",
            "level": 49,
            "ilvl": 54,
            "details": [
              "108–162 damage · 46.6 dps",
              "2.9 speed",
              "+10 Fire Resistance",
              "Chance on hit: Hurls a fiery ball that causes 171 Fire damage and an additional 18 damage over 6 sec."
            ],
            "fits": [
              "Hunter · Survival",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/12243"
          },
          {
            "id": 12465,
            "name": "Nightfall Drape",
            "quality": "rare",
            "type": "Back",
            "level": 48,
            "ilvl": 53,
            "details": [
              "38 Armor",
              "+14 Stamina",
              "+9 Spell Power"
            ],
            "fits": [
              "Druid · Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/12465"
          },
          {
            "id": 12466,
            "name": "Dawnspire Cord",
            "quality": "rare",
            "type": "Waist · Cloth",
            "level": 48,
            "ilvl": 53,
            "details": [
              "43 Armor",
              "+19 Intellect",
              "+18 Healing",
              "+6 Spell Damage"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/12466"
          }
        ]
      },
      {
        "name": "Shade of Eranikus",
        "room": "shade",
        "items": [
          {
            "id": 10828,
            "name": "Dire Nail",
            "quality": "rare",
            "type": "Main-hand Dagger",
            "level": 51,
            "ilvl": 56,
            "details": [
              "38–72 damage · 36.7 dps",
              "1.5 speed",
              "+5 Shadow Resistance",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Rogue · Assassination/Combat/Subtlety (Agility/Strength roll)",
              "Mage · Arcane/Fire/Frost (Intellect roll)",
              "Priest · Discipline/Holy/Shadow (Intellect/Spirit roll)",
              "Warlock · Affliction/Demonology/Destruction (Intellect/Stamina roll)"
            ],
            "source": "https://wowdb.dev/item/10828"
          },
          {
            "id": 10836,
            "name": "Rod of Corrosion",
            "quality": "rare",
            "type": "Wand",
            "level": 51,
            "ilvl": 56,
            "details": [
              "50–93 damage · 55.0 dps",
              "1.3 speed",
              "+10 Nature Resistance"
            ],
            "fits": [
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/10836"
          },
          {
            "id": 10837,
            "name": "Tooth of Eranikus",
            "quality": "rare",
            "type": "Main-hand Axe",
            "level": 51,
            "ilvl": 56,
            "details": [
              "62–116 damage · 37.1 dps",
              "2.4 speed",
              "+6 Strength",
              "Equip: Improves your chance to hit by 1%."
            ],
            "fits": [
              "Hunter · Survival",
              "Shaman · Enhancement",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/10837"
          },
          {
            "id": 10847,
            "name": "Dragon's Call",
            "quality": "epic",
            "type": "One-hand Sword",
            "level": 52,
            "ilvl": 57,
            "details": [
              "72–135 damage · 41.4 dps",
              "2.5 speed",
              "Chance on hit: Calls forth an Emerald Dragon Whelp to protect you in battle for a short period of time."
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Rogue · Combat",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/10847"
          }
        ]
      },
      {
        "name": "Spawn of Hakkar",
        "room": "lower-serpents",
        "items": [
          {
            "id": 10801,
            "name": "Slitherscale Boots",
            "quality": "rare",
            "type": "Feet · Leather",
            "level": 47,
            "ilvl": 52,
            "details": [
              "104 Armor",
              "+5 Strength",
              "+12 Stamina",
              "+10 Spirit",
              "+7 Defense"
            ],
            "fits": [
              "Druid · Feral",
              "Hunter · Beast Mastery/Survival",
              "Rogue · Assassination/Combat/Subtlety"
            ],
            "source": "https://wowdb.dev/item/10801"
          },
          {
            "id": 10802,
            "name": "Wingveil Cloak",
            "quality": "uncommon",
            "type": "Back",
            "level": 47,
            "ilvl": 52,
            "details": [
              "34 Armor",
              "+11 Spirit",
              "+7 Healing",
              "+2 Spell Damage"
            ],
            "fits": [
              "Druid · Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/10802"
          }
        ]
      },
      {
        "name": "Atal'alarion",
        "room": "statues",
        "items": [
          {
            "id": 10798,
            "name": "Atal'alarion's Tusk Ring",
            "quality": "rare",
            "type": "Waist · Plate",
            "level": 46,
            "ilvl": 51,
            "details": [
              "302 Armor",
              "+18 Strength",
              "+8 Stamina"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Warrior · Arms/Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/10798"
          },
          {
            "id": 10799,
            "name": "Headspike",
            "quality": "rare",
            "type": "Two-hand Polearm",
            "level": 46,
            "ilvl": 51,
            "details": [
              "106–159 damage · 44.2 dps",
              "3 speed",
              "+15 Strength",
              "+18 Stamina",
              "+7 Defense"
            ],
            "fits": [
              "Hunter · Survival",
              "Paladin · Retribution",
              "Warrior · Arms"
            ],
            "source": "https://wowdb.dev/item/10799"
          },
          {
            "id": 10800,
            "name": "Darkwater Bracers",
            "quality": "rare",
            "type": "Wrist · Leather",
            "level": 47,
            "ilvl": 52,
            "details": [
              "66 Armor",
              "+7 Shadow Resistance",
              "Random suffix: secondary stats vary with the roll."
            ],
            "fits": [
              "Druid · Balance/Feral/Restoration (matching roll)",
              "Rogue · Assassination/Combat (Agility roll)"
            ],
            "source": "https://wowdb.dev/item/10800"
          }
        ]
      },
      {
        "name": "Avatar of Hakkar",
        "room": "ritual",
        "items": [
          {
            "id": 10838,
            "name": "Might of Hakkar",
            "quality": "rare",
            "type": "Main-hand Mace",
            "level": 49,
            "ilvl": 54,
            "details": [
              "60–112 damage · 35.8 dps",
              "2.4 speed",
              "+11 Stamina",
              "+3 Spirit"
            ],
            "fits": [
              "Paladin · Protection/Retribution",
              "Shaman · Enhancement",
              "Warrior · Fury/Protection"
            ],
            "source": "https://wowdb.dev/item/10838"
          },
          {
            "id": 10842,
            "name": "Windscale Sarong",
            "quality": "rare",
            "type": "Legs · Leather",
            "level": 49,
            "ilvl": 54,
            "details": [
              "136 Armor",
              "+10 Stamina",
              "+20 Spirit",
              "+8 Spell Power"
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/10842"
          },
          {
            "id": 10844,
            "name": "Spire of Hakkar",
            "quality": "rare",
            "type": "Two-hand Staff",
            "level": 49,
            "ilvl": 54,
            "details": [
              "94–142 damage · 34.7 dps",
              "3.4 speed",
              "+16 Stamina",
              "+16 Spirit",
              "+62 Spell Power",
              "Equip: Increases damage and healing done by magical spells and effects by up to 18."
            ],
            "fits": [
              "Druid · Balance/Restoration",
              "Mage · Arcane/Fire/Frost",
              "Priest · Discipline/Holy/Shadow",
              "Warlock · Affliction/Demonology/Destruction"
            ],
            "source": "https://wowdb.dev/item/10844"
          },
          {
            "id": 12462,
            "name": "Embrace of the Wind Serpent",
            "quality": "epic",
            "type": "Chest · Cloth",
            "level": 50,
            "ilvl": 55,
            "details": [
              "86 Armor",
              "+10 Intellect",
              "+30 Spirit",
              "+33 Healing",
              "+11 Spell Damage",
              "+10 Nature Resistance"
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/12462"
          }
        ]
      }
    ]
  },
  "blackrock-depths-prison": {
    "sources": [
      {
        "label": "WoW Forever build 1.60.1 current item records",
        "url": "https://github.com/wowsims/forever/tree/master/assets/database"
      },
      {
        "label": "AtlasLoot Forever boss tables",
        "url": "https://www.curseforge.com/wow/addons/atlasloot-forever"
      },
      {
        "label": "Live Forever tooltips",
        "url": "https://wowdb.dev/"
      },
      {
        "label": "NorgannonDB community boss catalog",
        "url": "https://github.com/zmarotrix/NorgannonDB"
      }
    ],
    "note": "Prison route scope: High Interrogator Gerstahn only. The Prison Cell Key is intentionally excluded because it is not gear.",
    "bosses": [
      {
        "name": "High Interrogator Gerstahn",
        "room": "interrogation",
        "items": [
          {
            "id": 11624,
            "name": "Kentic Amice",
            "quality": "rare",
            "type": "Shoulder · Cloth",
            "level": 47,
            "ilvl": 52,
            "details": [
              "56 Armor",
              "+6 Stamina",
              "+13 Intellect",
              "+6 Spirit",
              "+14 Spell Power",
              "Equip: Increases damage and healing done by magical spells and effects by up to 14."
            ],
            "fits": [
              "Priest · Discipline/Holy",
              "Druid · Restoration",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/11624"
          },
          {
            "id": 11625,
            "name": "Enthralled Sphere",
            "quality": "rare",
            "type": "Held in off hand",
            "level": 48,
            "ilvl": 53,
            "details": [
              "+9 Intellect",
              "+3 Spirit",
              "+6 Spell Power"
            ],
            "fits": [
              "Druid · Restoration",
              "Paladin · Holy",
              "Priest · Discipline/Holy",
              "Shaman · Restoration"
            ],
            "source": "https://wowdb.dev/item/11625"
          },
          {
            "id": 11626,
            "name": "Blackveil Cape",
            "quality": "rare",
            "type": "Back",
            "level": 48,
            "ilvl": 53,
            "details": [
              "38 Armor",
              "+6 Strength",
              "+14 Agility",
              "+4 Spirit"
            ],
            "fits": [
              "Hunter · Beast Mastery/Marksmanship/Survival",
              "Paladin · Retribution",
              "Rogue · Assassination/Combat/Subtlety",
              "Warrior · Arms/Fury"
            ],
            "source": "https://wowdb.dev/item/11626"
          },
          {
            "id": 22240,
            "name": "Greaves of Withering Despair",
            "quality": "rare",
            "type": "Feet · Mail",
            "level": 48,
            "ilvl": 53,
            "details": [
              "218 Armor",
              "+10 Stamina",
              "+10 Intellect",
              "+11 Spell Power",
              "Equip: Increases damage and healing done by magical spells and effects by up to 11. | Equip: Improves your chance to hit with spells by 1%."
            ],
            "fits": [
              "Paladin · Holy",
              "Shaman · Elemental/Restoration"
            ],
            "source": "https://wowdb.dev/item/22240"
          }
        ]
      }
    ]
  }
});
