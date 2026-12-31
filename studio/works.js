"use strict";
// Each work owns only its stage. Return a disposer for non-DOM state.
function showWork(host,s){
  const q=sel=>host.querySelector(sel);
  const art={C01:"assets/clay.webp",C02:"assets/mode.webp",C03:"assets/tea.webp"};
  const [paper,ink,accent,secondary]=s.colors;
  host.innerHTML=`<section class="piece ${s.id}" data-taste="${s.id}" style="--p:${paper};--i:${ink};--a:${accent};--b:${secondary};font-family:${s.type.replaceAll('"',"'")}"></section>`;
  const box=q(".piece");
  const tabs=(names,handler)=>{
    const buttons=[...box.querySelectorAll(".choices button")];
    function pick(i){
      buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
      handler(i,names[i]);
    }
    buttons.forEach((b,i)=>b.onclick=()=>pick(i));
    pick(0);
  };
  const choices=options=>`<div class="choices">${options.map(item=>`<button>${item}</button>`).join("")}</div>`;
  const cases={
    B01(){
      box.innerHTML=`<div class="flex"><b>行距®　TYPE OFFICE</b><span>字体设计档案　2023–25</span></div>
       <div class="sample"><strong>行距</strong><i></i></div>
       <div class="register"><b aria-live="polite"></b>${choices(["2025　交通导视","2024　书籍装帧","2023　剧目标题"])}</div>`;
      tabs(["行距","山海","回声"],(i,t)=>{
        q("strong").textContent=t;
        q("strong").style.fontFamily=["Arial,Microsoft YaHei","SimSun,serif","KaiTi,serif"][i];
        q(".register b").innerHTML=["01 / Transit<br>站台黑体","02 / Folio<br>山海明朝","03 / Echo<br>回声行楷"][i];
      });
    },
    B02(){
      const grid=["...##....##...","..#pp####pp#..","..#pppppppp#..",".#pppppppppp#.","#pp#ww#p#ww#p#","#pp#w##p#w##p#","#pp####p####p#","#pppppp#ppppp#",".#ppp#pp#ppp#.","..##pp##pp##..","....######...."];
      const cat=grid.map((r,y)=>[...r].map((c,x)=>c==="."?"":`<rect x="${x}" y="${y}" width="1" height="1" fill="${c==="#"?"#151515":c==="w"?"white":"#b497fe"}"/>`).join("")).join("");
      box.innerHTML=`<div class="flex"><b>ONO.EXE</b><span>● 独立开发中</span></div><div class="ono"><strong>Hi, I'm<br>ONO!</strong><svg viewBox="0 0 14 11" aria-label="戴眼镜的像素猫">${cat}</svg></div>
      <b>我是小野，做些自己也想用的小工具。</b>${choices(["01　小抄 ↘","02　飞贴 ↘","03　拾色 ↘"])}<p aria-live="polite"></p>`;
      tabs(["把常用命令装进一个快捷键。","贴在桌面上的临时便签，关机前提醒你。","从照片里捡起今天的五种颜色。"],(_,t)=>q("p").textContent=t);
    },
    B03(){
      const doodle=`<svg viewBox="0 0 360 300" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" aria-label="和小狗一起散步">
      <g class="sun"><path d="M90 8l9 23 23-16-5 26 28-2-22 20 20 14-28 3 6 25-24-12-17 21-6-27-27 9 12-26-27-12 30-7-5-28 22 14Z" fill="#ffcc49"/><path d="M77 51v4m19-6v5M81 68q6 6 13-1"/></g>
      <path d="M20 257q123-33 308-4M44 275q118-24 220-3M34 202l9 22 7-28m262 33 9-19 2 17 16-11"/>
      <path fill="#fff9e9" d="M114 168q-19-83 46-83 28-64 61-41 16 14-8 31 51 1 55 46 53-8 47 15-3 31-69 29l-17 51 22 9q11 14-34 13l-17-45-29 5-47 42-41-4 21-20 1-24q-51 11-50-46 24 30 59 22Z"/>
      <path fill="currentColor" d="M189 85q-47-15-40 44 6 35 30 27 19-8 10-71M294 123q33-10 20 16Z"/><path d="M249 113v5m-26 27q8 12 24 0M98 152l-16-20m3 22-19-9"/><path d="M186 158l51 15" stroke="#c03622" stroke-width="13"/></svg>`;
      box.innerHTML=`<div class="flex"><b>晴间多云 ☼</b><time></time></div>${doodle}<div class="diary" aria-live="polite"><h2></h2><p></p></div><div class="flex"><span></span><button>翻一页 ⤴</button></div>`;
      let i=0;
      function page(){
        const [date,h,p]=[["04.12","风把耳朵<br>吹起来了。","今天散步走了三条街。<br>小狗挑的路，比我的好。"],["04.13","追着夕阳<br>跑回家。","走到桥头才想起，<br>今天忘记带相机了。"],["04.14","慢一点，<br>等等我。","小狗停下来，<br>等我把鞋带系好。"]][i];
        q("time").textContent=date;
        q("h2").innerHTML=h;q("p").innerHTML=p;q("span").textContent="随手记　0"+(i+1)+" / 03";
        q("svg").style.transform=["none","scaleX(-1)","rotate(-8deg)"][i];
        q(".sun").style.transform=["none","translateY(36px)","translateX(44px)"][i];
        i=(i+1)%3;
      }
      q("button").onclick=page;page();
    },
    C01(){
      box.innerHTML=`<div class="pot"><img src="${art.C01}" alt="灰釉陶碗的侧光与粗陶圈足"></div><div class="slip"><b>窑 口　 /　Y A O</b><div><small>器　〇七　　/　　灰釉</small><h2>片口钵</h2><i>Pouring vessel</i></div><div>${choices(["器物","养护"])}<p aria-live="polite"></p></div></div>`;
      tabs(["粗陶　木灰釉<br>口径 16 cm　高 8 cm<br>约 420 ml","清水手洗，软布擦干。<br>避开明火与骤冷骤热。<br>通风处晾干后收纳。"],(_,t)=>q("p").innerHTML=t);
    },
    C02(){
      box.innerHTML=`<img src="${art.C02}" alt="风中红色大衣的侧影"><div class="modeText"><div class="flex"><b>棱　镜</b><span>ISSUE 08</span></div><h2>PRISM</h2><i>Rouge<br>au vent.</i><p>风里的红<br>秋冬时装特辑</p><button>翻开特辑　↗</button></div>`;
      q("button").onclick=()=>{
        const open=box.classList.toggle("story");
        q("i").innerHTML=open?"Behind<br>the lens.":"Rouge<br>au vent.";
        q("p").innerHTML=open?"等风吹开衣领的那一秒，<br>让红色在画面里撑起一面帆。":"风里的红<br>秋冬时装特辑";
        q("button").textContent=open?"←　返回封面":"翻开特辑　↗";
      };
    },
    C03(){
      box.innerHTML=`<div class="mountain"><img src="${art.C03}" alt="青绿山水之间的茶园"><h2>远岫</h2><span>山 场 茶</span><small>武<br>夷</small></div><div class="brew">${choices(["肉桂","水仙","奇兰"])}<p aria-live="polite"></p></div>`;
      tabs(["桂皮香　8 g　100 ℃　8 秒","兰花香　8 g　100 ℃　10 秒","清花香　7 g　98 ℃　12 秒"],(_,t)=>q("p").textContent=t);
    },
    D01(){
      const lines=Array.from({length:96},(_,i)=>`<ellipse cy="100" cx="200" rx="${150-i*.76}" ry="${38+i*.52}" transform="rotate(${i*1.47-70} 200 100)" stroke="hsl(${195+i*.63} 91% 62%)"/>`).join("");
      box.innerHTML=`<div class="flex"><b>◈　折光　/　Prism AI</b><small>本地演示</small></div><svg viewBox="0 -42 400 286" fill="none" stroke-width=".85">${lines}</svg><h2>长话，短说。</h2><p>周五由小林整理访谈，下周一团队评审新版首页。</p><button>试试摘要　↗</button>`;
      let n=0;
      q("button").onclick=()=>{
        n=(n+1)%3;
        q("h2").textContent=["长话，短说。","一句话摘要","待办清单"][n];
        q("p").textContent=["周五由小林整理访谈，下周一团队评审新版首页。","团队下周一将依据访谈评审新版首页。","周五　小林整理访谈　 / 　下周一　团队评审"][n];
        q("button").textContent=["试试摘要　↗","查看行动项　→","还原示例　↺"][n];
      };
    },
    D02(){
      const tide=h=>1.94+1.14*Math.cos((h-5)*Math.PI/6)+.27*Math.sin(h*.3);
      const points=Array.from({length:241},(_,i)=>[i*4,235-tide(i/10)*61]);
      box.innerHTML=`<div class="flex"><b>≋　沿岸　/　TIDE</b><span>北湾站　·　模拟数据</span></div><div class="flex reading"><strong></strong><time></time></div>
      <svg viewBox="0 0 960 250" fill="none" aria-label="全天模拟潮高曲线"><defs><linearGradient id="water" x2="0" y2="1"><stop stop-color="#62FBD0" stop-opacity=".48"/><stop offset="1" stop-color="#62FBD0" stop-opacity="0"/></linearGradient></defs>
      <path d="M0 250 L${points.join(" ")}V250Z" fill="url(#water)"/><polyline points="${points.join(" ")}" stroke="#62FBD0" stroke-width="4"/><line y2="250" stroke="#fbc25d" stroke-width="3"/><circle r="10" fill="#fbc25d"/></svg>
      <input type="range" min="0" max="144" value="95" aria-label="查看整天潮位"><div class="flex"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div><p>拖动时间尺　 /　每格 10 分钟　 ·　不可用于出行</p>`;
      q("input").oninput=()=>{
        const hour=Number(q("input").value)/6,x=hour*40,y=235-tide(hour)*61;
        const stamp=String(Math.floor(hour)).padStart(2,"0")+":"+String(Math.round(hour%1*60)).padStart(2,"0");
        const status=tide(hour+.01)>tide(hour)?"涨潮":"退潮";
        q("strong").innerHTML=tide(hour).toFixed(2)+"<small> m</small>";
        q("time").textContent=stamp+"　"+status;
        q("input").setAttribute("aria-valuetext",stamp+" "+tide(hour).toFixed(2)+" 米 "+status);
        q("line").setAttribute("x1",x);q("line").setAttribute("x2",x);
        q("circle").setAttribute("cx",x);q("circle").setAttribute("cy",y);
      };
      q("input").oninput();
    },
    D03(){
      box.innerHTML=`<div class="flex"><b>慢半拍　°</b>${choices(["专注","休息"])}</div><div class="clock"><small></small><strong></strong><i></i></div>
      <div class="clockButtons"><button class="go">开始</button><button class="reset">重置</button></div>`;
      let total,left,end;
      const update=()=>{
        if(end){
          left=Math.max(0,Math.ceil((end-Date.now())/1000));
          if(!left)end=0;
        }
        q(".go").textContent=end?"暂停":left===total?"开始":left?"继续":"再来一次";
        q("strong").textContent=[Math.floor(left/60),left%60].map(x=>String(x).padStart(2,"0")).join(":");
        q("i").style.transform="rotate("+360*(1-left/total)+"deg)";
      };
      const reset=()=>{end=0;left=total;update()};
      tabs(["FOCUS","REST"],(i,t)=>{total=i?300:1500;q("small").textContent=t;reset()});
      q(".reset").onclick=reset;
      q(".go").onclick=()=>{update();if(!left)left=total;end=end?0:Date.now()+left*1000;update()};
      const timer=setInterval(update,250);
      return ()=>clearInterval(timer);
    }
  };
  if(s.tags)return showCollection(box,s);
  const dispose=cases[s.id]?cases[s.id]():showSecondSeason(box,s);
  const img=q("img");
  if(img){
    const fallback=()=>{
      box.classList.add("noPhoto");
      img.hidden=true;
      if(s.id==="C01")q(".pot").insertAdjacentHTML("beforeend",'<svg viewBox="0 0 300 260" fill="none" stroke="currentColor" stroke-width="2" aria-label="片口钵尺寸"><path d="M35 81q16 89 89 105h53q71-12 88-105zm85 105v9h60v-9M35 55H265M35 50v10m230-10v10"/><text x="150" y="44" fill="currentColor" stroke="none" text-anchor="middle">16 cm</text></svg>');
    };
    if(img.complete&&!img.naturalWidth)fallback();else img.onerror=fallback;
  }
  return dispose;
}
