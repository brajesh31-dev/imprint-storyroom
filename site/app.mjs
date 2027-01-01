import {scenes,initial,choices,step,reach} from "./model.mjs";
const $=id=>document.getElementById(id),image=$("image");
let state={...initial},history=[];
function element(tag,text,cls){
  const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e;
}
function art(scene,blue){
  switch(scene){
    case "gallery":image.src="art/gallery.svg";break;
    case "desk":image.src="art/desk.svg";break;
    case "courtyard":image.src="art/courtyard.svg";break;
    case "paired":image.src="art/paired.svg";break;
    case "single":image.src=blue?"art/single-blue.svg":"art/single-gold.svg";break;
    case "quiet":image.src="art/quiet.svg";break;
    default:image.src="art/foyer.svg";
  }
}
function render(focus=false){
  const s=scenes[state.scene],r=reach(state);
  $("scene").textContent=s.title;$("story").textContent=s.text;art(state.scene,state.blue);
  $("reader").dataset.scene=state.scene;
  $("blue").textContent=state.blue?"Collected":"Not collected";
  $("gold").textContent=state.gold?"Collected":"Not collected";
  $("paths").textContent=String(r.paths);$("endings").textContent=r.endings.join(", ")||"None";
  $("trail").replaceChildren(...history.map(s=>element("li",scenes[s.scene].title)),
    element("li",scenes[state.scene].title));
  $("choices").replaceChildren();
  for(const c of choices(state)){
    const b=element("button",c.label,"choice");b.dataset.choice=c.id;
    b.addEventListener("click",()=>{
      const next=step(state,c.id);if(!next)return;history.push(state);state=next;render(true);
    });$("choices").append(b);
  }
  if(!choices(state).length)$("choices").append(element("p","End of this visit. Try Back or Restart."));
  $("back").disabled=!history.length;
  if(focus)$("scene").focus();
}
$("back").addEventListener("click",()=>{if(history.length){state=history.pop();render(true)}});
$("restart").addEventListener("click",()=>{history=[];state={...initial};render(true)});
render();
