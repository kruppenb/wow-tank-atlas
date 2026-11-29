// Run with "node scripts/check-atlas.cjs" before publishing edited routes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const docs = path.join(__dirname,'..','docs');
for (const name of ['atlas-early','atlas-classic','atlas-mid','atlas-late','atlas-maps',
  'atlas-floor-art','hall-plans','rooms-classic','rooms-forever','assets/recorded-npcs']) {
  require(path.join(docs,name+'.js'));
}
const sheets=[...earlySheets,...classicSheets,...midSheets,...lateSheets];
const point=p=>Array.isArray(p) && p.length===2 && p.every(Number.isFinite);
let totalRooms=0;
assert.equal(sheets.length,17);
for (const sheet of sheets) {
  const hall=sheet.level===16;
  const rooms=hall?hallPlans:roomRoutes[sheet.level];
  const ids=rooms.map(room=>room.id);
  assert.equal(new Set(ids).size,ids.length,sheet.name+' duplicate room ID');
  assert(ids.every(id=>/^[a-z0-9-]+$/.test(id)),sheet.name+' bookmark');
  totalRooms+=rooms.length;
  if (hall) {
    assert.deepEqual(sheet.stops.flatMap(stop=>stop.rooms),ids);
    assert(sheet.bosses.every(boss=>ids.includes(boss.room)));
    continue;
  }
  const stages=rooms.map(r=>r.stage);
  assert.deepEqual([...new Set(stages)],sheet.stops.map((s,i)=>i+1),sheet.name+' stage coverage');
  assert.deepEqual(stages,[...stages].sort((a,b)=>a-b),sheet.name+' stage order');
  assert.deepEqual(rooms.flatMap(r=>r.bosses??[]).sort((a,b)=>a-b),sheet.bosses.map((_,i)=>i),sheet.name+' boss links');
  assert(rooms.some(r=>!r.detour),sheet.name+' main route');
  for (const room of rooms) {
    const label=sheet.name+' / '+room.name;
    const floor=atlasMaps[sheet.level][room.floor];
    assert(floor && room.goal && room.calls?.length,label);
    assert(room.calls.every(c=>['pull','skip','move','boss'].includes(c.type) && c.title && c.text && (!c.at || point(c.at))),label+' calls');
    assert(room.calls.some(c=>c.at),label+' needs a mapped decision');
    for (const index of [...(room.alsoBosses??[]),...(room.optionalBosses??[])]) assert(sheet.bosses[index],label+' encounter reference');
    if (room.walk) assert(room.walk.length>=2 && room.walk.every(point),label+' walk');
    else {
      const points=floor.paths[room.path??0]?.points;
      assert(room.span?.length===2 && room.span.every(n=>Number.isInteger(n) && points?.[n]),label+' mapped path');
    }
    if (room.z) assert(point(room.z) && room.z[0]<=room.z[1],label+' elevation');
  }
  for (const art of atlasFloorArt[sheet.level]) {
    assert(art.project.length===6 && art.project.every(Number.isFinite),'Floor transform '+art.floorId);
    assert(art.src && fs.existsSync(path.join(docs,art.src)),'Missing floor '+art.floorId);
  }
}
console.log(sheets.length+' dungeons, '+totalRooms+' room pages. Stage links, boss links, map geometry and floor assets passed.');
