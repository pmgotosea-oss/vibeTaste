"use strict";
const $ = id => document.getElementById(id);
const days = [...new Set(films.map(f => f.date))].sort();
const get = id => films.find(f => f.id === id);
const byTime = (a,b) => (a.date+a.time).localeCompare(b.date+b.time);
const key = "moth-film-club/vol01/list";
let current = get(location.hash.slice(1)) || get("F02") || films[0];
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
  if(f.reason) return esc(f.reason)+" · 暂不可加入";
  return saved.has(f.id)?tick+"已加入 · 移除":plus+"加入我的片单";
}
function render(){
  $("days").innerHTML = days.map(d=>`<button type="button" data-day="${esc(d)}" aria-pressed="${d===current.date}">${esc(d)}</button>`).join("");
  $("shows").innerHTML = films.filter(f=>f.date===current.date).sort(byTime).map(f=>
    `<button class="show" data-film="${esc(f.id)}" aria-controls="detail">
      <time>${esc(f.time)}</time><span class="name">${esc(f.name)}${circle}</span>
      <span class="state"></span>${arrow}</button>`).join("");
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
  $("synopsis").innerHTML = `<div class="kicker">${esc(f.id)} &nbsp;/&nbsp; ${esc(f.minutes)} 分钟</div><h2>${esc(f.name)}</h2><p>${esc(f.intro)}</p>`;
  $("save").disabled=!!f.reason;
  $("save").innerHTML=action(f);
  adjust();
}
function adjust(){
  for(const btn of $("shows").children){
    const name=btn.querySelector(".name");
    btn.classList.remove("long");
    if(name.offsetHeight>parseFloat(getComputedStyle(name).fontSize)*2.35)btn.classList.add("long");
  }
}
function select(f){
  if(!f) return;
  const changeDay=f.date!==current.date;
  current=f;
  if(changeDay) render(); else update();
  try{history.replaceState(null,"","#"+encodeURIComponent(f.id))}catch{}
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
window.addEventListener("hashchange",()=>select(get(location.hash.slice(1))));
window.addEventListener("resize",adjust);
document.fonts.ready.then(adjust);
function plain(on){
  document.body.classList.toggle("plain",on);
  if($("artToggle")) $("artToggle").textContent=on?"恢复主版画":"试试无图排版";
}
$("art").onerror=()=>plain(true);
if($("art").complete&&!$("art").naturalWidth) plain(true);
function panel(mode,title,markup){
  panelMode=mode;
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
  panel("film",f.name,`<div class="kicker">${esc(f.date)}　${esc(f.time)}　微光厅</div>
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
    `<div class="line"><button data-open="${esc(f.id)}"><small>${esc(f.date)} / ${esc(f.time)}</small>${esc(f.name)} ↗</button>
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
      const row=$("shows").querySelector('[aria-pressed="true"]');
      row.focus({preventScroll:true});row.scrollIntoView({block:"center"});
    }
  };
}
$("list").onclick=list;
$("notes").onclick=()=>{
  panel("notes","A01　套印场刊",`<div class="kicker">VIBE CODING　/　吴同学</div>
    <p>把一份可以圈画的纸质场刊搬到屏幕上。时间沿一条竖线排列，红圈标出正在看的影片，印章留给已经加入的场次。</p>
    <button class="inline" id="artToggle"></button>
    <p class="muted">适合影展、读书会和活动日程。主画面需要单独准备插画。下面的指令可以配合设计规范使用。</p>
    <div class="tabs" role="group" aria-label="选择指令"><button aria-pressed="true">新建页面</button><button aria-pressed="false">改已有项目</button></div>
    <textarea aria-label="给 AI 的指令" readonly></textarea>
    <div class="downloads"><button id="copy" class="solid">复制指令</button>
      <a download="DESIGN.md">下载 DESIGN.md</a><a download="tokens.css">下载配色与样式</a></div>
    <small id="copy-state" role="status">A01 · 0.1.0　/　试用版，跨项目复用待验证。</small>`);
  plain(document.body.classList.contains("plain"));
  if(!$("art").naturalWidth)$("artToggle").hidden=true;
  $("artToggle").onclick=()=>{plain(!document.body.classList.contains("plain"));$("panel").close()};
  const area=$("inside").querySelector("textarea");
  area.value=resources.prompts[0];
  const tabs=$("inside").querySelectorAll(".tabs button");
  tabs.forEach((btn,i)=>btn.onclick=()=>{
    tabs.forEach(t=>t.setAttribute("aria-pressed",String(t===btn)));
    area.value=resources.prompts[i];$("copy-state").textContent="";
  });
  for(const a of $("inside").querySelectorAll("a[download]")){
    a.href=URL.createObjectURL(new Blob([resources[a.download]],{type:"application/octet-stream"}));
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
render();
