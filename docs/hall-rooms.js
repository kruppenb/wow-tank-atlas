(() => {
  'use strict';
  const mobs = new Map(globalThis.hallMobs.map(m => [m.id - 21400000, m]));
  const floorImage = 'assets/hall-floor.webp';
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const number = n => String(n).padStart(2,'0');
  const roomNumber = (sheet,id) => sheet.rooms.findIndex(room=>room.id===id) + 1;
  const href = (sheet,id) => '#'+sheet.slug+'/'+id;
  let stageExpanded;
  let showFloor=false;

  function viewport(room) {
    const [left,top,width,height] = room.bounds;
    const scale = Math.min(598/width, 338/height);
    const x = (650-width*scale)/2 - left*scale;
    const y = (390-height*scale)/2 - top*scale;
    return {scale, point: ([e,s]) => [x+e*scale,y+s*scale]};
  }
  const coord = point => point.map(n => n.toFixed(1)).join(',');
  function line(points, project, css) {
    return '<polyline class="'+css+'" points="'+points.map(p => coord(project(p))).join(' ')+'"/>';
  }
  function travelArrows(points) {
    let length = 0;
    const pieces = points.slice(1).map((end,i) => {
      const start = points[i], dx=end[0]-start[0], dy=end[1]-start[1];
      const size=Math.hypot(dx,dy), offset=length; length+=size;
      return {start, dx, dy, size, offset};
    });
    const arrows = [];
    for (const fraction of (length>180 ? [.25,.62,.97] : [.54,.97])) {
      const at = length*fraction, edge=pieces.find(p=>p.size>0 && p.offset+p.size>=at);
      if (!edge) continue;
      const t=(at-edge.offset)/edge.size, px=edge.start[0]+t*edge.dx, py=edge.start[1]+t*edge.dy;
      const angle=Math.atan2(edge.dy,edge.dx)*180/Math.PI;
      arrows.push('<path d="M-5,-4.5 L3.5,0 -5,4.5" fill="none" stroke="#c2f7db" stroke-width="2.9" transform="translate('+px+' '+py+') rotate('+angle+')"/>');
    }
    return arrows.join('');
  }
  function bestBadge(anchor, occupied) {
    let best, high=-Infinity;
    for (const radius of [22,33,44,58]) {
      for (const [dx,dy] of [[-.72,-.72],[.72,-.72],[1,0],[-1,0],[.72,.72],[-.72,.72],[0,-1],[0,1]]) {
        const x=anchor[0]+dx*radius, y=anchor[1]+dy*radius;
        if (x<18 || x>632 || y<18 || y>371) continue;
        const gap=Math.min(30,...occupied.map(p=>Math.hypot(p[0]-x,p[1]-y)-p[2]));
        const score=gap-radius*.2;
        if(score>high){best=[x,y];high=score;}
      }
    }
    return best || anchor;
  }
  function symbol(type) {
    const edge='stroke="#132830" stroke-width="1.6"';
    if(type==='skip') return '<circle r="5.6" fill="#172a33"/><path d="M-3.6,-3.6 3.6,3.6 M3.6,-3.6 -3.6,3.6" stroke="#e0e6e4" stroke-width="2.2"/>';
    if(type==='boss') return '<path d="M0,-7.2 7.2,0 0,7.2 -7.2,0Z" fill="#ff938e" '+edge+'/>';
    if(type==='object') return '<rect x="-4.6" y="-4.6" width="9.2" height="9.2" fill="#97cfed" '+edge+'/>';
    return '<circle r="6.2" fill="#ffcb80" '+edge+'/>';
  }
  function groupData(room) {
    let count = 0;
    return room.steps.map(step => {
      const numbered = step.type==='pull' || step.type==='boss';
      const key = numbered ? String(++count) : step.type==='skip' ? '×' : '›';
      return {...step, key, members:(step.ids || []).map(id=>mobs.get(id))};
    });
  }
  function action(type,key) {
    if(type==='object') return 'Landmark';
    if(type==='skip') return 'Skip if clear';
    return (type==='boss'?'Boss pull ':'Pull ')+key;
  }
  function dot(mob, type, group, stepKey, project, print) {
    const isBoss = type==='boss' && ['Faldrim Anvilmar','Magmatus','Plunder','Durgen Dirgehammer'].includes(mob.name);
    const kind = type==='boss' && !isBoss ? 'pull' : type;
    const caption=mob.name+' · '+action(type,stepKey)+(mob.move==='patrol'?' · patrol start':'');
    const halo=mob.move==='patrol'?'<circle r="9.2" fill="none" stroke="#ffce9b" stroke-width="1.5" stroke-dasharray="2 2.9"/>':'';
    const digit=(type==='pull'||type==='boss')?'<text class="mark-number" y=".2">'+stepKey+'</text>':'';
    const attrs=print?'':' role="button" tabindex="0" aria-label="'+escape(caption)+'" data-caption="'+escape(caption)+'"';
    return '<g class="spawn" data-group="'+group+'" transform="translate('+coord(project([mob.x,mob.y]))+')"'+attrs+'>'+
      '<title>'+escape(caption)+'</title><circle r="9" fill="transparent"/>'+halo+symbol(kind)+digit+'<circle class="target-ring" r="10.5"/></g>';
  }
  function diagram(room, groups, print) {
    const {scale,point}=viewport(room);
    const [left,top,width,height]=room.bounds;
    const origin=point([-485.33,-476.58]), corner=point([left,top]);
    const img='<image href="'+floorImage+'" x="'+origin[0]+'" y="'+origin[1]+'" width="'+949.36*scale+'" height="'+632.91*scale+'" preserveAspectRatio="none"/>';
    const ident=(print?'print-':'screen-')+room.id;
    const clip='<clipPath id="'+ident+'"><rect x="'+corner[0]+'" y="'+corner[1]+'" width="'+width*scale+'" height="'+height*scale+'" rx="3"/></clipPath>';
    const walking=room.walk.map(point);
    const occupied=[];
    const marks=[];
    const badges=[];
    const links=new Map();
    const addDot=(m,type,idx,key)=>{
      const spot=point([m.x,m.y]);
      occupied.push([...spot,8]);
      marks.push(dot(m,type,idx,key,point,print));
      if(m.link){
        if(!links.has(m.link))links.set(m.link,[]);
        links.get(m.link).push(spot);
      }
    };
    groups.forEach((g,i)=>g.members.forEach(m=>addDot(m,g.type,i,g.key)));
    (room.objects || []).forEach(id=>addDot(mobs.get(id),'object',-1,''));
    let hold='';
    if(room.hold){
      const p=point(room.hold);
      const tx=p[0]<425?p[0]+12:p[0]-12;
      const anchor=p[0]<425?'start':'end';
      const ty=p[1]+19;
      hold='<g pointer-events="none"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="7" fill="#102e2c" stroke="#aae4c8" stroke-width="2"/><path d="M-3,0h6M0,-3v6" stroke="#bcefd3" stroke-width="1.6" transform="translate('+coord(p)+')"/><text x="'+tx+'" y="'+ty+'" class="map-label small" text-anchor="'+anchor+'">Tank here</text></g>';
      occupied.push([...p,11],[tx+(anchor==='start'?25:-25),ty-4,27]);
    }
    groups.forEach((g,i)=>{
      if(!g.members.length || g.type==='skip') return;
      const mob=g.members[0], a=point([mob.x,mob.y]), b=bestBadge(a,occupied);
      occupied.push([...b,12]);
      const fill=g.type==='boss'?'#ffaba5':'#ffdba1';
      badges.push('<g class="pack-id" data-group="'+i+'" pointer-events="none"><path d="M'+coord(a)+' L'+coord(b)+'" stroke="'+fill+'" stroke-width="1.4"/><circle cx="'+b[0]+'" cy="'+b[1]+'" r="10.4" fill="'+fill+'" stroke="#243335" stroke-width="1.5"/><text class="key-text" x="'+b[0]+'" y="'+b[1]+'">'+g.key+'</text></g>');
    });
    const assist=[...links.values()].flatMap(p=>p.slice(1).map(q=>'<path d="M'+coord(p[0])+' L'+coord(q)+'" stroke="#f9cd9f" stroke-width="2" stroke-dasharray="2 2"/>')).join('');
    const features=(room.features || []).map(f=>{
      const [x,y]=point(f.at);
      return '<text class="map-label'+(f.small?' small':'')+'" text-anchor="middle" x="'+x+'" y="'+y+'">'+escape(f.text)+'</text>';
    }).join('');
    const branch=room.branch?line(room.branch,point,'detour-line'):'';
    return '<svg viewBox="0 0 650 390" aria-label="'+escape(room.name)+' top-down pull diagram" role="group"><title>'+escape(room.name)+' · north up</title><defs>'+clip+'</defs>'+
      '<g opacity=".13">'+img+'</g><g clip-path="url(#'+ident+')">'+img+'<rect x="0" y="0" width="650" height="390" fill="#12222d" opacity=".17"/></g>'+
      branch+line(room.walk,point,'route-halo')+line(room.walk,point,'travel')+travelArrows(walking)+
      '<circle cx="'+walking[0][0]+'" cy="'+walking[0][1]+'" r="5.3" fill="#19372e" stroke="#bdeccf" stroke-width="2"/>'+
      assist+features+hold+marks.join('')+badges.join('')+
      '<g transform="translate(625,21)" aria-hidden="true"><path d="M0,0 -4,12 0,10 4,12Z" fill="#c4d4cd"/><text class="north-text" text-anchor="middle" x="0" y="28">N</text></g></svg>';
  }
  function composition(group) {
    const counts=new Map();
    group.members.forEach(m=>counts.set(m.name,(counts.get(m.name)||0)+1));
    return [...counts].map(([name,n])=>(n>1?n+'× ':'')+escape(name)).join(' · ');
  }
  function orderRow(group,i,print) {
    const label=escape(group.title);
    const title=(group.members.length || group.at) && !print ? '<button class="highlight" data-select="'+i+'" aria-pressed="false" title="Highlight this call on the diagram">'+label+'</button>' : label;
    const actionLabel=group.actionLabel?'<span class="call-kind">'+escape(group.actionLabel)+'</span>':'';
    const canon=name=>name.toLowerCase().replaceAll('’',"'");
    const names=group.mobs?.filter(name=>canon(name)!==canon(group.title));
    return '<li class="order" data-type="'+group.type+'"><span class="order-key">'+group.key+'</span><h4>'+actionLabel+title+'</h4><p>'+escape(group.text)+'</p>'+
      (group.members.length?'<p class="pack-names">'+composition(group)+'</p>':names?.length?'<p class="pack-names">'+names.map(escape).join(' · ')+'</p>':'')+'</li>';
  }
  function legend(room,groups) {
    const items=[['walk','➜','Walk']];
    if(groups.some(g=>g.type==='pull'))items.push(['pull','●','Pull']);
    if(groups.some(g=>g.type==='skip'))items.push(['skip','×','Skip']);
    if(groups.some(g=>g.type==='boss'))items.push(['boss','◆','Boss']);
    if(groups.some(g=>g.members.some(m=>m.move==='patrol')))items.push(['patrol','◌','Patrol start']);
    if(room.objects)items.push(['object','■',room.id==='west-gallery'?'Attendant':'Powder']);
    if(room.branch)items.push(['walk','┄','Quest detour']);
    return items.map(([kind,mark,text])=>'<span><i aria-hidden="true" class="'+kind+'-symbol">'+mark+'</i>'+text+'</span>').join('');
  }
  function spread(sheet,room,i,print=false,fullFloorMap,context) {
    const hall=sheet.atlasId===16;
    const view=hall?null:atlasRoomMap(sheet,room,print,{viewport,coord,line,travelArrows,bestBadge,escape});
    const groups=hall?groupData(room):view.groups;
    const hint=hall?(groups.some(g=>g.members.length)?'Select a mob to identify it, or a pull heading to highlight its group.':'No hostile spawns recorded inside the burial wing.'):view.hint;
    return '<div class="room-spread"><section class="battleboard"><div class="board-head"><span>Room '+number(i+1)+' / '+sheet.rooms.length+'</span><h2>'+escape(room.name)+'</h2>'+
      '</div>'+
      (!hall && (print || atlasMaps[sheet.atlasId].length>1 || room.schematic)?'<div class="chart-floor">'+escape(atlasMaps[sheet.atlasId][room.floor].name)+(room.schematic?' · Approximate walking line':'')+'</div>':'')+
      (print?'':'<div class="chart-tools"><div role="group" aria-label="Map view"><button data-view="room" aria-pressed="'+!showFloor+'">Room map</button><button data-view="floor" aria-pressed="'+showFloor+'">Full floor</button></div><button class="chart-zoom" type="button" aria-pressed="false">Zoom map</button></div>')+
      '<div class="room-chart"'+(!print && showFloor?' hidden':'')+'>'+(hall?diagram(room,groups,print):view.svg)+'</div><div class="legend room-legend"'+(!print && showFloor?' hidden':'')+'>'+(hall?legend(room,groups):view.legend)+'</div>'+
      (print?'':'<div class="room-chart floor-chart terrain-chart"'+(showFloor?'':' hidden')+'>'+fullFloorMap(sheet,room.floor??0,room)+'</div><div class="legend floor-legend"'+(showFloor?'':' hidden')+'><span><i class="walk-symbol">━</i>This room’s path</span><span>○ Start</span></div>')+
      (print?'':'<p class="inspection" role="status" data-hint="'+escape(hint)+'">'+escape(hint)+'</p>')+
      '</section><section class="room-orders"><div class="order-head"><h3>'+(room.detour?(hall?'Skip this wing':'Optional detour'):'Tank calls')+'</h3></div>'+
      (print||context.here?'<p class="room-goal">'+escape(room.goal)+'</p>':'')+
      '<ol class="orders">'+groups.map((g,n)=>orderRow(g,n,print)).join('')+'</ol>'+(print?'':'<div class="run-context">'+context.stage+(context.here?'':context.cue)+'</div>')+'</section></div>';
  }
  function stageContext(sheet,room,printing) {
    const stageIndex=sheet.stops.findIndex(stop=>stop.rooms.includes(room.id));
    const stop=sheet.stops[stageIndex];
    const label='Stage '+(stageIndex+1)+' of '+sheet.stops.length;
    const optional=(r,b)=>r.detour || r.optionalBoss || r.optionalBosses?.includes(sheet.bosses.indexOf(b));
    const occurs=(r,b)=>b.room===r.id || b.alsoRooms?.includes(r.id);
    const localBosses=sheet.bosses.filter(b=>occurs(room,b));
    const nextRoom=sheet.rooms.slice(roomNumber(sheet,room.id)).find(r=>sheet.bosses.some(b=>occurs(r,b) && !optional(r,b)));
    const bosses=localBosses.length?localBosses:nextRoom?sheet.bosses.filter(b=>occurs(nextRoom,b) && !optional(nextRoom,b)):[];
    const onlyOptional=localBosses.length && localBosses.every(b=>optional(room,b));
    const heading=onlyOptional?'Optional encounter':localBosses.length?'Boss here':'Upcoming boss';
    const cue=bosses.length?'<div class="encounter-cue"><span>'+heading+'</span>'+bosses.map(b=>{
      const name=printing||localBosses.length?escape(b.name):'<a href="'+href(sheet,nextRoom.id)+'">'+escape(b.name)+'</a>';
      const extra=localBosses.length && !onlyOptional && optional(room,b)?' <small>(optional)</small>':'';
      return '<div><strong>'+name+'</strong>'+extra+'<p>'+escape(b.cue)+'</p></div>';
    }).join('')+'</div>':'';
    if(printing) return '<div class="paper-context"><strong>'+label+' · '+escape(stop.place)+'</strong>'+cue+'</div>';
    const open=stageExpanded??false;
    const stage='<details class="stage-brief"'+(open?' open':'')+'><summary><span>'+label+'</span><strong>'+escape(stop.place)+'</strong></summary>'+
      '<p>'+escape(stop.pull)+'</p><p><b>'+(stop.noteLabel||'Skip')+'</b> '+escape(stop.skip)+'</p></details>';
    return {stage,cue,here:localBosses.length>0};
  }

  function roomControls(sheet,index,next) {
    const rooms=sheet.rooms;
    const options=sheet.stops.map((stop,i)=>{
      const items=stop.rooms.map(id=>{
        const n=roomNumber(sheet,id)-1, room=rooms[n];
        return '<option value="'+id+'"'+(n===index?' selected':'')+'>'+number(n+1)+' · '+escape(room.name)+(room.detour?(sheet.atlasId===16?' (skip)':' (optional)'):'')+'</option>';
      }).join('');
      return '<optgroup label="Stage '+(i+1)+' · '+escape(stop.place)+'">'+items+'</optgroup>';
    }).join('');
    const prev=sameDetour(rooms[index],rooms[index-1])?rooms[index-1]:rooms.slice(0,index).reverse().find(r=>!r.detour);
    const previous=prev?'<a rel="prev" href="'+href(sheet,prev.id)+'">Previous room</a>':'';
    const nextLink=next?'<a rel="next" href="'+href(sheet,next.id)+'">Next room</a>':'<a data-finish-run href="#'+sheet.slug+'">Finish run</a>';
    return '<div class="room-controls"><div class="room-where"><h1>'+escape(sheet.name)+'</h1><span class="room-view-links"><a href="#'+sheet.slug+'">Quick sheet</a><a href="#'+sheet.slug+'/loot">Loot</a></span></div><label class="room-picker"><span class="sr-only">Room</span><select id="choose-room">'+options+'</select></label>'+
      '<nav class="page-turns" aria-label="Room navigation">'+previous+nextLink+'</nav></div>';
  }

  function sameDetour(room,other) {
    return room.detour && other?.detour && typeof room.branch==='string' && room.branch===other.branch;
  }

  function render(sheet,id,fullFloorMap) {
    const rooms=sheet.rooms, index=roomNumber(sheet,id)-1, room=rooms[index];
    const main=rooms.slice(index+1).find(r=>!r.detour);
    const next=sameDetour(room,rooms[index+1])?rooms[index+1]:main;
    const detours=rooms.slice(index+1,main?rooms.indexOf(main):rooms.length);
    const links=detours.filter((r,i)=>r!==next && !sameDetour(r,detours[i-1])).map(r=>'<a href="'+href(sheet,r.id)+'">'+(sheet.atlasId===16?'See skipped wing':'Optional detour')+' · '+escape(r.name)+'</a>').join('')+
      (next!==main && main?'<a href="'+href(sheet,main.id)+'">Rejoin main route · '+escape(main.name)+'</a>':'');
    const watch=sheet.atlasId===16?'<a href="https://www.youtube.com/watch?v=mcU5pPt5ex8&amp;t='+room.time+'s" target="_blank" rel="noopener noreferrer">Watch this section of the run</a>':'';
    const advance=next?'<a class="advance-room" rel="next" href="'+href(sheet,next.id)+'">Next · '+escape(next.name)+' →</a>':'<a class="advance-room" data-finish-run href="#'+sheet.slug+'">Finish run →</a>';
    const context=stageContext(sheet,room,false);
    const lead=context.here?'<div class="run-goal boss-lead">'+context.cue+'</div>':'<p class="room-goal run-goal">'+escape(room.goal)+'</p>';
    return '<section class="room-book run-view" aria-label="Room walkthrough">'+roomControls(sheet,index,next)+lead+
      spread(sheet,room,index,false,fullFloorMap,context)+'<div class="room-foot">'+links+watch+'<button type="button" class="run-print" data-print-run>Print with maps</button>'+advance+'</div></section>';
  }

  function highlight(content,group,caption) {
    content.querySelector('.identified')?.classList.remove('identified');
    content.querySelectorAll('[data-group]').forEach(el=>el.classList.toggle('muted',group!==null && Number(el.dataset.group)!==group));
    content.querySelectorAll('[data-select]').forEach(btn=>btn.setAttribute('aria-pressed',String(group!==null && Number(btn.dataset.select)===group)));
    const status=content.querySelector('.inspection');
    status.textContent=caption||status.dataset.hint;
  }
  function inspect(content,e) {
    const view=e.target.closest('[data-view]');
    if(view){setView(content,view.dataset.view==='floor');return;}
    const zoom=e.target.closest('.chart-zoom');
    if(zoom){
      const chart=content.querySelector('.room-chart:not([hidden])');
      const enlarge=zoom.getAttribute('aria-pressed')==='false';
      chart.style.height=enlarge?chart.clientHeight+'px':'';
      chart.classList.toggle('zoomed',enlarge);
      zoom.setAttribute('aria-pressed',String(enlarge));
      zoom.textContent=enlarge?'Fit map':'Zoom map';
      chart.scrollLeft=enlarge?(chart.scrollWidth-chart.clientWidth)/2:0;
      chart.scrollTop=enlarge?(chart.scrollHeight-chart.clientHeight)/2:0;
      return;
    }
    const pin=e.target.closest('.spawn');
    if(pin){
      const group=Number(pin.dataset.group);
      highlight(content,group>=0?group:null,pin.dataset.caption);
      pin.classList.add('identified');
      return;
    }
    const btn=e.target.closest('[data-select]');
    if(btn){
      if(showFloor)setView(content,false);
      const group=Number(btn.dataset.select);
      if(btn.getAttribute('aria-pressed')==='true')highlight(content,null);
      else highlight(content,group,btn.textContent+' · highlighted on the map.');
    }
  }
  function setView(content,floor) {
    showFloor=floor;
    for(const chart of content.querySelectorAll('.room-chart')) {
      chart.classList.remove('zoomed');
      chart.style.height='';
      chart.scrollTop=chart.scrollLeft=0;
      chart.hidden=chart.classList.contains('floor-chart')!==floor;
    }
    for(const button of content.querySelectorAll('[data-view]'))button.setAttribute('aria-pressed',String((button.dataset.view==='floor')===floor));
    content.querySelector('.room-legend').hidden=floor;
    content.querySelector('.floor-legend').hidden=!floor;
    const zoom=content.querySelector('.chart-zoom');
    zoom.setAttribute('aria-pressed','false');
    zoom.textContent='Zoom map';
    highlight(content,null);
    content.querySelector('.inspection').hidden=floor;
  }
  function bind(content,sheet) {
    content.querySelector('.inspection').hidden=showFloor;
    content.querySelector('#choose-room').addEventListener('change',e=>{location.hash=href(sheet,e.target.value);});
    const brief=content.querySelector('.stage-brief');
    brief.addEventListener('toggle',()=>{if(brief.isConnected) stageExpanded=brief.open;});
    content.addEventListener('click',e=>inspect(content,e));
    content.addEventListener('keydown',event=>{
      if(event.target.matches('.spawn') && (event.key==='Enter'||event.key===' ')){event.preventDefault();inspect(content,event);}
      if(event.key==='Escape')highlight(content,null);
    });
  }

  function printPages(sheet) {
    const note=sheet.atlasId===16?'North up. Dots are recorded spawn positions.':'Numbers identify tactical calls. A hollow dot marks a recorded NPC where historical positions are available.';
    return sheet.rooms.map((r,i)=>'<article class="room-book paper-room"><p class="paper-title">Tank Atlas &nbsp; / &nbsp; '+escape(sheet.name)+'</p>'+stageContext(sheet,r,true)+spread(sheet,r,i,true)+
      '<p class="paper-note">'+note+' Check patrols before advancing.</p></article>').join('');
  }

  globalThis.roomGuide = {render,bind,printPages,roomNumber,href};
})();
