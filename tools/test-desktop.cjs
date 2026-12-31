// Offline regression for the PC detail library. node tools/test-desktop.cjs [HTML]
const {chromium}=require("playwright");
const assert=require("node:assert/strict"),path=require("node:path"),{pathToFileURL}=require("node:url");
const url=pathToFileURL(path.resolve(process.argv[2]||"index.html")).href;
(async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try{
 const page=await browser.newPage({viewport:{width:1440,height:960},offline:true});
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 page.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,200))});
 page.setDefaultTimeout(3500);
 const q=sel=>page.locator(sel).first(),stage=q(".vt-now .vt-art");
 const open=async id=>{await page.goto(url+"#detail/"+id);await q('[data-export="'+id+'"]').waitFor()};
 const move=async(x,y)=>{let box=await stage.boundingBox();await page.mouse.move(box.x+x*box.width/480,box.y+y*box.height/300);await page.waitForTimeout(48)};
 const tap=async(x,y)=>{await move(x,y);await page.mouse.down();await page.mouse.up()};
 const drag=async(x,y,X,Y)=>{await move(x,y);await page.mouse.down();await move(X,Y);await page.mouse.up()};
 const val=name=>q('.vt-tools [data-bind="'+name+'"]').inputValue();
 const text=()=>stage.textContent();
 const click=async sel=>q(sel).click();
 const button=label=>page.locator(".vt-tools").getByRole("button",{name:label,exact:true}).click();
 await page.goto(url+"#studies");
 await q(".vt-item").waitFor();
 const audit=await page.evaluate(()=>{
   const ids=studies.list.map(x=>x.id),bad=[],spots=[],tracks=[],title=new Set(),rules=new Set();
   const host=document.querySelector("#catalogRoot").shadowRoot;
   for(const d of studies.list){
     if(title.has(d.title))bad.push(d.id+" duplicate title");
     title.add(d.title);
     if(d.options.length<2||!d.task)bad.push(d.id+" incomplete");
     for(let m=0;m<d.options.length;m++){
       const o=d.options[m];
       if(!o.rule||!o.name||!o.why||rules.has(o.rule))bad.push(d.id+" missing or duplicate rule");
       rules.add(o.rule);
       if(!d.render)continue;
       const s=structuredClone(d.initial);
       let v=tasteView(d,s,m,studies.media,true);
       if(!v.controls&&!v.actions.length)bad.push(d.id+" no controls");
       if(v.html.includes('href="undefined"')||v.html.includes('NaN'))bad.push(d.id+" invalid preview");
       if(v.tracks.length)tracks.push(d.id);
       if(v.html.includes('vt-hit'))spots.push(d.id);
       for(const z of v.tracks){
         for(const phase of ["down","drag","up"]){
           z.fn(phase==="down"?.13:.75,phase==="down"?.3:.7,phase,{shiftKey:false});
           const f=tasteView(d,s,m,studies.media,true,true);
           if(/NaN|href="undefined"|Infinity/.test(f.html))bad.push(d.id+" invalid geometry "+phase)
         }
       }
     }
   }
   const pics=[...host.querySelectorAll('.vt-cover image')];
   if(pics.some(x=>!x.href.baseVal.startsWith("blob:")))bad.push("missing thumbnail");
   return {ids:ids.length,unique:new Set(ids).size,titles:title.size,rules:rules.size,tracks:new Set(tracks).size,spots:new Set(spots).size,bad};
 });
 console.log(audit);assert.deepEqual(audit.bad,[]);assert.equal(audit.unique,100);assert.equal(audit.rules,207);
 const lens=q('[data-item="loupe"] .vt-art circle');
 let initial=await lens.getAttribute("cx");await q('[data-item="loupe"] .vt-cover').hover({position:{x:85,y:112}});await page.waitForTimeout(95);
 assert.notEqual(await lens.getAttribute("cx"),initial);await page.mouse.move(2,1);await page.waitForTimeout(40);assert.equal(await lens.getAttribute("cx"),initial);
 await open("loupe");await move(155,110);assert.equal(await val("n"),"32");await click("[data-side]");await move(410,200);assert.ok(Number(await val("n"))>=84);
 await click("[data-cinema]");await page.keyboard.press("h");assert.ok(await q(".vt-clean").isVisible());await page.keyboard.press("2");assert.equal(await q('[data-variant="1"]').getAttribute("aria-pressed"),"true");await page.keyboard.press("Escape");assert.equal(await page.locator(".vt-showcase").count(),0);
 await open("trim");await drag(121,149,176,150);assert.equal(await val("l"),"22");await drag(324,130,77,140);assert.equal(await val("r"),"23");
 await open("calendar");await tap(96,99);await move(144,132);assert.match(await text(),/预计 8 晚/);await tap(144,132);assert.match(await text(),/8 晚/);
 await open("command");await q('[data-bind="text"]').fill("图");await page.keyboard.press("ArrowDown");await page.keyboard.press("Enter");assert.match(await text(),/模拟执行/);
 await open("tags");await q('[data-bind="text"]').fill("摄影，色彩，摄影");await page.keyboard.press("Enter");assert.match(await text(),/4 \/ 6/);
 await open("rename");await q('[data-bind="text"]').fill("春天.psd");await page.keyboard.press("Enter");assert.match(await text(),/春天.psd/);assert.doesNotMatch(await text(),/psd.psd/);
 await open("reorder");await drag(107,72,107,220);assert.match(await text(),/Sunday Paper.*Morning Fog.*At Sea.*North Pier/);
 await open("multiselect");await tap(120,121);await page.keyboard.down("Shift");await tap(120,205);await page.keyboard.up("Shift");assert.match(await text(),/已选 3 项/);
 await open("P03");await tap(90,118);assert.match(await text(),/¥180/);await tap(290,112);assert.match(await text(),/¥180/);
 await open("N02");await drag(161,53,271,145);assert.ok(Number(await val("n"))>=4);
 await open("D02");await move(448,142);assert.match(await text(),/23:00/);
 await open("switch");await button("模拟失败");await tap(340,141);await page.waitForTimeout(1100);assert.match(await text(),/未保存/);
 await open("hold");await move(190,150);await page.mouse.down();await page.waitForTimeout(245);await page.mouse.up();assert.doesNotMatch(await text(),/已清空/);await page.mouse.down();await page.waitForTimeout(1200);await page.mouse.up();assert.match(await text(),/已清空/);
 await open("sync");await click("[data-side]");await button("模拟断网");await q('[data-bind="text"]').fill("校样");await button("恢复联网");await page.waitForTimeout(980);assert.match(await text(),/上次保存　校样/);assert.match(await q(".vt-ref").textContent(),/上次保存　岸边的风/);await click('[data-variant="1"]');await button("重试保存");assert.match(await text(),/上次保存　校样/);
 await open("route");await button("重放");await page.waitForTimeout(2100);assert.match(await text(),/7.50 km/);
 await open("price");await click("[data-cinema]");await page.keyboard.press("h");await page.keyboard.press("2");await page.keyboard.press("=");assert.match(await q(".change").innerText(),/780/);await page.keyboard.press("r");await page.waitForTimeout(680);await page.keyboard.press("Escape");await click('[data-step="1"]');assert.match(await q(".change").innerText(),/780/);
 assert.deepEqual(errors,[]);console.log("PC gestures, keyboard paths, timing, data integrity and presentation mode passed");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
