"use strict";
// Each study is self-contained. The same renderer is used for previews and portable copies.
const tasteIndex=[];
function taste(type,id,title,words,task,palette,choices,initial,render){
  const options=choices.map(x=>{const [name,rule,why]=x.split("|");return {name,rule,why}});
  tasteIndex.push({type,id,title,words,task,palette,options,initial,render});
}
function tasteView(d,s,m,assets,interactive=false,trigger=false){
  const [p,k,a,b]=d.palette.split(" ").map(c=>"#"+c);
  const esc=v=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(v,c,w=2,f="none")=>`<path d="${v}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const t=(x,y,v,size=22,c=k,weight=520,anchor="start",font="VT Inter,VT Sans,Arial,Microsoft YaHei,sans-serif")=>`<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}">${esc(v)}</text>`;
  const mid=(x,y,v,size,c,w)=>t(x,y,v,size,c,w,"middle");
  const mono=(x,y,v,size=18,c=k)=>t(x,y,v,size,c,450,"start","Consolas,monospace");
  const photo=(src,x,y,w,h,align="xMidYMid")=>`<image href="${assets[src]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice"/>`;
  const tile=(i,x=0,y=0,w=480,h=300)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${i%3*102+1} ${Math.floor(i/3)*102+1} 100 100" preserveAspectRatio="xMidYMid slice" overflow="hidden">${photo("atlas",0,0,306,306)}</svg>`;
  const move=(x,y,j)=>`<g transform="translate(${x} ${y})">${j}</g>`;
  const animate=(name,j,ms=380)=>trigger?`<g style="transform-box:fill-box;transform-origin:center;animation:vt-${name} ${ms}ms ease-out">${j}</g>`:j;
  const actions=[],controls=[];
  function act(label,fn,active,disabled=false,attrs=""){
    actions.push(fn);
    return `<button type="button" data-act="${actions.length-1}" ${attrs} ${disabled?"disabled":""} ${active===undefined?"":'aria-pressed="'+!!active+'"'}>${esc(label)}</button>`;
  }
  function btn(...args){controls.push(act(...args))}
  function pick(list,key="i"){list.split("/").forEach((v,i)=>btn(v,()=>s[key]=i,s[key]===i))}
  function slide(label,min,max,step=1,key="n",unit=""){
    controls.push(`<label>${esc(label)}<input type="range" data-bind="${key}" min="${min}" max="${max}" step="${step}" value="${s[key]}"><b>${s[key]}${unit}</b></label>`);
  }
  function edit(label,limit=20,key="text"){
    controls.push(`<label>${esc(label)}<input type="text" data-bind="${key}" maxlength="${limit}" value="${esc(s[key])}" autocomplete="off"></label>`);
  }
  // Coordinates are shared by the SVG, the pointer surface and keyboard controls.
  const spots=[],tracks=[];
  const uid="vt"+(tasteView.serial=(tasteView.serial||0)+1)+"-";
  function hit(x,y,w,h,label,fn,active){
    if(!interactive)return;
    spots.push(act(label,fn,active,false,'class="vt-hit" style="left:'+x/4.8+'%;top:'+y/3+'%;width:'+w/4.8+'%;height:'+h/3+'%"'));
  }
  function track(x,y,w,h,fn,hover=false,cursor="ew-resize",end){
    tracks.push({x,y,w,h,fn,hover,cursor,end});
  }
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const endText=(x,y,v,size=14,c=k,weight=450)=>t(x,y,v,size,c,weight,"end");
  const line=(x,y,u,v,c,w=1)=>path("M"+x+" "+y+"L"+u+" "+v,c,w);
  const ring=(x,y,r,c,w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
  const mask=(id,shape,body)=>'<defs><clipPath id="'+uid+id+'">'+shape+'</clipPath></defs><g clip-path="url(#'+uid+id+')">'+body+'</g>';
  const tint=(id,colors,vertical=false)=>'<linearGradient id="'+uid+id+'" x2="'+(vertical?0:1)+'" y2="'+(vertical?1:0)+'">'+colors.map((v,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+v.slice(0,7)+'" stop-opacity="'+(v.length===9?parseInt(v.slice(7),16)/255:1)+'"/>').join("")+'</linearGradient>';
  const paint=id=>"url(#"+uid+id+")";
  const serif=(x,y,v,size,c=k,anchor="start")=>t(x,y,v,size,c,400,anchor,"Georgia,Times New Roman,SimSun,serif");
  const pad=n=>String(n).padStart(2,"0");
  const art=d.render({p,k,a,b,s,m,esc,repeat,rect,circle,path,t,mid,mono,photo,tile,move,animate,act,btn,pick,slide,edit,interactive,trigger,hit,track,clamp,endText,line,ring,mask,tint,paint,serif,pad,uid});
  const picture=typeof art==="string"?`<svg viewBox="0 0 480 300" width="480" height="300" role="img" aria-label="${esc(d.title)}">${art}</svg>`:art.html;
  const html=`<div class="vt-art" data-scene="${d.id}" style="--vp:${p};--vk:${k};--va:${a};--vb:${b}">${picture}${spots.join("")}</div>`;
  return {html,controls:controls.join(""),actions,tracks,note:art.note||"",tick:art.tick,delay:art.delay||650};
}
function tastePrompt(d,m){
  const o=d.options[m];
  return "只修改项目中与「"+d.title+"」有关的部分，采用「"+o.name+"」。"+o.rule+"\n保持原有业务状态、品牌变量与其余页面不变，不添加依赖。交互提供键盘等效操作，尊重减弱动态效果。\n验收时请按项目实际内容测试以下情形，并检查窄屏、连续操作和恢复路径。"+d.task+" 说明改动范围与未验证项。";
}
// Keep controls in the same DOM so recording mode preserves every example's state.
function tasteStage(host,price=false){
  const button=document.createElement("button");
  button.type="button";button.dataset.cinema="";
  button.textContent="专注演示　⤢";
  button.title="演示时按 H 隐藏控件，数字键切换方案，Esc 退出";
  host.querySelector(price?".studyFoot":".vt-bar").append(button);
  let prior,scroll;
  function finish(){
    document.removeEventListener("keydown",key);
    if(!host.classList.contains("vt-showcase"))return;
    host.classList.remove("vt-showcase","vt-clean");
    document.documentElement.style.overflow=prior;
    button.textContent="专注演示　⤢";
    if(host.isConnected){window.scrollTo(0,scroll);button.focus({preventScroll:true})}
  }
  function key(e){
    if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
    if(e.key==="Escape"){finish();return}
    if(e.composedPath()[0]?.matches?.("input[type=text],textarea,select,[contenteditable]"))return;
    if(e.repeat)return;
    if(host.classList.contains("vt-clean")&&/^[1-4rR]$/.test(e.key)){
      const active=host.getRootNode().activeElement;
      if(host.contains(active))active.blur();
    }
    if(e.key.toLowerCase()==="h")host.classList.toggle("vt-clean");
    if(e.key.toLowerCase()==="r")host.querySelector(price?"#replay":"[data-reset]")?.click();
    if(price&&["-","+","="].includes(e.key))host.querySelector('[data-step="'+(e.key==="-"?-1:1)+'"]')?.click();
    if(/^[1-4]$/.test(e.key))host.querySelector("["+(price?"data-method":"data-variant")+"='"+(Number(e.key)-1)+"']")?.click();
  }
  button.onclick=()=>{
    if(host.classList.contains("vt-showcase")){finish();return}
    prior=document.documentElement.style.overflow;scroll=window.scrollY;
    const count=host.querySelectorAll(price?"[data-method]":"[data-variant]").length;
    host.dataset.keys="H   隐藏控件　　　 1 – "+count+"   切换做法　　　 "+(price?"R   重放　　　 + / −   调整数量":"R   重置")+"　　　 Esc   退出";
    host.classList.add("vt-showcase");
    document.documentElement.style.overflow="hidden";
    button.textContent="退出演示  Esc";
    host.scrollTop=0;
    document.addEventListener("keydown",key);
  };
  return finish;
}
function tastePlayer(host,d,assets,initialMethod,onChange=()=>{}){
  let state=structuredClone(d.initial),method=initialMethod,compare=false,reference=method===0?1:0;
  let current,timer,drag,gesture,frame,cancelClick=false,composing=false;
  const q=l=>host.querySelector(l);
  host.innerHTML=`<div class="vt-switch" role="group" aria-label="切换做法">${d.options.map((o,i)=>`<button data-variant="${i}">${o.name}</button>`).join("")}</div>
    <div class="vt-duo"><div class="vt-now"></div><div class="vt-ref" hidden></div></div>
    <div class="vt-tools"></div><div class="vt-note" aria-live="polite"></div>
    <div class="vt-bar"><button data-side aria-pressed="false">并排对照</button><button data-reset>↺ 重置示例</button></div>`;
  function draw(trigger=false,source=null,live=false){
    clearTimeout(timer);
    const active=host.getRootNode().activeElement;
    const key=active?.dataset.act;
    const focusedField=active?.dataset.bind&&host.contains(active)?active:null;
    current=tasteView(d,state,method,assets,true,trigger);
    const pane=q(".vt-now");
    const oldScroll=pane.querySelector("[data-log]")?.scrollTop;
    const oldHeight=pane.querySelector(".vt-sheet")?.getBoundingClientRect().height;
    pane.innerHTML=current.html;
    const sheet=pane.querySelector(".vt-sheet");
    if(trigger&&oldHeight&&sheet&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
      sheet.animate([{height:oldHeight+"px"},{height:sheet.getBoundingClientRect().height+"px"}],{duration:240,easing:"ease-out"});
    }
    const log=pane.querySelector("[data-log]");
    if(log)log.scrollTop=state.hold&&method===0?(oldScroll??0):log.scrollHeight;
    q(".vt-ref").hidden=!compare;
    if(compare){
      const alt=tasteView(d,structuredClone(state),reference,assets,false,trigger);
      q(".vt-ref").innerHTML=alt.html;
      const altLog=q(".vt-ref [data-log]");
      if(altLog&&(!state.hold||reference))altLog.scrollTop=altLog.scrollHeight;
      q(".vt-ref").inert=true;
    }
    q(".vt-note").textContent=current.note;
    if(!source&&!focusedField){
      q(".vt-tools").innerHTML=current.controls;
      if(key!==undefined&&!live)q('.vt-now [data-act="'+key+'"],.vt-tools [data-act="'+key+'"]')?.focus({preventScroll:true});
    }else{
      // Preserve the active input (including its selection or an IME composition).
      const frag=document.createElement("div");frag.innerHTML=current.controls;
      for(const el of frag.querySelectorAll("[data-bind]")){
        const field=q('.vt-tools [data-bind="'+el.dataset.bind+'"]');
        if(!field)continue;
        if(field.type==="range"){
          for(const name of ["min","max","step"])field[name]=el[name];
          field.nextElementSibling.textContent=el.nextElementSibling.textContent;
        }
        if(field!==source&&!composing)field.value=el.value;
      }
      const tools=q(".vt-tools"),next=[...frag.children];
      if([...tools.children].length===next.length&&next.every((el,i)=>tools.children[i].tagName===el.tagName)){
        next.forEach((el,i)=>{if(el.matches("button"))tools.children[i].replaceWith(el)});
      }else{
        tools.replaceChildren(...next);
      }
    }
    host.querySelectorAll("[data-variant]").forEach((el,i)=>el.setAttribute("aria-pressed",i===method));
    q("[data-side]").setAttribute("aria-pressed",compare);
    q("[data-side]").textContent=compare?"收起对照 · "+d.options[reference].name:"并排对照";
    pane.dataset.caption="当前 · "+d.options[method].name;
    q(".vt-ref").dataset.caption="对照 · "+d.options[reference].name;
    if(!live)onChange(method,compare,reference);
    if(current.tick&&!composing)timer=setTimeout(()=>{current.tick();draw(true,null,true)},current.delay);
  }
  host.onclick=e=>{
    if(cancelClick&&e.detail){cancelClick=false;return}
    const el=e.target.closest("button");
    if(!el||el.disabled||el.closest(".vt-ref"))return;
    const ds=el.dataset;
    if(ds.variant!==undefined){
      const next=Number(ds.variant);
      if(method!==next)reference=method;
      method=next;
    }else if(ds.reset!==undefined)state=structuredClone(d.initial);
    else if(ds.side!==undefined)compare=!compare;
    else if(ds.act!==undefined)current.actions[Number(ds.act)]();
    else return;
    draw(true);
  };
  host.oncompositionstart=()=>{composing=true;clearTimeout(timer)};
  host.oncompositionend=e=>{composing=false;host.oninput(e)};
  host.oninput=e=>{
    const el=e.target,key=el.dataset.bind;
    if(key&&!composing){
      state[key]=el.type==="range"?Number(el.value):el.value;
      draw(false,el);
    }
  };
  host.onchange=e=>{if(e.target.type==="range"&&e.target.dataset.bind){state.settled=state.n;draw(true,e.target)}};
  host.onkeydown=e=>{
    if(!e.target.dataset.bind||e.isComposing)return;
    const control={Enter:"[data-submit]",ArrowUp:"[data-up]",ArrowDown:"[data-down]"}[e.key];
    if(control&&q(control)){e.preventDefault();q(control).click()}
  };
  host.addEventListener("scroll",e=>{
    if(e.target.matches?.(".vt-now [data-log]")&&method===0){
      const el=e.target;state.hold=el.scrollTop+el.clientHeight<el.scrollHeight-8;
    }
  },true);
  const locate=e=>{
    const box=q(".vt-now .vt-art").getBoundingClientRect();
    const x=(e.clientX-box.left)*480/box.width,y=(e.clientY-box.top)*300/box.height;
    return {x,y,zone:current.tracks.find(z=>x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h)};
  };
  function sample(z,x,y,phase,e){
    const before=JSON.stringify(state);
    z.fn(Math.max(0,Math.min(1,(x-z.x)/z.w)),Math.max(0,Math.min(1,(y-z.y)/z.h)),phase,e);
    if(before!==JSON.stringify(state))draw(phase==="up",null,true);
  }
  host.onpointerdown=e=>{
    cancelClick=false;
    if(current.tracks.length&&e.target.closest(".vt-now .vt-art")&&e.button===0){
      const {x,y,zone}=locate(e);
      if(zone){
        gesture=zone;host.setPointerCapture(e.pointerId);e.preventDefault();
        sample(zone,x,y,"down",e);return;
      }
    }
    if(e.target.closest(".vt-now .vt-pad button"))host.classList.add("pressing");
    if(e.target.closest("[data-grip]")){
      host.setPointerCapture(e.pointerId);drag=e.clientY;
    }
  };
  host.onpointermove=e=>{
    if(gesture||current.tracks.length&&e.target.closest(".vt-now .vt-art")){
      const {x,y,zone}=locate(e);
      q(".vt-now").style.cursor=(gesture||zone)?.cursor||"";
      cancelAnimationFrame(frame);
      if(gesture||zone?.hover)frame=requestAnimationFrame(()=>sample(gesture||zone,x,y,gesture?"drag":"hover",e));
      return;
    }
    if(drag===undefined)return;
    const sheet=q(".vt-now .vt-sheet"),h=sheet.parentElement.getBoundingClientRect().height;
    sheet.style.transition="none";
    sheet.style.height=Math.min(206,Math.max(49,[49,126,206][state.i]+300*(drag-e.clientY)/h))/3+"%";
  };
  host.onpointerup=e=>{
    if(gesture){
      cancelAnimationFrame(frame);
      const {x,y}=locate(e);
      sample(gesture,x,y,"up",e);gesture=null;cancelClick=true;return;
    }
    host.classList.remove("pressing");
    if(drag===undefined)return;
    const dy=drag-e.clientY;drag=undefined;
    if(Math.abs(dy)>10){
      const big=Math.abs(dy)>q(".vt-now .vt-art").offsetHeight*.4;
      state.i=Math.max(0,Math.min(2,state.i+Math.sign(dy)*(big?2:1)));
    }
    draw(true);
  };
  host.onpointerleave=()=>host.classList.remove("pressing");
  const cancel=()=>{
    cancelAnimationFrame(frame);
    if(gesture&&state.held)sample(gesture,0,0,"cancel",{});
    if(gesture&&state.drag){state.drag=false;draw()}
    gesture=null;host.classList.remove("pressing");
    if(drag!==undefined){drag=undefined;draw(true)}
  };
  host.onpointercancel=cancel;
  window.addEventListener("blur",cancel);
  const exit=host.classList.contains("vt-inline")?()=>{}:tasteStage(host);
  draw();
  return ()=>{exit();clearTimeout(timer);cancelAnimationFrame(frame);window.removeEventListener("blur",cancel)};
}
