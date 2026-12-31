"use strict";
const studies=(()=>{
  const types=["组件","动效","排版","视觉","交互","改造"];
  const price={id:"price",type:"动效",title:"价格变了，怎么让人看清？",words:priceStudy.keywords,task:"更改价格，切换反馈后重放。",
    options:priceStudy.methods.map((name,i)=>({name,rule:priceStudy.rules[i],why:priceStudy.guidance[0][i]}))};
  // Interleave photographs, tools, type and small gestures at gallery scale.
  const lead=("loupe trim stack dock calendar duotone scrub fontaxis curve hue iris folder "+
    "P03 D02 B02 M02 segment E01 range C02 route page donut N02 J01 F03 tags A03 "+
    "switch C01 B01 progress frost H03 reorder G03 G01 decimal N03 O01 hold "+
    "multiselect wipe measure map K03 popover stream D03 grain F02 delete O03 A02 "+
    "loading D01 kern H02 bookmark L02 contrast P02 highlight J02 split K01 J03 E03 "+
    "command rate F01 G02 sync O02 ticket tree heat I01 H01 copy L03 column M03 "+
    "A01 rename C03 price B03 anchor M01 truncate P01 crumb I03 E02 K02 spotlight baseline punct focus").split(" ");
  const list=[...tasteIndex,price].sort((a,b)=>(lead.includes(a.id)?lead.indexOf(a.id):99)-(lead.includes(b.id)?lead.indexOf(b.id):99));
  const byId=id=>list.find(d=>d.id===id);
  const sources=d=>d===price?priceStudy.ids:d.id==="ticket"?["H01"]:/^[A-P]0[123]$/.test(d.id)?[d.id]:[];
  const related=id=>list.filter(d=>sources(d).includes(id));
  const normalized=t=>t.normalize("NFKC").toLowerCase().replace(/[·\s-]/g,"");
  function results(term){
    const words=term.trim().split(/\s+/).map(normalized);
    return list.filter(d=>{
      const text=normalized([d.title,d.type,d.words,d.task,d.id,...sources(d),...d.options.map(x=>x.name)].join("|"));
      return words.every(w=>text.includes(w));
    });
  }
  function variant(d,path){
    const [,id,scene,style]=path.split("/");
    if(d===price)return {route:"#detail/price/"+(priceStudy.ids.includes(scene)?scene:"L01")+"/"+(["plain","delta","roll"].includes(style)?style:"delta")};
    const index=Number.isInteger(Number(scene))&&d.options[Number(scene)]?Number(scene):0;
    return {index,route:"#detail/"+d.id+"/"+index};
  }
  const badge=d=>d.type+"　/　"+d.options.length+" 种做法";
  // Decode each local atlas once, not once per frame or thumbnail.
  const media=typeof document==="undefined"?vtPayload.images:Object.fromEntries(
    Object.entries(vtPayload.images).map(([key,src])=>{
      const bytes=Uint8Array.from(atob(src.split(",")[1]),v=>v.charCodeAt(0));
      return [key,URL.createObjectURL(new Blob([bytes],{type:"image/webp"}))];
    }));
  function preview(d,m){
    if(d===price)return '<div class="vt-art vt-cash"><strong>¥2,340</strong><b>本次 +¥780</b></div>';
    return tasteView(d,structuredClone(d.initial),m,media).html;
  }
  function hover(container){
    let target,first,state,d,choice,frame;
    const stop=()=>{
      cancelAnimationFrame(frame);
      if(target?.isConnected)target.innerHTML=first;
      target=null;
    };
    container.addEventListener("pointerleave",stop);
    container.addEventListener("pointermove",e=>{
      const cover=e.target.closest(".vt-cover");
      if(cover!==target)stop();
      if(!cover||e.pointerType==="touch"||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
      if(!target){
        d=byId(cover.closest("[data-item]").dataset.item);
        if(!d?.render)return;
        target=cover;first=target.innerHTML;state=structuredClone(d.initial);
        choice=variant(d,target.getAttribute("href")).index;
      }
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        if(!target?.isConnected)return;
        const r=target.getBoundingClientRect(),x=480*(e.clientX-r.left)/r.width,y=300*(e.clientY-r.top)/r.height;
        const controls=tasteView(d,state,choice,media);
        const z=controls.tracks.find(z=>z.hover&&x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h);
        if(!z)return;
        const before=JSON.stringify(state);
        z.fn((x-z.x)/z.w,(y-z.y)/z.h,"hover",e);
        if(before!==JSON.stringify(state))target.firstElementChild.innerHTML=tasteView(d,state,choice,media).html;
      });
    });
  }
  function shelf(data,pins,bookmark){
    return data.map(d=>{
      const pin=pins[d.id],index=pin?.index||0;
      return `<div class="vt-item" data-item="${d.id}" ${["B02","B01","J03","G01","O02","O03","H02","O01"].includes(d.id)?"data-mini":""}>
        <a href="${pin?.route||"#detail/"+d.id}" class="vt-cover" aria-label="打开${d.title}"><div inert>${preview(d,index)}</div></a>
        <div class="vt-caption"><a href="${pin?.route||"#detail/"+d.id}"><span>${badge(d)}</span><strong>${d.title}</strong></a>
        <button class="vt-star" data-pin="${d.id}" aria-label="收藏${d.title}" aria-pressed="${!!pin}">${bookmark}</button></div>
        <button class="vt-quick" data-quick="${d.id}">试一试　↗</button></div>`;
    }).join("");
  }
  function links(id){
    return related(id).map(d=>d===price?priceStudy.link(id):`<a href="#detail/${d.id}" class="vt-related">借走细节　·　${d.title} ↗</a>`).join("");
  }
  function example(d,start){
    const media={};
    if(d.render)for(const key of Object.keys(vtPayload.images)){
      if((d.render.toString().includes('"'+key+'"')||d.render.toString().includes("'"+key+"'"))||(key==="atlas"&&d.render.toString().includes("tile(")))media[key]=vtPayload.images[key];
    }
    const license=vtPayload.license+"\n"+vtPayload.axisLicense+(Object.keys(media).length?"\n"+vtPayload.assets:"");
    const body=d===price?'<main class="study"></main>':`<main><small>vibeTaste　/　${d.type}</small><h1>${d.title}</h1><p>${d.task}</p><div id="play"></div><h2 id="method"></h2><p id="why"></p><textarea aria-label="提示词" readonly></textarea><button class="primary" id="copy">复制给 AI</button></main>`;
    const js=d===price?tasteStage.toString()+"\n"+createPriceStudy.toString()+`
      const price=createPriceStudy();
      price.mount(document.querySelector("main"),location.hash.slice(1)||${JSON.stringify(start.route.slice(1))},"#");
      document.querySelector(".study .path").remove();
      document.querySelector(".original").remove();
      tasteStage(document.querySelector("main"),true);`:
      [tasteView,tasteStage,tastePlayer,tastePrompt].join("\n")+`
      const d=${JSON.stringify(d)};d.render=${d.render.toString()};
      tastePlayer(document.getElementById("play"),d,${JSON.stringify(media)},${start.index||0},m=>{
        document.querySelector("#method").textContent=d.options[m].name;
        document.querySelector("#why").textContent=d.options[m].why;
        document.querySelector("textarea").value=tastePrompt(d,m);
      });`;
    return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${d.title} · vibeTaste</title><style>${vtPayload.css.replace(":host","body")}${vtPayload.axisFont}body{--vt-body:"VT Inter","PingFang SC","Microsoft YaHei",sans-serif;--vt-latin:"VT Inter",Arial,sans-serif;font-family:var(--vt-body);padding:3vw 0;max-width:1040px;background:#f8f8f5}main>p{margin:16px 0}main h1{font-size:clamp(26px,4vw,44px)}#play{max-width:800px;margin:auto}#method{margin-top:20px}details{padding:24px 0}pre{white-space:pre-wrap;overflow-wrap:anywhere}</style><body>${body}<details><summary>代码与素材许可</summary><pre>${license.replaceAll("&","&amp;").replaceAll("<","&lt;")}</pre></details><script>${js.replace(/<\/script/gi,"<\\/script")}
    const b=document.querySelector("#copy");
    b.onclick=async()=>{const field=document.querySelector("textarea");try{await navigator.clipboard.writeText(field.value);b.textContent="已复制"}catch{field.select();b.textContent="已选中，请手动复制"}setTimeout(()=>b.textContent="复制给 AI",1600)};
    </script></body></html>`;
  }
  function download(d,choice){
    const url=URL.createObjectURL(new Blob([example(d,choice)],{type:"text/html;charset=utf-8"}));
    const a=document.createElement("a");a.download="vibeTaste-"+d.id+".html";a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function mount(host,d,hash,back,bookmark,find,address,sync){
    const start=variant(d,"#"+hash);
    const refs=sources(d).map(id=>`<a href="${address(find(id))}">${id}　${find(id).name} ↗</a>`).join("");
    const peers=list.filter(x=>x.type===d.type),next=peers[(peers.indexOf(d)+1)%peers.length];
    const actions=`<div class="vt-actions"><button class="vt-star" data-pin="${d.id}" aria-label="收藏当前方案">${bookmark}<span>收藏方案</span></button><button data-export="${d.id}">下载可运行示例 ↓</button><button data-share>复制入口 ↗</button></div>`;
    if(d===price){
      const dispose=priceStudy.mount(host,hash,back,sync);
      host.querySelector(".path a").textContent=back.startsWith("#studies")?"← 找细节":"← 风格画廊";
      host.querySelector(".explain").insertAdjacentHTML("beforeend",actions);
      const exit=tasteStage(host,true);
      return ()=>{exit();dispose()};
    }
    host.innerHTML=`<div class="path"><a href="${back}">← ${back.startsWith("#studies")?"找细节":"风格画廊"}</a><span>${badge(d)}</span><a href="#detail/${next.id}" aria-label="下一个专题">→</a></div>
      <div class="vt-spread"><div class="vt-left"><div class="vt-player"></div></div>
      <div class="vt-right"><h1>${d.title}</h1><p class="vt-task">${d.task}</p>
      <div class="vt-analysis" aria-live="polite"></div>
      <details class="vt-prompt"><summary>查看局部修改指令</summary><textarea readonly aria-label="局部修改提示词"></textarea></details>
      <button class="primary" id="copy">复制给 AI　↗</button>${actions}
      ${["H01","ticket","B02","K01","B01"].includes(d.id)?'<button class="vt-related" data-reading>下载跨页案例 · 翻页读书会 ↓</button>':""}
      <div class="vt-sources">${refs?"回到原作　"+refs:"原创独立实验　/　Web"} </div></div></div>`;
    return tastePlayer(host.querySelector(".vt-player"),d,media,start.index,(m,compare,ref)=>{
      const item=d.options[m];
      host.querySelector(".vt-spread").classList.toggle("comparing",compare);
      host.querySelector(".vt-analysis").innerHTML=`<h2>${item.name}</h2><p>${item.why}</p><p>${item.rule}</p>`+(compare?`<h2>对照 · ${d.options[ref].name}</h2><p>${d.options[ref].why}</p>`:"");
      host.querySelector("textarea").value=tastePrompt(d,m);
      try{history.replaceState(null,"","#detail/"+d.id+"/"+m)}catch{}
      sync();
    });
  }
  return {list,types,byId,related,results,links,shelf,mount,variant,example,download,hover,media};
})();
