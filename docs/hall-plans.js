// Map points are east/south world units. IDs are local suffixes of recorded spawn IDs.
// A step describes a stretch of the route. Only hallMobs.link denotes a recorded assist link.
globalThis.hallPlans = [
  {
    id: 'entrance', name: 'Entrance hall', time: 97, bounds: [-38, 17, 75, 99],
    goal: 'Enter from the south. Make space along the west side of the square opening.',
    walk: [[0,107],[0,63],[-13,54],[-14,35],[-7,25],[0,19]],
    steps: [
      {type:'pull', title:'Tag the first Apparition', ids:[29], text:'Bring it down the entrance aisle. Let the healer cross the threshold before you advance.'},
      {type:'pull', title:'Clear the west lip', ids:[44], text:'Take the Soul beside your path. Continue around the west edge to the north doorway.'},
      {type:'skip', title:'East-side Soul', ids:[42], text:'Leave it across the opening if it stays there. Pick it up if it wanders into the group.'}
    ]
  },
  {
    id:'junction', name:'Three-way junction', time:180, bounds:[-87,-10,166,42],
    goal:'Clear the landing and turn west into the lower gallery.',
    walk:[[0,28],[0,15],[-9,10],[-41,10],[-65,10]],
    steps:[
      {type:'pull', title:'Clear the landing ghosts', ids:[27,28,43], text:'Tag from the southern doorway and let the ghosts come to you. Keep the group together through the west passage.'},
      {type:'way', title:'Take the left passage', text:'Pass the center exit and the east passage. The west turn leads to the friendly Ghostly Attendant’s gallery.'}
    ]
  },
  {
    id:'west-gallery', name:'West gallery', time:213, bounds:[-100,-103,73,128],
    goal:'Use the first stairs on your right for Faldrim. The Attendant is farther up the gallery if you want the quest.',
    walk:[[-47,10],[-72,10],[-72,-26],[-48,-27],[-32,-27]],
    branch:[[-72,-26],[-72,-52],[-73,-74]], objects:[138],
    steps:[
      {type:'pull', title:'Clear the first bend', ids:[30,45], text:'Pull the Apparition and Soul at the west corner back into the passage you came from.'},
      {type:'pull', title:'Clear the stair landing', ids:[33,51], text:'Take the Apparition at the stairs and the nearby Soul if it drifts close. Turn east up the stairs into the tomb.'},
      {type:'skip', title:'Upper gallery ghosts', ids:[38,41,50,55], text:'For the quick route, leave these beyond the turn. For An Ancient Grudge, clear to the Attendant in small pulls, then return to the stairs.'}
    ]
  },
  {
    id:'west-tombs', name:'West burial wing', time:213, bounds:[-215,-105,161,117], detour:true,
    goal:'The west gallery opens onto a second burial hall. This entire wing is a dead end.',
    walk:[[-72,8],[-72,-24],[-57,-27]],
    features:[{at:[-143,-55],text:'Burial alcoves'},{at:[-97,-49],text:'Side door',small:true}],
    steps:[
      {type:'skip', title:'Leave the burial alcoves', ids:[], text:'The snapshot records no hostiles in the wing itself. There is no through-route to Magmatus.'},
      {type:'way', title:'Return to the gallery', text:'If you walked in, retrace through the east doorway. Use the gallery stairs toward the central tomb.'}
    ]
  },
  {
    id:'anvilmars-rest', name:'Anvilmar’s Rest', time:291, bounds:[-57,-107,116,101],
    goal:'Clear the south side of the central tomb. Catch Faldrim on his lap and take the southeast stairs out.',
    walk:[[-54,-27],[-36,-27],[-24,-23],[-2,-23],[23,-24],[37,-27],[56,-27]],
    hold:[-32,-27], features:[{at:[0,-50],text:'Central tomb',small:true}],
    steps:[
      {type:'pull', title:'Clear your side of the tomb', ids:[46,32,48,31,47,34], text:'Pull the southwest ghosts to the doorway first. Work across the south aisle one pack at a time. Take the Apparition nearest the exit if it roams toward you.'},
      {type:'boss', title:'Intercept Faldrim', ids:[23], text:'Wait for him to round the tomb. Tag him from cleared ground, bring him back to the tank marker and interrupt Mind Blast.'},
      {type:'skip', title:'Ghosts beyond the safe lane', ids:[35,36,37,39,40,49,52,53,54], text:'Leave the north side and outer ghosts if they stay clear. Take extras here for The Restless Dead before leaving by the east stairs.'}
    ]
  },
  {
    id:'east-gallery', name:'East gallery', time:470, bounds:[40,-99,70,100],
    goal:'Come down the southeast stairs, turn north, then turn east through the middle doorway.',
    walk:[[40,-27],[65,-27],[72,-34],[72,-54],[86,-55],[106,-55]],
    steps:[
      {type:'pull', title:'Catch the first hounds', ids:[56,113,114,115], text:'Tag the Looter’s group from the stairs. Slow the Looter if it runs along the gallery.'},
      {type:'pull', title:'Clear the middle doorway', ids:[57,58,116,117], text:'Bring the next Looters and Runts south into cleared space. Take the broad east opening into the burial hall.'},
      {type:'skip', title:'North-end hounds and Looter', ids:[59,118,119], text:'Leave them past the turn if the Runts stay out of range. Keep pets and ranged players near the middle doorway.'}
    ]
  },
  {
    id:'east-tombs', name:'East burial hall', time:655, bounds:[92,-108,115,108],
    goal:'Follow the center aisle east past the burial alcoves. Turn north through the opening to the cavern.',
    walk:[[94,-55],[116,-55],[143,-55],[162,-55],[165,-77],[165,-101]],
    objects:[135],
    steps:[
      {type:'pull', title:'Take the aisle pack', ids:[62,63,120], text:'Pull the two Looters and nearby Runt from the doorway. Keep fleeing dwarves out of the southern alcoves.'},
      {type:'pull', title:'Catch the caster on its own pass', ids:[69,98], text:'Pull the roaming Summoner around the doorway when it separates. Interrupt its summon. Take the center Looter before advancing.'},
      {type:'pull', title:'Secure the north turn', ids:[66,67,68,89,122], text:'Thin the north-side groups separately. Take the Engineer at the exit and step out of its bombs. Keep the party clear of the powder.'},
      {type:'skip', title:'South alcoves and far-east hounds', ids:[60,61,121,123,124,126], text:'Stay in the center aisle and turn north. Pick up any Runt that wanders into that lane.'}
    ]
  },
  {
    id:'ingress', name:'Dark Iron Ingress', time:845, bounds:[121,-219,121,121],
    goal:'Make a fighting pocket between the cavern mouth and Magmatus. Leave the outer rim alone where the group has clearance.',
    walk:[[165,-101],[161,-120],[163,-138],[176,-151],[186,-157],[169,-155],[147,-157],[125,-161]],
    hold:[169,-149],
    steps:[
      {type:'pull', title:'Separate the entrance and patrols', ids:[76,100,101,102], text:'Take the entrance pair first. Watch the two recorded Summoner patrols. Catch the one crossing your approach alone and clear the other before it reaches your exit.'},
      {type:'pull', title:'Clear a pocket for the boss', ids:[83,93,94,128,129], text:'Work the inner Looters, hounds and Engineers one pack at a time. Keep a clear line back to the cavern mouth.'},
      {type:'boss', title:'Magmatus and his Summoner', ids:[25,104], text:'These two are linked. DPS kills the Summoner. Drag Magmatus back into the pocket so Fire Nova misses ranged players.'},
      {type:'skip', title:'Outer cavern packs', ids:[95,96,97,103,130,131,132], text:'Leave the Engineers and hounds around the outer wall and the far Summoner if they remain clear. Take the western tunnel out.'}
    ]
  },
  {
    id:'tunnel', name:'Tunnel to the throne hall', time:1150, bounds:[28,-197,117,86],
    goal:'Climb west from the cavern. Use the tunnel bend to draw casters back to the group.',
    walk:[[143,-160],[110,-162],[88,-155],[72,-148],[54,-147],[39,-146],[30,-146]],
    objects:[134,136],
    steps:[
      {type:'pull', title:'Pull the tunnel-mouth dwarves', ids:[81,82,92], text:'Bring the Looters and Engineer back to the cleared cavern. Move when the Engineer throws.'},
      {type:'pull', title:'Catch the linked patrol', ids:[75,99,78,91], text:'The patrolling Summoner and one Looter assist each other. Wait for separation from the nearby Looter and Engineer before tagging the pair.'},
      {type:'pull', title:'Clear the powder pack at the top', ids:[72,74,77,90], text:'Keep everyone back. Trigger the powder from range if your group can do so safely, then finish the surviving dwarves. The throne hall opens to your west.'}
    ]
  },
  {
    id:'throne-hall', name:'Five-throne hall', time:1150, bounds:[-53,-198,111,104],
    goal:'Secure the east side, catch Plunder away from the other packs, then go north to the bridge.',
    walk:[[48,-145],[34,-145],[34,-157],[29,-170],[8,-177],[0,-185],[0,-195]],
    hold:[34,-166],objects:[133],
    steps:[
      {type:'pull', title:'Open the northeast lane', ids:[79,80,125,127], text:'Pull the hounds and nearby Looters back toward the tunnel in small groups. Give the party room to put its back to the east wall.'},
      {type:'pull', title:'Watch the roaming golem', ids:[106], text:'Take it separately if it patrols into your lane. Hold Plunder’s pull until you see where both patrols are.'},
      {type:'boss', title:'Catch Plunder on the near side', ids:[24], text:'Bring him to the cleared east wall. Keep the wall behind you for Knock Away. Leave through the north doorway.'},
      {type:'skip', title:'West thrones and south door', ids:[64,65,70,71,73,88], text:'Leave the far Looters and the southern Engineer group if everyone can stay in your cleared corner. The south door is the return shortcut.'}
    ]
  },
  {
    id:'bridge', name:'Chasm bridge', time:1240, bounds:[-35,-263,70,83],
    goal:'Cross in two pulls. Fight on solid floor with the healer behind you.',
    walk:[[0,-184],[0,-202],[0,-222],[0,-243],[0,-259]],
    hold:[0,-188],
    steps:[
      {type:'pull', title:'Bring back the near golem', ids:[107], text:'Tag it from the south landing and step back onto the throne-hall floor.'},
      {type:'pull', title:'Take the far pair', ids:[108,109], text:'Two more golems stand together at the far end in the snapshot. Draw them toward the cleared approach and focus one, then the other.'},
      {type:'way', title:'Cross together', text:'There is no side route around these guards. Stop before the carpeted northern passage.'}
    ]
  },
  {
    id:'guard-passage', name:'Final guard passage', time:1310, bounds:[-30,-325,60,75],
    goal:'Clear the three guards in the carpeted hall before entering Durgen’s round room.',
    walk:[[0,-253],[0,-275],[0,-296],[0,-314],[0,-323]],hold:[0,-278],
    steps:[
      {type:'pull', title:'Summoner, Looter and golem', ids:[105,84,110], text:'Bring the trio back down the passage. Control or interrupt the Summoner, stop the Looter from running and keep the golem on you.'},
      {type:'way', title:'Regroup at the far doorway', text:'Let the healer drink here. Leave the golems beside Durgen for the boss pull.'}
    ]
  },
  {
    id:'reliquary', name:'Reliquary of Kings', time:1355, bounds:[-55,-407,112,99],
    goal:'Clear the entire rim before engaging Durgen. His fear can send a player across the room.',
    walk:[[0,-312],[0,-326],[-17,-334],[-28,-345],[-28,-363],[-19,-376],[-6,-381],[12,-377],[23,-368],[16,-353]],
    steps:[
      {type:'pull', title:'Sweep the outer Looters', ids:[85,86,87], text:'From the doorway, tag the near-left Looter. Work clockwise around the rim, pulling each remaining Looter to cleared ground while Durgen patrols the center.'},
      {type:'boss', title:'Durgen and both bodyguards', ids:[26,111,112], text:'All three are linked. Pick up both golems and focus Durgen. Save a defensive for the fear or heavy melee.'},
      {type:'way', title:'Vaults after the kill', text:'The small vaults around the room are quest stops. Collect the Treaty and heirlooms if needed before taking the shortcut out.'}
    ]
  }
];
