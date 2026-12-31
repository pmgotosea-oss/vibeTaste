"use strict";
function initCatalog(){
  const root=$("catalogRoot").attachShadow({mode:"open"});
  root.append($("studioCSS").content.cloneNode(true));
  const shell=document.createElement("div");
  root.append(shell);
  const query=selector=>shell.querySelector(selector);
  const all=selector=>[...shell.querySelectorAll(selector)];
  const issues={A:"飞蛾放映社",B:"个人表达",C:"品牌与编辑",D:"数字工具",E:"日用与餐桌",F:"城市与远行",G:"知识档案",H:"创意工坊"};
  const covers={A01:"assets/A01.webp",A02:"assets/A02.webp",A03:"assets/A03.webp",B01:"assets/B01.webp",B02:"assets/B02.webp",B03:"assets/B03.webp",C01:"assets/C01.webp",C02:"assets/C02.webp",C03:"assets/C03.webp",D01:"assets/D01.webp",D02:"assets/D02.webp",D03:"assets/D03.webp",E01:"assets/E01.webp",E02:"assets/E02.webp",E03:"assets/E03.webp",F01:"assets/F01.webp",F02:"assets/F02.webp",F03:"assets/F03.webp",G01:"assets/G01.webp",G02:"assets/G02.webp",G03:"assets/G03.webp",H01:"assets/H01.webp",H02:"assets/H02.webp",H03:"assets/H03.webp"};
  const entries=resources.season;
  const find=id=>entries.find(a=>a.id===id);
  const order="F01 E01 G03 E03 H02 G01 E02 G02 H01 F03 F02 H03 C02 B01 A03 D01 C01 B02 A01 D02 B03 C03 A02 D03".split(" ").map(find);
  const dimensions={mood:"审美",use:"用途",media:"素材",tone:"色调"};
  const memoryKey="vibeTaste/bookmarks";
  let marks=new Set(),filters={},series="",season="",onlySaved=false,dispose,returnTo=0,notice,mode="";
  try{marks=new Set(JSON.parse(localStorage.getItem(memoryKey)||"[]").filter(find))}catch{}
  const address=s=>s.id.startsWith("A")?"#gallery/"+s.id+"/"+current.id:"#work/"+s.id;
  const logo=`<a class="logo" href="#all"><img src="assets/vt.svg" alt="">vibeTaste</a>`;
  const bookmark=`<svg width="18" height="21" viewBox="0 0 18 21" stroke="currentColor" stroke-width="1.6" fill="none" aria-hidden="true"><path d="M2 1h14v18l-7-5-7 5z"/></svg>`;
  const mark=s=>`<button class="mark" data-mark="${s.id}" aria-pressed="${marks.has(s.id)}" aria-label="收藏${s.name}">${bookmark}</button>`;
  const strip=s=>`<div class="swatches">${s.colors.map(c=>`<i style="background:${c}"></i>`).join("")}</div>`;
  const nav=`<header>${logo}<b>吴同学的审美库</b><div class="nav"><button id="saved">${bookmark} 我的收藏 <span></span></button><button id="guidebook">使用指南 ↗</button></div></header>`;
  const stamp=`<footer><span>vibeTaste　/　吴同学</span><span>两季八辑　·　${entries.length} 件作品</span><a href="#all" id="top">回到目录 ↑</a></footer>`;
  function flash(message){
    const bar=query("[role=status]");
    if(!bar)return;
    bar.textContent=message;clearTimeout(notice);
    notice=setTimeout(()=>bar.textContent="",1900);
  }
  function sync(){
    query("#saved span").textContent=marks.size;
    query("#saved").setAttribute("aria-pressed",String(onlySaved&&mode==="all"));
    for(const b of all("[data-mark]"))b.setAttribute("aria-pressed",String(marks.has(b.dataset.mark)));
  }
  function clear(){
    filters={};series="";season="";onlySaved=false;
  }
  function redraw(){
    const wanted=season==="2"?"#season2":"#all";
    if(location.hash&&location.hash!==wanted&&["#all","#season2"].includes(location.hash)){
      try{history.replaceState(null,"",wanted)}catch{}
    }
    const items=(series?entries:order).filter(s=>
      (!season||season===(s.id[0]<"E"?"1":"2"))&&(!series||s.id[0]===series)&&(!onlySaved||marks.has(s.id))&&
      Object.entries(filters).every(([key,v])=>s[key]===v));
    query("#number").textContent=String(items.length).padStart(2,"0");
    query("#title").textContent=onlySaved?"我的收藏":series?issues[series]:"风格画廊";
    query("#reset").hidden=!series&&!season&&!onlySaved&&!Object.keys(filters).length;
    for(const b of all("[data-season]"))b.setAttribute("aria-pressed",String(b.dataset.season===season&&!onlySaved&&!series));
    query("#issueFilter").value=series;
    for(const b of all(".selects select"))b.value=filters[b.name]||"";
    query(".grid").innerHTML=items.map(s=>`<article>
      <a href="${address(s)}"><div class="photo"><img src="${covers[s.id]}" alt="${s.project} 的交互页面" width="576" height="360"></div>
      <div class="caption"><span>${s.id}</span><h2>${s.name}</h2>${strip(s)}</div>
      <p>${s.project}　/　${s.use}</p></a>${mark(s)}</article>`).join("")||
      `<div class="empty"><h2>${onlySaved&&!marks.size?"还没有收藏":"没有符合条件的作品"}</h2><p>${onlySaved&&!marks.size?"在作品下方点书签，留住想参考的风格。":"试着少选一个条件，或浏览全部八辑。"}</p><button class="primary" id="again">浏览全部</button></div>`;
    sync();
  }
  function gallery(){
    return `<main><div class="headline"><h1 id="title"></h1><sup id="number"></sup>
      <div class="selects">${Object.entries(dimensions).map(([key,label])=>`<select name="${key}" aria-label="按${label}筛选"><option value="">${label}</option>${[...new Set(entries.map(a=>a[key]))].map(x=>`<option>${x}</option>`).join("")}</select>`).join("")}</div>
      </div>
      <div class="series"><button data-season="">全部作品</button><button data-season="2">第二季 <small>NEW</small></button><button data-season="1">第一季</button>
        <select id="issueFilter" aria-label="按剧集筛选"><option value="">按剧集</option>${Object.entries(issues).map(([id,title],i)=>`<option value="${id}">0${i+1}　${title}</option>`).join("")}</select>
        <button id="reset">清除筛选 ×</button></div>
      <div class="grid"></div></main>`;
  }
  function detail(s){
    const peer=entries.filter(entry=>(entry.id[0]<"E")===(s.id[0]<"E"));
    const n=peer.indexOf(s);
    return `<main><div class="path"><a href="#all">← 风格画廊</a><span>${issues[s.id[0]]}　/　${s.id}</span><a href="${address(peer[n-1]||peer.at(-1))}" aria-label="上一件">←</a><a href="${address(peer[(n+1)%peer.length])}" aria-label="下一件">→</a></div>
      <div class="spread"><div><div class="stage"></div><div class="under"><strong>${s.project}</strong><button id="wide" aria-pressed="false">展开体验 ↗</button></div><p class="try">${s.tryIt}</p></div>
      <aside><div class="sideTitle"><h1>${s.name}</h1>${mark(s)}</div>
      <p>${s.rule}</p><div class="colors">${s.colors.map(c=>`<button data-copy="${c}" aria-label="复制色值 ${c}"><i style="background:${c}"></i>${c}</button>`).join("")}</div>
      <b>${s.font}</b><p>${s.limit}</p>
      <div class="switch"><button data-task="0" aria-pressed="true">新建页面</button><button data-task="1" aria-pressed="false">改已有项目</button></div>
      <textarea aria-label="提示词" readonly></textarea><button id="copy" class="primary">复制提示词</button>
      <a class="bundle" download="vibeTaste-${s.id}.zip" href="data:application/zip;base64,${s.pack.zip}">下载设计包　↓</a>
      <small>含规范、CSS 变量和提示词。图片需自备。</small></aside></div></main>`;
  }
  function route(){
    dispose?.();dispose=null;
    const hash=(location.hash.slice(1)||document.body.dataset.start||"all");
    const s=find(hash.split("/")[1]);
    if(mode==="all")returnTo=window.scrollY;
    const sheet=hash.startsWith("work/")&&s?.pack;
    if(hash==="season2"){clear();season="2";returnTo=0}
    const show=hash==="season2"||hash==="all"||hash.startsWith("work/");
    document.documentElement.classList.toggle("catalog",show);
    if(!show){mode="";shell.replaceChildren();return false}
    mode=sheet?s.id:"all";
    document.title=(sheet?s.name:"风格画廊")+" · vibeTaste";
    document.querySelector('meta[name="theme-color"]').content="#f8f8f5";
    shell.innerHTML=nav+(sheet?detail(s):gallery())+stamp+`<div role="status"></div>
      <dialog aria-label="使用指南"><form method="dialog"><button aria-label="关闭">×</button></form>
      <h2>怎么用这 ${entries.length} 套风格</h2><p>按用途、审美、素材或色调找作品。点书签收藏到当前浏览器，换设备不会同步。</p>
      <p>第一辑用同一份片单对照三种选法。第二季四辑可换算食材、选路线、观察日食、导出海报。专注钟在离开作品时重置，AI 和潮位使用本地示例。</p>
      <p>选「新建页面」或「改已有项目」，再复制提示词。下载 ZIP 后把规范和变量放进自己的项目，告诉编程助手对应路径，并补上真实内容。</p>
      <p>示例均为虚构。代码与说明用 MIT 许可，演示图片另有使用范围，请在自己的项目里替换。</p></dialog>`;
    if(sheet){
      dispose=showWork(query(".stage"),s);
      query("textarea").value=s.pack.prompts[0];
      sync();
    }else redraw();
    requestAnimationFrame(()=>window.scrollTo(0,sheet?0:returnTo));
    return true;
  }
  function home(){
    if(mode==="all"){redraw();window.scrollTo(0,0)}
    else{ returnTo=0;location.hash="all" }
  }
  shell.onchange=e=>{
    const el=e.target;
    if(el.tagName!=="SELECT"||el.closest(".piece"))return;
    if(el.id==="issueFilter"){series=el.value;season="";onlySaved=false;redraw();return}
    if(el.value)filters[el.name]=el.value;else delete filters[el.name];
    redraw();
  };
  shell.onclick=async e=>{
    const b=e.target.closest("button,a");
    if(!b)return;
    if(b.id==="guidebook")query("dialog").showModal();
    if(b.id==="top"||b.classList.contains("logo")){
      e.preventDefault();clear();home();
    }
    if(b.id==="saved"){
      const active=mode==="all"&&onlySaved;
      clear();onlySaved=!active;home();
    }
    if(b.dataset.mark){
      const id=b.dataset.mark;
      if(marks.has(id))marks.delete(id);else marks.add(id);
      try{localStorage.setItem(memoryKey,JSON.stringify([...marks]))}catch{flash("仅在本次打开期间保留")}
      if(onlySaved&&mode==="all")redraw();else sync();
    }
    if(b.id==="reset"||b.id==="again"||b.hasAttribute("data-season")){
      clear();season=b.dataset.season||"";redraw();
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
        area.focus();area.select();flash("已选中提示词，请手动复制");
      }
    }
  };
  return {route};
}
