"use strict";
function showSecondSeason(box,s){
  const q=sel=>box.querySelector(sel);
  const all=sel=>[...box.querySelectorAll(sel)];
  const group=(names,cls="options")=>`<div class="${cls}">${names.map(name=>`<button>${name}</button>`).join("")}</div>`;
  function select(names,render,initial=0,cls="options"){
    const buttons=all("."+cls+" button");
    const choose=i=>{
      buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
      render(i,names[i]);
    };
    buttons.forEach((b,i)=>b.onclick=()=>choose(i));
    choose(initial);
    return choose;
  }
  function download(name,source){
    const link=document.createElement("a");
    const url=URL.createObjectURL(new Blob(["<!--\n"+resources.license+"-->\n",source],{type:"image/svg+xml"}));
    link.href=url;link.download=name+".svg";link.click();
    setTimeout(()=>URL.revokeObjectURL(url),3000);
  }
  const samples={
    E01(){
      const names=["美式","拿铁","摩卡"];
      box.innerHTML=`<div class="diner"><div class="line"><b>早 八 咖 啡</b><span>06:30 — 14:00</span></div>
        <h2>Howdy!</h2><svg viewBox="0 0 400 326" stroke="#302010" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" aria-label="笑脸陶杯">
        <ellipse cx="180" cy="281" rx="157" ry="28" fill="#302010"/>
        <g transform="rotate(-10 190 165)"><path d="M292 145C417 98 398 250 271 245" fill="none" stroke-width="47"/><path d="M292 145C417 98 398 250 271 245" fill="none" stroke="var(--cup)" stroke-width="31"/>
        <path fill="var(--cup)" d="M48 94Q56 286 142 284H227Q306 277 302 94Z"/>
        <ellipse cx="175" cy="94" rx="127" ry="34" fill="#fff6df"/><ellipse cx="175" cy="98" rx="108" ry="20" stroke="none" fill="var(--drink)"/>
        <g fill="#fff6df"><ellipse cx="144" cy="169" rx="10" ry="18"/><ellipse cx="205" cy="169" rx="10" ry="18"/><path class="grin" d="M115 201Q173 285 238 201Q173 224 115 201Z"/></g>
        <path d="M117 38q-23-20 4-32m47 39Q151 23 181 4m40 38q-20-16 2-31" fill="none" stroke-width="7"/></g>
        <path d="M41 41l1 34M24 57l35-4m268 17 4 27m-17-12 31-5"/></svg></div>
        <div class="receipt"><strong>点单小票</strong><small>GOOD MORNING　/　08</small>
        ${group(names.map((n,i)=>n+"<b>¥"+[15,19,23][i]+"</b>"))}
        <div class="line"><button aria-label="减少一杯">−</button><output></output><button aria-label="增加一杯">＋</button></div>
        <div class="sum line">合计 <b></b></div></div>`;
      let cups=1,drink=0;
      const [minus,plus]=all(".receipt .line button");
      const total=()=>{
        q("output").textContent=cups+" 杯";
        q(".sum b").textContent="¥"+cups*[15,19,23][drink];
        minus.disabled=cups===1;plus.disabled=cups===9;
      };
      select(names,i=>{
        drink=i;q(".grin").setAttribute("d",["M115 201Q173 285 238 201Q173 224 115 201Z","M133 206Q173 255 217 206Q173 219 133 206Z","M160 227a14 17 0 1 0 28 0a14 17 0 1 0-28 0"][i]);box.style.setProperty("--cup",["#cf3420","#e15a14","#874138"][i]);
        box.style.setProperty("--drink",["#392515","#d89858","#815137"][i]);total();
      });
      minus.onclick=()=>{cups--;total()};plus.onclick=()=>{cups++;total()};
    },
    E02(){
      const portions=[1,2,4];
      box.innerHTML=`<div class="dish"><img src="assets/pasta.webp" alt="蓝边盘里的柠檬黄油宽面"></div>
       <div class="recipe"><b>餐桌日光　·　夏日特辑</b><h2>Limone<br><i>al sole.</i></h2>
       <strong>柠檬黄油宽面</strong>${group(portions.map(n=>n+" 人份"))}
       <div class="ingredients" aria-live="polite"></div><small>海盐与黑胡椒按口味添加</small></div>`;
      select(portions,(_,n)=>{
        q(".ingredients").innerHTML=[["宽面",90],["黄油",15],["柠檬汁",10],["硬质奶酪",12]].map(([t,g])=>`<p class="line">${t}<b>${g*n} g</b></p>`).join("");
      },1);
    },
    E03(){
      const parts=["扬声器","调谐","机身"];
      box.innerHTML=`<div class="device"><img src="assets/radio.webp" alt="象牙白收音机与橙色调谐旋钮"><span aria-hidden="true"></span></div>
       <div class="serial"><div><b>频 段　/　FORM 03</b><h2>R–03</h2><p>便携式收音机</p></div>
       ${group(parts.map((x,i)=>"0"+(i+1)+"　"+x))}<div class="size"><small>概念规格</small><strong aria-live="polite"></strong></div></div>`;
      select(parts,i=>{
        const mark=q(".device span");
        mark.style.left=[26,62,81][i]+"%";mark.style.top=[53,54,29][i]+"%";
        mark.textContent="0"+(i+1);
        q(".size strong").textContent=["单声道　3 W","FM　87.5–108 MHz","128 × 76 × 42 mm"][i];
      },1);
    },
    F01(){
      const stations=["松谷","云岭","北峰"];
      box.innerHTML=`<div class="alpine"><img src="assets/alpine.webp" alt="蓝天下越过雪峰和林地的红色缆车"><div><b>ALPINE EXPRESS</b><h2>北峰</h2><span>山岳缆车　/　路线示意</span></div></div>
      <div class="stops">${group(stations)}<output></output></div>`;
      select(stations,i=>q("output").textContent=["820 m　·　起点","1,460 m　·　8 分钟","2,310 m　·　19 分钟"][i],2);
    },
    F02(){
      const names=["鱼市","东堤","灯塔","白沙湾","南门","渡口"];
      const points=[[10,66],[10,29],[36,29],[55,66],[78,66],[91,39]];
      const opts=names.map((n,i)=>`<option value="${i}">${n}</option>`).join("");
      box.innerHTML=`<div class="line metro"><b>②　环岛线</b><span>ISLAND LINE　/　示意图</span></div>
      <div class="map"><svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 27Q23 16 32 25T75 25T106 20V40H0Z" fill="#b6dbec"/><path d="M0 31Q23 20 32 29T75 29T106 24" fill="none" stroke="white" stroke-dasharray="2 1" stroke-width=".3"/>
      <polyline stroke="#7b868c" stroke-width="1.25" fill="none"/><polyline stroke="#005dc1" stroke-width="2.2" fill="none"/></svg>
      ${names.map((n,i)=>`<button style="left:${points[i][0]}%;top:${points[i][1]}%"><span>${n}</span></button>`).join("")}</div>
      <div class="trip"><select aria-label="出发站">${opts}</select><button aria-label="交换方向">⇄</button><select aria-label="到达站">${opts}</select><output></output></div>`;
      const [start,end]=all("select"),stops=all(".map button");
      start.value="0";end.value="4";
      const range=(a,b)=>points.slice(a,b+1).map(([x,y])=>x+","+y*.4).join(" ");
      const [line,active]=all("polyline");
      line.setAttribute("points",range(0,5));
      function update(){
        const a=+start.value,b=+end.value,n=Math.abs(a-b);
        active.setAttribute("points",range(Math.min(a,b),Math.max(a,b)));
        stops.forEach((button,i)=>{
          button.dataset.stop=i===a?"from":i===b?"to":"";
          button.setAttribute("aria-label",names[i]+(i===a?" 出发":i===b?" 到达":""));
        });
        q("output").textContent=n?n+" 站　"+n*3+" 分钟":"已在本站";
      }
      stops.forEach((el,i)=>el.onclick=()=>{end.value=i;update()});
      start.onchange=end.onchange=update;
      q(".trip button").onclick=()=>{[start.value,end.value]=[end.value,start.value];update()};update();
    },
    F03(){
      const boards=[
        [["07:25","海州","VT281","A08","登机中"],["08:10","松原","VT517","A12","候机"],["09:35","青川","VT209","A04","延误"]],
        [["09:15","长岛","VT601","B02","候机"],["11:50","山城","VT733","B09","取消"],["12:20","云河","VT365","B17","候机"]]
      ];
      box.innerHTML=`<div class="line lounge"><h2>离港 <small>DEPARTURES</small></h2>${group(["T1","T2"])}</div>
       <div class="board"></div><div class="line gate"><div><small>登机口　GATE</small><output></output></div><span>航班示例</span></div>`;
      select(boards,(_,rows)=>{
        const board=q(".board");
        board.innerHTML=rows.map(([t,city,no,gate,status])=>`<button><b>${t}</b><span>${city}</span><small>${no}</small><span>${status}</span></button>`).join("");
        select(rows,(_,[t,city,no,g,status])=>{q("output").textContent=city+"　"+(status==="取消"?"已取消":g)},0,"board");
      });
    },
    G01(){
      const leaves=["羽片","叶柄","根系"];
      box.innerHTML=`<div class="specimen"><img src="assets/fern.webp" alt="铁线蕨的羽片、细长叶柄和根系"></div>
      <div class="folio"><small>PL. 07　/　林下笔记</small><div><h2>铁线蕨</h2><i>Adiantum</i></div>${group(leaves.map((n,i)=>["I","II","III"][i]+"　"+n))}
       <p aria-live="polite"></p><button class="zoom" aria-pressed="false">＋ 放大局部</button></div>`;
      select(leaves,i=>{
        q(".specimen img").style.transformOrigin=["65% 28%","39% 63%","24% 87%"][i];
        q("p").textContent=["小羽片呈扇形，细脉从基部向外分叉。","叶柄细长，颜色深，表面带有光泽。","细根从根状茎伸出，向周围的缝隙延展。"][i];
      });
      const zoom=q(".zoom");
      zoom.onclick=()=>{
        const on=box.classList.toggle("closeup");
        zoom.setAttribute("aria-pressed",String(on));zoom.textContent=on?"− 看整株":"＋ 放大局部";
      };
    },
    G02(){
      const rooms=["起居","卧室","餐厨"];
      box.innerHTML=`<div class="line plan"><b>折屋　/　01</b><button class="furniture" aria-pressed="true">隐藏家具</button></div>
       <div class="drawing"><svg viewBox="0 0 475 365" aria-label="八米乘六米的三室平面示意">
        <defs><pattern id="hatch" width="7" height="7" patternTransform="rotate(40)" patternUnits="userSpaceOnUse"><path d="M0 0V7" stroke="#fde35b" stroke-width="2"/></pattern></defs>
        <g class="rooms"><rect x="40" y="35" width="250" height="300"/><rect x="290" y="35" width="150" height="175"/><rect x="290" y="210" width="150" height="125"/></g>
        <g fill="none" stroke="#f5faff" stroke-width="6" pointer-events="none"><path d="M40 35H440V335H128M82 335H40ZM290 35V145M290 188V232M290 273V335M290 210H440"/></g>
        <g stroke="#c0def6" stroke-width="1.2" fill="none" pointer-events="none">
         <path d="M40 26V8m400 18V8M40 17H440M30 35H12m18 300H12M20 35V335M83 335v-44q44 0 44 44M290 146h42q0 42-42 42M290 273h42q0-42-42-42"/>
         <g class="chairs"><path d="M55 51H252V91H103V175H55ZM60 57H247M64 64V170M111 65V91M174 65V91M65 127H103M121 126H229V201H121ZM316 54H425V139H316ZM393 55V139M401 64V94H419V64ZM401 102V131H419V102ZM429 219V325H314V295H394V219Z"/><circle cx="189" cy="266" r="33"/><circle cx="189" cy="223" r="9"/><circle cx="189" cy="309" r="9"/><circle cx="233" cy="264" r="9"/><circle cx="145" cy="264" r="9"/></g>
        </g><g fill="#f5faff" text-anchor="middle" font-size="14" pointer-events="none"><text x="238" y="13">8000</text><text transform="translate(14 182) rotate(-90)">6000</text><text x="177" y="170">01</text><text x="356" y="100">02</text><text x="361" y="259">03</text></g></svg>
        <div><small>PLAN A　/　48 m²</small><output></output>${group(rooms.map((room,i)=>"0"+(i+1)+"　"+room))}</div></div>`;
      const draw=select(rooms,i=>{
        all(".rooms rect").forEach((r,j)=>r.setAttribute("fill",i===j?"url(#hatch)":"transparent"));
        q("output").textContent=[30,10.5,7.5][i]+" m²";
      });
      all(".rooms rect").forEach((r,i)=>r.onclick=()=>draw(i));
      const b=q(".furniture");
      b.onclick=()=>{const off=box.classList.toggle("bare");b.textContent=off?"显示家具":"隐藏家具";b.setAttribute("aria-pressed",String(!off))};
    },
    G03(){
      const names=["初亏","食甚","复圆"];
      box.innerHTML=`<div class="line cosmos"><b>蚀 相　/　SOLAR</b><small>几何示意　NO. 03</small></div><div class="sky"><div class="orb"><i></i></div></div>
       <div class="orbit"><h2>日食</h2><div><input type="range" min="-100" max="100" value="-12" aria-label="月面位置">${group(names)}</div><output></output></div>`;
      const slider=q("input");
      function move(){
        const x=+slider.value;
        q(".orb i").style.transform="translateX("+x+"%)";
        const phase=x===-100?names[0]:x===100?names[2]:x===0?names[1]:x<0?"渐入":"渐出";
        q("output").textContent=phase;slider.setAttribute("aria-valuetext",phase+" "+x);
        all(".options button").forEach((b,i)=>b.setAttribute("aria-pressed",String(x===(i-1)*100)));
      }
      all(".options button").forEach((b,i)=>b.onclick=()=>{slider.value=(i-1)*100;move()});
      slider.oninput=move;move();
    },
    H01(){
      const modes=["糖果","薄荷","日落"];
      box.innerHTML=`<div class="print"></div><div class="press"><div><b>形状派®</b><h2>Poster <br>Lab.</h2></div>
        <div>${group(modes)}<button class="shuffle">换构图　↻</button><button class="export">保存海报　↓</button></div></div>`;
      let theme=0,j=0;
      function poster(){
        const [paper,shape,spot]=[["#ff91aa","#4234eb","#ffe351"],["#85f1d3","#17615c","#fc6238"],["#fc743c","#422b94","#fff0b9"]][theme];
        const wave=Array.from({length:8},(_,i)=>`<path d="M-40 ${i*21}l52-30 53 30 53-30 53 30 53-30 53 30" fill="none" stroke="#211645" stroke-width="10"/>`).join("");
        q(".print").innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 600" aria-label="几何图形拼贴海报">
        <defs><pattern id="dot" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="8" cy="9" r="5" fill="#211645"/></pattern></defs>
        <path d="M0 0H520V600H0Z" fill="${paper}"/>
        <g transform="${["","translate(520 0) scale(-1 1)","rotate(180 260 300)"][j]}">
        <path fill="${shape}" d="M0 38L520 455V600H0Z"/>
        <circle cx="388" cy="196" r="164" fill="${spot}"/>
        <circle cx="390" cy="195" r="68" fill="#211645"/>
        <path fill="url(#dot)" d="M300 326H520V600H300Z"/>
        <g transform="translate(11 377) rotate(-12)">${wave}</g></g>
        <g transform="rotate(-9 174 152)"><path d="M21 68H281V248H21Z" fill="#fffbea"/>
        <text x="29" y="151" font-family="Arial,sans-serif" font-weight="900" letter-spacing="-6" font-size="91" fill="#211645">PLAY</text><text x="32" y="222" font-family="Arial,sans-serif" font-weight="900" letter-spacing="-2" font-size="71" fill="#211645">FORM.</text></g>
        <rect x="20" y="558" width="230" height="26" fill="#211645"/><text x="28" y="577" fill="white" font-family="monospace" font-size="17">SHAPE CLUB　/　0${theme+1}—0${j+1}</text></svg>`;
      }
      select(modes,i=>{theme=i;poster()});
      q(".shuffle").onclick=()=>{j=(j+1)%3;poster()};
      q(".export").onclick=()=>download("Shape-"+(theme+1)+"-"+(j+1),q("svg").outerHTML);
    },
    H02(){
      box.innerHTML=`<div class="line inbox"><b>✧　回声信箱</b><small>MAIL　/　001</small></div>
        <div class="chrome"><svg viewBox="0 0 400 300" aria-label="银色心形">
        <defs><linearGradient id="silver" x1=".2" y1="0" x2=".72" y2="1"><stop stop-color="white"/><stop offset=".14" stop-color="#6563ac"/><stop offset=".29" stop-color="#faffff"/><stop offset=".46" stop-color="#aedbff"/><stop offset=".5" stop-color="#514594"/><stop offset=".55" stop-color="#271757"/><stop offset=".65" stop-color="#eeaeee"/><stop offset=".74" stop-color="#fffcff"/><stop offset=".9" stop-color="#564897"/><stop offset="1" stop-color="#fff"/></linearGradient>
        <radialGradient id="shine" cx=".34" cy=".36" r=".59"><stop stop-color="white" stop-opacity=".85"/><stop offset=".55" stop-color="#b486ed" stop-opacity="0"/><stop offset=".83" stop-color="#40267c" stop-opacity=".45"/><stop offset="1" stop-color="white" stop-opacity=".95"/></radialGradient>
        <path id="love" d="M195 268C164 262 18 173 57 77C80 20 150 14 200 83C241 12 318 17 345 81C384 169 231 277 195 268Z"/></defs>
        <use href="#love" fill="url(#silver)" stroke="#fff" stroke-width="5"/><use href="#love" fill="url(#shine)"/>
        <path d="M76 103Q113 23 170 79M228 80Q290 21 323 97" fill="none" stroke="white" stroke-width="10" stroke-linecap="round"/>
        <path fill="#fff" d="M63 104Q58 151 15 157Q58 162 63 210Q69 162 108 157Q69 151 63 104M313 0Q310 50 269 56Q308 58 313 107Q321 57 356 55Q320 48 313 0M304 185Q300 215 272 218Q300 221 304 250Q308 222 335 218Q308 214 304 185"/></svg>
        <h2>With Love!</h2><p hidden></p></div>
        <div class="write"><input maxlength="32" aria-label="祝福内容" value="好久不见，最近好吗？"><button>翻到背面　↗</button></div>`;
      const input=q("input"),msg=q("p"),btn=q("button");
      btn.onclick=()=>{
        const back=box.classList.toggle("flipped");
        input.hidden=back;q("h2").hidden=back;msg.hidden=!back;
        msg.textContent=input.value.trim()||"给今天的你，一点好运。";
        btn.textContent=back?"← 返回编辑":"翻到背面　↗";
      };
    },
    H03(){
      const palette=["#f2eada","#c43636","#298473","#312817"];
      const colors=["米白","樱桃红","松绿","黑茶"];
      const original=["000020000","000022200","000232220","002003000","011003110","111101111","101101011","111101111","011000110"].join("").split("").map(Number);
      let pixels=original.slice(),ink=1;
      const history=[];
      box.innerHTML=`<div class="weave" role="group" aria-label="方格织样"></div><div class="threads"><div><b>格子铺　/　09</b><h2>樱桃<br>针织样</h2></div>
        <div>${group(colors.map((c,i)=>`<i style="background:${palette[i]}"></i>${c}`))}
        <div class="line"><button class="undo">撤销</button><button class="clear">还原</button></div>
        <button class="export">保存图样　↓</button></div></div>`;
      const weave=q(".weave");
      weave.innerHTML=pixels.map((_,i)=>`<button tabindex="${i===0?0:-1}"></button>`).join("");
      const cells=all(".weave button");
      function paint(){
        cells.forEach((b,i)=>{
          b.style.color=palette[pixels[i]];
          b.setAttribute("aria-label",Math.floor(i/9)+1+"行"+(i%9+1)+"列 "+colors[pixels[i]]);
        });
        q(".undo").disabled=!history.length;
      }
      function save(){history.push(pixels.slice());if(history.length>100)history.shift()}
      cells.forEach((b,i)=>{
        b.onfocus=()=>cells.forEach(cell=>cell.tabIndex=cell===b?0:-1);
        b.onclick=()=>{if(pixels[i]!==ink){save();pixels[i]=ink;paint()}};
        b.onkeydown=e=>{
          const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key];
          if(!step)return;e.preventDefault();cells[i+step]?.focus();
        };
      });
      select(colors,i=>ink=i,1);paint();
      q(".undo").onclick=()=>{if(history.length){pixels=history.pop();paint()}};
      q(".clear").onclick=()=>{save();pixels=original.slice();paint()};
      q(".export").onclick=()=>download("Cherry-9x9",`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="540" height="540"><rect width="90" height="90" fill="#e1d8c7"/>${pixels.map((c,i)=>`<path stroke="${palette[c]}" stroke-linecap="round" stroke-width="3.8" d="M${i%9*10+2} ${Math.floor(i/9)*10+2}l6 6m-6 0 6-6"/>`).join("")}</svg>`);
    }
  };
  box.classList.add("second");
  samples[s.id]();
  const photo=q("img");
  if(photo){
    const error=()=>{
      box.classList.add("lost");
      if(q(".zoom"))q(".zoom").hidden=true;
    };
    photo.addEventListener("error",error);
    if(photo.complete&&!photo.naturalWidth)error();
  }
}
