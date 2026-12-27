local E=FC
local M=FCMarket
local frame=CreateFrame("Frame")
local state,ui,body,scrollChild,tab,dirty,gearPending,gearWaiting,gearInitialStarted
local function now() return (GetServerTime and GetServerTime()) or time() end
local function safe(fn,...)
  if type(fn)~="function" then return nil end
  local ok,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q=pcall(fn,...)
  if ok then return a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q end
end
local function usable(v) return not (issecretvalue and issecretvalue(v)) end
local function idFrom(link) return type(link)=="string" and usable(link) and tonumber(link:match("item:(%d+)")) end
local function itemInfo(id)
  local fn=(C_Item and C_Item.GetItemInfo) or GetItemInfo
  local name,link,q,lvl,req,cls,sub,stack,slot,icon,sell,classID,subID,bind=safe(fn,id)
  return {name=name,link=link,q=q,lvl=lvl,req=req,cls=cls,sub=sub,slot=slot,sell=sell,classID=classID,subID=subID,bind=bind}
end
local function skill(name,rank,max)
  if type(name)=="string" and usable(name) and type(rank)=="number" and usable(rank) and type(max)=="number" and usable(max) and max>1 then
    state.skills[name]={rank=rank,max=max,seen=now()}
  end
end
local function readSkills()
  if GetProfessions and GetProfessionInfo then
    local a,b,c,d,e,f=safe(GetProfessions)
    for _,idx in pairs({a,b,c,d,e,f}) do
      local name,_,rank,max=safe(GetProfessionInfo,idx); skill(name,rank,max)
    end
  end
  local t=C_TradeSkillUI
  if t and t.GetProfessionInfoBySkillLineID then
    for _,id in ipairs({171,182,186,393,356,185,129,164,165,197,202,333}) do
      local p=safe(t.GetProfessionInfoBySkillLineID,id)
      if type(p)=="table" and type(p.skillLevel)=="number" and usable(p.skillLevel) and p.skillLevel>0 then skill(p.professionName,p.skillLevel,p.maxSkillLevel) end
    end
  end
  local api=C_SkillInfo or {}
  local count=safe(api.GetNumSkillLines or GetNumSkillLines) or 0
  local get=api.GetSkillLineInfo or GetSkillLineInfo
  if type(count)=="number" and usable(count) then for i=1,count do
    local a,b,c,d,e,f,g=safe(get,i)
    if type(a)=="table" then
      if not a.isHeader then skill(a.skillLineName or a.name,a.skillRank or a.rank or a.skillLevel,a.maxRank or a.skillMaxRank or a.maxSkillLevel) end
    elseif type(a)=="string" and not b then skill(a,d,g) end
  end end
end
local function readRecipes()
  local t=C_TradeSkillUI
  if not t or safe(t.IsTradeSkillLinked) or safe(t.IsTradeSkillGuild) or safe(t.IsNPCCrafting) then return end
  local p=safe(t.GetChildProfessionInfo) or safe(t.GetBaseProfessionInfo)
  if type(p)~="table" then return end
  local prof=p.professionName or p.name
  if type(prof)~="string" then return end
  skill(prof,p.skillLevel,p.maxSkillLevel)
  local ids=safe(t.GetAllRecipeIDs) or safe(t.GetFilteredRecipeIDs)
  if type(ids)~="table" then return end
  for _,rid in ipairs(ids) do
    local r=safe(t.GetRecipeInfo,rid)
    if r and r.learned and not r.disabled and not r.isGatheringRecipe and not r.isEnchantingRecipe and not r.isSalvageRecipe then
      local s=safe(t.GetRecipeSchematic,rid,false)
      local output=s and (s.outputItemID or idFrom(safe(t.GetRecipeItemLink,rid)))
      local mats={}; local simple=true
      if s and output and type(s.reagentSlotSchematics)=="table" then
        for _,slot in ipairs(s.reagentSlotSchematics) do
          local choices=slot.reagents or {}; local a=choices[1]
          if #choices~=1 or not a or not a.itemID or not slot.quantityRequired or slot.quantityRequired<1 then simple=false; break end
          mats[#mats+1]={id=a.itemID,qty=slot.quantityRequired}
        end
        if simple and #mats>0 then state.recipes[rid]={id=rid,name=r.name or tostring(rid),prof=prof,output=output,qty=s.quantityMin or 1,mats=mats,difficulty=r.relativeDifficulty,canSkillUp=r.canSkillUp,seen=now(),rank=state.skills[prof] and state.skills[prof].rank} end
      end
    elseif r and r.learned==false then state.recipes[rid]=nil end
  end
  state.recipeSeen[prof]=now()
end
local function readBags()
  local bags,counts={},{}
  local C=C_Container
  if not C or not C.GetContainerNumSlots or not C.GetContainerItemInfo then return nil,nil end
  for b=0,NUM_BAG_SLOTS or 4 do
    for slot=1,(safe(C.GetContainerNumSlots,b) or 0) do
      local a=safe(C.GetContainerItemInfo,b,slot)
      if a and a.itemID and usable(a.itemID) and usable(a.stackCount) then
        local id=a.itemID; local inf=itemInfo(a.hyperlink or id); local bound=a.isBound
        if not usable(bound) then bound=nil end
        if bound==nil and ItemLocation and C_Item and C_Item.IsBound then
          local loc=safe(ItemLocation.CreateFromBagAndSlot,ItemLocation,b,slot)
          if loc then bound=safe(C_Item.IsBound,loc); if not usable(bound) then bound=nil end end
        end
        local qi=safe(C.GetContainerItemQuestInfo,b,slot)
        local quest=type(qi)=="table" and qi.isQuestItem or inf.classID==12
        -- A BoP item is not assumed tradeable even if a cached binding field is absent.
        if inf.bind==1 or inf.bind==4 then bound=true end
        local link=a.hyperlink or inf.link or ""; local key=tostring(id)..":"..tostring(bound)..":"..tostring(quest)..":"..link
        local it=bags[key] or {id=id,name=inf.name or (M.items[id] or {}).name or ("Item "..id),count=0,bound=bound,quest=quest,sell=inf.sell or (M.items[id] or {}).sell,link=link}
        it.count=it.count+(a.stackCount or 1); bags[key]=it
        if not quest then counts[id]=(counts[id] or 0)+(a.stackCount or 1) end
      end
    end
  end
  local list={}; for _,a in pairs(bags) do list[#list+1]=a end
  table.sort(list,function(a,b) return a.name<b.name end)
  return list,counts
end
local requested={}
local slots={INVTYPE_HEAD=1,INVTYPE_NECK=2,INVTYPE_SHOULDER=3,INVTYPE_CHEST=5,INVTYPE_ROBE=5,INVTYPE_WAIST=6,INVTYPE_LEGS=7,INVTYPE_FEET=8,INVTYPE_WRIST=9,INVTYPE_HAND=10,INVTYPE_FINGER=11,INVTYPE_TRINKET=13,INVTYPE_CLOAK=15,INVTYPE_WEAPON=16,INVTYPE_2HWEAPON=16,INVTYPE_WEAPONMAINHAND=16,INVTYPE_HOLDABLE=17}
local function itemStats(link)
  local f=(C_Item and C_Item.GetItemStats) or GetItemStats
  local s=safe(f,link)
  if type(s)~="table" and f~=GetItemStats then s=safe(GetItemStats,link) end
  return type(s)=="table" and s or nil
end
local function score(link)
  local s=itemStats(link); if not s then return nil end
  local function v(k) local n=s[k]; return type(n)=="number" and n or 0 end
  return 2*v("ITEM_MOD_AGILITY_SHORT")+1.7*v("ITEM_MOD_STAMINA_SHORT")+1.2*v("ITEM_MOD_STRENGTH_SHORT")+0.15*v("ITEM_MOD_INTELLECT_SHORT")+0.04*v("ITEM_MOD_ARMOR_SHORT")
end
local function cleanTooltipText(text)
  if type(text)~="string" or not usable(text) then return nil end
  text=text:gsub("|c%x%x%x%x%x%x%x%x",""):gsub("|r",""):gsub("\194\160"," "):gsub("%s+"," ")
  return text:match("^%s*(.-)%s*$")
end
local function tooltipDPS(data)
  if GetLocale and safe(GetLocale)~="enUS" then return nil end
  if type(data)~="table" or type(data.lines)~="table" then return nil end
  local damageMin,damageMax,speed
  for _,line in ipairs(data.lines) do if type(line)=="table" then
    for _,raw in ipairs({line.leftText,line.rightText}) do
      local text=cleanTooltipText(raw); local lower=text and text:lower()
      if lower then
        if lower:sub(1,1)=="(" and lower:sub(-1)==")" then lower=cleanTooltipText(lower:sub(2,-2)) end
        local value=lower:match("^([%d,]+%.?%d*) damage per second$")
        value=value and tonumber((value:gsub(",","")))
        if value and value>0 and value<math.huge then return value end
        local a,b=lower:match("^([%d,]+%.?%d*) *%- *([%d,]+%.?%d*) damage$")
        if a and b then damageMin=tonumber((a:gsub(",",""))); damageMax=tonumber((b:gsub(",",""))) end
        local v=lower:match("^speed ([%d,]+%.?%d*)$") or lower:match("^([%d,]+%.?%d*) speed$")
        if v then speed=tonumber((v:gsub(",",""))) end
      end
    end
  end end
  if damageMin and damageMax and speed and damageMin>=0 and damageMax>=damageMin and speed>0 then
    local value=(damageMin+damageMax)/(2*speed)
    if value>0 and value<math.huge then return value end
  end
end
local function weaponDPS(link,data)
  local s=link and itemStats(link); local n=s and s.ITEM_MOD_DAMAGE_PER_SECOND_SHORT
  if type(n)=="number" and usable(n) and n>0 and n<math.huge then return n end
  return tooltipDPS(data)
end
local function itemLocationLink(slot)
  if not (ItemLocation and ItemLocation.CreateFromEquipmentSlot and C_Item and C_Item.GetItemLink) then return nil end
  local loc=safe(ItemLocation.CreateFromEquipmentSlot,ItemLocation,slot)
  local link=loc and safe(C_Item.GetItemLink,loc)
  return type(link)=="string" and usable(link) and link or nil
end
local function equippedLink(slot)
  local link=itemLocationLink(slot) or safe(GetInventoryItemLink,"player",slot)
  if type(link)=="string" and usable(link) then return link end
  local t=C_TooltipInfo
  local data=t and safe(t.GetInventoryItem,"player",slot)
  link=type(data)=="table" and data.hyperlink or nil
  return type(link)=="string" and usable(link) and link or nil
end
local function equippedWeapon()
  local link=equippedLink(16); local t=C_TooltipInfo; local data=t and safe(t.GetInventoryItem,"player",16)
  local name=link and itemInfo(link).name
  if not name and type(data)=="table" and type(data.lines)=="table" and data.lines[1] then name=cleanTooltipText(data.lines[1].leftText) end
  return link,data,type(name)=="string" and name or nil
end
local function candidateTooltip(id,link)
  local t=C_TooltipInfo; if not t then return nil end
  local data=safe(t.GetItemByID,id)
  if type(data)~="table" and link then data=safe(t.GetHyperlink,link) end
  return type(data)=="table" and data or nil
end
local function normalizeWeaponScan(scan)
  if type(scan)~="table" or scan.druid~=true then return nil end
  local eligible=type(scan.eligible)=="number" and math.max(0,math.floor(scan.eligible)) or 0
  local measured=type(scan.measured)=="number" and math.max(0,math.min(eligible,math.floor(scan.measured))) or 0
  local dps=type(scan.equippedDPS)=="number" and usable(scan.equippedDPS) and scan.equippedDPS>0 and scan.equippedDPS<math.huge and scan.equippedDPS or nil
  return {druid=true,equippedName=type(scan.equippedName)=="string" and scan.equippedName or nil,equippedDPS=dps,eligible=eligible,measured=measured}
end
local function wantedMarketSub(x)
  if x.cls=="Armor" then return x.sub=="Leather" or x.sub=="Miscellaneous" end
  if x.cls~="Weapon" or type(x.sub)~="string" then return false end
  return not not (x.sub:find("Mace",1,true) or x.sub:find("Staff",1,true) or x.sub:find("Staves",1,true) or x.sub:find("Dagger",1,true) or x.sub:find("Fist",1,true))
end
local function gear()
  local list,weapons={},{}; local level=safe(UnitLevel,"player"); local money=safe(GetMoney); local _,class=safe(UnitClass,"player")
  if type(level)~="number" or not usable(level) or level<1 or type(money)~="number" or not usable(money) or type(M)~="table" or type(M.items)~="table" then return nil,false end
  local budget=math.min(state.budget or 2000,money); local minLevel=math.max(1,level-3)
  if class~="DRUID" then return list,true end -- deliberately druid-only profile for now
  local equippedWeaponLink,equippedWeaponTooltip,equippedWeaponName=equippedWeapon()
  local equippedWeaponDPS=weaponDPS(equippedWeaponLink,equippedWeaponTooltip)
  local weaponScan={druid=true,equippedName=equippedWeaponName,equippedDPS=equippedWeaponDPS,eligible=0,measured=0}
  local ids={}; for id,x in pairs(M.items) do
    if x.q=="UNCOMMON" and x.ask and x.ask>0 and x.ask<=budget and (x.cls=="Armor" or x.cls=="Weapon") and type(x.lvl)=="number" and x.lvl>=minLevel and x.lvl<=level+20 then ids[#ids+1]=id end
  end
  -- Prefer likely usable subgroups and item levels near this character before
  -- applying the bounded cache/API budget. Exact eligibility still comes from
  -- the client item data below.
  table.sort(ids,function(a,b)
    local x,y=M.items[a],M.items[b]; local wx,wy=wantedMarketSub(x),wantedMarketSub(y)
    if wx~=wy then return wx end
    local dx,dy=math.abs(x.lvl-(level+3)),math.abs(y.lvl-(level+3))
    if dx~=dy then return dx<dy end
    return x.ask<y.ask
  end)
  local checked,missing=0,0
  for _,id in ipairs(ids) do
    if checked>=200 then break end; checked=checked+1
    local a=itemInfo(id); local slot=slots[a.slot]
    if not a.name then
      missing=missing+1
      if not requested[id] and C_Item and C_Item.RequestLoadItemDataByID then requested[id]=true; gearWaiting=(gearWaiting or 0)+1; safe(C_Item.RequestLoadItemDataByID,id) end
    end
    local inBand=type(a.req)=="number" and usable(a.req) and a.req>=minLevel and a.req<=level
    -- Fixed armor / jewelry / cloaks; weapon DPS is compared separately below.
    if a.name and inBand and slot and slot<16 and a.classID==4 and (a.subID==2 or a.subID==0 or a.slot=="INVTYPE_CLOAK") and a.bind~=1 then
      local current=equippedLink(slot); local base=current and score(current) or (not current and 0 or nil)
      if slot==11 or slot==13 then local other=equippedLink(slot+1); local v=other and score(other) or (not other and 0 or nil); if base and v then base=math.min(base,v) else base=nil end end
      local s=score(a.link or id); local delta=s and base and s-base or nil
      if delta and delta>0 then list[#list+1]={id=id,name=a.name,price=M.items[id].ask,req=a.req,delta=delta,slot=a.slot} end
    elseif a.name and inBand and slot==16 and a.classID==2 and (a.subID==4 or a.subID==5 or a.subID==10 or a.subID==15 or a.subID==13) and a.bind~=1 then
      weaponScan.eligible=weaponScan.eligible+1
      local candidateLink=a.link or id; local candidate=weaponDPS(candidateLink,candidateTooltip(id,candidateLink))
      if candidate and equippedWeaponDPS then
        weaponScan.measured=weaponScan.measured+1
        if candidate>equippedWeaponDPS then weapons[#weapons+1]={id=id,name=a.name,price=M.items[id].ask,req=a.req,slot=a.slot,weaponDPS=candidate,equippedDPS=equippedWeaponDPS} end
      end
    end
  end
  table.sort(list,function(a,b) return a.delta/a.price>b.delta/b.price end)
  table.sort(weapons,function(a,b) return (a.weaponDPS-a.equippedDPS)/a.price>(b.weaponDPS-b.equippedDPS)/b.price end)
  -- Keep a separate small shortlist of reliably measured physical-DPS upgrades.
  for i=1,math.min(10,#weapons) do table.insert(list,math.min(i,#list+1),weapons[i]) end
  list.weaponScan=normalizeWeaponScan(weaponScan)
  return list,missing==0
end
local function validGearRows(rows)
  local level=safe(UnitLevel,"player"); if type(level)~="number" or not usable(level) or level<1 then return rows or {} end
  local minLevel=math.max(1,level-3); local valid={}
  for _,x in ipairs(rows or {}) do
    local armor=type(x.delta)=="number" and usable(x.delta) and x.delta>0
    local weapon=type(x.weaponDPS)=="number" and type(x.equippedDPS)=="number" and usable(x.weaponDPS) and usable(x.equippedDPS) and x.weaponDPS>x.equippedDPS
    if type(x.req)=="number" and usable(x.req) and x.req>=minLevel and x.req<=level and (armor or weapon) then valid[#valid+1]=x end
  end
  valid.weaponScan=normalizeWeaponScan(rows and rows.weaponScan)
  return valid
end
local function enc(v) return (tostring(v==nil and "" or v):gsub("[^%w_.%-]",function(c) return string.format("%%%02X",string.byte(c)) end)) end
local function allocateActions(bags,reserve,saleReserve)
  local remaining,sales={},{}; for id,n in pairs(reserve) do remaining[id]=n end; for id,n in pairs(saleReserve) do sales[id]=n end
  for _,a in ipairs(bags) do if a.bound==true and not a.quest then local n=math.min(a.count,remaining[a.id] or 0); remaining[a.id]=math.max(0,(remaining[a.id] or 0)-n); sales[a.id]=math.max(0,(sales[a.id] or 0)-(a.count-n)) end end
  for _,a in ipairs(bags) do
    a.action,a.value=E.action(M,a,remaining,sales)
    if a.bound==false and not a.quest then local n=math.min(a.count,remaining[a.id] or 0); remaining[a.id]=math.max(0,(remaining[a.id] or 0)-n); sales[a.id]=math.max(0,(sales[a.id] or 0)-(a.count-n)) end
  end
end
local function export(bags,level,profit,reserve,gears)
  local rows={}; local function add(...) local a={...}; local t={}; for i=1,select("#",...) do t[i]=enc(a[i]) end; rows[#rows+1]=table.concat(t,"|") end
  add("meta",now(),UnitName("player"),GetRealmName(),UnitLevel("player"),GetMoney(),M.timestamp,GetZoneText(),M.key,state.budget)
  for name,s in pairs(state.skills) do add("skill",name,s.rank,s.max,s.seen,state.goals[name]) end
  for _,a in ipairs(bags) do add("bag",a.id,a.name,a.count,a.action,E.price(M,a.id),a.value,a.sell,(M.items[a.id] or {}).vol) end
  for _,x in ipairs(level) do add("level",x.r.name,x.r.prof,x.r.difficulty,x.perPoint,x.cash,x.available,x.batch,x.r.id) end
  for _,x in ipairs(profit) do
    add("profit",x.r.name,x.r.prof,x.margin,x.cash,x.available,(M.items[x.r.output] or {}).vol,x.r.id,x.channel,x.saleBatch)
    if type(x.r.mats)=="table" then for _,m in ipairs(x.r.mats) do if type(m)=="table" and m.id~=nil then add("material",x.r.id,m.id,(M.items[m.id] or {}).name or itemInfo(m.id).name or m.id,m.qty) end end end
  end
  for id,n in pairs(reserve) do add("reserve",id,(M.items[id] or {}).name or itemInfo(id).name or id,n) end
  for _,x in ipairs(gears) do
    add("gear",x.id,x.name,x.price,x.req,x.delta,x.slot)
    if x.weaponDPS and x.equippedDPS and x.weaponDPS>x.equippedDPS then add("weapon",x.id,x.weaponDPS,x.equippedDPS) end
  end
  local scan=normalizeWeaponScan(gears.weaponScan)
  if scan then add("weaponscan",scan.equippedName,scan.equippedDPS,scan.eligible,scan.measured) end
  FCExport=table.concat(rows,";")
end
local function draw(skipGearRefresh)
  if not state then return end
  if InCombatLockdown and InCombatLockdown() then dirty=true; return end
  readSkills()
  local bags,counts=readBags(); if not bags then return end
  -- A cached difficulty is valid only at the same profession rank.
  local recipes={}; for id,r in pairs(state.recipes) do
    local copy={}; for k,v in pairs(r) do copy[k]=v end
    if not state.skills[r.prof] or r.rank~=state.skills[r.prof].rank then copy.difficulty=nil end
    recipes[id]=copy
  end
  local lev,profit,reserve,saleReserve,salePlan=E.plan(M,recipes,counts,state.skills,state.goals,GetMoney())
  local gears=validGearRows(state.gear); state.gear=gears
  if gearPending and not skipGearRefresh then
    local refreshed,complete=gear(); gearPending=false
    if refreshed then
      if #refreshed>0 or complete or #gears==0 then gears=refreshed else gears.weaponScan=refreshed.weaponScan end
      state.gear=gears
    end
  end
  allocateActions(bags,reserve,saleReserve)
  export(bags,lev,profit,reserve,gears)
  if not ui or not ui:IsShown() then return end
  local lines={}; local function line(s) lines[#lines+1]=s end
  local age=M.timestamp>0 and math.floor((now()-M.timestamp)/60) or nil
  line("|cffffcc66"..UnitName("player").."  Lv "..UnitLevel("player").."  |  "..E.money(GetMoney()).."|r")
  line("Market: "..M.key.."  |  "..(age and (age.." min old"..(age>120 and " (STALE)" or "")) or "NO PRICES - run sync.py then /reload"))
  line("Data: auctionhouse.tk.gg / Blizzard. Listed prices, not guaranteed sales.\n")
  if tab=="Bags" then
    local total=0; table.sort(bags,function(a,b) return (E.price(M,a.id) or 0)*a.count>(E.price(M,b.id) or 0)*b.count end)
    for _,a in ipairs(bags) do local act,val=a.action,a.value; if val then total=total+val end; line(a.name.." x"..a.count.."  |  "..E.money(E.price(M,a.id)).." each  |  "..act) end
    line("\nTradeable priced bag value after 5% cut: "..E.money(total))
  elseif tab=="Skills" then
    for name,s in pairs(state.skills) do if state.goals[name] or name=="Alchemy" or name=="Herbalism" or name=="Mining" or name=="Skinning" or name=="Fishing" or name=="Cooking" then line(name.."  "..s.rank.." / "..s.max.."  Goal: "..(state.goals[name] or s.max)) end end
    line("\nOpen Skills / each profession with filters cleared to refresh.\nSkill odds are estimates (orange 100%, yellow 75%, green 25%).")
    line("|cffffcc66Next skill-ups (estimated net cost per point)|r")
    for i,x in ipairs(lev) do if i<=25 then line(x.r.name.."  |  "..E.money(x.perPoint).." / point  |  "..E.money(x.cash).." cash  |  "..x.available.." ready"..(x.batch and "  |  Reserve "..x.batch.." crafts" or "")) end end
    if #lev==0 then line("No priced skill-up recipes. Open Alchemy; check skill rank, goals and market sync.") end
    line("\n|cffffcc66Reserved materials (next batch)|r")
    for id,n in pairs(reserve) do line(((M.items[id] or {}).name or itemInfo(id).name or id).."  "..(counts[id] or 0).." / "..n.."  |  Need "..math.max(0,n-(counts[id] or 0))) end
  elseif tab=="Craft" then
    line("|cffffcc66Known recipes, ranked by estimated margin|r")
    if salePlan then line("Suggested sale batch: "..salePlan.saleBatch.." x "..salePlan.r.name.." ("..salePlan.channel..")") end
    for i,x in ipairs(profit) do if i<=40 then line(x.r.name.."  |  +"..E.money(x.margin).."  |  "..E.money(x.cash).." cash  |  "..x.available.." ready  |  "..x.channel.."  |  "..tostring((M.items[x.r.output] or {}).vol or "?").." sold/24h est.") end end
    line("\nMargin includes material opportunity cost and 5% cut, not failed deposits. Respect skill reserves.")
  elseif tab=="Gather" then
    local s=state.skills.Herbalism; line("Herbalism "..(s and s.rank or "unknown").."  |  green/yellow thresholds approximate\n")
    local herbs={}; for _,h in ipairs(E.herbs) do herbs[#herbs+1]=h end
    table.sort(herbs,function(a,b) return (E.price(M,a[1]) or 0)>(E.price(M,b[1]) or 0) end)
    for _,h in ipairs(herbs) do if s and h[3]<=s.rank then local id=h[1]; line(h[2].."  |  "..E.money(E.price(M,id)).."  |  "..(reserve[id] and "Need "..math.max(0,reserve[id]-(counts[id] or 0)).." for skill" or (saleReserve[id] and "CRAFT / sell surplus" or "Check sale price"))) end end
    if s then local nextH; for _,h in ipairs(E.herbs) do if h[3]>s.rank then nextH=h; break end end; if nextH then line("\nNext unlock: "..nextH[2].." at "..nextH[3]) end end
    line("\nRare bonus drops: check Bags. No assumed drop rates or guaranteed gold/hour.")
  elseif tab=="Gear" then
    line("|cffffcc66Feral armor bargains | Budget "..E.money(state.budget).." per item|r")
    line("Estimated base-stat armor or physical weapon-DPS improvement; inspect restrictions and listing at AH.\n")
    for i,x in ipairs(gears) do if i<=35 then line(x.name.."  |  "..E.money(x.price).."  |  Lv "..x.req.."  |  "..(x.delta and "+"..string.format("%.1f",x.delta).." pts" or "+"..string.format("%.2f",x.weaponDPS-x.equippedDPS).." weapon DPS")) end end
    local scan=normalizeWeaponScan(gears.weaponScan); if scan then line("\nWeapon scan: "..(scan.equippedName or "unknown weapon").."  |  "..(scan.equippedDPS and string.format("%.2f DPS",scan.equippedDPS) or "DPS unavailable").."  |  "..scan.measured.." / "..scan.eligible.." candidates measured") end
    if #gears==0 then line("No cached qualifying near-level upgrades; wait for item info or increase /fc budget.") end
  end
  body:SetText(table.concat(lines,"\n")); scrollChild:SetHeight(math.max(400,body:GetStringHeight()+20))
end
local function makeUI()
  ui=CreateFrame("Frame","ForeverCompanionWindow",UIParent,"BackdropTemplate")
  ui:SetSize(740,480); ui:SetPoint("CENTER"); ui:SetFrameStrata("DIALOG"); ui:SetMovable(true); ui:EnableMouse(true); ui:RegisterForDrag("LeftButton"); ui:SetScript("OnDragStart",ui.StartMoving); ui:SetScript("OnDragStop",ui.StopMovingOrSizing)
  ui:SetBackdrop({bgFile="Interface\\DialogFrame\\UI-DialogBox-Background",edgeFile="Interface\\DialogFrame\\UI-DialogBox-Border",edgeSize=24,insets={left=8,right=8,top=8,bottom=8}})
  local title=ui:CreateFontString(nil,"OVERLAY","GameFontNormalLarge"); title:SetPoint("TOPLEFT",18,-16); title:SetText("Forever Companion")
  local close=CreateFrame("Button",nil,ui,"UIPanelCloseButton"); close:SetPoint("TOPRIGHT",-4,-4)
  for i,t in ipairs({"Bags","Skills","Craft","Gather","Gear"}) do local b=CreateFrame("Button",nil,ui,"UIPanelButtonTemplate"); b:SetSize(104,24); b:SetPoint("TOPLEFT",16+(i-1)*109,-44); b:SetText(t); b:SetScript("OnClick",function() tab=t; if t=="Gear" then gearPending=true end; draw() end) end
  local scroll=CreateFrame("ScrollFrame",nil,ui,"UIPanelScrollFrameTemplate"); scroll:SetPoint("TOPLEFT",20,-82); scroll:SetPoint("BOTTOMRIGHT",-32,20)
  local child=CreateFrame("Frame",nil,scroll); scrollChild=child; child:SetSize(675,400); scroll:SetScrollChild(child)
  body=child:CreateFontString(nil,"OVERLAY","GameFontHighlight"); body:SetPoint("TOPLEFT"); body:SetWidth(675); body:SetJustifyH("LEFT"); body:SetJustifyV("TOP"); body:SetSpacing(4)
  -- Keep scroll child height synchronized with the text.
  ui:Hide()
end
local function schedule() dirty=true end
frame:SetScript("OnEvent",function(_,event,arg,success)
  if event=="ADDON_LOADED" and arg=="ForeverCompanion" then
    FCState=FCState or {}; state=FCState; state.skills=state.skills or {}; state.recipes=state.recipes or {}; state.recipeSeen=state.recipeSeen or {}; state.goals=state.goals or {Alchemy=75}; state.budget=state.budget or 2000; state.gear=state.gear or {}; tab="Bags"; makeUI(); schedule()
    print("Forever Companion: /fc opens dashboard. Open each profession once; /fc help for commands.")
  elseif state then
    if (event=="PLAYER_LOGIN" or event=="PLAYER_ENTERING_WORLD") and not gearInitialStarted then gearInitialStarted=true; gearPending=true end
    if (event=="TRADE_SKILL_SHOW" or event=="TRADE_SKILL_LIST_UPDATE" or event=="TRADE_SKILL_DATA_SOURCE_CHANGED") and not (InCombatLockdown and InCombatLockdown()) then readSkills(); readRecipes() end
    if event=="PLAYER_EQUIPMENT_CHANGED" or event=="PLAYER_LEVEL_UP" then state.gear={}; gearPending=true end
    if event=="GET_ITEM_INFO_RECEIVED" and requested[arg]==true then requested[arg]=success==false and "failed" or "loaded"; gearWaiting=math.max(0,(gearWaiting or 1)-1); if gearWaiting==0 then gearPending=true end end
    if event=="PLAYER_LOGOUT" then draw(true) else schedule() end
  end
end)
local elapsed=0; frame:SetScript("OnUpdate",function(_,dt) elapsed=elapsed+dt; if elapsed>=0.6 then elapsed=0; if dirty and state and not (InCombatLockdown and InCombatLockdown()) then dirty=false; draw() end end end)
for _,e in ipairs({"ADDON_LOADED","PLAYER_LOGIN","PLAYER_ENTERING_WORLD","BAG_UPDATE_DELAYED","PLAYER_MONEY","PLAYER_LEVEL_UP","PLAYER_EQUIPMENT_CHANGED","SKILL_LINES_CHANGED","CHAT_MSG_SKILL","TRADE_SKILL_SHOW","TRADE_SKILL_LIST_UPDATE","TRADE_SKILL_DATA_SOURCE_CHANGED","GET_ITEM_INFO_RECEIVED","PLAYER_REGEN_ENABLED","ZONE_CHANGED_NEW_AREA","PLAYER_LOGOUT"}) do pcall(frame.RegisterEvent,frame,e) end
SLASH_FOREVERCOMPANION1="/fc"
SlashCmdList.FOREVERCOMPANION=function(msg)
  if not state then return end
  local command,rest=msg:match("^(%S+)%s*(.-)$"); command=command or ""
  if command=="goal" then local p,n=rest:match("^(.-)%s+(%d+)$"); if p and tonumber(n)>0 then state.goals[p]=tonumber(n); draw(); print("Goal: "..p.." "..n) else print("/fc goal Alchemy 75") end
  elseif command=="budget" then local n=tonumber(rest); if n and n>0 then state.budget=math.floor(n*100); state.gear={}; tab="Gear"; gearPending=true; ui:Show(); draw() end
  elseif command=="refresh" then readSkills(); draw(); print("Snapshot updated in memory; /reload writes it to disk.")
  elseif command=="help" then print("/fc | /fc goal Alchemy 75 | /fc budget 20 (silver) | /fc refresh | /reload to sync saved data")
  else if ui:IsShown() then ui:Hide() else ui:Show(); draw() end end
end
