// Tile placement and floor transforms adapted from Forever Dungeon Routes (MIT).
// https://github.com/Checkov23/ForeverDungeonRoutes • License: assets/routes-license.txt
// Game maps and geometry © Blizzard Entertainment. Client build 1.60.1.71037 via https://wago.tools/
// Underbelly is an overhead rendering of Dalaran's building geometry (WMO 7116370).
// project = [a,b,c,d,e,f] maps east = -worldY and south = -worldX into atlas coordinates:
// x = a * east + b * south + c; y = d * east + e * south + f.
globalThis.atlasFloorArt = {
  18: [
    {"floorId":1029991,"src":"assets/floors/1029991.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.0014718918075,6.427005435e-07,1.1456857605,-4.97891648e-06,0.00152099438,2.96022814],"basis":"Blizzard minimap"}
  ],
  20: [
    {"floorId":291,"src":"assets/floors/291.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00268211565283,0.0,-0.636626971355,0.0,0.00268211565283,0.0947591460144],"basis":"Blizzard dungeon map"},
    {"floorId":292,"src":"assets/floors/292.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00300444658094,0.0,-1.55438048312,0.0,0.00300444658094,0.196280495133],"basis":"Blizzard dungeon map"}
  ],
  25: [
    {"floorId":225,"src":"assets/floors/225.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00396667988893,0.0,0.752955176517,0.0,0.00396667988893,0.875168583895],"basis":"Blizzard dungeon map"}
  ],
  27: [
    {"floorId":221,"src":"assets/floors/221.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.0016964103956,0.0,0.853158716157,0.0,0.0016964103956,-0.148724299383],"basis":"Blizzard dungeon map"},
    {"floorId":222,"src":"assets/floors/222.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.0016964103956,0.0,0.513876637036,0.0,0.0016964103956,-0.572826898283],"basis":"Blizzard dungeon map"},
    {"floorId":223,"src":"assets/floors/223.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00527741617704,0.0,0.015462829399,0.0,0.00527741617704,-3.629120782465],"basis":"Blizzard dungeon map"}
  ],
  28: [
    {"floorId":1029981,"src":"assets/floors/1029981.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.0014593359885,-1.84642368e-06,-2.264703795,-2.64899601e-06,0.00149192955,-5.30370627],"basis":"Blizzard minimap"}
  ],
  31: [
    {"floorId":1029592,"src":"assets/floors/1029592.webp","bounds":[0.2844311,0.1377246,0.8937126,0.6758982],"project":[0.0009535624515,0.002339637405,1.71442908,-0.00209506188,0.00131670934,0.135627296],"basis":"Overhead relief from Blizzard game geometry"},
    {"floorId":1029591,"src":"assets/floors/1029591.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.0014038000845,-0.0006414654735,1.058559003,0.000681062073,0.00139861059,1.10301953],"basis":"Blizzard minimap"}
  ],
  34: [
    {"floorId":226,"src":"assets/floors/226.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00194888718542,0.0,0.958657606507,0.0,0.00194889984604,-0.35253649315],"basis":"Blizzard dungeon map"},
    {"floorId":227,"src":"assets/floors/227.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00194888718542,0.0,1.34843504359,0.0,0.00194889984604,-0.39151449007],"basis":"Blizzard dungeon map"},
    {"floorId":228,"src":"assets/floors/228.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00172479216254,0.0,1.27962330539,0.0,0.00172479216254,-0.668443202594],"basis":"Blizzard dungeon map"},
    {"floorId":229,"src":"assets/floors/229.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00172479216254,0.0,1.62590982787,0.0,0.00172479216254,-0.616699437718],"basis":"Blizzard dungeon map"}
  ],
  38: [
    {"floorId":1029701,"src":"assets/floors/1029701.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.000887533992,5.16048864e-05,2.55955884,6.22158621e-05,0.000778133752,-9.65997596],"basis":"Blizzard minimap"},
    {"floorId":1029702,"src":"assets/floors/1029702.webp","bounds":[0.4169162,0.1010479,0.6773952,0.758982],"project":[0.00218257614,-0.00278017599,44.19531075,0.00271341026,0.00219185131,-21.9499762],"basis":"Blizzard minimap"}
  ],
  40: [
    {"floorId":305,"src":"assets/floors/305.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00213280250249,0.0,3.71958623631,0.0,0.00213278733977,2.73271909058],"basis":"Blizzard dungeon map"}
  ],
  43: [
    {"floorId":1030391,"src":"assets/floors/1030391.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.000853871724,2.49600132e-05,-3.05639082,-3.41339902e-06,0.00082965958,-5.48547463],"basis":"Blizzard minimap"}
  ],
  46: [
    {"floorId":230,"src":"assets/floors/230.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00167847191916,0.0,1.08281580449,0.0,0.00167847191916,0.342928597805],"basis":"Blizzard dungeon map"},
    {"floorId":231,"src":"assets/floors/231.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00304525245143,0.0,1.66002801632,0.0,0.00304525245143,0.824075765881],"basis":"Blizzard dungeon map"}
  ],
  48: [
    {"floorId":219,"src":"assets/floors/219.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00108433996226,0.0,1.76205243868,0.0,0.00108352927154,2.22348874755],"basis":"Blizzard dungeon map"}
  ],
  51: [
    {"floorId":1029941,"src":"assets/floors/1029941.webp","bounds":[0.1459581,0.0,1.032934,0.9109281],"project":[0.0001773598185,0.00488588985,-41.93596905,-0.00464631506,4.8026539e-05,-13.5055459],"basis":"Blizzard minimap"},
    {"floorId":1029942,"src":"assets/floors/1029942.webp","bounds":[0.1384731,0.2282934,1.01497,0.6332335],"project":[0.0001773598185,0.00488588985,-41.93596905,-0.00464631506,4.8026539e-05,-13.5055459],"basis":"Blizzard minimap"}
  ],
  54: [
    {"floorId":220,"src":"assets/floors/220.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00215818022244,0.0,0.955555875286,0.0,0.00215819574835,-0.550706809108],"basis":"Blizzard dungeon map"}
  ],
  56: [
    {"floorId":242,"src":"assets/floors/242.webp","bounds":[0.3038922,0.5583832,0.6751497,0.4416168],"project":[0.00106605262036,0.0,0.556841925717,0.0,0.00106605262036,1.26506332353],"basis":"Blizzard dungeon map"}
  ],
  58: [
    {"floorId":1029741,"src":"assets/floors/1029741.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.00170099142,8.550052245e-05,6.997837215,-0.000124338584,0.00141047753,4.96943954],"basis":"Blizzard minimap"},
    {"floorId":1029742,"src":"assets/floors/1029742.webp","bounds":[0.1871257,0.1616766,1.068862,0.6459581],"project":[0.00326888661,3.730512015e-05,12.25961076,-1.20675355e-05,0.00320352038,12.1648015],"basis":"Blizzard minimap"},
    {"floorId":1029743,"src":"assets/floors/1029743.webp","bounds":[0.1100299,0.1639222,0.6085329,0.7776946],"project":[2.079279345e-05,0.001792258095,6.74417094,-0.00175491323,-5.08652038e-05,-4.96786355],"basis":"Blizzard minimap"},
    {"floorId":1029744,"src":"assets/floors/1029744.webp","bounds":[0.489521,0.1257485,0.7357784,0.7829341],"project":[6.871689435e-05,0.002026470225,8.309111415,-0.00217396815,4.63281087e-05,-5.7510506],"basis":"Blizzard minimap"},
    {"floorId":1029745,"src":"assets/floors/1029745.webp","bounds":[0.491018,0.1938623,0.5471557,0.8061377],"project":[0.000225454767,0.002359203765,9.709659675,-0.00241486827,0.000131901776,-6.30895797],"basis":"Blizzard minimap"},
    {"floorId":1029746,"src":"assets/floors/1029746.webp","bounds":[0.4790419,0.1654192,0.6983533,0.6025449],"project":[-0.00304795965,-0.000729188088,-10.77657753,0.000711023836,-0.00324089969,-8.58567472],"basis":"Blizzard minimap"}
  ],
  60: [
    {"floorId":1030011,"src":"assets/floors/1030011.webp","bounds":[0.0,0.0,1.5,1.0],"project":[0.001164724029,-3.96089031e-05,-0.5245181415,-4.68149464e-05,0.00114599326,-6.03173268],"basis":"Blizzard minimap"}
  ]
};
