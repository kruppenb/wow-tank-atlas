FC = {}
local E = FC
function E.money(n)
  if n == nil then return "?" end
  local sign = n < 0 and "-" or ""; n=math.floor(math.abs(n)+0.5)
  return sign .. (n>=10000 and math.floor(n/10000).."g " or "") .. (n>=100 and math.floor(n/100)%100 .."s " or "") .. n%100 .. "c"
end
function E.net(n) return n and math.floor(n*0.95) or nil end
function E.price(m,id) local x=m.items[id]; return x and x.ask and x.ask>0 and x.ask or nil end
function E.input(m,id,owned)
  local ah=E.price(m,id); local vendor=m.vendor[id]
  -- Owned items have an opportunity cost, not zero cost.
  if owned and owned>0 then
    local vend=(m.items[id] or {}).sell
    if ah then return math.max(E.net(ah),vend or 0) end
    if vend and vend>0 then return vend end
  end
  if vendor and vendor>0 then return ah and math.min(ah,vendor) or vendor end
  return ah
end
function E.recipe(m,r,counts)
  local full,cash,available=0,0,math.huge
  if not r.mats or #r.mats==0 or not r.output then return nil end
  for _,a in ipairs(r.mats) do
    local have=counts[a.id] or 0; available=math.min(available,math.floor(have/a.qty))
    local used=math.min(have,a.qty); local own=E.input(m,a.id,used); local buy=E.input(m,a.id,0)
    if (used>0 and not own) or (a.qty>used and not buy) then full=nil end
    if full then full=full+used*(own or 0)+(a.qty-used)*(buy or 0) end
    if a.qty>used and not buy then cash=nil elseif cash then cash=cash+(a.qty-used)*(buy or 0) end
  end
  local out=E.price(m,r.output); local revenue=out and E.net(out*(r.qty or 1))
  local vend=(m.items[r.output] or {}).sell
  local channel="AH"
  if vend and vend>0 and vend*(r.qty or 1)>(revenue or 0) then revenue=vend*(r.qty or 1); channel="vendor" end
  local margin=full and revenue and revenue-full or nil
  local chance=({[0]=1,[1]=0.75,[2]=0.25,[3]=0})[r.difficulty]
  if r.canSkillUp==false then chance=0 end
  return {r=r,cost=full,cash=cash,net=revenue,margin=margin,available=available,chance=chance,channel=channel,
    perPoint=chance and chance>0 and margin and -margin/chance or nil}
end
function E.plan(m,recipes,counts,skills,goals,money)
  local level,profit,reserve={}, {}, {}
  for _,r in pairs(recipes or {}) do
    local x=E.recipe(m,r,counts)
    if x then
      local s=skills[r.prof]; local goal=goals[r.prof] or (s and s.max)
      if x.perPoint and s and goal and s.rank<math.min(goal,s.max or goal) and (not money or (x.cash and x.cash<=money)) then level[#level+1]=x end
    end
  end
  table.sort(level,function(a,b) if a.perPoint==b.perPoint then return a.r.name<b.r.name end return a.perPoint<b.perPoint end)
  local planned={}
  for _,x in ipairs(level) do
    local r=x.r
    if not planned[r.prof] then
      planned[r.prof]=true
      local s=skills[r.prof]; local goal=math.min(goals[r.prof] or s.max,s.max)
      -- Replan after each craft; reserve up to five crafts, not an entire speculative route.
      x.batch=math.min(5,math.ceil((goal-s.rank)/x.chance))
      for _,a in ipairs(r.mats) do reserve[a.id]=(reserve[a.id] or 0)+a.qty*x.batch end
    end
  end
  local spare={}; for id,n in pairs(counts) do spare[id]=math.max(0,n-(reserve[id] or 0)) end
  for _,r in pairs(recipes or {}) do
    local x=E.recipe(m,r,spare)
    if x and x.margin and x.margin>0 then profit[#profit+1]=x end
  end
  table.sort(profit,function(a,b) if a.margin==b.margin then return a.r.name<b.r.name end return a.margin>b.margin end)
  -- A single small sale batch, strictly separate from skill-up materials. Allow
  -- buying inexpensive vendor reagents, but don't reserve speculative AH purchases.
  local saleReserve={}; local salePlan
  for _,x in ipairs(profit) do
    local volume=(m.items[x.r.output] or {}).vol
    if x.channel=="vendor" or (volume and volume>0) then
      local batch=math.min(5,x.channel=="vendor" and 5 or math.max(1,math.floor(volume/(x.r.qty or 1))))
      for _,a in ipairs(x.r.mats) do if not m.vendor[a.id] then batch=math.min(batch,math.floor((spare[a.id] or 0)/a.qty)) end end
      if money and x.cash and x.cash>0 then batch=math.min(batch,math.floor(money/x.cash)) end
      if batch>0 then
        salePlan=x; x.saleBatch=batch
        for _,a in ipairs(x.r.mats) do saleReserve[a.id]=math.min(spare[a.id] or 0,a.qty*batch) end
        break
      end
    end
  end
  return level,profit,reserve,saleReserve,salePlan
end
function E.action(m,item,reserve,saleReserve)
  if item.quest then return "QUEST",nil end
  if item.bound~=false then return item.bound and "BOUND / KEEP" or "CHECK BINDING",nil end
  local n=math.min(item.count,reserve[item.id] or 0)
  local p=E.price(m,item.id); local net=E.net(p); local vendor=item.sell or 0
  local action=net and net>vendor and "AUCTION" or (vendor>0 and (net and "VENDOR" or "CHECK AH / VENDOR") or "CHECK AH")
  local c=math.min(item.count-n,(saleReserve or {})[item.id] or 0)
  if n+c>0 then
    local parts={}
    if n>0 then parts[#parts+1]="KEEP "..n..(n==item.count and " FOR SKILL" or "") end
    if c>0 then parts[#parts+1]="CRAFT "..c end
    if n+c<item.count then parts[#parts+1]=action.." "..(item.count-n-c) end
    action=table.concat(parts," / ")
  end
  return action,net and net*item.count or nil
end
-- Approximate gathering thresholds, validated in-game by skill; rare bonus drops not priced as guaranteed.
E.herbs={{2447,"Peacebloom",1},{765,"Silverleaf",1},{2449,"Earthroot",15},{785,"Mageroyal",50},{2450,"Briarthorn",70},{3820,"Stranglekelp",85},{2453,"Bruiseweed",100},{3355,"Wild Steelbloom",115},{3369,"Grave Moss",120},{3356,"Kingsblood",125},{3357,"Liferoot",150},{3818,"Fadeleaf",160},{3821,"Goldthorn",170},{3358,"Khadgar's Whisker",185},{3819,"Wintersbite",195},{4625,"Firebloom",205},{8831,"Purple Lotus",210},{8836,"Arthas' Tears",220},{8838,"Sungrass",230},{8839,"Blindweed",235},{8845,"Ghost Mushroom",245},{8846,"Gromsblood",250},{13464,"Golden Sansam",260},{13463,"Dreamfoil",270},{13465,"Mountain Silversage",280},{13466,"Plaguebloom",285},{13467,"Icecap",290},{13468,"Black Lotus",300}}
