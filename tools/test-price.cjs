// node tools/test-price.cjs [gallery HTML] [screenshot directory] [width ...]
const assert=require("node:assert/strict"),{chromium}=require("playwright");
const fs=require("node:fs"),path=require("node:path"),{pathToFileURL}=require("node:url");
const url=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,"../index.html"))).href;
const output=process.argv[3];
if(output)fs.mkdirSync(output,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:"chrome"});
  try{
    for(const width of (process.argv.length>4?process.argv.slice(4).map(Number):[1024,1440,1920])){
      const ctx=await browser.newContext({viewport:{width,height:width<500?844:960},hasTouch:width<800,isMobile:width<800,reducedMotion:width===320?"reduce":"no-preference"});
      await ctx.setOffline(true);
      const p=await ctx.newPage(),errors=[];
      p.setDefaultTimeout(3600);
      p.on("pageerror",e=>errors.push(e.message));
      await p.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{value:{writeText:async value=>window.copyResult=value}}));
      const q=s=>p.locator(s);
      const hit=s=>width<800?q(s).tap():q(s).click();
      const amount=()=>q(".number").innerText().then(t=>t.replace(/\s/g,""));
      const by=(k,i)=>hit("[data-"+k+"='"+i+"']");
      const check=async (expected,tag)=>{
        await p.waitForTimeout(225);
        assert.equal(await amount(),"¥"+expected);
        // The perforation circles intentionally extend past the ticket edge.
        assert.deepEqual(await q(".study").evaluate(root=>[...root.querySelectorAll(".priceControls,.ticketFace,.steps,.methods,.tip,.scenes,.studyFoot")].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className)),[]);
        assert.ok(await q(".ticketInfo").evaluate(el=>{
          const text=document.createRange();text.selectNodeContents(el);
          return text.getBoundingClientRect().width<=el.clientWidth+1;
        }));
        assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        if(output&&tag){
          await q("#catalogRoot [role=status]:not(:empty)").waitFor({state:"hidden"});
          await p.evaluate(()=>scrollTo(0,0));
          await p.screenshot({path:path.join(output,tag+"-"+width+".png"),fullPage:true});
        }
      };
      await p.goto(url);
      await q("#search").fill("数字滚动");
      await hit(".studyLink");
      await check("1,560");
      assert.ok(await q("#replay").isDisabled());
      await by("step",1);await check("2,340","stay");
      assert.equal(await q(".change").innerText(),"本次 +¥780");
      await by("option",1);await check("2,940");
      assert.equal(await q(".change").innerText(),"本次 +¥600");
      await by("method",2);
      await p.waitForTimeout(680);await check("2,940");
      await hit("#replay");await p.waitForTimeout(730);
      assert.equal(await q(".steps b").textContent(),"3 晚");
      await hit(".study #copy");
      assert.match(await p.evaluate(()=>window.copyResult),/180 毫秒/);
      await hit("#general");await hit(".study #copy");
      assert.doesNotMatch(await p.evaluate(()=>window.copyResult),/房型/);
      await hit("#general");
      for(const [step,total] of [[1,"6,860"],[-1,"980"]]){
        const el=q("[data-step='"+step+"']");
        await el.evaluate(b=>{for(let i=0;i<10;i++)b.click()});
        assert.ok(await el.isDisabled());await check(total);
      }
      await by("scene",1);
      await by("option",0);
      await by("option",1);await check("29","gelato");
      await by("option",0);await check("27");
      await by("scene",2);
      await check("42.67","bill");
      assert.match(await q(".ticketInfo").textContent(),/2人 × ¥42.67.*1人 × ¥42.66/);
      await q('[data-step="1"]').focus();await p.keyboard.press("Enter");await check("32.00");
      await by("scene",1);await check("27");
      await hit(".original");await q(".piece.I02").waitFor();
      await hit(".studyLink");await check("24");
      await hit(".study .path a");
      assert.equal(await q("#search").inputValue(),"数字滚动");
      await hit("#erase");assert.equal(await q("article").count(),48);
      for(const id of ["N01","L01"]){
        await hit('article a[href="#work/'+id+'"]');await hit(".studyLink");
        assert.equal(await q(".study").getAttribute("data-kind"),id);
        await hit(".study .path a");
      }
      assert.deepEqual(errors,[]);await ctx.close();console.log(width,"passed");
    }
  }finally{await browser.close()}
})();
