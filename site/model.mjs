export const scenes={
  foyer:{title:"The first room",text:"A paper exhibition opens quietly. In the entrance lies an empty folio. A gallery "+
    "holds blue shapes, a writing desk holds gold marks. There is no right route; the "+
    "folio will remember only the choices you make."},
  gallery:{title:"A blue impression",text:"Blue cutouts hover in the white room, each folding daylight into a simple circle. "+
    "A spare blue impression rests beside the smallest frame. You may carry it forward "+
    "or leave the quiet gallery untouched."},
  desk:{title:"The gold desk",text:"A broad desk is lit by the afternoon. A single gold impression catches the light "+
    "on a page, while the other sheets are blank. You may carry this mark or keep the "+
    "remaining paper empty."},
  courtyard:{title:"The last open page",text:"In the courtyard a long table awaits the final page. You can place the impressions "+
    "you collected or leave the page empty. Every available composition is a different "+
    "ending to this small visit."},
  paired:{title:"Two marks, one page",text:"The blue and gold impressions sit together, leaving a narrow margin between them. "+
    "The page has become a conversation in color. You close your folio with both "+
    "moments preserved."},
  single:{title:"One mark, wide space",text:"A single impression rests on the page. Around it, the paper stays open and bright. "+
    "You close a quieter folio, carrying one moment and all the space around it."},
  quiet:{title:"A page of light",text:"You leave the final page empty. The paper catches the courtyard light and becomes "+
    "its own small image. The visit ends without an impression, but not without a "+
    "memory."}
};
export const initial={scene:"foyer",blue:false,gold:false};
export const endings=["paired","single","quiet"];
export function choices(s){
  if(!Object.hasOwn(scenes,s.scene)||typeof s.blue!=="boolean"||typeof s.gold!=="boolean")return [];
  switch(s.scene){
    case "foyer":return [{id:"gallery",label:"Visit the blue gallery",to:"gallery"},
      {id:"desk",label:"Go straight to the gold desk",to:"desk"}];
    case "gallery":return [{id:"blue",label:"Carry the blue impression",to:"desk",blue:true},
      {id:"leave-blue",label:"Leave the blue impression",to:"desk"}];
    case "desk":return [{id:"gold",label:"Carry the gold impression",to:"courtyard",gold:true},
      {id:"leave-gold",label:"Leave the gold impression",to:"courtyard"}];
    case "courtyard":{
      const result=[];
      if(s.blue&&s.gold)result.push({id:"pair",label:"Compose the paired print",to:"paired"});
      if(s.blue!==s.gold)result.push({id:"single",label:"Compose the single print",to:"single"});
      result.push({id:"quiet",label:"Leave the page empty",to:"quiet"});
      return result;
    }
    default:return [];
  }
}
export function step(s,id){
  const c=choices(s).find(c=>c.id===id);
  return c?{scene:c.to,blue:c.blue??s.blue,gold:c.gold??s.gold}:null;
}
export function reach(s){
  if(endings.includes(s.scene))return {paths:1,endings:[s.scene]};
  let paths=0;const reached=new Set();
  for(const c of choices(s)){
    const result=reach(step(s,c.id));paths+=result.paths;
    for(const e of result.endings)reached.add(e);
  }
  return {paths,endings:endings.filter(e=>reached.has(e))};
}
