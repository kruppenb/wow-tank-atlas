dofile("ForeverCompanion/Engine.lua")
local rootFrame,shownWeaponText;local function mock()
 local f={scripts={},shown=true}; local meta={__index=function(self,k)
  if k=="SetScript" then return function(s,n,v) s.scripts[n]=v end end
  if k=="CreateFontString" then return function() return mock() end end
  if k=="Hide" then return function(s) s.shown=false end end
  if k=="Show" then return function(s) s.shown=true end end
  if k=="IsShown" then return function(s) return s.shown end end
  if k=="SetText" then return function(s,v) s.text=v;if type(v)=="string" and v:find("weapon DPS",1,true) then shownWeaponText=v end end end
  if k=="GetStringHeight" then return function() return 150 end end
  return function() end
 end};return setmetatable(f,meta)
end
function CreateFrame() local f=mock();rootFrame=rootFrame or f;return f end
UIParent=mock(); SlashCmdList={}; NUM_BAG_SLOTS=4
local rank=30;local herbs=55;local quantity=7;local t=1795990000
function GetServerTime() return t end
function GetMoney() return 10000 end
function UnitName() return "TestDruid" end
function UnitLevel() return 14 end
function UnitClass() return "Druid","DRUID" end
function GetRealmName() return "TestRealm" end
function GetZoneText() return "Westfall" end
function GetLocale() return "enUS" end
local equippedWeaponDPS,equippedAvailable,legacyMainHandCalls=8.2,true,0
ItemLocation={CreateFromEquipmentSlot=function(_,slot) return {slot=slot} end}
function GetInventoryItemLink(_,slot) if slot==16 then legacyMainHandCalls=legacyMainHandCalls+1;return equippedAvailable and "item:701" or nil end end
function InCombatLockdown() return false end
C_SkillInfo={GetNumSkillLines=function() return 2 end,GetSkillLineInfo=function(i) return i==1 and {name="Alchemy",rank=rank,maxRank=75} or {name="Herbalism",rank=herbs,maxRank=75} end}
C_TradeSkillUI={GetChildProfessionInfo=function() return {professionName="Alchemy",skillLevel=rank,maxSkillLevel=75} end,GetFilteredRecipeIDs=function() return {42} end,GetRecipeInfo=function() return {learned=true,name="Test potion",relativeDifficulty=0} end,GetRecipeSchematic=function() return {outputItemID=200,quantityMin=1,reagentSlotSchematics={{reagents={{itemID=100}},quantityRequired=1},{reagents={{itemID=300}},quantityRequired=1},{reagents={{itemID=400}},quantityRequired=2}}} end}
C_Container={GetContainerNumSlots=function(b) return b==0 and 3 or 0 end,GetContainerItemInfo=function(b,s) if s==1 then return {itemID=100,stackCount=quantity,isBound=false,hyperlink="item:100"} elseif s==2 then return {itemID=100,stackCount=2,isBound=false,hyperlink="item:100:2"} else return {itemID=500,stackCount=1,isBound=true} end end,GetContainerItemQuestInfo=function() return {isQuestItem=false} end}
local itemRequests=0;local allGearMissing=false
C_Item={GetItemInfo=function(id)
 local n=tonumber(id) or (type(id)=="string" and tonumber(id:match("item:(%d+)")))
 if allGearMissing and n and n>=600 and n<=605 then return nil end
 if n==600 then return "Test leather","item:600",2,15,11,"Armor","Leather",1,"INVTYPE_CHEST",1,20,4,2,2 end
 if n==601 then return "Test staff","item:601",2,18,14,"Weapon","Staves",1,"INVTYPE_2HWEAPON",1,20,2,10,2 end
 if n==602 then return "Old leather","item:602",2,15,10,"Armor","Leather",1,"INVTYPE_CHEST",1,20,4,2,2 end
 if n==603 then return "Future leather","item:603",2,19,15,"Armor","Leather",1,"INVTYPE_CHEST",1,20,4,2,2 end
 if n==604 then return "Unknown DPS mace","item:604",2,17,13,"Weapon","Maces",1,"INVTYPE_WEAPON",1,20,2,4,2 end
 if n==605 then return nil end
 if n==700 then return "Equipped mace","item:700",2,12,10,"Weapon","Maces",1,"INVTYPE_WEAPON",1,20,2,4,2 end
 if n==701 then return "Legacy wrong mace","item:701",2,2,1,"Weapon","Maces",1,"INVTYPE_WEAPON",1,20,2,4,2 end
 if n and n>=1000 and n<=1204 then return "Crowding cloth","item:"..n,2,17,14,"Armor","Cloth",1,"INVTYPE_CHEST",1,20,4,1,2 end
 return ({[100]="Herb",[200]="Potion",[300]="Vial",[500]="Bound item"})[n],n and "item:"..n or nil,1,1,1,"Trade Goods","Herb",20,"",1,1,7,0,0
 end,GetItemStats=function(link)
  local n=tonumber(link) or (type(link)=="string" and tonumber(link:match("item:(%d+)")))
  if n==700 then return {} end
  if n==701 then return {ITEM_MOD_DAMAGE_PER_SECOND_SHORT=1} end
  if n==601 then return {} end
  if n==604 then return {} end
  return {ITEM_MOD_STAMINA_SHORT=2}
 end,GetItemLink=function(loc) return equippedAvailable and loc and loc.slot==16 and "item:700" or nil end,RequestLoadItemDataByID=function() itemRequests=itemRequests+1 end}
C_TooltipInfo={
 GetInventoryItem=function(_,slot) if equippedAvailable and slot==16 and equippedWeaponDPS then return {lines={{leftText="|cffffffffEquipped mace|r"},{leftText="|cff00ff00(  "..equippedWeaponDPS.."  DaMaGe   Per SECOND  )|r"}}} end end,
 GetItemByID=function(id) if id==601 then return {lines={{leftText="15 - 18 Damage",rightText="Speed 2.00"}}} end end,
 GetHyperlink=function(link) local n=tonumber(link) or (type(link)=="string" and tonumber(link:match("item:(%d+)")));if n==601 then return {lines={{leftText="(8.25 damage per second)"}}} end end
}
FCMarket={timestamp=t-60,key="us-2-111",items={[100]={name="Herb",ask=100},[200]={name="Potion",ask=300,vol=500},[300]={ask=10},[400]={ask=5},[500]={name="Bound item",ask=5000},[600]={name="Test leather",ask=100,q="UNCOMMON",cls="Armor",sub="Leather",lvl=15},[601]={name="Test staff",ask=150,q="UNCOMMON",cls="Weapon",sub="Staves",lvl=17},[602]={name="Old leather",ask=1,q="UNCOMMON",cls="Armor",sub="Leather",lvl=15},[603]={name="Future leather",ask=1,q="UNCOMMON",cls="Armor",sub="Leather",lvl=19},[604]={name="Unknown DPS mace",ask=1,q="UNCOMMON",cls="Weapon",sub="Maces",lvl=17},[605]={name="Missing item",ask=1,q="UNCOMMON",cls="Weapon",sub="Maces",lvl=17}},vendor={[300]=4}}
for id=1000,1204 do FCMarket.items[id]={name="Crowding item",ask=1,q="UNCOMMON",cls="Armor",sub="Cloth",lvl=17} end
dofile("ForeverCompanion/Companion.lua")
local function event(n,...) rootFrame.scripts.OnEvent(rootFrame,n,...) end
local function tick() rootFrame.scripts.OnUpdate(rootFrame,1) end
FCState={gear={{id=999,name="Legacy weapon",price=1,req=14,slot="INVTYPE_WEAPON"}}}
event("ADDON_LOADED","ForeverCompanion");event("PLAYER_LOGIN");tick();assert(FCExport:find("skill|Herbalism|55|75",1,true));assert(FCExport:find("BOUND%20%2F%20KEEP",1,true));assert(FCExport:find("gear|600|Test%20leather|100|11",1,true));assert(FCExport:find("gear|601|Test%20staff|150|14||INVTYPE_2HWEAPON",1,true));assert(FCExport:find("weapon|601|8.25|8.2",1,true));assert(FCExport:find("weaponscan|Equipped%20mace|8.2|2|1",1,true));assert(not FCExport:find("gear|602|",1,true));assert(not FCExport:find("gear|603|",1,true));assert(not FCExport:find("gear|604|",1,true));assert(not FCExport:find("gear|999|",1,true));assert(itemRequests==1);assert(legacyMainHandCalls==0)
event("GET_ITEM_INFO_RECEIVED",605,false);tick();assert(itemRequests==1)
event("TRADE_SKILL_SHOW");tick();assert(FCExport:find("level|Test%20potion|Alchemy",1,true));assert(FCExport:find("reserve|100|Herb|5",1,true))
quantity=10;event("BAG_UPDATE_DELAYED");tick();assert(FCExport:find("bag|100|Herb|10",1,true))
rank=31;event("SKILL_LINES_CHANGED");tick();assert(not FCExport:find("level|Test%20potion",1,true));assert(FCExport:find("profit|Test%20potion",1,true));assert(FCExport:find("material|42|100|Herb|1",1,true));assert(FCExport:find("material|42|300|Vial|1",1,true));assert(FCExport:find("material|42|400|400|2",1,true))
event("TRADE_SKILL_LIST_UPDATE");tick();assert(FCExport:find("level|Test%20potion",1,true))
allGearMissing=true;event("PLAYER_EQUIPMENT_CHANGED");tick();assert(not FCExport:find("weapon|",1,true));allGearMissing=false
SlashCmdList.FOREVERCOMPANION("budget 0.5");assert(not FCExport:find("weapon|",1,true))
SlashCmdList.FOREVERCOMPANION("budget 20");assert(FCExport:find("gear|600|Test%20leather|100|11",1,true));assert(FCExport:find("weapon|601|8.25|8.2",1,true));assert(shownWeaponText and shownWeaponText:find("+0.05 weapon DPS",1,true))
equippedWeaponDPS=9;event("PLAYER_EQUIPMENT_CHANGED");tick();assert(not FCExport:find("weapon|",1,true));assert(FCExport:find("weaponscan|Equipped%20mace|9|2|1",1,true))
equippedAvailable=false;equippedWeaponDPS=nil;event("PLAYER_EQUIPMENT_CHANGED");tick();assert(not FCExport:find("weapon|",1,true));assert(FCExport:find("weaponscan|||2|0",1,true));assert(not FCExport:find("WEAPON%20%2D%20inspect",1,true))
SlashCmdList.FOREVERCOMPANION("goal Alchemy 31");assert(not FCExport:find("level|Test%20potion",1,true));assert(FCExport:find("skill|Alchemy|31|75",1,true))
FCState.gear={{id=999,name="Legacy weapon",price=1,req=14,slot="INVTYPE_WEAPON"}};SlashCmdList.FOREVERCOMPANION("");SlashCmdList.FOREVERCOMPANION("");assert(not FCExport:find("gear|999|",1,true))
equippedAvailable=true;equippedWeaponDPS=8.2;SlashCmdList.FOREVERCOMPANION("budget 1");assert(FCExport:find("gear|600|Test%20leather|100|11",1,true));assert(not FCExport:find("weapon|",1,true))
local out=assert(io.open("tests/mock_export.tmp","w"));out:write('FCExport = "'..FCExport..'"\n');out:close()
print("mocked client: login, bags, binding, skills, profession capture, stale rank, gear and goal assertions passed")
