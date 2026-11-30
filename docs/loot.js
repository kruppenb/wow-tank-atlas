(() => {
  'use strict';

  const qualityLabels={common:'Common',uncommon:'Uncommon',rare:'Rare',epic:'Epic'};
  const hoverCapable=matchMedia('(any-hover: hover)').matches;
  let root, sheet, anchor, pinned=false, closeTimer, suppressFocus=false;
  let classFilter='';
  try { classFilter=sessionStorage.getItem('atlas-loot-class')??''; } catch {}
  const popover=document.createElement('div');
  popover.id='loot-popover';
  popover.className='loot-popover';
  popover.hidden=true;
  popover.tabIndex=-1;
  popover.setAttribute('role','dialog');
  popover.setAttribute('aria-modal','false');
  document.body.append(popover);

  const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const lootFor=target=>globalThis.atlasLoot?.[target.slug];
  const itemFor=button=>lootFor(sheet)?.bosses?.[Number(button.dataset.boss)]?.items?.[Number(button.dataset.item)];
  const sourceFor=item=>item.source || lootFor(sheet)?.sources?.[0]?.url;
  const itemClasses=item=>[...new Set((item.fits??[]).map(fit=>fit.split(' · ')[0].trim()).filter(Boolean))];
  const availableClasses=()=>[...new Set(Object.values(globalThis.atlasLoot??{}).flatMap(data=>data.bosses??[]).flatMap(boss=>boss.items??[]).flatMap(itemClasses))].sort();
  const itemIcon=item=>{
    const sprite=globalThis.atlasLootIcons;
    const index=sprite?.items?.[item.id];
    if (!Number.isInteger(index)) return '';
    const size=sprite.size, column=index%sprite.columns, row=Math.floor(index/sprite.columns);
    return '<span class="loot-icon" aria-hidden="true" style="--loot-icon-x:'+(-column*size)+'px;--loot-icon-y:'+(-row*size)+'px"></span>';
  };

  function roomReference(target,boss) {
    if (!boss.room || !target.rooms) return '';
    const room=target.rooms.find(candidate=>candidate.id===boss.room);
    if (!room) return '';
    const number=globalThis.roomGuide?.roomNumber(target,room.id);
    return '<a class="loot-room" href="'+escape(globalThis.roomGuide.href(target,room.id))+'">Room '+number+' · '+escape(room.name)+'</a>';
  }

  function itemMarkup(item,bossIndex,itemIndex) {
    const quality=qualityLabels[item.quality] ? item.quality : 'common';
    const fits=(item.fits??[]).map(fit=>'<span>'+escape(fit)+'</span>').join('');
    const level=item.ilvl?'Item level '+item.ilvl:item.level?'Level '+item.level:'';
    return '<li data-loot-classes="'+escape(itemClasses(item).join('|'))+'"><button type="button" class="loot-item quality-'+quality+'" data-boss="'+bossIndex+'" data-item="'+itemIndex+'" aria-expanded="false" aria-controls="loot-popover"><span class="loot-item-main">'+itemIcon(item)+'<span class="loot-item-copy">'+
      '<span class="loot-item-line"><strong>'+escape(item.name)+'</strong><span>'+escape(item.type)+(level?' · '+level:'')+'</span></span>'+
      '<span class="loot-fits" aria-label="Recommended for">'+fits+'</span></span></span></button></li>';
  }

  function render(target,{icon}={}) {
    const data=lootFor(target);
    const chest=icon?icon('loot'):'';
    if (!data?.bosses?.length) {
      return '<div class="sheet-body loot-body"><section class="loot-view" aria-labelledby="loot-title"><header class="loot-heading">'+chest+'<div><h2 id="loot-title">Notable loot</h2><p>No notable drops are listed for this dungeon yet.</p></div></header></section></div>';
    }
    const itemCount=data.bosses.reduce((count,boss)=>count+(boss.items?.length??0),0);
    const classes=availableClasses();
    if (!classes.includes(classFilter)) classFilter='';
    const classOptions='<option value="">All classes</option>'+classes.map(name=>'<option value="'+escape(name)+'"'+(name===classFilter?' selected':'')+'>'+escape(name)+'</option>').join('');
    const sources=(data.sources??[]).map(source=>'<a href="'+escape(source.url)+'" target="_blank" rel="noopener noreferrer">'+escape(source.label)+'</a>').join('');
    const bosses=data.bosses.map((boss,bossIndex)=>'<section class="loot-boss" data-loot-boss aria-labelledby="loot-boss-'+bossIndex+'"><header><div><h3 id="loot-boss-'+bossIndex+'">'+escape(boss.name)+'</h3>'+roomReference(target,boss)+'</div><span data-loot-count>'+boss.items.length+' '+(boss.items.length===1?'item':'items')+'</span></header><ul>'+boss.items.map((item,itemIndex)=>itemMarkup(item,bossIndex,itemIndex)).join('')+'</ul></section>').join('');
    return '<div class="sheet-body loot-body"><section class="loot-view" aria-labelledby="loot-title"><header class="loot-heading">'+chest+'<div class="loot-heading-copy"><h2 id="loot-title">Notable loot</h2><p><span data-loot-summary>'+itemCount+' useful drops</span>, grouped by boss. Focus, point, or tap an item for full details.</p></div><label class="loot-class-filter">Class<select data-loot-filter>'+classOptions+'</select></label></header>'+
      (data.note?'<p class="loot-note">'+escape(data.note)+'</p>':'')+'<div class="loot-groups">'+bosses+'</div><div class="loot-empty" hidden aria-live="polite"><p>No notable items match <strong data-filter-name></strong> in this dungeon.</p><button type="button" data-reset-class>Show all classes</button></div>'+
      (sources?'<footer class="loot-sources"><strong>Loot sources</strong><div>'+sources+'</div></footer>':'')+'</section></div>';
  }

  function detailMarkup(item) {
    const quality=qualityLabels[item.quality] ? item.quality : 'common';
    const facts=[];
    if (item.type) facts.push(item.type);
    if (item.ilvl) facts.push('Item level '+item.ilvl);
    if (item.level) facts.push('Requires level '+item.level);
    const details=(item.details??[]).map(detail=>'<li>'+escape(detail)+'</li>').join('');
    const fits=(item.fits??[]).map(fit=>'<span>'+escape(fit)+'</span>').join('');
    const source=sourceFor(item);
    return '<button type="button" class="loot-popover-close" aria-label="Close item details">×</button><div class="loot-popover-heading">'+itemIcon(item)+'<header><span class="loot-quality">'+qualityLabels[quality]+'</span><h3 class="quality-'+quality+'">'+escape(item.name)+'</h3><p>'+facts.map(escape).join(' · ')+'</p></header></div>'+
      (details?'<ul class="loot-facts">'+details+'</ul>':'')+(fits?'<div class="loot-popover-fits"><strong>Good fit</strong><div>'+fits+'</div></div>':'')+
      (source?'<a class="loot-evidence" href="'+escape(source)+'" target="_blank" rel="noopener noreferrer">Item record</a>':'');
  }

  function position() {
    if (!anchor || popover.hidden || !anchor.isConnected) return close();
    const gap=8, edge=8, rect=anchor.getBoundingClientRect();
    if (rect.bottom<0 || rect.top>window.innerHeight || rect.right<0 || rect.left>window.innerWidth) return close();
    popover.style.maxHeight=Math.max(160,window.innerHeight-edge*2)+'px';
    const box=popover.getBoundingClientRect();
    let top=rect.bottom+gap;
    if (top+box.height>window.innerHeight-edge && rect.top-box.height-gap>=edge) top=rect.top-box.height-gap;
    top=Math.max(edge,Math.min(top,window.innerHeight-box.height-edge));
    const left=Math.max(edge,Math.min(rect.left,window.innerWidth-box.width-edge));
    popover.style.left=Math.round(left)+'px';
    popover.style.top=Math.round(top)+'px';
    popover.style.visibility='visible';
  }

  function show(button,stick=false) {
    const item=itemFor(button);
    if (!item) return;
    if (anchor!==button) anchor?.setAttribute('aria-expanded','false');
    anchor=button;
    pinned=stick;
    clearTimeout(closeTimer);
    popover.innerHTML=detailMarkup(item);
    popover.setAttribute('aria-label',item.name+' details');
    popover.hidden=false;
    popover.style.visibility='hidden';
    button.setAttribute('aria-expanded','true');
    requestAnimationFrame(position);
  }

  function close(returnFocus=false) {
    clearTimeout(closeTimer);
    const previous=anchor;
    previous?.setAttribute('aria-expanded','false');
    anchor=null;
    pinned=false;
    popover.hidden=true;
    popover.style.visibility='hidden';
    if (returnFocus && previous?.isConnected) {
      suppressFocus=true;
      previous.focus({preventScroll:true});
    }
  }

  function scheduleClose() {
    clearTimeout(closeTimer);
    if (!pinned) closeTimer=setTimeout(()=>close(),140);
  }

  function applyFilter() {
    if (!root) return;
    close();
    let total=0, bossTotal=0;
    root.querySelectorAll('[data-loot-boss]').forEach(boss=>{
      let count=0;
      boss.querySelectorAll('li[data-loot-classes]').forEach(row=>{
        const matches=!classFilter || row.dataset.lootClasses.split('|').includes(classFilter);
        row.hidden=!matches;
        if (matches) count++;
      });
      boss.hidden=count===0;
      if (count) bossTotal++;
      total+=count;
      const countNode=boss.querySelector('[data-loot-count]');
      countNode.textContent=count+' '+(count===1?'item':'items');
    });
    const summary=root.querySelector('[data-loot-summary]');
    if (summary) summary.textContent=total+' useful '+(total===1?'drop':'drops');
    const empty=root.querySelector('.loot-empty');
    if (empty) {
      empty.hidden=total>0 || !classFilter;
      empty.querySelector('[data-filter-name]').textContent=classFilter;
    }
    root.querySelector('.loot-groups')?.classList.toggle('is-empty',bossTotal===0);
  }

  function saveFilter(value) {
    classFilter=value;
    try {
      if (value) sessionStorage.setItem('atlas-loot-class',value);
      else sessionStorage.removeItem('atlas-loot-class');
    } catch {}
    applyFilter();
  }

  function bind(content,target) {
    root=content;
    sheet=target;
    close();
    if (!root) return;
    root.addEventListener('pointerover',event=>{
      const button=event.target.closest('.loot-item');
      if (hoverCapable && button && event.pointerType!=='touch' && !button.contains(event.relatedTarget) && button!==anchor) show(button,false);
    });
    root.addEventListener('pointerout',event=>{
      const button=event.target.closest('.loot-item');
      if (hoverCapable && button && !button.contains(event.relatedTarget)) scheduleClose();
    });
    root.addEventListener('focusin',event=>{
      const button=event.target.closest('.loot-item');
      if (!button) return;
      if (suppressFocus) suppressFocus=false;
      else show(button,false);
    });
    root.addEventListener('focusout',event=>{
      if (event.target.closest('.loot-item') && !popover.contains(event.relatedTarget)) scheduleClose();
    });
    root.addEventListener('click',event=>{
      if (event.target.closest('[data-reset-class]')) {
        const select=root.querySelector('[data-loot-filter]');
        select.value='';
        saveFilter('');
        select.focus();
        return;
      }
      const button=event.target.closest('.loot-item');
      if (!button) return;
      if (anchor===button && pinned) close();
      else {
        show(button,true);
        if (event.detail===0) requestAnimationFrame(()=>popover.focus({preventScroll:true}));
      }
    });
    root.querySelector('[data-loot-filter]')?.addEventListener('change',event=>saveFilter(event.target.value));
    applyFilter();
  }

  popover.addEventListener('pointerenter',()=>clearTimeout(closeTimer));
  popover.addEventListener('pointerleave',scheduleClose);
  popover.addEventListener('click',event=>{if(event.target.closest('.loot-popover-close')) close(true);});
  popover.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close(true);}});
  document.addEventListener('pointerdown',event=>{
    if (!popover.hidden && !popover.contains(event.target) && !event.target.closest('.loot-item')) close();
  });
  document.addEventListener('keydown',event=>{
    if (event.key==='Escape' && !popover.hidden) close(popover.contains(document.activeElement));
  });
  window.addEventListener('scroll',position,true);
  window.addEventListener('resize',position);

  globalThis.lootView={render,bind,dismiss:close};
})();
