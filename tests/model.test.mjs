import {test} from "node:test";
import assert from "node:assert/strict";
import {scenes,initial,choices,step,reach} from "../site/model.mjs";
const order=["paired","single","quiet"];
// Independent path table from choices still available at each room.
function oracle(s){
  if(order.includes(s.scene))return {paths:1,endings:[s.scene]};
  const finals=(b,g)=>b&&g?["paired","quiet"]:b||g?["single","quiet"]:["quiet"];
  let routes=[];
  if(s.scene==="courtyard")routes=finals(s.blue,s.gold);
  if(s.scene==="desk")routes=[...finals(s.blue,true),...finals(s.blue,s.gold)];
  if(s.scene==="gallery")routes=[...finals(true,true),...finals(true,s.gold),
    ...finals(s.blue,true),...finals(s.blue,s.gold)];
  if(s.scene==="foyer")routes=[...finals(true,true),...finals(true,s.gold),
    ...finals(s.blue,true),...finals(s.blue,s.gold),...finals(s.blue,true),...finals(s.blue,s.gold)];
  return {paths:routes.length,endings:order.filter(e=>routes.includes(e))};
}
test("all scene and imprint states",()=>{
  let states=0;
  for(const scene of Object.keys(scenes))for(const blue of [false,true])for(const gold of [false,true]){
    const s={scene,blue,gold};assert.deepEqual(reach(s),oracle(s));states++;
    for(const c of choices(s)){
      const next=step(s,c.id);assert.equal(next.scene,c.to);
      assert.equal(next.blue,blue||c.id==="blue");assert.equal(next.gold,gold||c.id==="gold");
      assert.deepEqual(s,{scene,blue,gold});
    }
    assert.equal(step(s,"unknown"),null);
  }
  assert.equal(states,28);
});
test("all ten original initial routes and exact endings",()=>{
  const oracleRoutes=[];
  for(const enter of ["gallery","desk"]){
    const blueOptions=enter==="gallery"?["blue","leave-blue"]:[null];
    for(const b of blueOptions)for(const g of ["gold","leave-gold"]){
      const prefix=[enter,...(b?[b]:[]),g],blue=b==="blue",gold=g==="gold";
      const expected=blue&&gold?["pair","quiet"]:blue||gold?["single","quiet"]:["quiet"];
      for(const e of expected)oracleRoutes.push([...prefix,e].join("/"));
    }
  }
  const paths=[];
  function walk(s,path){
    const cs=choices(s);
    if(!cs.length){paths.push(path.join("/"));return}
    for(const c of cs)walk(step(s,c.id),[...path,c.id]);
  }
  walk(initial,[]);assert.equal(paths.length,10);assert.deepEqual(paths.sort(),oracleRoutes.sort());
  assert.deepEqual(reach(initial),{paths:10,endings:["paired","single","quiet"]});
});
