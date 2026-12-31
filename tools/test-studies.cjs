// node tools/test-studies.cjs <library.html> <demo-directory> [screenshot-directory]
const {chromium}=require("playwright"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),{pathToFileURL}=require("node:url");
const [file,folder,out]=process.argv.slice(2);
const url=pathToFileURL(path.resolve(file||"index.html")).href;
if(out)fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try{
  const ctx=await browser.newContext({offline:true,viewport:{width:1440,height:960}});
  await ctx.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{value:{writeText:async t=>window.savedText=t}}));
  const page=await ctx.newPage(),errors=[];
  const observe=p=>{
    p.on("pageerror",e=>errors.push([p.url().split("/").pop(),e.message]));
    p.on("requestfailed",r=>errors.push(r.url().slice(0,100)));
    p.setDefaultTimeout(4000);
  };
  observe(page);
  const q=sel=>page.locator(sel);
  const hit=sel=>q(sel).first().click();
  const named=name=>page.getByRole("button",{name,exact:true}).first().click();
  const snap=async name=>{
    if(!out)return;
    await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(300);
    await page.screenshot({path:path.join(out,name+".png"),fullPage:true});
  };
  const open=async id=>{
    await page.goto(url+"#detail/"+id);
    await page.waitForFunction(id=>document.querySelector("#catalogRoot").shadowRoot.querySelector("[data-export]")?.dataset.export===id,id);
  };
  await page.goto(url+"#studies");
  await q(".vt-item").first().waitFor();
  const ids=await q(".vt-item").evaluateAll(xs=>xs.map(x=>x.dataset.item));
  assert.equal(ids.length,100);assert.equal(new Set(ids).size,100);
  const cover=await page.evaluate(()=>resources.season.filter(s=>!studies.related(s.id).length).map(s=>s.id));
  assert.deepEqual(cover,[]);
  await snap("studies-1440");
  for(const [name,count] of Object.entries({"动效":19,"排版":14,"视觉":15,"交互":19,"改造":16,"组件":17,"":100})){
    await hit('[data-filter="'+name+'"]');assert.equal(await q(".vt-item").count(),count);
  }
  await q("#search").fill("日历");assert.ok(await q('[data-item="N03"]').isVisible());
  await hit("#erase");await hit('[data-quick="B02"]');await hit(".vt-inline [data-act]");
  assert.match(await q(".vt-inline .vt-note").textContent(),/1/);
  await hit('[data-quick="M03"]');assert.equal(await q(".vt-inline").count(),1);
  await hit('[data-quick="M03"]');assert.equal(await q(".vt-inline").count(),0);
  await open("B02");await hit('[data-variant="2"]');await hit(".vt-star");
  await page.reload();await q(".vt-star").waitFor();assert.equal(await q(".vt-star").getAttribute("aria-pressed"),"true");
  await hit("[data-share]");assert.equal(await page.evaluate(()=>window.savedText),"#detail/B02/2");
  const dl=page.waitForEvent("download");await hit("[data-export]");
  const downloaded=await dl;assert.equal(downloaded.suggestedFilename(),"vibeTaste-B02.html");
  const demo=await ctx.newPage();observe(demo);
  // Temp paths have no extension. Use the actual downloaded bytes as text/html.
  await demo.setContent(fs.readFileSync(await downloaded.path(),"utf8"));
  assert.equal(await demo.locator('[data-variant="2"]').getAttribute("aria-pressed"),"true");await demo.close();
  await hit("#saved");await q("#exportPins").waitFor();
  const bundle=page.waitForEvent("download");await hit("#exportPins");
  assert.match(fs.readFileSync(await (await bundle).path(),"utf8"),/轻压/);
  await hit(".vt-caption a");await q(".vt-player").waitFor();
  assert.equal(await q('[data-variant="2"]').getAttribute("aria-pressed"),"true");
  await hit("#copy");assert.match(await page.evaluate(()=>window.savedText),/轻压/);
  await open("ticket");await q('[data-bind="text"]').fill("测试者");await named("领取入场票");await named("返回换场");await named("周日下午");await named("确认换场");
  assert.match(await q(".vt-now").textContent(),/测试者.*周日 15:00/);
  await named("取消领票");await named("确认取消");assert.match(await q(".vt-now").textContent(),/空的/);
  await open("D01");await named("模拟失败");await named("重试");await q(".vt-now").getByText(/摘要 ·/).waitFor();
  await open("stream");await named("继续生成");
  await q("[data-log]").evaluate(e=>e.scrollTop=0);await page.waitForTimeout(1450);
  assert.equal(await q("[data-log]").evaluate(e=>e.scrollTop),0);await named("回到最新 ↓");
  assert.ok(await q("[data-log]").evaluate(e=>e.scrollTop)>0);
  await open("map");const bounds=await q("[data-grip]").boundingBox();
  await page.mouse.move(bounds.x+50,bounds.y+20);await page.mouse.down();await page.mouse.move(bounds.x+50,bounds.y-50);await page.mouse.up();
  assert.equal(await page.getByRole("button",{name:"展开",exact:true}).getAttribute("aria-pressed"),"true");
  await open("N03");await named("上午");await named("18 日");assert.ok(await page.getByRole("button",{name:"确认预约"}).isDisabled());
  await open("H03");await named("1");await named("2");await named("3");await named("撤销一针");assert.match(await q(".vt-now").textContent(),/第 2 针/);
  const svg=page.waitForEvent("download");await named("导出 SVG");
  assert.equal((fs.readFileSync(await (await svg).path(),"utf8").match(/<rect /g)||[]).length,9);
  await open("B01");await named("换长标题");await hit("[data-side]");await snap("type-compare");
  await open("E01");await hit('[data-variant="1"]');await hit('[data-variant="0"]');await hit("[data-side]");await snap("receipt-compare");
  await open("B02");await q(".vt-now button").focus();await page.keyboard.press("Space");assert.match(await q(".vt-note").textContent(),/1/);
  console.log("Navigation, quick play, saved variants, project export, portable download, keyboard and workflow checks passed.");
  // Drive every interactive study, every method and both views against the real mounted DOM.
  for(const width of (process.argv.length>5?process.argv.slice(5).map(Number):[1024,1440,1920])){
    await page.setViewportSize({width,height:width<640?844:960});
    await page.goto(url+"#studies");await q(".vt-shelf").waitFor();
    if(width===390)await snap("studies-390");
    const result=await page.evaluate(async ids=>{
      const host=document.getElementById("catalogRoot").shadowRoot;
      const q=s=>host.querySelector(s),bad=[];
      let checked=0;
      for(const id of ids){
        if(id==="price")continue;
        await new Promise(done=>{window.addEventListener("hashchange",done,{once:true});location.hash="#detail/"+id});
        const clickAll=sel=>Array.from(host.querySelectorAll(sel));
        const check=label=>{
          for(const el of clickAll("main,header,.vt-tools,.vt-switch,.vt-task,.vt-right,.vt-analysis,.vt-bar,.vt-sources,.vt-actions,.vt-pad,.vt-caption,.vt-now")){
            if(el.scrollWidth>el.clientWidth+2)bad.push([id,label,el.className,el.clientWidth,el.scrollWidth]);
          }
          if(document.documentElement.scrollWidth>innerWidth+1)bad.push([id,label,"viewport"]);
        };
        const prompts=new Set();
        for(const option of clickAll("[data-variant]")){
          option.click();checked++;
          prompts.add(q(".vt-prompt textarea").value);
          check(option.innerText);
          for(const field of clickAll("[data-bind]")){
            if(field.type==="range"){field.value=field.max;field.dispatchEvent(new Event("input",{bubbles:true}));field.dispatchEvent(new Event("change",{bubbles:true}))}
            else{field.value="甲乙丙丁甲乙丙丁甲乙丙丁".slice(0,field.maxLength);field.dispatchEvent(new Event("input",{bubbles:true}))}
          }
          check("long");
          const action=q(".vt-tools button:not(:disabled),.vt-now button:not(:disabled)");
          if(action&&!action.innerText.includes("导出"))action.click();
          q("[data-side]").click();check("compare");
          if(q(".vt-ref").hidden||!q(".vt-ref .vt-art"))bad.push([id,"comparison"]);
          q("[data-side]").click();q("[data-reset]").click();
        }
        if(prompts.size!==clickAll("[data-variant]").length)bad.push([id,"prompts"]);
      }
      return {checked,bad};
    },ids);
    console.log(width,result.checked,result.bad.slice(0,10));assert.deepEqual(result.bad,[]);assert.equal(result.checked,204);
  }
  if(folder){
    for(const id of ids){
      await page.goto(pathToFileURL(path.resolve(folder,id+".html")).href);
      if(id==="price"){await hit('[data-step="1"]');assert.match(await q(".change").innerText(),/780/);continue}
      assert.ok(await q(".vt-art").isVisible(),id);
      await q("[data-variant]").last().evaluate(el=>el.click());
      assert.ok((await q("textarea").inputValue()).includes(await q("#method").innerText()),id);
      assert.equal(await q("image").evaluateAll(xs=>xs.every(el=>el.href.baseVal.startsWith("data:image/"))),true,id);
    }
    console.log("100 offline examples opened and exercised");
  }
  assert.deepEqual(errors,[]);console.log("No runtime or loading errors.");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
