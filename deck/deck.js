"use strict";
// Geometry of the time display. The accessible heading contains the actual time.
const numerals = [
  "M15 5H45L55 15V85L45 95H15L5 85V15Z",
  "M11 21L33 5V95M10 95H55",
  "M5 20V15L15 5H45L55 15V38L46 48L14 55L5 65V95H55",
  "M5 5H46L55 14V39L45 49H20M45 49L55 59V85L45 95H5",
  "M45 95V5H37L5 56V65H57",
  "M54 5H6V47H45L55 57V85L45 95H5",
  "M51 5H15L5 15V85L15 95H45L55 85V56L45 46H5",
  "M5 5H55V19L21 80V95",
  "M15 50L5 40V15L15 5H45L55 15V40L45 50H15L5 60V85L15 95H45L55 85V60L45 50",
  "M55 54H15L5 44V15L15 5H45L55 15V85L45 95H9"
];
function readout(time){
  const paths = [...time.replace(":","")].map((digit,i)=>
    '<path transform="translate('+[3,85,197,279][i]+' 3)" d="'+numerals[digit]+'"/>').join("");
  return '<svg aria-hidden="true" viewBox="0 0 342 106">'+paths+
    '<path stroke-linecap="round" d="M171 32v2M171 72v2"/></svg>';
}

function initDeck(){
  const knob=$("knob"), gate=$("gate");
  let frames=[], position=0;
  const angle=i=>frames.length<2?0:(i/(frames.length-1)-.5)*112;
  const step=i=>{
    const next=frames[Math.min(frames.length-1,Math.max(i,0))];
    if(next!==current)select(next);
  };
  const limit=()=>position===0?"当日首场":"当日末场";

  function load(){
    frames=films.filter(f=>f.date===current.date).sort(byTime);
    const end=(side,label)=>`<div class="leader ${side}" aria-hidden="true"><span class="still">${label}</span></div>`;
    $("strip").innerHTML=end("head","START")+frames.map(f=>`<button tabindex="-1" data-frame="${esc(f.id)}" aria-label="${esc(f.time)} ${esc(f.name)}">
      <span class="still"><span>${esc(f.name)}</span>${thumbnail(f)}</span></button>`).join("")+end("tail","END");
    $("scale").innerHTML=frames.map((f,i)=>`<button data-frame="${esc(f.id)}" style="--angle:${angle(i)}deg">${esc(f.time)}</button>`).join("");
    knob.setAttribute("aria-valuemax",frames.length);
    // Never wind through the previous day's frames on a date change.
    $("strip").style.transition="none";
    $("strip").style.transform="translateX("+(-100*frames.indexOf(current))+"%)";
    void $("strip").offsetWidth;
    $("strip").style.transition="";
  }
  function updateDeck(){
    position=frames.indexOf(current);
    $("clock").setAttribute("aria-label","开场时间 "+current.time);
    $("clock").innerHTML=readout(current.time);
    $("strip").style.transform="translateX("+(-100*position)+"%)";
    for(const el of document.querySelectorAll("[data-frame]")){
      const id=el.dataset.frame;
      el.setAttribute("aria-pressed",String(id===current.id));
      el.classList.toggle("marked",saved.has(id));
      if(el.parentNode.id==="scale"){
        const f=get(id);
        el.setAttribute("aria-label",[f.time,f.name,f.reason,saved.has(id)?"已加入":""].filter(Boolean).join(" "));
      }
    }
    knob.style.setProperty("--turn",angle(position)+"deg");
    knob.setAttribute("aria-valuenow",position+1);
    knob.setAttribute("aria-valuetext",current.time+" "+current.name+(current.reason?" "+current.reason:""));
    if((position===0&&document.activeElement===$("prev"))||
       (position===frames.length-1&&document.activeElement===$("next")))knob.focus({preventScroll:true});
    $("prev").disabled=position===0;
    $("next").disabled=position===frames.length-1;
    $("hint").textContent=(frames.length===1?"当日仅此一场":position===0||position===frames.length-1?
      limit()+" · 切换日期查看更多":"转动旋钮或横滑胶片");
  }
  $("prev").onclick=()=>step(position-1);
  $("next").onclick=()=>step(position+1);
  $("scale").onclick=e=>{
    const b=e.target.closest("[data-frame]");
    if(b)select(get(b.dataset.frame));
  };
  knob.onkeydown=e=>{
    const dest={ArrowLeft:position-1,ArrowDown:position-1,ArrowRight:position+1,ArrowUp:position+1,Home:0,End:frames.length-1};
    if(!Object.hasOwn(dest,e.key))return;
    e.preventDefault();
    if(!frames[dest[e.key]])feedback(limit());
    else step(dest[e.key]);
  };
  function gesture(el,move,tap){
    let start;
    el.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      const r=el.getBoundingClientRect();
      start={id:e.pointerId, x:e.clientX, y:e.clientY, cx:r.left+r.width/2, cy:r.top+r.height/2,
        initial:position, frame:e.target.closest("[data-frame]")?.dataset.frame};
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove=e=>{
      if(start?.id!==e.pointerId)return;
      const dx=e.clientX-start.x,dy=e.clientY-start.y;
      if(Math.hypot(dx,dy)>6)start.drag=true;
      if(start.drag)move(start,e,dx,dy);
    };
    el.onpointerup=e=>{
      if(start?.id!==e.pointerId)return;
      if(!start.drag)tap(start,e);
      start=null;
    };
    el.onlostpointercapture=()=>{start=null};
  }
  gesture(knob,(s,e,dx,dy)=>{
    const a=s.last??Math.atan2(s.y-s.cy,s.x-s.cx),b=Math.atan2(e.clientY-s.cy,e.clientX-s.cx);
    // Integrate small angles so a drag past 180 degrees cannot wrap to the other end.
    s.rotation=(s.rotation||0)+Math.atan2(Math.sin(b-a),Math.cos(b-a))*180/Math.PI;
    s.last=b;
    const distance=Math.hypot(s.x-s.cx,s.y-s.cy);
    const delta=distance<knob.offsetWidth*.22?(dx-dy)/(knob.offsetWidth*.32):s.rotation/Math.max(12,angle(1)-angle(0));
    step(s.initial+Math.round(delta));
  },s=>step(position+(s.x<s.cx?-1:1)));
  gesture(gate,(s,e,dx,dy)=>{
    if(Math.abs(dx)<Math.max(30,Math.abs(dy))||s.moved)return;
    s.moved=true;
    step(s.initial-Math.sign(dx));
  },s=>{
    if(s.frame===current.id)$("more").click();
    else if(s.frame)select(get(s.frame));
  });
  // Keyboard/assistive clicks have no pointer sequence.
  gate.onclick=e=>{
    if(e.detail!==0)return;
    const f=get(e.target.closest("[data-frame]")?.dataset.frame);
    if(f===current)$("more").click();else if(f)select(f);
  };
  $("all").onclick=()=>{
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
      $("scale").querySelector('[aria-pressed="true"]').focus();
    };
  };
  return {load,update:updateDeck};
}

// One source for all six stills. The atlas is never required to find a show.
function thumbnail(f){
  const i=["F01","F02","F03","F04","F05","F06"].indexOf(f.id);
  return i<0?"":`<i aria-hidden="true" style="--x:${i%2};--y:${Math.floor(i/2)}"></i>`;
}
