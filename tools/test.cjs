// Optional integration tests. Requires Playwright and a local Chrome installation.
const {chromium}=require("playwright"),assert=require("node:assert/strict");
const path=require("node:path"),fs=require("node:fs"),{pathToFileURL}=require("node:url");
const here=path.resolve(__dirname,"..");
const input=process.argv[2]||path.join(here,"index.html");
const url=/^https?:/.test(input)?input:pathToFileURL(path.resolve(input)).href;
const kits=process.argv[3];
const widths=process.argv.slice(4).map(Number);
(async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 const errors=[];
 for(const width of widths.length?widths:[320,390,768,1024,1366,1440]){
  const ctx=await browser.newContext({viewport:{width,height:width<500?844:900},hasTouch:width<800,isMobile:width<800,reducedMotion:width===320?"reduce":"no-preference"});
  if(url.startsWith("file:"))await ctx.setOffline(true);
  const page=await ctx.newPage();
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.status()>=400)errors.push(r.url().slice(0,90))});
  page.on("requestfailed",r=>errors.push(r.url().slice(0,90)));
  page.setDefaultTimeout(4500);
  await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{value:{writeText:async value=>window.payload=value}}));
  const q=s=>page.locator(s);
  const click=s=>width<800?q(s).tap():q(s).click();
  const text=s=>q(s).innerText();
  const count=async n=>assert.equal(await q("article").count(),n);
  const fit=async label=>{
    const violations=await page.evaluate(()=>{
      const root=document.querySelector("#catalogRoot").shadowRoot;
      const els=root.querySelectorAll("header,header button,main,.series,.selects,article,.caption,.path,.stage,.piece,.piece button,aside,aside h1,.colors,.piece p,.piece .choices,.under");
      const bad=[...els].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+3).map(e=>[e.className||e.tagName,e.clientWidth,e.scrollWidth]);
      if(document.documentElement.scrollWidth>innerWidth+1)bad.push("page");
      return bad;
    });
    assert.deepEqual(violations,[],width+" "+label+" "+JSON.stringify(violations));
  };
  const getFile=async(id,sel)=>{
    const wait=page.waitForEvent("download");
    await click(sel);
    const file=await wait;
    assert.equal(file.suggestedFilename(),"vibeTaste-"+id+".zip");
    const bytes=fs.readFileSync(await file.path());
    assert.equal(bytes.readUInt32LE(),0x04034b50);
    if(kits)assert.ok(bytes.equals(fs.readFileSync(path.resolve(kits,file.suggestedFilename()))));
  };
  await page.goto(url);
  await q("article").first().waitFor();
  await count(12);
  await q("article img").evaluateAll(images=>Promise.all(images.map(i=>i.decode())));
  await fit("home");
  await click("#guidebook");await page.keyboard.press("Escape");
  for(const id of "ABCD"){await click('[data-series="'+id+'"]');await count(3)}
  await click("#reset");
  for(const [name,value] of [["mood","科技"],["use","工具"],["tone","深色"],["media","无图"]]){
    await q("select[name="+name+"]").selectOption(value);
  }
  await count(1);assert.equal(await text("article h2"),"未来数据界面");
  await q("select[name=media]").selectOption("插画");await count(0);
  await click("#again");await count(12);
  await click('[data-mark="C02"]');await page.reload();await click("#saved");await count(1);
  await click("article a");await click(".path a:first-child");await q("article").first().waitFor();await count(1);
  await click(".mark");await count(0);await click("#again");
  for(const {id,name} of require("./season.cjs")){
    await click('article a[href*="/'+id+'"]');
    if(id[0]==="A"){
      await q(".browsing #mast").waitFor();
      assert.equal(await text("#synopsis h2"),"夜行巴士");
      if(id==="A01")await click("#save");
      assert.equal(await text("#count"),"1");
      if(width<=920)await click("#how");
      assert.equal(await text("#editionName"),name);
      await getFile(id,"#bundle");
      if(width<=920)await click("#dismiss");
      await click("#mast .wordmark");
    }else{
      await q(".piece."+id).waitFor();
      if(id[0]==="C")await q(".piece img").evaluate(el=>el.decode());
      await fit(id);
      const actions={
        B01:async()=>{await click(".piece button:last-child");assert.equal(await text(".sample strong"),"回声")},
        B02:async()=>{await click(".piece button:last-child");assert.match(await text(".piece p"),/颜色/)},
        B03:async()=>{await click(".piece button");assert.equal(await text(".piece time"),"04.13")},
        C01:async()=>{await click(".piece button:last-child");assert.match(await text(".piece p"),/清水/)},
        C02:async()=>{await click(".piece button");assert.match(await text(".piece p"),/衣领/);await click(".piece button")},
        C03:async()=>{await click(".piece button:last-child");assert.match(await text(".piece p"),/98/)},
        D01:async()=>{await click(".piece button");assert.equal(await text(".piece h2"),"一句话摘要");await click(".piece button");assert.equal(await text(".piece h2"),"待办清单")},
        D02:async()=>{await q(".piece input").press("End");assert.match(await text(".piece time"),/24:00/);await q(".piece input").press("Home");assert.match(await text(".piece time"),/00:00/)},
        D03:async()=>{await click(".choices button:last-child");assert.equal(await text(".clock strong"),"05:00");await click(".go");await page.waitForTimeout(1300);await click(".go");assert.match(await text(".clock strong"),/^04:5/);await click(".reset");assert.equal(await text(".clock strong"),"05:00")}
      };
      await actions[id]();await fit(id+" action");
      if(width>930){await click("#wide");await fit(id+" wide");await click("#wide")}
      await click(".colors button:first-child");
      assert.match(await page.evaluate(()=>window.payload),/^#[0-9A-F]{6}$/);
      for(const t of ["0","1"]){
        await click('[data-task="'+t+'"]');
        const prompt=await q("aside textarea").inputValue();
        assert.ok(prompt.includes(name)&&prompt.includes("现有代码")===(t==="1"));
        await click("#copy");assert.equal(await page.evaluate(()=>window.payload),prompt);
      }
      if(id==="D03"){
        await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw Error("denied")}});
        await click("#copy");
        assert.ok(await q("aside textarea").evaluate(el=>el.selectionStart===0&&el.selectionEnd===el.value.length));
      }
      await getFile(id,".bundle");
      await click(".path a:first-child");
    }
    await q("article").first().waitFor();await count(12);
  }
  await ctx.close();
  console.log(width,"passed, 12 works");
 }
 assert.deepEqual(errors,[]);
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
