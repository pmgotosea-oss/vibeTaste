"use strict";
function initLibrary(){
  const specs={
    A01:{
      lead:"像拿到一份纸质场刊。沿着时间列找片，用红笔圈出想看的那一场。",
      fit:"影展排期、读书会、线下沙龙",
      limit:"同屏要看上百场时，先做筛选和紧凑列表。",
      asset:"一张横版插画，也能用纯文字排版。",
      palette:[["纸白","#F8EFDF"],["靛墨","#181A20"],["朱红","#E6381F"],["深红","#B62C1B"]],
      example:"选中时画红圈，加入后盖印章。换到其他场次，印章依然留在原处。双行片名改用短笔划，以免压住文字。",
      trial:"试试把《夜行巴士》加入片单，再点《潮汐》。"
    },
    A02:{
      lead:"转一格，换一场。时刻、胶片和指针同时到位，也可以直接点开场时间。",
      fit:"有固定开场时间的短日程",
      limit:"场次密集或需要跨厅比较时，直接展示时间表。",
      asset:"每场一帧横图，缺图时保留片名。",
      palette:[["炭黑","#181918"],["铝银","#E8E4D9"],["信号橙","#FF8528"],["暖白","#F4EAD7"]],
      example:"让胶片经过固定橙线，保持读数位置不动。相邻帧只露出一部分，提示还可以横滑。每格代表相邻场次，间距与实际时长无关。",
      trial:"先转动旋钮找一场，再点刻度回到 19:30。"
    },
    A03:{
      lead:"跟着月光挑故事。横滑舞台或点一枚剪影，换一幕纸影，再收下票根。",
      fit:"故事集、绘本目录、小型展览",
      limit:"代表物相似、需要高效查找时，优先提供文字目录。",
      asset:"一张纸景与每场一枚剪影。缺图时用文字。",
      palette:[["墨青","#061E20"],["月光杏","#FFD398"],["暖纸白","#FFF0D4"],["剪影","#261E18"]],
      example:"月心固定，远山比近幕移动得少。剪影从吊点落下，片名和时间即时切换。关闭动效后，亮底和外圈仍指示选中项。",
      trial:"点一下纸桥，看看满场时哪些操作仍然可用。"
    }
  };
  const packs={A01:resources,A02:resources.deck,A03:resources.theatre};
  const ids=Object.keys(specs);
  const reader=$("reader"),pages=$("pages"),margin=$("margin");
  const tabs=[...document.querySelectorAll(".usecase [aria-pressed]")];
  const compact=matchMedia("(max-width: 920px)");
  let task=0,copyTimer;
  const prompt=()=>packs[view].prompts[task];
  const controlLabel=()=>$("copyPrompt").querySelector("span");
  function restoreLabel(){
    clearTimeout(copyTimer);
    controlLabel().textContent="复制提示词";
  }
  async function clipboard(text){
    try{await navigator.clipboard.writeText(text);return true}catch{
      const field=document.createElement("textarea");
      field.value=text;
      field.style.cssText="position:fixed;top:0;left:0;opacity:0";
      const active=document.activeElement;
      (reader.open?reader:document.body).append(field);
      field.select();
      let ok=false;
      try{ok=document.execCommand("copy")}catch{}
      field.remove();active?.focus({preventScroll:true});
      return ok;
    }
  }
  function restoreMargin(){
    if(margin.parentNode===pages)$("spread").append(margin);
  }
  function read(mode,title,content){
    restoreMargin();
    reader.dataset.page=mode;
    $("readerTitle").textContent=title;
    pages.replaceChildren();
    if(typeof content==="string")pages.innerHTML=content;
    else pages.append(content);
    if(!reader.open)reader.showModal();
    reader.scrollTop=0;
    $("dismiss").focus({preventScroll:true});
  }
  reader.addEventListener("close",restoreMargin);
  $("dismiss").onclick=()=>reader.close();
  reader.onclick=e=>{
    if(e.target!==reader)return;
    const box=reader.getBoundingClientRect();
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)reader.close();
  };
  compact.addEventListener("change",()=>{if(reader.open&&reader.dataset.page==="how")reader.close()});
  function choose(id){
    if(reader.open)reader.close();
    select(current,id,true);
    if(compact.matches||window.scrollY>$("mast").offsetHeight)window.scrollTo(0,0);
  }
  function step(delta){
    choose(ids[(ids.indexOf(view)+delta+ids.length)%ids.length]);
  }
  $("earlier").onclick=()=>step(-1);
  $("later").onclick=()=>step(1);
  $("expand").onclick=()=>{
    const url=locationFor(view,!browsing);
    if(browsing){
      history.replaceState(null,"",locationFor(view,true));
      history.pushState(null,"",url);
    }
    select(current,view,!browsing);
    window.scrollTo(0,0);
  };
  $("contents").innerHTML=ids.map(id=>`<button data-work="${id}">
    <img width="88" height="55" src="${previews[id]}" alt="">
    <span><small>${id}　/　${editions[id][1]}</small><strong>${editions[id][0]}</strong></span>
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h18m-8-8 8 8-8 8"/></svg></button>`).join("");
  $("contents").onclick=e=>{
    const button=e.target.closest("[data-work]");
    if(button)choose(button.dataset.work);
  };
  $("compare").onclick=$("change").onclick=()=>{
    read("compare","同一份片单，三种选法",`<div class="comparisons">${ids.map(id=>`
      <button data-pick="${id}" aria-pressed="${id===view}">
        <img src="${previews[id]}" width="576" height="360" alt="">
        <span><small>${id}　/　${editions[id][1]}</small><strong>${editions[id][0]}</strong></span>
        <span class="criteria"><b>适用</b>${specs[id].fit}</span>
        <span class="criteria"><b>素材</b>${specs[id].asset}</span>
        <em>${id===view?"正在体验　✓":"切换体验　↗"}</em>
      </button>`).join("")}</div>
      <p class="remark">切换时保留《${esc(current.name)}》的场次和你的片单。</p>`);
  };
  $("guide").onclick=()=>read("guide","把风格用到自己的项目",`
    <ol class="instructions">
      <li><b>亲手试一次</b>直接在作品里选片、加入片单。点「作品对照」换一套，同一场次会保留。活动内容为虚构示例，收藏只存在当前浏览器。</li>
      <li><b>看清需要哪些素材</b>「设计拆解」里能看到用色和交互规则。试着关掉插画、材质或动效，再判断这套设计是否合适。</li>
      <li><b>把文件交给编程助手</b>下载对应的设计包，解压到项目里。根据进度选「新建页面」或「改已有项目」，复制提示词，补上自己的真实文案与操作要求。</li>
      <li><b>再加一页</b>试着追加一个报名页。检查时间列、长标题、满员提示与手机布局，看看能否延续原来的规则。</li>
    </ol><p class="remark">吴同学 · 第一辑 · 飞蛾放映社<br>设计包中的代码和说明采用 MIT 许可。演示图片仅用于样例展示，其他项目需要自备素材。不同 AI 工具的复现效果待验证。</p>`);
  $("how").onclick=()=>read("how",view+"　"+editions[view][0],margin);
  $("analysis").onclick=()=>{
    const s=specs[view];
    read("analysis",view+"　"+editions[view][0],`<div class="explain">
      <p>${s.example}</p>
      <dl><dt>适合</dt><dd>${s.fit}</dd><dt>限制</dt><dd>${s.limit}</dd><dt>素材</dt><dd>${s.asset}</dd></dl>
      <div class="swatchList">${s.palette.map(([name,color])=>`<button data-color="${color}"><i style="background:${color}"></i>${name}<code>${color}</code></button>`).join("")}</div>
      <p>${s.trial}</p><button class="darkButton" id="openNotes">打开作品手记与替代版本 ↗</button></div>`);
  };
  pages.addEventListener("click",e=>{
    const pick=e.target.closest("[data-pick]");
    if(pick)choose(pick.dataset.pick);
    if(e.target.closest("#openNotes")){
      reader.close();$("notes").click();
    }
  });
  document.addEventListener("click",async e=>{
    const b=e.target.closest("[data-color]");
    if(!b)return;
    const text=b.dataset.color;
    const success=await clipboard(text);
    if(reader.open){
      const label=b.querySelector("code")||$("chipState");
      label.textContent=success?"已复制 "+text:text;
      setTimeout(()=>{label.textContent=label.tagName==="CODE"?text:""},1650);
    }else feedback(success?"已复制 "+text:text);
  });
  tabs.forEach((button,i)=>button.onclick=()=>{
    task=i;
    $("promptText").value=prompt();
    tabs.forEach((b,j)=>b.setAttribute("aria-pressed",String(j===task)));
    restoreLabel();
  });
  $("inspect").onclick=()=>{
    const area=$("promptText");
    area.hidden=!area.hidden;
    $("inspect").textContent=area.hidden?"预览":"收起";
    $("inspect").setAttribute("aria-expanded",String(!area.hidden));
    if(!area.hidden)area.scrollIntoView({block:"nearest"});
  };
  $("copyPrompt").onclick=async()=>{
    const text=prompt();
    if(!await clipboard(text)){
      read("manual","请手动复制提示词",'<textarea aria-label="提示词" readonly></textarea>');
      const area=pages.querySelector("textarea");
      area.value=text;area.focus();area.select();
      return;
    }
    if(prompt()!==text)return;
    restoreLabel();
    controlLabel().textContent="已复制 · "+tabs[task].textContent;
    copyTimer=setTimeout(restoreLabel,2200);
  };
  function sync(){
    document.documentElement.classList.toggle("browsing",browsing);
    document.title=browsing?"vibeTaste · "+editions[view][0]+" · 吴同学的审美库":"飞蛾放映社 · "+editions[view][0];
    $("expand").querySelector("span").textContent=browsing?"展开体验":"审美库";
    $("expand").setAttribute("aria-label",browsing?"展开体验":"返回审美库");
    $("expand").querySelector("path").setAttribute("d",browsing?"M3 10V3H10M14 3H21V10M21 14V21H14M10 21H3V14":"M4 12H21M12 4l-8 8 8 8");
    if(!browsing)return;
    const s=specs[view];
    $("editionName").textContent=editions[view][0];
    $("promptText").value=prompt();
    $("lead").textContent=s.lead;
    $("borrow").href="#detail/"+view;
    $("borrow").textContent="借走这个细节 · "+tasteIndex.find(d=>d.id===view).title+" ↗";
    $("chips").innerHTML=s.palette.map(([name,color])=>`<button data-color="${color}" title="复制${name} ${color}" aria-label="复制${name} ${color}"><i style="background:${color}"></i></button>`).join("")+'<small role="status" id="chipState"></small>';
    $("bundle").href="data:application/zip;base64,"+packs[view].zip;
    $("bundle").download="vibeTaste-"+view+".zip";
    $("change").textContent="换一种 · "+editions[view][0];
    for(const b of $("contents").children)b.setAttribute("aria-pressed",String(b.dataset.work===view));
    restoreLabel();
  }
  return {sync};
}
