// Each numbered call belongs to a route location. Recorded NPCs keep their independent world positions.
globalThis.atlasRoomMap = (() => {
  const colors = {pull:'#ffcb80', skip:'#c7d3d6', boss:'#ff9995', move:'#a4e3d2'};
  const symbols = {pull:'●', skip:'×', boss:'◆', move:'➜'};
  const labels = {pull:'Pull', skip:'Skip', boss:'Boss', move:'Move'};
  const projectedFloors = new Map();

  function pathThrough(floor,room) {
    if (room.walk) return room.walk;
    const [from,to] = room.span;
    const points = floor.paths[room.path??0].points.slice(Math.min(from,to),Math.max(from,to)+1);
    return from>to ? points.reverse() : points;
  }

  function crop(walk,calls) {
    const points = walk.concat(calls.filter(c=>c.at).map(c=>c.at));
    const xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
    const left=Math.min(...xs), top=Math.min(...ys);
    const width=Math.max(...xs)-left, height=Math.max(...ys)-top;
    const pad=Math.max(.018,Math.max(width,height)*.09);
    return [left-pad,top-pad,width+2*pad,height+2*pad];
  }

  function nearbyNpcs(sheet,room,art,bounds) {
    const snapshot=recordedDungeons[sheet.atlasId];
    if (!snapshot || !art?.project || room.spawns===false) return [];
    // On vertically overlapping maps, display NPCs only where the room specifies an elevation range.
    if ([20,27,34,46,54].includes(sheet.atlasId) && !room.z) return [];
    const key=sheet.atlasId+'/'+room.floor;
    if (!projectedFloors.has(key)) {
      const [a,b,c,d,k,f]=art.project;
      projectedFloors.set(key,snapshot.points.map(([name,east,south,z])=>({
        name:snapshot.names[name], x:a*east+b*south+c, y:d*east+k*south+f, z
      })));
    }
    const [left,top,width,height]=bounds;
    return projectedFloors.get(key).filter(npc=>npc.x>=left && npc.x<=left+width && npc.y>=top && npc.y<=top+height &&
      (!room.z || (npc.z>=room.z[0] && npc.z<=room.z[1])));
  }

  function shape(type,color) {
    if (type==='boss') return '<path d="M0,-13.5 13.5,0 0,13.5 -13.5,0Z" fill="'+color+'"/>';
    if (type==='skip') return '<rect x="-9" y="-9" width="18" height="18" rx="2" fill="'+color+'"/>';
    return '<circle r="10.8" fill="'+color+'"/>';
  }

  function atlasRoomMap(sheet,room,print,{viewport,coord,line,travelArrows,bestBadge,escape}) {
    const floor=atlasMaps[sheet.atlasId][room.floor], art=atlasFloorArt[sheet.atlasId]?.[room.floor];
    const walk=pathThrough(floor,room);
    const groups=room.calls.map((call,i)=>({...call,key:String(i+1),actionLabel:labels[call.type],members:[]}));
    const bounds=crop(walk,groups), {point,scale}=viewport({bounds});
    const screenWalk=walk.map(point);
    let terrain='';
    if (art?.src) {
      const [left,top,w,h]=art.bounds, [x,y]=point([left,top]);
      terrain='<image class="tile-floor" href="'+escape(art.src)+'" x="'+x+'" y="'+y+'" width="'+w*scale+'" height="'+h*scale+'" preserveAspectRatio="none"/>';
    } else {
      terrain=floor.rooms.map(r=>'<polygon class="sketch-room" points="'+r.points.map(p=>coord(point(p))).join(' ')+'"/>').join('')+
        floor.paths.map(p=>line(p.points,point,'sketch-corridor')).join('');
    }
    const attrs=caption=>print?'':' role="button" tabindex="0" aria-label="'+escape(caption)+'" data-caption="'+escape(caption)+'"';
    const npcs=nearbyNpcs(sheet,room,art,bounds);
    const unit=art?.project ? Math.hypot(art.project[0],art.project[3]) : 0;
    const dots=npcs.map(npc=>{
      const [x,y]=point([npc.x,npc.y]);
      // A call can explicitly name a creature. Match only that name in the immediate pull area.
      let match=-1, distance=16*unit;
      groups.forEach((call,index)=>{
        if (!call.at || !call.mobs?.includes(npc.name)) return;
        const delta=Math.hypot(npc.x-call.at[0],npc.y-call.at[1]);
        if (delta<distance) {distance=delta;match=index;}
      });
      const caption=npc.name+' · recorded position'+(match<0?'':' · '+labels[groups[match].type]+' '+groups[match].key);
      const stroke=match<0?'#e0e8e9':colors[groups[match].type];
      return '<g class="spawn npc-dot" transform="translate('+x+' '+y+')" data-group="'+match+'"'+attrs(caption)+'><title>'+escape(caption)+'</title><circle r="6" fill="transparent"/><circle r="3.4" fill="#1b2e37" stroke="'+stroke+'" stroke-width="1.6"/><circle class="target-ring" r="6"/></g>';
    }).join('');
    const occupied=groups.filter(c=>c.at).map(c=>[...point(c.at),6]);
    const markers=groups.map((call,i)=>{
      if (!call.at) return '';
      const anchor=point(call.at), pos=bestBadge(anchor,occupied), color=colors[call.type];
      occupied.push([...pos,14]);
      const caption=labels[call.type]+' '+call.key+' · '+call.title;
      return '<g class="spawn tactical-pin" data-group="'+i+'"'+attrs(caption)+'><title>'+escape(caption)+'</title>'+
        '<path d="M'+coord(anchor)+' L'+coord(pos)+'" fill="none" stroke="#172c31" stroke-width="4"/><path d="M'+coord(anchor)+' L'+coord(pos)+'" fill="none" stroke="'+color+'" stroke-width="1.8"/>'+
        '<circle cx="'+anchor[0]+'" cy="'+anchor[1]+'" r="2.7" fill="'+color+'"/><g transform="translate('+coord(pos)+')" stroke="#172c31" stroke-width="1.7">'+shape(call.type,color)+
        '<text class="key-text" stroke="none" y=".5">'+call.key+'</text><circle class="target-ring" r="14"/></g></g>';
    }).join('');
    const north=art?.project ? Math.atan2(-art.project[1],art.project[4])*180/Math.PI : 0;
    const compass='<g transform="translate(625,29)" aria-hidden="true"><circle r="17" fill="#152932" opacity=".82"/><path d="M0,-12 -4,4 0,1 4,4Z" fill="#d0ded8" transform="rotate('+north+')"/><text class="north-text" text-anchor="middle" y="30">N</text></g>';
    const svg='<svg viewBox="0 0 650 390" role="'+(print?'img':'group')+'" aria-label="'+escape(room.name)+' top-down pull route">'+terrain+
      line(walk,point,'route-halo')+line(walk,point,'travel')+travelArrows(screenWalk)+
      '<circle cx="'+screenWalk[0][0]+'" cy="'+screenWalk[0][1]+'" r="5.2" fill="#19372e" stroke="#bdeccf" stroke-width="2"/>'+dots+markers+compass+'</svg>';
    const kinds=[...new Set(groups.filter(c=>c.at).map(c=>c.type))];
    const legend='<span><i class="walk-symbol">➜</i>Walk</span>'+kinds.filter(k=>k!=='move').map(k=>'<span><i class="'+k+'-symbol">'+symbols[k]+'</i>'+labels[k]+'</span>').join('')+
      (kinds.includes('move')?'<span><i class="walk-symbol">●</i>Position</span>':'')+(npcs.length?'<span>○ Recorded NPC</span>':'');
    const hint=(art?.src?'':'Schematic floor plan. ')+'Numbers mark pull, skip and movement locations.'+(npcs.length?' Select a hollow dot to identify a recorded NPC.':' Pack positions are approximate.');
    return {groups,svg,legend,hint};
  }
  atlasRoomMap.pathThrough=pathThrough;
  return atlasRoomMap;
})();
