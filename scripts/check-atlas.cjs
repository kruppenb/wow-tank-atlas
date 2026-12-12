// Run with "node scripts/check-atlas.cjs" before publishing edited routes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const docs = path.join(__dirname,'..','docs');
for (const name of ['atlas-early','atlas-classic','atlas-mid','atlas-late','atlas-maps',
  'atlas-floor-art','hall-plans','rooms-classic','rooms-forever','assets/recorded-npcs',
  'loot-classic','loot-forever','loot-icons']) {
  require(path.join(docs,name+'.js'));
}
const sheets=[...earlySheets,...classicSheets,...midSheets,...lateSheets];
const point=p=>Array.isArray(p) && p.length===2 && p.every(Number.isFinite);
let totalRooms=0, totalLootItems=0;
assert.equal(sheets.length,17);
assert.deepEqual(Object.keys(atlasLoot).sort(),sheets.map(sheet=>sheet.slug).sort(),'one loot record per dungeon');
for (const sheet of sheets) {
  const hall=sheet.atlasId===16;
  const rooms=hall?hallPlans:roomRoutes[sheet.atlasId];
  const ids=rooms.map(room=>room.id);
  const loot=atlasLoot[sheet.slug];
  assert(loot && Array.isArray(loot.sources) && loot.sources.length,sheet.name+' loot sources');
  assert(loot.sources.every(source=>source.label?.trim() && /^https?:\/\//.test(source.url)),sheet.name+' loot source links');
  assert(Array.isArray(loot.bosses) && loot.bosses.length,sheet.name+' loot bosses');
  for (const boss of loot.bosses) {
    const label=sheet.name+' loot / '+boss.name;
    assert(boss.name?.trim(),sheet.name+' loot boss name');
    if (boss.room!==undefined) assert(ids.includes(boss.room),label+' room ID');
    assert(Array.isArray(boss.items),label+' items');
    totalLootItems+=boss.items.length;
    assert.equal(new Set(boss.items.map(item=>item.id)).size,boss.items.length,label+' duplicate item ID');
    for (const item of boss.items) {
      const itemLabel=label+' / '+item.name;
      assert(Number.isInteger(item.id) && item.id>0,itemLabel+' item ID');
      assert(item.name?.trim() && item.type?.trim(),itemLabel+' identity');
      assert(['rare','uncommon','epic','common'].includes(item.quality),itemLabel+' quality');
      assert(Array.isArray(item.details) && item.details.length && item.details.every(detail=>typeof detail==='string' && detail.trim().length>=4),itemLabel+' details');
      assert(Array.isArray(item.fits) && item.fits.length && item.fits.every(fit=>typeof fit==='string' && /^[^·]+ · [^·]+$/.test(fit.trim())),itemLabel+' class/spec fits');
      if (item.source!==undefined) assert(/^https?:\/\//.test(item.source),itemLabel+' source link');
      const iconIndex=atlasLootIcons.items[item.id];
      if (iconIndex!==undefined) assert(Number.isInteger(iconIndex) && iconIndex>=0,itemLabel+' icon index');
    }
  }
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
    const floor=atlasMaps[sheet.atlasId][room.floor];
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
  for (const art of atlasFloorArt[sheet.atlasId]) {
    assert(art.project.length===6 && art.project.every(Number.isFinite),'Floor transform '+art.floorId);
    assert(art.src && fs.existsSync(path.join(docs,art.src)),'Missing floor '+art.floorId);
  }
}
assert(fs.existsSync(path.join(docs,'assets','loot-icons.webp')),'Missing loot icon sprite');
assert(Number.isInteger(atlasLootIcons.size) && atlasLootIcons.size>0 && Number.isInteger(atlasLootIcons.columns) && atlasLootIcons.columns>0,'Loot icon sprite dimensions');
console.log(sheets.length+' dungeons, '+totalRooms+' room pages and '+totalLootItems+' notable drops. Route, map, loot and asset checks passed.');
