const {chromium}=require("playwright"),assert=require("node:assert/strict");
const {pathToFileURL}=require("node:url"),path=require("node:path"),fs=require("node:fs");
const [file,output,library]=process.argv.slice(2);
const url=pathToFileURL(path.resolve(file||"examples/reading.html")).href;
if(output)fs.mkdirSync(output,{recursive:true});
(async()=>{
 const b=await chromium.launch({channel:"chrome"});
 try{
  for(const width of [320,390,768,1440]){
   const ctx=await b.newContext({viewport:{width,height:width<500?844:960},hasTouch:width<800,isMobile:width<800,offline:true});
   const p=await ctx.newPage(),errors=[];
   p.on("pageerror",e=>errors.push(e.message));p.setDefaultTimeout(4000);
   const q=sel=>p.locator(sel),hit=sel=>width<800?q(sel).tap():q(sel).click();
   const shot=async name=>{
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if(output){await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:path.join(output,name+"-"+width+".png"),fullPage:true})}
   };
   if(library&&width===390){
     await p.goto(pathToFileURL(path.resolve(library)).href+"#detail/ticket");
     const wait=p.waitForEvent("download");await hit("[data-reading]");
     assert.equal(fs.readFileSync(await (await wait).path(),"utf8"),fs.readFileSync(file,"utf8"));
   }
   await p.goto(url);assert.ok(await q("#issue").isDisabled());
   await q("#nickname").fill("小林");await shot("reading");await hit(".slots button:nth-child(2)");
   assert.ok(await q("#issue").isDisabled());await hit("#next");
   await hit("#issue");await q(".stub").waitFor();assert.match(await q("#date").innerText(),/周日/);
   await shot("wallet");await hit("#again");await q("#event").waitFor();
   assert.equal(await q("#nickname").inputValue(),"小林");
   await q(".slots button").first().focus();await p.keyboard.press("Space");
   await hit("#issue");await q(".stub").waitFor();assert.match(await q("#date").innerText(),/周六/);
   await hit("#cancel");await p.keyboard.press("Escape");assert.ok(await q(".stub").isVisible());
   await hit("#cancel");await hit("button[value=yes]");await q("#empty").waitFor();
   assert.equal(await q("#count").textContent(),"0");await hit("#again");await q("#event").waitFor();
   assert.equal(await q("#nickname").inputValue(),"");
   await q("#nickname").fill("带一本很厚很厚的书去海边读书的人");
   await hit("#issue");await q(".stub").waitFor();
   assert.ok(await q("#holder").evaluate(el=>el.scrollWidth<=el.clientWidth));
   assert.deepEqual(errors,[]);console.log(width,"reading, switching, cancellation, long name passed");
   await ctx.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
