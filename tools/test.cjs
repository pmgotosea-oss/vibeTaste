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
      const els=root.querySelectorAll("header,header button,main,.groups,.groups button,.finder,.selects,article,.caption,.path,.stage,.piece,.piece button,aside,aside h1,.colors,.piece p,.piece .choices,.under");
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
  await count(48);
  await q("article img").evaluateAll(images=>Promise.all(images.map(i=>i.decode())));
  await fit("home");
  await click("#guidebook");await page.keyboard.press("Escape");
  const ids=()=>q("article .mark").evaluateAll(elements=>elements.map(e=>e.dataset.mark));
  const groups={personal:"B01 B02 B03 J01 J02 J03",brand:"C01 C02 C03 D01 E03 I01 I02 I03 L01",events:"A01 A02 A03 K01 K02 K03 M02 P03",
    tools:"D01 D02 D03 E01 E02 F02 F03 G02 H01 H03 I02 K02 L03 N01 N02 N03 P03",travel:"F01 F02 F03 L01 L02 L03",
    reading:"B03 C02 E02 G01 G02 G03 M01 M02 M03 N02 P01 P02",play:"A03 G03 H01 H02 H03 I03 J03 M03 O01 O02 O03 P01"};
  assert.equal(await q("[data-group]").count(),8);
  assert.doesNotMatch(await text(".groups"),/第一季|第二季|剧集/);
  const covered=new Set();
  for(const [key,expected] of Object.entries(groups)){
    await click("[data-group="+key+"]");
    const found=await ids();found.forEach(id=>covered.add(id));
    assert.deepEqual(found.sort(),expected.split(" "));
    assert.equal(await q("[data-group="+key+"] small").textContent(),String(found.length));
    await fit(key);
  }
  assert.equal(covered.size,48);
  await click("[data-group=tools]");
  assert.equal((await ids())[0],"D02");
  if(width<=750)await click("#moreFilters");
  for(const [name,value] of [["mood","科技"],["tone","深色"],["media","无需配图"]]){
    await q("select[name="+name+"]").selectOption(value);
  }
  await fit("filtered");assert.deepEqual(await ids(),["D02","N02","G02"]);
  await page.reload();
  await q("article").first().waitFor();assert.deepEqual(await ids(),["D02","N02","G02"]);
  await click('article a[href="#work/D02"]');await click('a[aria-label="下一件"]');
  await q(".piece.N02").waitFor();await click(".path a:first-child");await q("article").first().waitFor();
  assert.deepEqual(await ids(),["D02","N02","G02"]);
  await q("select[name=media]").selectOption("摄影");await count(0);
  await click("#again");await count(48);
  for(const [term,expected] of [["数据看板","D02"],["作品集","B01 B02 C02 J01 J03"],["个人主页 极简","B01 J01 J03"],["花窗","O01"],["夜跑","K02"],["番茄钟","D03"],["地铁","F02"],["h03","H03"]]){
    await q("#search").fill(term);
    assert.deepEqual((await ids()).sort(),expected.split(" "));
  }
  await click("[data-group=brand]");await count(0);await click("#again");await count(1);
  await click("#erase");await count(48);
  await click("[data-group=events]");await click('article a[href*="A01"]');await click("#mast .wordmark");
  await q("article").first().waitFor();await count(8);
  await click("[data-group=all]");await count(48);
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
      await q(".piece img").evaluateAll(images=>Promise.all(images.map(i=>i.decode())));
      await fit(id);
      const last=()=>click(".collection .pick button:last-child");
      const end=()=>q(".collection input").press("End");
      const check=async pattern=>assert.match(await text(".collection output"),pattern);
      const actions={
        I01:async()=>{await last();await check(/雪松/)},
        I02:async()=>{await last();await check(/27/);await click(".collection .gel button:first-child");await check(/29/)},
        I03:async()=>{await last();await check(/大王/)},
        J01:async()=>{await last();await check(/灯塔/)},
        J02:async()=>{await q(".collection .tty input").fill("work");await q(".collection .tty input").press("Enter");await check(/书隙/);await last();await check(/简介/)},
        J03:async()=>{await last();await check(/移轴/)},
        K01:async()=>{await click(".collection .heron .pick button:nth-child(2)");assert.ok(await q(".collection .heron .issue").isDisabled());await last();await click(".collection .heron .issue");await check(/票根.*北堤/);await click(".collection .heron .issue")},
        K02:async()=>{await last();await end();await check(/90:00/)},
        K03:async()=>{await last();await check(/主舞台/)},
        L01:async()=>{await last();await click(".collection .riad .flex button:last-child");await check(/2940/)},
        L02:async()=>{await last();await check(/580/)},
        L03:async()=>{await check(/20:00/);await end();await click(".collection .mail .pick button:first-child");await check(/00:00/);assert.equal(await text(".mail .seal"),"次日")},
        M01:async()=>{await last();await check(/尾鳍/)},
        M02:async()=>{await click(".collection .scroll .pick button:first-child");await end();await check(/100%.*墨/)},
        M03:async()=>{await q(".collection .bau input").last().press("End");await check(/100%/)},
        N01:async()=>{await check(/42.67/);await q(".collection .bill input").fill("10.01");await click(".collection .bill button:first-of-type");await check(/5.01/);await q(".collection .bill input").fill("");await check(/正数/)},
        N02:async()=>{await end();await check(/0.8%/)},
        N03:async()=>{await click(".collection .dates button:last-child");await last();await check(/28.*15:00/)},
        O01:async()=>{await last();await end();await check(/16.*蔷薇/);await exportSVG(/#ec5874/)},
        O02:async()=>{await q(".collection .acid input[type=text]").fill("<画廊>");await check(/<画廊>/)},
        O03:async()=>{await q(".collection .carve input").fill("日光");await check(/2 字/);await click(".collection .carve button:first-child")},
        P01:async()=>{await last();await click(".collection .blocks .flex button:last-child");await check(/28/)},
        P02:async()=>{await last();await click(".collection .astro .lines");await check(/织女/);assert.equal(await q(".collection .stars polyline").count(),0)},
        P03:async()=>{await click(".collection .audience button[aria-label='1排2座']");await check(/180/);await click(".collection .audience button[aria-label='3排6座']");await check(/300/);await click(".collection .audience button[aria-label='1排2座']");await check(/120/)},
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
      if(id==="P03"){
        await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw Error("denied")}});
        await click("#copy");
        assert.ok(await q("aside textarea").evaluate(el=>el.selectionStart===0&&el.selectionEnd===el.value.length));
      }
      await getFile(id,".bundle");
      await click(".path a:first-child");
    }
    await q("article").first().waitFor();await count(48);
  }
  await ctx.close();
  console.log(width,"passed, 48 works");
 }
 assert.deepEqual(errors,[]);
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
