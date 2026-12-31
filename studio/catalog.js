"use strict";
function initCatalog(){
  const root=$("catalogRoot").attachShadow({mode:"open"});
  root.append($("studioCSS").content.cloneNode(true));
  const shell=document.createElement("div");
  root.append(shell);
  studies.hover(shell);
  const query=selector=>shell.querySelector(selector);
  const all=selector=>[...shell.querySelectorAll(selector)];
  const covers={I01:"assets/I01.webp",I02:"assets/I02.webp",I03:"assets/I03.webp",J01:"assets/J01.webp",J02:"assets/J02.webp",J03:"assets/J03.webp",K01:"assets/K01.webp",K02:"assets/K02.webp",K03:"assets/K03.webp",L01:"assets/L01.webp",L02:"assets/L02.webp",L03:"assets/L03.webp",M01:"assets/M01.webp",M02:"assets/M02.webp",M03:"assets/M03.webp",N01:"assets/N01.webp",N02:"assets/N02.webp",N03:"assets/N03.webp",O01:"assets/O01.webp",O02:"assets/O02.webp",O03:"assets/O03.webp",P01:"assets/P01.webp",P02:"assets/P02.webp",P03:"assets/P03.webp",A01:"assets/A01.webp",A02:"assets/A02.webp",A03:"assets/A03.webp",B01:"assets/B01.webp",B02:"assets/B02.webp",B03:"assets/B03.webp",C01:"assets/C01.webp",C02:"assets/C02.webp",C03:"assets/C03.webp",D01:"assets/D01.webp",D02:"assets/D02.webp",D03:"assets/D03.webp",E01:"assets/E01.webp",E02:"assets/E02.webp",E03:"assets/E03.webp",F01:"assets/F01.webp",F02:"assets/F02.webp",F03:"assets/F03.webp",G01:"assets/G01.webp",G02:"assets/G02.webp",G03:"assets/G03.webp",H01:"assets/H01.webp",H02:"assets/H02.webp",H03:"assets/H03.webp"};
  const entries=resources.season;
  const find=id=>entries.find(a=>a.id===id);
  const order="K01 O02 I01 P01 J01 I02 L01 N02 M02 K02 O01 M01 N03 I03 L02 K03 J02 O03 P02 M03 L03 J03 P03 N01 F01 E01 G03 E03 H02 G01 E02 G02 H01 F03 F02 H03 C02 B01 A03 D01 C01 B02 A01 D02 B03 C03 A02 D03".split(" ").map(find);
  const discovery=createDiscovery(entries);
  const {labels,dimensions}=discovery;
  let state=discovery.fresh();
  const memoryKey="vibeTaste/bookmarks";
  let marks=new Set(),dispose,returnTo=0,notice,mode="";
  let pins={},filter="",detailQuery="",fromStudies=false,scrollShelf=0,closeInline;
  const pinKey="vibeTaste/details-v1";
  try{
    const saved=JSON.parse(localStorage.getItem(pinKey)||"{}");
    for(const d of studies.list)if(typeof saved[d.id]?.route==="string")pins[d.id]=studies.variant(d,saved[d.id].route);
  }catch{}
  const shelfUrl=()=>"#studies/"+encodeURIComponent(filter)+(detailQuery?"?q="+encodeURIComponent(detailQuery):"");
  try{marks=new Set(JSON.parse(localStorage.getItem(memoryKey)||"[]").filter(find))}catch{}
  const address=s=>s.id.startsWith("A")?"#gallery/"+s.id+"/"+current.id:"#work/"+s.id;
  const logo=`<a class="logo" href="#all"><img src="assets/vt.svg" alt="">vibeTaste</a>`;
  const bookmark=`<svg width="18" height="21" viewBox="0 0 18 21" stroke="currentColor" stroke-width="1.6" fill="none" aria-hidden="true"><path d="M2 1h14v18l-7-5-7 5z"/></svg>`;
  const mark=s=>`<button class="mark" data-mark="${s.id}" aria-pressed="${marks.has(s.id)}" aria-label="收藏${s.name}">${bookmark}</button>`;
  const strip=s=>`<div class="swatches">${s.colors.map(c=>`<i style="background:${c}"></i>`).join("")}</div>`;
  const nav=`<header>${logo}<nav class="vt-nav" aria-label="审美库"><a href="#all">看整体</a><a href="#studies">找细节</a></nav><div class="nav"><button id="saved">${bookmark} 我的收藏 <span></span></button><button id="guidebook">使用指南 ↗</button></div></header>`;
  const stamp=`<footer><span>vibeTaste　/　吴同学</span><span>${entries.length} 件作品 · ${studies.list.length} 个实验</span><a href="#all" id="top">回到顶部 ↑</a></footer>`;
  function flash(message){
    const bar=query("[role=status]");
    if(!bar)return;
    bar.textContent=message;clearTimeout(notice);
    notice=setTimeout(()=>bar.textContent="",1900);
  }
  function sync(){
    query("#saved span").textContent=marks.size+Object.keys(pins).length;
    for(const el of all("[data-pin]")){
      const pin=pins[el.dataset.pin];
      const active=!!pin&&(mode!=="detail"||pin.route===location.hash);
      el.setAttribute("aria-pressed",active);
      if(el.querySelector("span"))el.querySelector("span").textContent=active?"已收藏":pin?"更新收藏":"收藏方案";
    }
    query("#saved").setAttribute("aria-pressed",String(state.onlySaved&&mode==="all"));
    for(const b of all("[data-mark]"))b.setAttribute("aria-pressed",String(marks.has(b.dataset.mark)));
  }
  function redraw(){
    const {group,filters,term,onlySaved,legacy}=state;
    const wanted=discovery.href(state);
    if((location.hash||"#all")!==wanted){
      try{history.replaceState(null,"",wanted)}catch{}
    }
    document.querySelector("#mast .wordmark").href=wanted;
    const pool=discovery.refine(order,state,marks);
    const items=discovery.ranked(pool,group);
    const match=priceStudy.matches(state)&&!!term.trim();
    const extras=studies.results(term).filter(d=>onlySaved?pins[d.id]:term.trim()&&(!match||d.id!=="price"));
    const cross=query(".vt-cross");
    cross.hidden=onlySaved?!marks.size&&!Object.keys(pins).length:!extras.length;
    if(!cross.hidden){
      cross.innerHTML=onlySaved?`<b>${items.length} 件作品 · ${extras.length} 个细节</b><button id="exportPins">导出全部收藏 ↓</button>`:`<a href="#studies/?q=${encodeURIComponent(term)}">找细节 · ${extras.length} 个相关实验 ↗</a>`;
    }
    query(".vt-shelf").innerHTML=onlySaved?studies.shelf(extras,pins,bookmark):"";
    closeInline?.();closeInline=null;
    query(".studyLink").hidden=!match;
    query("#number").textContent=items.length+(onlySaved?extras.length:0);
    query("#title").textContent=onlySaved?"我的收藏":"风格画廊";
    query("#result").textContent=labels[group]+"，"+items.length+" 件作品";
    query("#reset").hidden=!legacy&&!Object.keys(filters).length;
    query("#erase").hidden=!term;
    query("#legacy").hidden=!legacy;
    const input=query("#search");
    if(input.value!==term)input.value=term;
    for(const b of all("[data-group]")){
      const key=b.dataset.group;
      b.setAttribute("aria-pressed",String(key===group));
      b.querySelector("small").textContent=pool.filter(s=>discovery.belongs(s,key)).length;
    }
    for(const b of all(".selects select"))b.value=filters[b.name]||"";
    const num=Object.keys(filters).length;
    query("#moreFilters span").textContent=num?"筛选 · "+num:"筛选";
    query("#moreFilters").classList.toggle("refined",!!num);
    const noneSaved=onlySaved&&!marks.size&&!Object.keys(pins).length;
    query(".grid").innerHTML=items.map(s=>`<article>
      <a href="${address(s)}"><div class="photo"><img src="${covers[s.id]}" alt="${s.project} 的交互页面" width="576" height="360"></div>
      <div class="caption"><span>${s.id}</span><h2>${s.name}</h2>${strip(s)}</div>
      <p>${s.project}　/　${s.use}</p></a>${mark(s)}</article>`).join("")||
      `<div class="empty"><h2>${noneSaved?"还没有收藏":"没有符合条件的作品"}</h2><p>${noneSaved?"在作品下方点书签，留住想参考的风格。":pool.length?"其他用途里有 "+pool.length+" 件匹配的作品。":"换个关键词，或减少筛选条件。"}</p><button class="primary" id="again">${noneSaved?"浏览全部":pool.length?"查看所有匹配作品":"清除筛选"}</button></div>`;
    if((match||extras.length)&&!items.length&&!pool.length)query(".grid").innerHTML="";
    sync();
  }
  function gallery(){
    const opened=Object.keys(state.filters).length>0;
    return `<main>
      <div class="headline"><h1 id="title"></h1><sup id="number"></sup><button id="reset" hidden>清除筛选 ×</button>
        <div class="finder">
          <div class="searchbox"><svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
            <input type="search" id="search" aria-label="搜索作品、用途或风格" placeholder="搜作品、用途或风格" autocomplete="off" maxlength="80">
            <button id="erase" aria-label="清空搜索" hidden>×</button></div>
          <button id="moreFilters" aria-controls="refine" aria-expanded="${opened}"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M1 6H6M10 6H19M1 14H11M15 14H19"/><circle cx="8" cy="6" r="2"/><circle cx="13" cy="14" r="2"/></svg><span>筛选</span></button>
          <div class="selects" id="refine">${Object.entries(dimensions).map(([key,[label,...values]])=>`<select name="${key}" aria-label="按${label}筛选"><option value="">${label}</option>${values.map(x=>`<option>${x}</option>`).join("")}</select>`).join("")}</div>
        </div>
      </div>
      <div class="groups" role="group" aria-label="按用途浏览">${Object.entries(labels).map(([key,title])=>`<button data-group="${key}" aria-controls="works">${title}<small></small></button>`).join("")}</div>
      <div id="legacy" hidden>已打开原链接中的 12 件作品</div>
      <div id="result" aria-live="polite"></div>
      ${priceStudy.link()}
      <div class="vt-cross" hidden></div><div class="vt-shelf"></div>
      <div class="grid" id="works"></div></main>`;
  }
  function detail(s){
    const inGroup=state.group!=="all"&&discovery.belongs(s,state.group);
    const list=discovery.ranked(discovery.refine(order,state,marks),state.group);
    const peer=list.includes(s)?list:order;
    const n=peer.indexOf(s);
    const title=inGroup?labels[state.group]:discovery.category(s);
    const links=peer.length<2?"":`<a href="${address(peer[n-1]||peer.at(-1))}" aria-label="上一件">←</a><a href="${address(peer[(n+1)%peer.length])}" aria-label="下一件">→</a>`;
    return `<main><div class="path"><a href="${discovery.href(state)}">← ${state.onlySaved?"我的收藏":"风格画廊"}</a><span>${title}　/　${s.id}</span>${links}</div>
      <div class="spread"><div><div class="stage"></div><div class="under"><strong>${s.project}</strong><button id="wide" aria-pressed="false">展开体验 ↗</button></div><p class="try">${s.tryIt}</p></div>
      <aside><div class="sideTitle"><h1>${s.name}</h1>${mark(s)}</div>
      <p>${s.rule}</p><div class="colors">${s.colors.map(c=>`<button data-copy="${c}" aria-label="复制色值 ${c}"><i style="background:${c}"></i>${c}</button>`).join("")}</div>
      <b>${s.font}</b><p>${s.limit}</p>
      ${studies.links(s.id)}
      <div class="switch"><button data-task="0" aria-pressed="true">新建页面</button><button data-task="1" aria-pressed="false">改已有项目</button></div>
      <textarea aria-label="提示词" readonly></textarea><button id="copy" class="primary">复制提示词</button>
      <a class="bundle" download="vibeTaste-${s.id}.zip" href="data:application/zip;base64,${s.pack.zip}">下载设计包　↓</a>
      <small>含规范、CSS 变量和提示词。图片需自备。</small></aside></div></main>`;
  }
  function shelf(){
    return `<main><div class="headline"><h1>细节实验</h1><sup id="number"></sup><div class="finder">
      <div class="searchbox"><svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" id="search" placeholder="搜按钮、手势、中文排版…" aria-label="搜索细节" maxlength="80"><button id="erase" aria-label="清空搜索">×</button></div></div></div>
      <div class="groups vt-filters" role="group" aria-label="按细节浏览">${["",...studies.types].map(v=>`<button data-filter="${v}">${v||"全部细节"}<small></small></button>`).join("")}</div>
      <div class="vt-cross" hidden></div><div class="vt-shelf"></div></main>`;
  }
  function refreshShelf(){
    closeInline?.();closeInline=null;
    const found=studies.results(detailQuery);
    const items=found.filter(d=>!filter||d.type===filter);
    query("#number").textContent=items.length;
    query("#erase").hidden=!detailQuery;
    if(query("#search").value!==detailQuery)query("#search").value=detailQuery;
    for(const el of all("[data-filter]")){
      el.setAttribute("aria-pressed",el.dataset.filter===filter);
      el.querySelector("small").textContent=found.filter(d=>!el.dataset.filter||d.type===el.dataset.filter).length;
    }
    const other=detailQuery.trim()?discovery.refine(order,{...discovery.fresh(),term:detailQuery},marks):[];
    const cross=query(".vt-cross");
    cross.hidden=!other.length;
    if(other.length)cross.innerHTML=`<a href="${discovery.href({...discovery.fresh(),term:detailQuery})}">看整体 · ${other.length} 件相关作品 ↗</a>`;
    query(".vt-shelf").innerHTML=studies.shelf(items,pins,bookmark)||`<div class="empty"><h2>这里还没有匹配的细节</h2><button class="primary" id="vt-clear">${found.length?"查看其他板块的匹配项":"查看全部细节"}</button></div>`;
    try{history.replaceState(null,"",shelfUrl())}catch{}
  }
  function route(){
    dispose?.();dispose=null;
    closeInline?.();closeInline=null;
    const hash=(location.hash.slice(1)||document.body.dataset.start||"all");
    const s=find(hash.split("/")[1]);
    if(mode==="all")returnTo=window.scrollY;
    const sheet=hash.startsWith("work/")&&s?.pack;
    const study=hash.startsWith("detail/")&&studies.byId(hash.split("/")[1]);
    const index=hash==="studies"||hash.startsWith("studies/");
    if(study&&!mode)fromStudies=true;
    if(mode==="studies")scrollShelf=scrollY;
    if(index){
      const [part,options]=hash.split("?");
      let category="";
      try{category=decodeURIComponent(part.split("/")[1]||"")}catch{}
      filter=studies.types.includes(category)?category:"";
      detailQuery=(new URLSearchParams(options).get("q")||"").slice(0,80);
      fromStudies=true;
    }
    if(hash==="all"||hash==="season2"||hash.startsWith("browse/")){
      state=discovery.read(hash);
      fromStudies=false;
    }
    const show=index||study||hash.startsWith("browse/")||hash==="season2"||hash==="all"||hash.startsWith("work/");
    document.documentElement.classList.toggle("catalog",show);
    if(!show){document.querySelector("#mast .wordmark").href=discovery.href(state);mode="";shell.replaceChildren();return false}
    mode=index?"studies":study?"detail":sheet?s.id:"all";
    document.title=(index?"细节实验":study?study.title:sheet?s.name:"风格画廊")+" · vibeTaste";
    document.querySelector('meta[name="theme-color"]').content="#f8f8f5";
    shell.innerHTML=nav+(index?shelf():study?'<main class="study"></main>':sheet?detail(s):gallery())+stamp+`<div role="status"></div>
      <dialog aria-label="使用指南"><form method="dialog"><button aria-label="关闭">×</button></form>
      <h2>怎么用审美库</h2><p>「看整体」有 ${entries.length} 套设计，「找细节」有 ${studies.list.length} 个实验。点「试一试」在列表操作，打开标题比较方案、看取舍、复制指令或下载示例。离线复制入口得到的是页内路径，接在本文件地址后使用。收藏保存在当前浏览器。</p>
      <p>搜「选片」比较同一片单的三种选法。「创意互动」里可以设计海报或编辑织样。专注钟在离开作品时重置，AI 和潮位使用本地示例。</p>
      <p>搜「数字滚动」进入细节专题。先改变价格，再切换反馈方式，比较同一次操作。只想改一个细节时，可以单独复制该方案的指令。</p>
      <p>选「新建页面」或「改已有项目」，再复制提示词。下载 ZIP 后把规范和变量放进自己的项目，告诉编程助手对应路径，并补上真实内容。</p>
      <p>示例均为虚构。代码与说明用 MIT 许可，演示图片另有使用范围，请在自己的项目里替换。</p></dialog>`;
    query(index||study?".vt-nav a:last-child":".vt-nav a:first-child").setAttribute("aria-current","page");
    if(index){refreshShelf();sync()}
    else if(study){
      dispose=studies.mount(query(".study"),study,hash,fromStudies?shelfUrl():discovery.href(state),bookmark,find,address,sync);
      sync();
    }else if(sheet){
      dispose=showWork(query(".stage"),s);
      query("textarea").value=s.pack.prompts[0];
      sync();
    }else redraw();
    requestAnimationFrame(()=>window.scrollTo(0,sheet||study?0:index?scrollShelf:returnTo));
    return true;
  }
  function home(){
    if(mode==="all"){redraw();window.scrollTo(0,0)}
    else{ returnTo=0;location.hash=discovery.href(state) }
  }
  shell.oninput=e=>{
    if(e.target.id!=="search"||e.isComposing)return;
    if(mode==="studies"){detailQuery=e.target.value;refreshShelf();return}
    state.legacy=false;state.term=e.target.value;redraw();
  };
  shell.oncompositionend=e=>{
    if(e.target.id==="search")shell.oninput({target:e.target});
  };
  shell.onchange=e=>{
    const el=e.target;
    if(!el.matches(".selects select"))return;
    state.legacy=false;
    if(el.value)state.filters[el.name]=el.value;else delete state.filters[el.name];
    redraw();
  };
  shell.onclick=async e=>{
    const b=e.target.closest("button,a");
    if(!b)return;
    if(b.hasAttribute("data-filter")||b.id==="vt-clear"||b.id==="erase"&&mode==="studies"){
      if(b.hasAttribute("data-filter"))filter=b.dataset.filter;
      if(b.id==="vt-clear"){
        filter="";if(!studies.results(detailQuery).length)detailQuery="";
      }
      if(b.id==="erase")detailQuery="";
      refreshShelf();
      if(b.id==="erase")query("#search").focus();
      return;
    }
    if(b.hasAttribute("data-share")){
      const local=location.protocol==="file:";
      const entry=local?location.hash:location.href;
      try{await navigator.clipboard.writeText(entry);flash(local?"已复制页内路径，接在文件地址后":"已复制入口")}
      catch{window.prompt("复制入口",entry)}
      return;
    }
    if(b.hasAttribute("data-reading")){
      const a=document.createElement("a");
      a.href="data:text/html;charset=utf-8,"+encodeURIComponent(vtPayload.reading);
      a.download="vibeTaste-reading.html";a.click();return;
    }
    if(b.dataset.quick){
      const id=b.dataset.quick,d=studies.byId(id);
      if(id==="price"){location.hash=pins[id]?.route||"#detail/price";return}
      const box=b.closest(".vt-item");
      const wasOpen=box.classList.contains("live");
      closeInline?.();closeInline=null;
      if(wasOpen){box.scrollIntoView({block:"center"});return}
      box.classList.add("live");
      const inline=document.createElement("div");
      inline.className="vt-inline";box.prepend(inline);
      box.querySelector(".vt-cover").hidden=true;
      b.textContent="收起试玩 ↑";
      const stop=tastePlayer(inline,d,studies.media,pins[id]?.index||0,m=>{
        box.querySelector(".vt-caption a").href="#detail/"+id+"/"+m;
      });
      closeInline=()=>{stop();inline.remove();box.classList.remove("live");box.querySelector(".vt-cover").hidden=false;b.textContent="试一试　↗"};
      box.scrollIntoView({block:"center"});
      return;
    }
    if(b.dataset.export){
      const d=studies.byId(b.dataset.export);studies.download(d,studies.variant(d,location.hash));return;
    }
    if(b.dataset.pin){
      const id=b.dataset.pin,d=studies.byId(id);
      const selected=studies.variant(d,mode==="detail"?location.hash:b.closest(".vt-item").querySelector(".vt-caption a").getAttribute("href"));
      if(pins[id]&&pins[id].route===selected.route){delete pins[id];flash("已取消收藏")}
      else{pins[id]=selected;flash("已收藏当前方案")}
      try{localStorage.setItem(pinKey,JSON.stringify(pins))}catch{flash("仅在本次打开期间保留")}
      if(mode==="all"&&state.onlySaved)redraw();else sync();
      return;
    }
    if(b.id==="exportPins"){
      const lines=["# 我的设计参考","","先沿用已有项目的变量与业务状态。局部规则如有冲突，请列出差异供选择，避免全局覆盖。"];
      for(const id of marks)lines.push("","## "+id+" "+find(id).name,"",find(id).rule||"参照配套设计包");
      for(const [id,pin] of Object.entries(pins)){
        const d=studies.byId(id);
        lines.push("","## "+d.title+"　"+pin.route,"");
        if(id==="price"){
          const [, ,scene,style]=pin.route.split("/");
          lines.push(priceStudy.scope[priceStudy.ids.indexOf(scene)]+priceStudy.rules[["plain","delta","roll"].indexOf(style)]);
        }else lines.push(tastePrompt(d,pin.index));
      }
      const file=document.createElement("a");file.href="data:text/markdown;charset=utf-8,"+encodeURIComponent(lines.join("\n"));file.download="vibeTaste-project.md";file.click();return;
    }
    if(b.id==="guidebook")query("dialog").showModal();
    if(b.id==="top"||b.classList.contains("logo")){
      e.preventDefault();if(b.id==="top"){window.scrollTo(0,0);return}state=discovery.fresh();home();
    }
    if(b.id==="saved"){
      const active=mode==="all"&&state.onlySaved;
      state=discovery.fresh();state.onlySaved=!active;home();
    }
    if(b.dataset.mark){
      const id=b.dataset.mark;
      if(marks.has(id))marks.delete(id);else marks.add(id);
      try{localStorage.setItem(memoryKey,JSON.stringify([...marks]))}catch{flash("仅在本次打开期间保留")}
      if(state.onlySaved&&mode==="all")redraw();else sync();
    }
    if(b.hasAttribute("data-group")){
      state.legacy=false;state.group=b.dataset.group;redraw();
    }
    if(b.id==="reset"||b.id==="again"){
      if(b.id==="again"&&state.onlySaved&&!marks.size&&!Object.keys(pins).length){state=discovery.fresh()}
      else if(b.id==="again"&&discovery.refine(order,state,marks).length){state.group="all"}
      else {state.filters={};state.legacy=false;if(b.id==="again"){state.group="all";state.term=""}}
      redraw();
    }
    if(b.id==="erase"){state.term="";redraw();query("#search").focus()}
    if(b.id==="moreFilters"){
      b.setAttribute("aria-expanded",String(b.getAttribute("aria-expanded")!=="true"));
    }
    if(b.id==="wide"){
      const on=query(".spread").classList.toggle("wide");
      b.textContent=on?"收起体验 ↙":"展开体验 ↗";b.setAttribute("aria-pressed",String(on));
      query(".spread").scrollIntoView({block:"start"});
    }
    if(b.dataset.task){
      for(const t of all("[data-task]"))t.setAttribute("aria-pressed",String(t===b));
      query("textarea").value=find(mode).pack.prompts[Number(b.dataset.task)];
    }
    if(b.id==="copy"||b.dataset.copy){
      const area=query("textarea");
      const value=b.dataset.copy||area.value;
      try{await navigator.clipboard.writeText(value);flash(b.dataset.copy?"已复制 "+value:"已复制提示词")}
      catch{
        if(b.dataset.copy){window.prompt("请手动复制色值",value);return}
        if(area.closest("details"))area.closest("details").open=true;
        area.focus();area.select();flash("已选中提示词，请手动复制");
      }
    }
  };
  return {route};
}
