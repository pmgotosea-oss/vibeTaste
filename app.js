"use strict";
const $ = id => document.getElementById(id);
const days = [...new Set(films.map(f => f.date))].sort();
const get = id => films.find(f => f.id === id);
const byTime = (a,b) => (a.date+a.time).localeCompare(b.date+b.time);
const key = "moth-film-club/vol01/list";
function route(){
  const hash=(location.hash.slice(1)||document.body.dataset.start||"gallery").split("/");
  const home=hash[0]==="gallery";
  if(home)hash.shift();
  return {home,view:["A02","A03"].includes(hash[0])?hash[0]:"A01",film:get(hash.at(-1))};
}
let view=route().view;
let browsing=route().home;
const deck=initDeck();
const theatre=initTheatre();
let current = route().film || get("F02") || films[0];
let saved = new Set(), temporary = false, panelMode = "", messageTimer;
const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
try {
  saved = new Set(JSON.parse(localStorage.getItem(key) || "[]").filter(id => get(id) && !get(id).reason));
} catch {temporary = true}

const arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20 20 4M5 4H20V19"/></svg>';
const circle = '<svg class="ring" viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M68 66C21 64 1 50 3 35S41 6 99 5C155 2 197 15 197 34S149 67 83 65L39 61"/><path pathLength="1" d="M52 64C11 56 -3 45 6 29S58 3 113 7Q145 7 162 13"/></svg>';
const plus = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2V18M2 10H18"/></svg>';
const tick = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m2 10 5 5L18 4"/></svg>';
function feedback(msg){
  $("notice").textContent = msg;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => $("notice").textContent = "",2400);
}
function toggle(id){
  const f = get(id);
  if (!f || f.reason) return;
  if(saved.has(id)) saved.delete(id); else saved.add(id);
  try {localStorage.setItem(key,JSON.stringify([...saved]))} catch {temporary = true}
  update();
  const msg=(saved.has(id)?"已加入":"已移除")+"《"+f.name+"》"+(temporary?" · 仅本次有效":"");
  if(!$("panel").open) feedback(msg);
  return msg;
}
function action(f){
  if(f.reason) return esc(f.reason)+(view==="A03"?"":" · 暂不可加入");
  return saved.has(f.id)?tick+"已加入 · 移除":plus+"加入我的片单";
}
function render(){
  $("days").innerHTML = days.map(d=>`<button type="button" data-day="${esc(d)}" aria-pressed="${d===current.date}">${esc(d)}</button>`).join("");
  $("shows").innerHTML = films.filter(f=>f.date===current.date).sort(byTime).map(f=>
    `<button class="show" data-film="${esc(f.id)}" aria-controls="detail">
      <time>${esc(f.time)}</time><span class="name">${esc(f.name)}${circle}</span>
      <span class="state"></span>${arrow}</button>`).join("");
  if(view==="A02")deck.load();
  update();
}
function update(){
  $("count").textContent = saved.size;
  for(const btn of $("shows").children){
    const f = get(btn.dataset.film);
    btn.setAttribute("aria-pressed",String(f.id===current.id));
    const status=btn.querySelector(".state");
    status.classList.toggle("stamp",saved.has(f.id));
    status.textContent = f.reason || (saved.has(f.id)?"已加入":"");
  }
  const f=current;
  if(view==="A03"){
    $("synopsis").innerHTML=`<h2>${esc(f.name)}</h2><div class="bill"><time>${esc(f.date)}　${esc(f.time)}</time><span>微光厅</span><span>${esc(f.minutes)} 分钟</span></div>`;
    theatre.update();
  }else{
    $("synopsis").innerHTML = `<div class="kicker">${esc(f.id)} &nbsp;/&nbsp; ${esc(f.minutes)} 分钟 ${view==="A02"?"<span>微光厅</span>"+(saved.has(f.id)?"<b>✓ 已加入</b>":""):""}</div><h2>${esc(f.name)}</h2><p>${esc(f.intro)}</p>`;
  }
  $("save").disabled=!!f.reason;
  $("save").innerHTML=action(f);
  if(view==="A02")deck.update();else adjust();
}
function adjust(){
  if(view!=="A01")return;
  for(const btn of $("shows").children){
    const name=btn.querySelector(".name");
    btn.classList.remove("long");
    if(name.offsetHeight>parseFloat(getComputedStyle(name).fontSize)*2.35)btn.classList.add("long");
  }
}
function select(f,mode=view,home=browsing){
  if(!f) return;
  clearTimeout(messageTimer);
  $("notice").textContent="";
  const changeDay=f.date!==current.date;
  const switching=mode!==view||home!==browsing;
  if(switching&&view==="A03")theatre.stop();
  browsing=home;
  view=mode;
  current=f;
  if(switching)applyMode();
  if(changeDay||switching) render(); else update();
  try{history.replaceState(null,"",locationFor(view,home))}catch{}
}
function locationFor(id,home){
  return "#"+(home?"gallery/"+id+"/":id==="A01"?"":id+"/")+encodeURIComponent(current.id);
}
$("days").onclick=e=>{
  const b=e.target.closest("[data-day]");
  if(!b||b.dataset.day===current.date)return;
  select(films.filter(f=>f.date===b.dataset.day).sort(byTime)[0]);
  $("days").querySelector('[aria-pressed="true"]').focus({preventScroll:true});
};
$("shows").onclick=e=>{
  const b=e.target.closest("[data-film]");
  if(!b)return;
  if(b.dataset.film===current.id){$("more").click();return}
  select(get(b.dataset.film));
  if(matchMedia("(max-width:920px)").matches && $("save").getBoundingClientRect().bottom>innerHeight){
    $("detail").scrollIntoView({block:"end",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
  }
};
$("save").onclick=()=>toggle(current.id);
window.addEventListener("hashchange",()=>{
  for(const dialog of document.querySelectorAll("dialog[open]"))dialog.close();
  if(catalog.route())return;
  const r=route();
  select(r.film||current,r.view,r.home);
  library.sync();
  window.scrollTo(0,0);
  requestAnimationFrame(adjust);
});
window.addEventListener("resize",adjust);
document.fonts.ready.then(adjust);
function plain(on){
  document.body.classList.toggle("plain",on);
  if($("artToggle")) $("artToggle").textContent=on?"恢复主版画":"试试无图排版";
}
$("art").onerror=()=>plain(true);
const atlas=new Image();
atlas.onload=()=>{
  document.body.style.setProperty("--atlas",'url("'+atlas.src+'")');
  document.body.classList.add("has-stills");
};
function applyMode(){
  document.body.classList.toggle("deck",view==="A02");
  document.body.classList.toggle("theatre",view==="A03");
  document.querySelector('meta[name="theme-color"]').content=browsing?"#f8f8f5":{A01:"#f8efdf",A02:"#181918",A03:"#061e20"}[view];
  library.sync();
  $("issue").textContent=view==="A01"?"放映场刊　/　第 01 期":"独立动画放映周　/　VOL. 01";
  if(view==="A03")theatre.enter();
  if(view==="A01"&&!$("art").src)$("art").src=$("art").dataset.src;
  if(view==="A02"&&!atlas.src){
    atlas.src="assets/stills.webp";
  }
}
const editions={
  A01:["套印场刊","按片单选","把一份可以圈画的纸质场刊搬到屏幕上。时间沿一条竖线排列，红圈标出正在看的影片，印章留给已经加入的场次。","适合影展、读书会和活动日程。主画面需要单独准备插画。"],
  A02:["机械放映台","按时间选","横滑胶片或转动旋钮，每一格对应一场。橙标指向当前画面，刻度旁的勾表示已加入。旋钮聚焦后按方向键也能换场。","适合少量有明确时刻的活动。剧照需自行准备，下载包只含规则与变量。"],
  A03:["纸影剧场","按画面选","月亮是灯，六枚小影子是选片键。点箭头或横滑舞台，近处枝叶比远山移得更快。票根用来收藏，勾表示已加入。","适合有代表性图像的小型展映和故事集。设计包只含规则与变量，需自备纸景与剪影。"]
};
const previews={A01:"assets/A01.webp",A02:"assets/A02.webp",A03:"assets/A03.webp"};
$("switch").onclick=()=>{
  panel("modes","换一种选片方式",Object.entries(editions).map(([id,[title,by]])=>
    `<button data-view="${id}" aria-pressed="${view===id}"><img alt="" width="576" height="360" src="${previews[id]}"><small>${id}　${by}</small><strong>${title}</strong><b>${view===id?"✓":"↗"}</b></button>`).join("")+
    `<p class="muted">保留当前场次《${esc(current.name)}》和我的片单。</p>`);
  $("inside").onclick=e=>{
    if(panelMode!=="modes")return;
    const b=e.target.closest("[data-view]");
    if(!b)return;
    $("panel").close();
    select(current,b.dataset.view);
  };
};
function panel(mode,title,markup){
  panelMode=mode;
  $("panel").dataset.mode=mode;
  $("panel-title").textContent=title;
  $("inside").innerHTML=markup;
  if(!$("panel").open)$("panel").showModal();
  $("panel").scrollTop=0;
}
$("close").onclick=()=>$("panel").close();
$("panel").addEventListener("click",e=>{
  if(e.target!==$("panel"))return;
  const r=e.target.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$("panel").close();
});
$("more").onclick=()=>{
  const f=current;
  panel("film",f.name,`${view==="A02"?'<div class="still"><span>'+esc(f.name)+'</span>'+thumbnail(f)+'</div>':""}<div class="kicker">${esc(f.date)}　${esc(f.time)}　微光厅</div>
    <p>独立动画短片　/　${esc(f.minutes)} 分钟</p><p>${esc(f.intro)}</p>
    <button class="solid" id="inSave" ${f.reason?"disabled":""}>${action(f)}</button>
    <p id="film-status" role="status" class="muted">虚构放映活动，片单仅保存在本机。</p>`);
  $("inSave").onclick=()=>{
    $("film-status").textContent=toggle(f.id);
    $("inSave").innerHTML=action(f);
  };
};
function list(){
  const items = films.filter(f=>saved.has(f.id)).sort(byTime);
  panel("list","我的片单",items.length?items.map(f=>
    `<div class="line">${view==="A02"?'<div class="still">'+thumbnail(f)+'</div>':""}<button data-open="${esc(f.id)}"><small>${esc(f.date)} / ${esc(f.time)}</small>${esc(f.name)} ↗</button>
    <button data-remove="${esc(f.id)}" aria-label="移除${esc(f.name)}">移除</button></div>`).join("")+
    '<p class="muted">选择片名返回场次。'+(temporary?"无法持久保存，仅本次有效。":"片单保存在当前浏览器。")+'</p>':
    '<p>还没有收藏的场次。挑一部喜欢的短片吧。</p><button class="solid" id="return">去选片 ↗</button>');
  $("inside").onclick=e=>{
    if(panelMode!=="list")return;
    const b=e.target.closest("button");
    if(!b)return;
    if(b.dataset.remove){
      toggle(b.dataset.remove);list();
      ($("return")||$("inside").querySelector("[data-remove]")).focus();
    }else{
      $("panel").close();
      if(b.dataset.open)select(get(b.dataset.open));
      if(view==="A03"){theatre.focusScene();$("stage").scrollIntoView({block:"center"});return}
      const row=$(view==="A02"?"scale":"shows").querySelector('[aria-pressed="true"]');
      row.focus({preventScroll:true});row.scrollIntoView({block:"center"});
    }
  };
}
$("list").onclick=list;
$("repertoire").onclick=$("all").onclick=()=>{
  panel("all","全部场次",[...films].sort(byTime).map(f=>`
    <div class="line"><button data-jump="${esc(f.id)}" aria-current="${f===current}">
    <small>${esc(f.date)} / ${esc(f.time)}${f===current?"　当前":""}</small>${esc(f.name)}</button>
    <span>${esc(f.reason||(saved.has(f.id)?"已加入":"↗"))}</span></div>`).join(""));
  $("inside").onclick=e=>{
    if(panelMode!=="all")return;
    const b=e.target.closest("[data-jump]");
    if(!b)return;
    $("panel").close();
    select(get(b.dataset.jump));
    if(view==="A03"){theatre.focusScene();return}
    $("scale").querySelector('[aria-pressed="true"]').focus();
  };
};

$("notes").onclick=()=>{
  const pack={A01:resources,A02:resources.deck,A03:resources.theatre}[view];
  const [title,,idea,usage]=editions[view];
  panel("notes",view+"　"+title,`<div class="kicker">VIBE CODING　/　吴同学</div>
    <p>${idea}</p>
    <button class="inline" id="artToggle"></button>
    <p class="muted">${usage}</p>
    <div class="tabs" role="group" aria-label="选择指令"><button aria-pressed="true">新建页面</button><button aria-pressed="false">改已有项目</button></div>
    <textarea aria-label="给 AI 的指令" readonly></textarea>
    <div class="downloads"><button id="copy" class="solid">复制指令</button>
      <a download="DESIGN.md">下载 DESIGN.md</a><a download="tokens.css">下载配色与样式</a></div>
    <small id="copy-state" role="status">${view} · 0.7.0　/　试用版，跨项目复用待验证。</small>`);
  if(view==="A03"){
    const auto=matchMedia("(prefers-reduced-motion:reduce)").matches;
    $("artToggle").textContent=auto?"已按系统设置关闭换景动效":document.body.classList.contains("quiet")?"恢复换景动效":"关闭换景动效";
    $("artToggle").disabled=auto;
    $("artToggle").onclick=()=>{document.body.classList.toggle("quiet");theatre.stop();$("panel").close()};
  }else if(view==="A02"){
    $("artToggle").textContent=document.body.classList.contains("flat")?"恢复金属质感":"去掉金属质感";
    $("artToggle").onclick=()=>{document.body.classList.toggle("flat");$("panel").close()};
  }else{
    plain(document.body.classList.contains("plain"));
    if(!$("art").naturalWidth)$("artToggle").hidden=true;
    $("artToggle").onclick=()=>{plain(!document.body.classList.contains("plain"));$("panel").close()};
  }
  const area=$("inside").querySelector("textarea");
  area.value=pack.prompts[0];
  const tabs=$("inside").querySelectorAll(".tabs button");
  tabs.forEach((btn,i)=>btn.onclick=()=>{
    tabs.forEach(t=>t.setAttribute("aria-pressed",String(t===btn)));
    area.value=pack.prompts[i];$("copy-state").textContent="";
  });
  for(const a of $("inside").querySelectorAll("a[download]")){
    a.href=URL.createObjectURL(new Blob([pack[a.download]],{type:"application/octet-stream"}));
  }
  $("copy").onclick=async()=>{
    let ok=true;
    try{await navigator.clipboard.writeText(area.value)}catch{
      area.focus();area.select();
      try{ok=document.execCommand("copy")}catch{ok=false}
    }
    $("copy-state").textContent=ok?"指令已复制":"已选中内容，请使用系统复制。";
  };
};
$("panel").addEventListener("close",()=>{
  for(const a of $("inside").querySelectorAll("a[download]"))URL.revokeObjectURL(a.href);
  $("inside").onclick=null;
});
const library=initLibrary();
const catalog=initCatalog();
applyMode();
render();
catalog.route();
