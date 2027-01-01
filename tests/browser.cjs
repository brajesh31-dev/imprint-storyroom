const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/imprint-storyroom/";
const known=new Set(fs.readdirSync(root,{recursive:true}).filter(p=>fs.statSync(path.join(root,p)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":u.pathname.startsWith(prefix)?
    u.pathname.slice(prefix.length):"";
  const ok=known.has(file);if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function journey(browser,url,width,motion){
  const ctx=await browser.newContext({viewport:{width,height:850},
    hasTouch:width<=390,reducedMotion:motion});
  const page=await ctx.newPage(),errors=[],outside=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{
    const req=route.request();
    if(req.url().startsWith(url)&&req.method()==="GET")return route.continue();
    outside.push(req.url());return route.abort();
  });
  const l=id=>page.locator("#"+id),eq=async(id,v)=>assert.equal(await l(id).textContent(),v);
  async function fit(){assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);await fit();
    for(const image of await page.locator("main img").all()){
      await image.evaluate(e=>e.decode());assert.ok(await image.evaluate(e=>e.naturalWidth>0));
    }
  }
  const titles={foyer:"The first room",gallery:"A blue impression",desk:"The gold desk",
    courtyard:"The last open page",paired:"Two marks, one page",single:"One mark, wide space",quiet:"A page of light"};
  async function verify(scene,blue,gold,paths,endings,ids,trail){
    await page.waitForFunction(v=>document.getElementById("reader")?.dataset.scene===v,scene);
    await eq("scene",titles[scene]);await eq("blue",blue?"Collected":"Not collected");
    await eq("gold",gold?"Collected":"Not collected");await eq("paths",String(paths));
    await eq("endings",endings.join(", "));
    assert.deepEqual(await l("choices").locator("button").evaluateAll(es=>es.map(e=>e.dataset.choice)),ids);
    assert.deepEqual(await l("trail").locator("li").allTextContents(),trail.map(k=>titles[k]));
    const art=scene==="single"?(blue?"single-blue":"single-gold"):scene;
    await page.waitForFunction(v=>{
      const e=document.getElementById("image");
      return e?.complete&&e.currentSrc.endsWith("/"+v+".svg")&&e.naturalWidth>0;
    },art);
    await fit();
  }
  const choose=id=>l("choices").locator('[data-choice="'+id+'"]');
  await page.goto(url+"bench.html");
  await verify("foyer",false,false,10,["paired","single","quiet"],["gallery","desk"],["foyer"]);
  if(width<=390)await choose("gallery").tap();else await choose("gallery").click();
  await verify("gallery",false,false,7,["paired","single","quiet"],["blue","leave-blue"],["foyer","gallery"]);
  await choose("blue").focus();await page.keyboard.press("Enter");
  await verify("desk",true,false,4,["paired","single","quiet"],["gold","leave-gold"],["foyer","gallery","desk"]);
  assert.equal(await l("scene").evaluate(e=>e===document.activeElement),true);
  await choose("gold").click();
  await verify("courtyard",true,true,2,["paired","quiet"],["pair","quiet"],["foyer","gallery","desk","courtyard"]);
  await choose("pair").click();
  await verify("paired",true,true,1,["paired"],[],["foyer","gallery","desk","courtyard","paired"]);
  await l("back").click();await l("back").click();
  await verify("desk",true,false,4,["paired","single","quiet"],["gold","leave-gold"],["foyer","gallery","desk"]);
  await choose("leave-gold").click();
  await verify("courtyard",true,false,2,["single","quiet"],["single","quiet"],["foyer","gallery","desk","courtyard"]);
  await choose("single").click();
  await verify("single",true,false,1,["single"],[],["foyer","gallery","desk","courtyard","single"]);
  await l("restart").click();
  await verify("foyer",false,false,10,["paired","single","quiet"],["gallery","desk"],["foyer"]);
  await choose("desk").click();await choose("gold").click();await choose("single").click();
  await verify("single",false,true,1,["single"],[],["foyer","desk","courtyard","single"]);
  await l("restart").click();await choose("desk").click();await choose("leave-gold").click();
  await verify("courtyard",false,false,1,["quiet"],["quiet"],["foyer","desk","courtyard"]);
  await choose("quiet").click();await verify("quiet",false,false,1,["quiet"],[],["foyer","desk","courtyard","quiet"]);
  assert.equal((await page.goto(url+"missing")).status(),404);await fit();
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight original branching story journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
