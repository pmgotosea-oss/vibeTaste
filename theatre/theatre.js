"use strict";
function initTheatre(){
  const order=[...films].sort(byTime);
  const stage=$("stage");
  const previous=$("backScene"), next=$("nextScene");
  const scenery=$("scenery");
  const forest=new Image();
  let last,gesture;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const still=()=>reduce.matches||document.body.classList.contains("quiet");
  forest.onload=()=>{
    $("forest").style.backgroundImage='url("'+forest.src+'")';
    stage.classList.add("lit");
  };
  const neighbour=delta=>order[(order.indexOf(current)+delta+order.length)%order.length];
  function move(delta){select(neighbour(delta))}
  previous.onclick=()=>move(-1);
  next.onclick=()=>move(1);
  $("scenes").onclick=e=>{
    const b=e.target.closest("[data-scene]");
    if(!b)return;
    if(b.dataset.scene===current.id)$("more").click();
    else select(get(b.dataset.scene));
  };
  document.addEventListener("keydown",e=>{
    if(view!=="A03"||document.documentElement.classList.contains("catalog")||document.querySelector("dialog[open]")||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;
    e.preventDefault();
    move(e.key==="ArrowLeft"?-1:1);
    if($("scenes").contains(document.activeElement))focusScene();
  });
  stage.onpointerdown=e=>{
    if(e.target.closest("button")||!e.isPrimary||e.button!==0)return;
    stage.setPointerCapture(e.pointerId);
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY};
  };
  stage.onlostpointercapture=()=>{gesture=null};
  stage.onpointerup=e=>{
    if(e.pointerId!==gesture?.id)return;
    const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
    if(Math.abs(dx)>Math.max(32,Math.abs(dy)))move(dx<0?1:-1);
    gesture=null;
  };
  function focusScene(){
    $("scenes").querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  }
  function enter(){
    if(!forest.src)forest.src="assets/moon.webp";
    if(!$("scenes").childElementCount){
      $("scenes").innerHTML=order.map((f,i)=>`<button data-scene="${esc(f.id)}" aria-controls="detail"><span>${cutout(f.id)||String(i+1).padStart(2,"0")}</span></button>`).join("");
      $("wings").innerHTML=frontPaper();
    }
    last=null;
  }
  function stop(){
    stage.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
  }
  reduce.addEventListener("change",stop);
  function update(){
    for(const b of $("scenes").children){
      const f=get(b.dataset.scene);
      b.setAttribute("aria-label",[f.name,f.date,f.time,f.reason,saved.has(f.id)?"已加入":""].filter(Boolean).join(" "));
      b.setAttribute("aria-pressed",String(f===current));
      b.classList.toggle("collected",saved.has(f.id));
    }
    if(current===last)return;
    stop();
    for(const [button,delta] of [[previous,-1],[next,1]]){
      const f=neighbour(delta);
      button.disabled=order.length===1;
      button.setAttribute("aria-label",(delta<0?"上一部 ":"下一部 ")+f.name);
      button.querySelector("span").textContent=f.name;
    }
    const id=current.id;
    const puppet=$("puppet");
    puppet.innerHTML=cutout(id,true)||`<span>${esc(current.name)}</span>`;
    puppet.setAttribute("aria-label",paperFigures[id]?.[1]||current.name);
    scenery.innerHTML=id==="F02"?nightRoad():"";
    if(last&&!still()){
      const direction=last===neighbour(-1)?1:last===neighbour(1)?-1:Math.sign(order.indexOf(current)-order.indexOf(last));
      const slide=(el,distance,ms)=>el.animate([{transform:"translateX("+direction*distance+"%)"},{transform:"none"}],{duration:ms,easing:"cubic-bezier(.16,.76,.24,1)"});
      slide($("forest"),-1.5,500);
      slide($("wings"),5,540);
      slide(scenery,9,530);
      puppet.animate([{transform:"translateY(-41%) rotate("+(-direction*7)+"deg)",opacity:.05},
        {transform:"translateY(1.5%) rotate("+(direction*2)+"deg)",offset:.68},{transform:"none",opacity:1}],
        {duration:480,easing:"ease-out"});
    }
    last=current;
  }
  return {enter,update,focusScene,stop};
}

// A separate rail and coach sit on top of the mountains, below the hanging moth.
function nightRoad(){
  return `<svg aria-hidden="true" viewBox="0 0 1536 1024">
    <path fill="#0a2326" stroke="#b69868" stroke-width="3" d="M463 998Q595 834 1217 760L1310 1076H489Z"/>
    <path fill="#cfa56c" d="M546 977Q711 833 1213 760L1226 790Q829 828 600 995Z"/>
    <path d="M626 906Q795 815 1161 751M626 918Q814 821 1161 764" fill="none" stroke="#0a2326" stroke-width="6"/>
    <path d="${Array.from({length:13},(_,i)=>`M${625+26*i} ${897-13.3*i+.31*i*i}v33`).join("")}" stroke="#091f22" stroke-width="7"/>
    <g transform="translate(916 704) rotate(-11 94 94)">
      <path fill="#081d20" stroke="#d2a76c" stroke-width="2" d="M1 30Q1 10 19 10H143L186 20Q196 22 196 38L198 115L159 120H5Q1 118 1 108Z"/>
      <path fill="#eeb06d" d="M10 26H147V70H10ZM156 28L185 35L189 72L156 70Z"/>
      <path fill="#ffe09a" d="M11 27H146L11 51ZM157 30L183 36V51L157 41Z"/>
      <path d="M35 22V72M64 22V72M93 22V72M122 22V72M172 28V72" stroke="#091e1f" stroke-width="6"/>
      <path stroke="#97613c" stroke-width="2" d="M5 78H153L193 82M150 18L151 111"/>
      <circle cx="31" cy="116" r="14"/><circle cx="122" cy="116" r="14"/>
      <circle fill="#ffc86b" cx="165" cy="98" r="5"/><circle fill="#ffc86b" cx="187" cy="98" r="5"/>
      <path fill="#fbbc6055" d="M188 95l159 -11 11 45-170-28z"/>
    </g></svg>`;
}
function frontPaper(){
  const branch=`<path d="M181 974Q288 900 314 660Q322 858 258 967M310 764Q288 708 234 705Q252 768 310 764M295 843Q305 743 423 746Q394 818 295 843M267 912Q276 808 167 791Q165 884 267 912M262 926Q351 803 452 842Q423 897 262 926M312 719Q376 678 355 621Q308 640 312 719"/>
    <path d="M42 950Q203 838 354 917T635 970Q760 920 914 1027L55 1090Z"/>`;
  return `<svg viewBox="0 0 1536 1024" aria-hidden="true">${branch}<g transform="translate(1550 147) scale(-1 .89)">${branch}</g></svg>`;
}
