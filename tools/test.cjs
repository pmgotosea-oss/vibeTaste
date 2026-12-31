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
  const exportSVG=async match=>{
    const pending=page.waitForEvent("download");await click(".piece .export");
    const file=await pending;assert.match(file.suggestedFilename(),/\.svg$/);
    const svg=fs.readFileSync(await file.path(),"utf8");assert.match(svg,match);
    await page.evaluate(async source=>{
      const el=new Image();el.src="data:image/svg+xml,"+encodeURIComponent(source);await el.decode();
    },svg);
  };
  await page.goto(url);
  await q("article").first().waitFor();
  await count(24);
  await q("article img").evaluateAll(images=>Promise.all(images.map(i=>i.decode())));
  await fit("home");
  await click("#guidebook");await page.keyboard.press("Escape");
  for(const season of ["2","1"]){
    await click('[data-season="'+season+'"]');await count(12);
    const ids=await q("article .mark").evaluateAll(elements=>elements.map(e=>e.dataset.mark));
    assert.ok(ids.every(id=>season==="2"?id[0]>="E":id[0]<="D"));
  }
  for(const id of "ABCDEFGH"){
    await q("#issueFilter").selectOption(id);await count(3);
    assert.equal(await q('article .mark[data-mark^='+id+']').count(),3);
  }
  await click("#reset");
  for(const [name,value] of [["mood","科技"],["use","工具"],["tone","深色"],["media","无图"]]){
    await q("select[name="+name+"]").selectOption(value);
  }
  await count(1);assert.equal(await text("article h2"),"未来数据界面");
  await q("select[name=media]").selectOption("插画");await count(0);
  await click("#again");await count(24);
  await click('[data-mark="C02"]');await page.reload();await click("#saved");await count(1);
  await click("article a");await click(".path a:first-child");await q("article").first().waitFor();await count(1);
  await click(".mark");await count(0);await click("#again");
  for(const {id,name} of require("./season.cjs")){
    await click('article:has([data-mark="'+id+'"]) a');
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
      if(await q(".piece img").count())await q(".piece img").evaluate(el=>el.decode());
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
        D03:async()=>{await click(".choices button:last-child");assert.equal(await text(".clock strong"),"05:00");await click(".go");await page.waitForTimeout(1300);await click(".go");assert.match(await text(".clock strong"),/^04:5/);await click(".reset");assert.equal(await text(".clock strong"),"05:00")},
        E01:async()=>{await click(".options button:last-child");await click('button[aria-label=增加一杯]');assert.equal(await text(".sum b"),"¥46");await click('button[aria-label=减少一杯]');assert.ok(await q("button[aria-label=减少一杯]").isDisabled())},
        E02:async()=>{await click(".options button:last-child");assert.match(await text(".ingredients"),/360 g/);await click(".options button:first-child");assert.match(await text(".ingredients"),/90 g/)},
        E03:async()=>{await click(".options button:last-child");assert.equal(await text(".device span"),"03");assert.match(await text(".size strong"),/128/)},
        F01:async()=>{await click(".options button:first-child");assert.match(await text(".stops output"),/820 m/)},
        F02:async()=>{await click(".map button:last-child");assert.match(await text(".trip output"),/15 分钟/);await click(".trip button");assert.equal(await q(".trip select:first-child").inputValue(),"5");await q(".trip select:first-child").selectOption("0");assert.equal(await text(".trip output"),"已在本站")},
        F03:async()=>{await click(".options button:last-child");assert.match(await text(".gate output"),/B02/);await click(".board button:nth-child(2)");assert.match(await text(".gate output"),/取消/)},
        G01:async()=>{await click(".options button:last-child");assert.match(await text(".folio p"),/细根/);await click(".zoom");assert.equal(await q(".zoom").getAttribute("aria-pressed"),"true")},
        G02:async()=>{await click(".options button:last-child");assert.equal(await text(".drawing output"),"7.5 m²");await click(".furniture");assert.ok(await q(".chairs").isHidden())},
        G03:async()=>{await click(".options button:nth-child(2)");assert.equal(await text(".orbit output"),"食甚");await q(".orbit input").press("End");assert.equal(await text(".orbit output"),"复圆")},
        H01:async()=>{await click(".options button:last-child");await click(".shuffle");await exportSVG(/03—02/)},
        H02:async()=>{await q(".write input").fill("<b>第二季</b>");await click(".write button");assert.equal(await text(".chrome p"),"<b>第二季</b>");await click(".write button");assert.equal(await q(".write input").inputValue(),"<b>第二季</b>")},
        H03:async()=>{const first=q(".weave button:first-child");await click(".weave button:first-child");assert.match(await first.getAttribute("aria-label"),/樱桃红/);await click(".undo");assert.match(await first.getAttribute("aria-label"),/米白/);await first.press("ArrowRight");await page.keyboard.press("Space");assert.match(await q(".weave button:nth-child(2)").getAttribute("aria-label"),/樱桃红/);await exportSVG(/#c43636/);await click(".clear");assert.match(await q(".weave button:nth-child(2)").getAttribute("aria-label"),/米白/)}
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
      if(id==="H03"){
        await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw Error("denied")}});
        await click("#copy");
        assert.ok(await q("aside textarea").evaluate(el=>el.selectionStart===0&&el.selectionEnd===el.value.length));
      }
      await getFile(id,".bundle");
      await click(".path a:first-child");
    }
    await q("article").first().waitFor();await count(24);
  }
  await ctx.close();
  console.log(width,"passed, 24 works");
 }
 assert.deepEqual(errors,[]);
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
