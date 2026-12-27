dofile("ForeverCompanion/Engine.lua")
local E=FC
assert(E.money(123456)=="12g 34s 56c")
assert(E.money(-125)=="-1s 25c")
local M={items={[1]={ask=100,sell=2},[2]={ask=300,sell=2},[3]={ask=10,sell=1},[4]={ask=200,sell=5}},vendor={[3]=4}}
local r={name="test",prof="Alchemy",output=2,qty=1,mats={{id=1,qty=1},{id=3,qty=1}},difficulty=0}
local c=E.recipe(M,r,{[1]=10})
assert(c.cost==99 and c.cash==4 and c.margin==186 and c.available==0)
assert(E.recipe(M,r,{}).cost==104)
local l,p,res=E.plan(M,{r},{[1]=10},{Alchemy={rank=10,max=75}},{Alchemy=75})
assert(#l==1 and #p==1 and res[1]==5 and res[3]==5)
assert(E.action(M,{id=1,count=10,bound=false,sell=2},res)=="KEEP 5 / AUCTION 5")
assert(E.action(M,{id=1,count=10,bound=true,sell=2},res)=="BOUND / KEEP")
assert(E.action(M,{id=1,count=10,bound=nil,sell=2},res)=="CHECK BINDING")
assert(E.action(M,{id=1,count=10,bound=false,quest=true,sell=2},res)=="QUEST")
l,p,res=E.plan(M,{r},{},{Alchemy={rank=75,max=75}},{Alchemy=75}); assert(#l==0 and #p==1 and next(res)==nil)
r.difficulty=3;l,p=E.plan(M,{r},{},{Alchemy={rank=10,max=75}},{Alchemy=75});assert(#l==0 and #p==1)
r.difficulty=2;l,p=E.plan(M,{r},{},{Alchemy={rank=74,max=75}},{Alchemy=75});assert(l[1].batch==4)
r.difficulty=nil;l,p=E.plan(M,{r},{},{Alchemy={rank=10,max=75}},{Alchemy=75});assert(#l==0 and #p==1)
r.mats={{id=999,qty=1}};assert(E.recipe(M,r,{}).margin==nil)
assert(E.action(M,{id=999,count=10,bound=false,sell=0},{})=="CHECK AH")
print("engine assertions passed")
-- A sale batch cannot consume the next skill-up allocation.
r.mats={{id=1,qty=1},{id=3,qty=1}};r.difficulty=0;M.items[2].vol=50
local ll,pp,ss,cr,sale=E.plan(M,{r},{[1]=8},{Alchemy={rank=10,max=75}},{Alchemy=75},100)
assert(ss[1]==5 and cr[1]==3 and sale.saleBatch==3)
assert(E.action(M,{id=1,count=10,bound=false,sell=2},ss,cr)=="KEEP 5 / CRAFT 3 / AUCTION 2")
local ll2=E.plan(M,{r},{},{Alchemy={rank=10,max=75}},{Alchemy=75},0);assert(#ll2==0)
print("sale allocation and affordability assertions passed")
