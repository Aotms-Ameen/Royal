import {test} from "node:test";
import assert from "node:assert/strict";
import {createShop,closeIntent,shortSpeech} from "../src/jarvis/sindhu-shop.js";

function fixture() {
  const products=["Leatherette Seat Covers","X1 Headlight 4500K","X1 Headlight 6000K"].map((name,i)=>({
    name, id:String(i), pricePaise:10000, status:"PUBLISHED", stock:3
  }));
  let cart=[],time=0,car="",refreshes=0;
  const api={getProducts:()=>products,getProduct:id=>products[Number(id)],formatINR:String,
    getCart:()=>cart,addToCart:(id,qty)=>{cart.push({id,qty});return {ok:true}}};
  const shop=createShop({store:()=>api,model:t=>t.includes("swift")?{id:"swift",name:"Swift"}:null,
    selected:()=>car,select:id=>{car=id},refresh:()=>refreshes++,now:()=>time});
  return {ask:shop.answer,cart,products,expire:()=>time+=91000,refresh:()=>refreshes};
}
test("one confirmed item only",()=>{
  const f=fixture();
  assert.match(f.ask("Swift").reply,/Seat covers/);
  assert.equal(f.ask("Seat covers").reply,"Add to cart?");
  assert.equal(f.cart.length,0);
  f.ask("Yes"); f.ask("Yes");
  assert.equal(f.cart.length,1);
  assert.equal(f.refresh(),1);
});
test("Telugu choice and consent",()=>{
  const f=fixture();
  assert.equal(f.ask("హెడ్ లైట్లు").products.length,2);
  f.ask("అవును");assert.equal(f.cart.length,0);
  assert.equal(f.ask("రెండోది").reply,"కార్ట్‌లో వేయనా?");
  f.ask("అవును");assert.deepEqual(f.cart,[{id:"2",qty:1}]);
});
test("decline, stock, price, expiry and interruption",()=>{
  for(const change of [f=>f.ask("వద్దు"),f=>f.products[0].stock=0,f=>f.products[0].pricePaise++,f=>f.expire(),f=>f.ask("Hello")]){
    const f=fixture();assert.equal(f.ask("సీట్ కవర్లు").products.length,1);change(f);f.ask("yes");assert.equal(f.cart.length,0);
  }
});
test("only explicit tab commands",()=>{
  for(const q of ["Sindhu, close the tab.","Please close this tab","ట్యాబ్ క్లోజ్ చేయి","సింధు ఈ ట్యాబ్ మూసేయి"])assert.equal(closeIntent(q),"tab");
  for(const q of ["don't close this tab","when does the shop close?","how do I close the tab?"])assert.equal(closeIntent(q),"");
  assert.equal(closeIntent("close chat"),"chat");
});
test("Long speech stays brief",()=>assert.ok(shortSpeech({reply:"details ".repeat(90)}).length<96));