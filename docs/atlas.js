(() => {
  'use strict';

  const sheets = [...earlySheets, ...classicSheets, ...midSheets, ...lateSheets].sort((a, b) => a.level - b.level);
  const bySlug = new Map(sheets.map(sheet => [sheet.slug, sheet]));
  const $ = selector => document.querySelector(selector);
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  const paths = {
    printer: '<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z"/><path d="M17 11h1"/>',
    book: '<path d="M3 4c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-6 0-9 2-3-2-5-3-9-2zM12 6v14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    prev: '<path d="m15 5-7 7 7 7"/>',
    pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/>',
    shield: '<path d="m12 2 8 3v6c0 5-3 8.5-8 11-5-2.5-8-6-8-11V5z"/><path d="M12 6v11"/>',
    route: '<circle cx="5" cy="18" r="2.6"/><circle cx="19" cy="6" r="2.6"/><path d="M5 15v-3c0-4 7-4 7 0s7 4 7 0V9"/>',
    boss: '<path d="M5 15c-1.5-1.5-2-3.4-2-5a9 8 0 1 1 18 0c0 1.6-.5 3.5-2 5l-2 1v4l-3 1-2-1-2 1-3-1v-4Z"/><path d="m7 10 3 1-1 2-2-1zm10 0-3 1 1 2 2-1zM11 16l1-2 1 2"/>',
    loot: '<path d="M5 9h14l1 11H4L5 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2M9 14h6m-3-3v6"/>',
    map: '<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15"/>',
    expand: '<path d="M14 3h7v7M10 21H3v-7m18-11-7 7M3 21l7-7"/>'
  };
  const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>';
  document.querySelectorAll('[data-icon]').forEach(node => { node.innerHTML = icon(node.dataset.icon); });
  const journalArt = new Set([20, 25, 27, 34, 40, 46, 48, 54, 56]);
  const noteLabels = {
    18:{4:'Quest'}, 20:{0:'Skip'}, 31:{2:'Position'}, 40:{2:'Watch'}, 43:{4:'Pace'},
    46:{4:'Finish'}, 48:{2:'Hold',3:'Quest'}, 51:{1:'Watch',3:'Finish',4:'Return'},
    54:{1:'Watch',3:'Check'}, 56:{2:'Loot'}
  };
  const book = $('#print-book');
  const dialog = $('#map-dialog');
  const lastRoom = new Map();
  let current, activeRoom, activeLoot = false, printMode, printTarget;
  const printImages = new Map();
  let floorIndex = 0, markedPin = -1;
  for (const sheet of sheets) {
    sheet.rooms=sheet.atlasId===16?hallPlans:globalThis.roomRoutes?.[sheet.atlasId];
    for (const [index,stop] of sheet.stops.entries()) {
      stop.noteLabel??=noteLabels[sheet.atlasId]?.[index]??'Skip';
      if (sheet.rooms && sheet.atlasId!==16) stop.rooms=sheet.rooms.filter(r=>r.stage===index+1).map(r=>r.id);
    }
    if (sheet.atlasId!==16) sheet.rooms?.forEach(room=>{
      room.bosses?.forEach(i=>{sheet.bosses[i].room=room.id;});
      room.alsoBosses?.forEach(i=>(sheet.bosses[i].alsoRooms??=[]).push(room.id));
    });
  }

  function mapSvg(floor, mode = 'detail') {
    const points = [...floor.paths.flatMap(path => path.points), ...floor.pins.map(p => [p.x,p.y]),
      ...(floor.art ? floor.art.extent : (floor.rooms??[]).flatMap(r=>r.points)), ...(floor.highlight??[])];
    if (!points.length) return '';
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    const minX = Math.min(...xs), minY = Math.min(...ys);
    const dx = Math.max(.01, Math.max(...xs) - minX), dy = Math.max(.01, Math.max(...ys) - minY);
    const w = mode === 'print' ? 235 : 600, h = mode === 'print' ? 160 : 385;
    const pad = mode === 'print' ? 12 : 15;
    const scale = Math.min((w-pad*2)/dx, (h-pad*2)/dy);
    const x = n => Number(((w-dx*scale)/2 + (n-minX)*scale).toFixed(2));
    const y = n => Number(((h-dy*scale)/2 + (n-minY)*scale).toFixed(2));
    const rooms = floor.art?'':(floor.rooms ?? []).map(room => '<polygon class="room" points="'+room.points.map(([a,b])=>x(a)+','+y(b)).join(' ')+'"><title>'+escape(room.name)+'</title></polygon>').join('');
    let image='';
    if (floor.art) {
      const [left,top,width,height]=floor.art.bounds;
      image='<image href="'+escape(floor.art.src)+'" x="'+x(left)+'" y="'+y(top)+'" width="'+width*scale+'" height="'+height*scale+'" preserveAspectRatio="none"/>';
    }
    const lines = floor.paths.map(p => {
      const coords = p.points.map(([a,b]) => x(a)+','+y(b)).join(' ');
      return '<polyline class="map-halo" points="'+coords+'"/><polyline class="'+(p.kind==='side'?'map-branch':'map-trunk')+'" points="'+coords+'"/>';
    }).join('');
    const radius = mode === 'print' ? 8 : 9;
    const taken = [];
    const pins = floor.pins.map((pin, i) => {
      if (mode==='print' && pin.kind==='transition') return '';
      const px = x(pin.x), py = y(pin.y);
      // Give coincident doors or bosses their own labels. The leader preserves their actual location.
      let lx = px, ly = py;
      for (let trial = 0; trial < 64 && taken.some(p => Math.hypot(p[0]-lx,p[1]-ly)<radius*2.15); trial++) {
        const angle = trial * 2.4, distance = radius * (1.7 + Math.floor(trial/6)*.8);
        lx = Math.max(radius+1,Math.min(w-radius-1,px+distance*Math.cos(angle)));
        ly = Math.max(radius+1,Math.min(h-radius-1,py+distance*Math.sin(angle)));
      }
      taken.push([lx,ly]);
      const leader = Math.hypot(lx-px,ly-py)>2 ? '<path d="M'+px+' '+py+'L'+lx+' '+ly+'" stroke="#687c66" fill="none"/>' : '';
      return leader+'<g class="pin" data-kind="'+escape(pin.kind)+'" data-marked="'+(mode==='detail' && i===markedPin)+'"><title>'+escape(pin.name)+'</title><circle cx="'+lx+'" cy="'+ly+'" r="'+radius+'"/><text x="'+lx+'" y="'+(ly+.4)+'" style="font-size:'+radius*1.28+'px">'+letter(i)+'</text></g>';
    }).join('');
    let highlight='';
    if (floor.highlight?.length) {
      const pts=floor.highlight.map(([a,b])=>x(a)+','+y(b)).join(' ');
      const [a,b]=floor.highlight[0];
      highlight='<polyline class="current-room-halo" points="'+pts+'"/><polyline class="current-room-path" points="'+pts+'"/><circle class="current-room-start" cx="'+x(a)+'" cy="'+y(b)+'" r="5"/>';
    }
    return '<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+escape(floor.name)+' '+(floor.art?'full floor map':'route sketch')+'">'+image+rooms+lines+pins+highlight+'</svg>';
  }
  function fullFloorMap(sheet,index,room,mode='overview') {
    const floor=atlasMaps[sheet.atlasId][index];
    if (sheet.atlasId===16) {
      const entrance=hallPlans[0].walk[0];
      const pins=floor.pins.map(p=>{
        const mob=hallMobs.find(m=>m.name===p.name);
        return {...p,x:mob?.x??entrance[0],y:mob?.y??entrance[1]};
      });
      // The Hall room maps use east/south world units. The visible extent excludes transparent tile margins.
      const art={src:'assets/hall-floor.webp',bounds:[-485.33,-476.58,949.36,632.91],extent:[[-250,-477],[269,114]]};
      const paths=hallPlans.flatMap(r=>[{points:r.walk,kind:r.detour?'side':'main'},...(r.branch?[{points:r.branch,kind:'side'}]:[])]);
      return mapSvg({...floor,art,paths,pins,highlight:room?.walk},mode);
    }
    const art=atlasFloorArt[sheet.atlasId][index];
    const [left,top,w,h]=art.bounds;
    const highlight=room?atlasRoomMap.pathThrough(floor,room):null;
    return mapSvg({...floor,art:{...art,extent:[[left,top],[left+w,top+h]]},highlight},mode);
  }
  function letter(i) { return String.fromCharCode(65+i); }
  function floorChooser(floors, id) {
    if (floors.length===1) return '';
    return '<div class="floor-label"><label for="'+id+'">Map floor</label><select id="'+id+'" data-floor>'+floors.map((f,i)=>'<option value="'+i+'"'+(i===floorIndex?' selected':'')+'>'+escape(f.name)+'</option>').join('')+'</select></div>';
  }
  function mapPreview(sheet) {
    const floors = atlasMaps[sheet.atlasId], floor = floors[floorIndex];
    const marks = floor.pins.map((pin,i)=>'<span><b>'+letter(i)+'</b>'+escape(pin.name)+'</span>');
    return '<div class="map-head"><h2>'+icon('map')+'Dungeon map</h2><button type="button" class="map-open" data-open-map>'+icon('expand')+'Enlarge</button></div>'+
      floorChooser(floors,'sheet-floor')+'<button type="button" class="chart overview-chart terrain-chart" data-open-map aria-label="Enlarge '+escape(floor.name)+' map">'+fullFloorMap(sheet,floorIndex)+'</button>'+
      '<div class="floor-key">'+marks.join('')+'</div>';
  }
  function renderFullMap() {
    const floors = atlasMaps[current.atlasId], floor = floors[floorIndex];
    $('#map-dialog-title').textContent = current.name;
    $('#full-map').innerHTML = floorChooser(floors,'dialog-floor')+'<div class="chart detail-chart terrain-chart">'+fullFloorMap(current,floorIndex,null,'detail')+'</div><ul class="map-key">'+floor.pins.map((p,i)=>
      '<li><button type="button" data-pin="'+i+'" aria-pressed="'+(i===markedPin)+'"><span class="key-letter">'+letter(i)+'</span>'+escape(p.name)+'</button></li>').join('')+
      '</ul><p class="map-caption">Letters mark landmarks. Dashed lines show side paths. Follow the numbered pull notes for this run’s order and skips. Positions are approximate.</p>';
  }
  function printMaps(sheet) {
    const floors = atlasMaps[sheet.atlasId];
    const figures = floors.map(f => {
      const key = f.pins.map((pin,i) => pin.kind==='transition' ? '' : '<span><b>'+letter(i)+'</b> '+escape(pin.name)+'</span>').filter(Boolean).join(' ');
      return '<figure><div>'+mapSvg(f,'print')+'</div><figcaption><strong>'+escape(f.name)+'</strong><div class="print-map-key">'+key+'</div></figcaption></figure>';
    }).join('');
    return '<section class="print-maps"><h3>Dungeon map</h3><div class="print-map-grid">'+figures+'</div></section>';
  }
  function roomLink(sheet, ids, place, printing) {
    if (!ids?.length) return '';
    const label = ids.length===1 ? 'Room '+roomGuide.roomNumber(sheet,ids[0]) : 'Rooms '+roomGuide.roomNumber(sheet,ids[0])+'–'+roomGuide.roomNumber(sheet,ids[ids.length-1]);
    if (printing) return '<span class="room-ref">'+label+'</span>';
    return '<a class="room-ref" href="'+roomGuide.href(sheet,ids[0])+'" aria-label="'+label+' · '+escape(place)+'">'+label+icon('next')+'</a>';
  }
  function bossRow(sheet,boss,printing) {
    const [name,...qualifier] = boss.name.split(' · ');
    let refs=boss.room?roomLink(sheet,[boss.room],name,printing):'';
    if (boss.alsoRooms?.length) {
      const rooms=sheet.rooms.filter(r=>r.id===boss.room || boss.alsoRooms.includes(r.id));
      refs='<span class="boss-room-links">Rooms '+rooms.map(room=>{
        const n=roomGuide.roomNumber(sheet,room.id);
        return printing?String(n):'<a href="'+roomGuide.href(sheet,room.id)+'" aria-label="'+escape(name)+' · Room '+n+' · '+escape(room.name)+'" title="'+escape(room.name)+'">'+n+'</a>';
      }).join(', ')+'</span>';
    }
    return '<li><strong>'+escape(name)+'</strong>'+(qualifier.length?'<span class="modifier">'+escape(qualifier.join(' · '))+'</span>':'')+
      refs+'<p>'+escape(boss.cue)+'</p></li>';
  }
  function guideNavigation(sheet,view) {
    const destination = lastRoom.get(sheet.slug) || sheet.rooms?.find(r=>!r.detour)?.id;
    const rooms = destination ? '<a href="'+roomGuide.href(sheet,destination)+'"'+(view==='rooms'?' aria-current="page"':'')+'>'+icon('route')+'<span class="guide-label" data-short="Rooms">Room walkthrough</span></a>' : '';
    const print = destination ? '<button type="button" data-print-run aria-label="Print room walkthrough with maps">'+icon('printer')+'<span class="guide-print-label">Print with maps</span></button>' : '';
    return '<div class="guide-bar"><nav aria-label="'+escape(sheet.name)+' guide"><a href="#'+sheet.slug+'"'+(view==='sheet'?' aria-current="page"':'')+'>'+icon('book')+'<span class="guide-label" data-short="Quick">Quick sheet</span></a>'+rooms+
      '<a href="#'+sheet.slug+'/loot"'+(view==='loot'?' aria-current="page"':'')+'>'+icon('loot')+'<span class="guide-label" data-short="Loot">Loot</span></a></nav>'+print+'</div>';
  }
  function renderSheet(sheet, printing = false, roomId = null, showLoot = false) {
    const index = sheets.indexOf(sheet);
    const header = '<header class="hero'+(roomId?' run-hero':'')+'">'+(printing?'':'<img class="hero-art'+(journalArt.has(sheet.atlasId)?' journal-art':'')+'" src="assets/level-'+sheet.atlasId+'.webp" alt="">')+
      '<div class="hero-copy"><div class="scene-meta"><span>'+icon('shield')+(sheet.levelRange==='60'?'Level ':'Polestar best at ')+sheet.level+'</span>'+(sheet.levelRange==='60'?'':'<span>Dungeon range '+escape(sheet.levelRange)+'</span>')+'<span>'+icon('pin')+escape(sheet.zone)+'</span>'+
      (sheet.optional?'<span>Optional</span>':'')+'</div><h1>'+escape(sheet.name)+'</h1>'+(roomId?'':'<p class="objective">'+escape(sheet.objective)+'</p>')+'</div></header>';
    const route = '<section '+(printing?'':'id="pulls"')+'><div class="sect-title">'+icon('route')+'<h2>Pull route</h2><span class="count">'+sheet.stops.length+' stages</span></div>'+
      (printing?'':'<p class="route-objective">'+escape(sheet.objective)+'</p>')+'<ol class="stages">'+sheet.stops.map((s,i)=>
      '<li class="stage"><span class="stage-number" aria-hidden="true">'+(i+1)+'</span><h3>'+escape(s.place)+roomLink(sheet,s.rooms,s.place,printing)+'</h3><p>'+escape(s.pull)+'</p>'+
      '<p class="stage-note"><strong class="action-label">'+s.noteLabel+'</strong>'+escape(s.skip)+'</p></li>').join('')+'</ol></section>';
    const bosses = '<section class="boss-panel" '+(printing?'':'id="bosses"')+'><div class="sect-title">'+icon('boss')+'<h2>Boss cues</h2></div><ul class="boss-list">'+sheet.bosses.map(b=>bossRow(sheet,b,printing)).join('')+'</ul></section>';
    const nav = '<div class="nav-jumps"><button data-jump="pulls">'+icon('route')+'Pulls</button><button data-jump="map">'+icon('map')+'Map</button><button data-jump="bosses">'+icon('boss')+'Bosses</button></div>';
    const sources = '<details class="sources"><summary>Route notes &amp; sources</summary><p>'+escape(sheet.basis)+'</p><div class="source-links">'+
      [...sheet.sources, {label:"Polestar dungeon journal",url:"https://github.com/fitzforge/polestar/blob/main/addon/Polestar/Dungeons/Dungeons.lua"}].map(s=>'<a href="'+escape(s.url)+'" target="_blank" rel="noopener noreferrer">'+escape(s.label)+'</a>').join('')+
      '</div>'+(sheet.atlasId===16?'<p>Room markers use <a href="https://www.foreverdungeons.com/dungeons/hall-of-thanes/">ForeverDungeons spawn records</a> from build 1.60.1.70450 on Blizzard’s dungeon floor map. Patrol markers show recorded starting positions. Walking lines and pull groups follow the <a href="https://www.youtube.com/watch?v=mcU5pPt5ex8">recorded tank run</a> and may vary with patrol timing.</p>':
      '<p>Numbered markers locate the calls in each room. '+(recordedDungeons[sheet.atlasId]?'Hollow dots show <a href="https://www.foreverdungeons.com/dungeons/'+recordedDungeons[sheet.atlasId].source+'/">historical NPC positions</a> (server build 1.60.1.70450) in rooms with matching floor data. ':'')+'Patrols and pack positions may vary during a run.</p>')+
      '<p>Map geometry from <a href="https://github.com/Checkov23/ForeverDungeonRoutes" target="_blank" rel="noopener noreferrer">Forever Dungeon Routes</a> (<a href="assets/routes-license.txt">MIT</a>). Artwork © Blizzard Entertainment. '+
      (journalArt.has(sheet.atlasId)?'<a href="https://github.com/Gethe/wow-ui-textures/tree/live/EncounterJournal">Encounter Journal</a>':'<a href="https://news.blizzard.com/en-us/article/24301455/explore-the-new-dungeons-of-world-of-warcraft-forever">Dungeon preview</a>')+'.</p></details>';
    const pager = '<nav class="pager" aria-label="Other dungeons">'+(index>0?'<a href="#'+sheets[index-1].slug+'">'+icon('prev')+escape(sheets[index-1].name)+'</a>':'')+
      (index<sheets.length-1?'<a class="next" href="#'+sheets[index+1].slug+'">'+escape(sheets[index+1].name)+icon('next')+'</a>':'')+'</nav>';
    const views = !printing ? guideNavigation(sheet,showLoot?'loot':roomId?'rooms':'sheet') : '';
    if (roomId) return '<div class="sheet-body run-body">'+roomGuide.render(sheet,roomId,fullFloorMap)+sources+'</div>';
    if (showLoot) return header+views+lootView.render(sheet,{escape,icon});
    return (printing?'<div class="print-kicker">Tank Atlas &nbsp; / &nbsp; WoW Forever &nbsp; / &nbsp; Alliance leveling route</div>':'')+header+views+(printing?'':nav)+
      '<div class="sheet-body"><div class="page-grid">'+(printing?'':'<section class="map-panel" id="map">'+mapPreview(sheet)+'</section>')+
      route+bosses+'</div>'+(printing?printMaps(sheet)+'<p class="print-foot">'+escape(sheet.basis)+'</p>':sources+pager)+'</div>';
  }
  // Fit the full drawing at the landing position. Scrolling down a guide should never resize a map.
  function fitMap() {
    const chart=activeRoom?$('.room-chart:not([hidden])'):$('.overview-chart');
    if (!chart || chart.classList.contains('zoomed')) return;
    const available=document.documentElement.clientHeight-(chart.getBoundingClientRect().top+window.scrollY)-8;
    $('#sheet').style.setProperty('--available-map-height',Math.max(90,Math.floor(available))+'px');
  }
  const layoutChanges=new ResizeObserver(fitMap);
  $('#dungeons').innerHTML = sheets.map(s=>'<a class="dungeon-link" href="#'+s.slug+'"><span class="nav-level">'+s.level+'</span><span class="nav-name">'+escape(s.name)+(s.optional?'<small>Optional</small>':'')+'</span></a>').join('');
  function selectSheet() {
    const previousRoom=activeRoom;
    const wasPinned=previousRoom && $('.room-controls').getBoundingClientRect().top<=1;
    const turnLink=document.activeElement.closest('.page-turns a,.advance-room');
    const [slug,room] = location.hash.slice(1).split('/');
    current = bySlug.get(slug) ?? sheets[0];
    activeLoot = slug===current.slug && room==='loot';
    activeRoom = !activeLoot && slug===current.slug && current.stops.some(stop=>stop.rooms?.includes(room)) ? room : null;
    if (activeRoom) lastRoom.set(current.slug,activeRoom);
    floorIndex = 0;
    markedPin = -1;
    const focusRoom = $('#sheet').contains(document.activeElement);
    document.body.classList.toggle('in-run',Boolean(activeRoom));
    layoutChanges.disconnect();
    lootView.dismiss();
    $('#sheet').innerHTML = renderSheet(current,false,activeRoom,activeLoot);
    if (activeRoom) roomGuide.bind($('#sheet .run-view'),current);
    if (activeLoot) lootView.bind($('#sheet .loot-view'),current);
    if (activeRoom) loadPrintMaps(current);
    $('#dungeons').querySelectorAll('a').forEach(link => {
      if (link.hash==='#'+current.slug) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    document.title = (activeRoom?$('#sheet .board-head h2').textContent+' · ':activeLoot?'Loot · ':'')+current.name+' · Tank Atlas';
    if (dialog.open) dialog.close();
    closeIndex();
    if (activeRoom && wasPinned) $('.run-view').scrollIntoView({block:'start'});
    else window.scrollTo(0,0);
    if (focusRoom && activeRoom) {
      const nextFocus=turnLink?$('.page-turns [rel="'+turnLink.rel+'"]')??$('.page-turns a:last-child'):$('#choose-room');
      nextFocus.focus({preventScroll:true});
    }
    else if (focusRoom || $('#dungeons').contains(document.activeElement)) $('#manual').focus({preventScroll:true});
    const aboveMap=activeLoot?[]:activeRoom?['.room-controls','.run-goal','.board-head','.chart-tools']:['.hero','.guide-bar','.nav-jumps','#map .map-head'];
    for (const selector of aboveMap) {
      const node=$(selector);
      if (node) layoutChanges.observe(node);
    }
    fitMap();
  }
  function loadPrintMaps(sheet) {
    const urls=sheet.atlasId===16?['assets/hall-floor.webp']:atlasFloorArt[sheet.atlasId].map(f=>f.src).filter(Boolean);
    return Promise.all(urls.map(src=>{
      if (!printImages.has(src)) {
        const img=new Image();
        img.src=src;
        printImages.set(src,img.decode().catch(()=>{printImages.delete(src);}));
      }
      return printImages.get(src);
    }));
  }
  function preparePrint() {
    const sheet=printTarget??current;
    const mode = printMode ?? (activeRoom?'run':'sheet');
    const key=mode+'/'+sheet.slug;
    if (book.dataset.prepared===key) return;
    book.innerHTML = (mode==='all'?sheets:[sheet]).map(s=>'<article class="print-page">'+renderSheet(s,true)+'</article>').join('')+
      (mode==='run'?roomGuide.printPages(sheet):'');
    book.dataset.prepared=key;
  }
  async function printSheets(mode) {
    if (printTarget) return;
    printMode = mode;
    printTarget = current;
    if (mode==='run') await loadPrintMaps(printTarget);
    preparePrint();
    window.print();
  }
  function closeIndex() {
    if (!document.body.classList.contains('index-open')) return;
    document.body.classList.remove('index-open');
    $('#open-index').setAttribute('aria-expanded','false');
    $('#manual').inert = false;
    $('.mast').inert = false;
    $('#open-index').focus({preventScroll:true});
  }
  $('#open-index').addEventListener('click',()=>{
    document.body.classList.add('index-open');
    $('#open-index').setAttribute('aria-expanded','true');
    $('#manual').inert = true;
    $('.mast').inert = true;
    $('#dungeons [aria-current]').focus();
  });
  $('#close-index').addEventListener('click',closeIndex);
  $('.backdrop').addEventListener('click',closeIndex);
  document.addEventListener('keydown',e=>{
    if (!document.body.classList.contains('index-open')) return;
    if (e.key==='Escape') closeIndex();
    if (e.key==='Tab' && e.shiftKey && document.activeElement===$('#close-index')) { e.preventDefault(); $('#print-all').focus(); }
    if (e.key==='Tab' && !e.shiftKey && document.activeElement===$('#print-all')) { e.preventDefault(); $('#close-index').focus(); }
  });
  $('#dungeons').addEventListener('click',e=>{ if(e.target.closest('a')?.hash==='#'+current.slug) closeIndex(); });
  matchMedia('(min-width:801px)').addEventListener('change',e=>{if(e.matches) closeIndex();});
  $('#print-sheet').addEventListener('click',()=>printSheets('sheet'));
  $('#print-all').addEventListener('click',()=>{closeIndex();printSheets('all');});
  window.addEventListener('beforeprint',preparePrint);
  window.addEventListener('afterprint',()=>{printMode=null;printTarget=null;delete book.dataset.prepared;book.replaceChildren();});
  document.addEventListener('click',e=>{
    if (e.target.closest('[data-finish-run]')) lastRoom.delete(current.slug);
    if (e.target.closest('[data-print-run]')) printSheets('run');
    const jump = e.target.closest('[data-jump]');
    if (jump) document.getElementById(jump.dataset.jump).scrollIntoView({block:'start'});
    if (e.target.closest('[data-open-map]')) {
      markedPin = -1; renderFullMap(); dialog.showModal();
    }
    const key = e.target.closest('[data-pin]');
    if (key) {
      markedPin = Number(key.dataset.pin);
      renderFullMap();
      $('#full-map [data-pin="'+markedPin+'"]').focus({preventScroll:true});
    }
  });
  document.addEventListener('change',e=>{
    if (!e.target.matches('[data-floor]')) return;
    floorIndex = Number(e.target.value);
    markedPin = -1;
    $('#map').innerHTML = mapPreview(current);
    fitMap();
    if (dialog.open) { renderFullMap(); $('#dialog-floor').focus(); }
    else $('#sheet-floor').focus({preventScroll:true});
  });
  $('.skip-link').addEventListener('click',event=>{
    event.preventDefault();
    $('#manual').focus();
  });
  $('#close-map').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{if(document.activeElement===document.body) $('#map .map-open')?.focus({preventScroll:true});});
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
  window.addEventListener('hashchange',selectSheet);
  window.addEventListener('resize',fitMap);
  selectSheet();
})();
