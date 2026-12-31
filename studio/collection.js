"use strict";
function showCollection(box,s){
 box.classList.add("collection");
 const q=sel=>box.querySelector(sel),all=sel=>[...box.querySelectorAll(sel)];
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
 const pad=n=>String(n).padStart(2,"0");
 const set=html=>box.innerHTML=html;
 const out=t=>q("output").textContent=t;
 const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
 const photo=(i,label)=>`<div class="plate" style="--x:${i%3};--y:${Math.floor(i/3)}" role="img" aria-label="${label}"><img alt="" src="assets/atlas.webp"></div>`;
 const keys=(a,c="pick")=>`<div class="${c}">${a.split("|").map(x=>`<button>${x}</button>`).join("")}</div>`;
 const range=(name,min,max,value,step=1)=>`<input aria-label="${name}" type="range" min="${min}" max="${max}" value="${value}" step="${step}">`;
 function choose(fn,start=0,sel=".pick button"){
   const buttons=all(sel);
   const select=i=>{buttons.forEach((b,j)=>b.setAttribute("aria-pressed",i===j));fn(i)};
   buttons.forEach((b,i)=>b.onclick=()=>select(i));
   select(start);return select;
 }
 function slide(fn,sel="input"){
   const el=q(sel);el.oninput=()=>fn(+el.value);el.oninput();
 }
 const list={
 I01(){
   set(`${photo(0,"逆光花瓣中的香水瓶")}<div class="vial"><small>M A I S O N　/　绯</small><div><h2>Rouge</h2><em>Extrait de Parfum</em></div>
   <div>${keys("前调|中调|尾调")}<output></output></div></div>`);
   choose(i=>out(["00:05　血橙 · 粉红胡椒","00:30　玫瑰 · 红罂粟","04:00　琥珀 · 雪松"][i]));
 },
 I02(){
   set(`${photo(4,"双球开心果冰淇淋")}<div class="gel"><strong>Palla!</strong><b>手作冰淇淋　/　双球</b><small>PISTACCHIO　•　基础价 ¥24</small>${keys("脆粒　+2|巧克力　+3")}</div><output></output>`);
   const buttons=all("button");
   const update=()=>out("¥"+buttons.reduce((v,b,i)=>v+(b.getAttribute("aria-pressed")==="true"?i+2:0),24));
   buttons.forEach(b=>{b.setAttribute("aria-pressed","false");b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");update()}});
   update();
 },
 I03(){
   set(`<div class="toy">${photo(7,"一只淡紫色毛绒怪兽")}${svg(400,400,`<g class="spec" stroke="#30163c" stroke-width="9" fill="none"><circle cx="162" cy="158" r="38"/><circle cx="240" cy="158" r="38"/><path d="M124 153l-43 -15m197 15 43 -15"/></g>
   <path class="crown" d="M133 81l-18 -63 54 34 29 -47 32 47 54 -34 -16 63Z" stroke="#522456" stroke-width="6" fill="#ffda44"/>`)}</div>
   <div class="soft"><h2>mofu<span>✳</span></h2><b>困困社　/　造型间</b>${keys("原毛|眼镜|王冠")}<output></output></div>`);
   choose(i=>{q(".spec").style.display=i===1?"":"none";q(".crown").style.display=i===2?"":"none";out(["01　再睡五分钟","02　今天读两页","03　困意大王"][i])},1);
 },
 J01(){
   set(`<div class="negative"><div><b>LIN<br>CHUAN.</b><p>林川　摄影集</p></div>${keys("01　全幅|02　浪花|03　灯塔")}<small>35 MM　/　400</small></div>
    <div class="film">${photo(1,"黑白海浪拍打灯塔")}<output></output></div>`);
   choose(i=>{const el=q(".plate");el.style.transformOrigin=["center","25% 68%","77% 32%"][i];el.style.transform="scale("+[1,2.3,2.6][i]+")";out("▶　0"+(i+1)+"　/　海上来信　"+["远景","浪尖","灯塔"][i])});
 },
 J02(){
   set(`<div class="tty"><div class="flex"><b>■　JIANG / OS　1.0</b><span>TTY 01</span></div><strong>Jiang<span>_</span></strong><output></output>
     <form><label>~/江屿 $ <input aria-label="终端指令" maxlength="18" autocomplete="off" placeholder="help"></label><button>回车 ↵</button></form>${keys("about|work|help")}</div>`);
   function run(t){const commands=new Map([["about","江屿　/　独立开发者。做安静的小工具。"],["work","01　书隙 · 离线书签　　02　页边 · 批注器"],["help","about　看简介　/　work　看项目"]]);out("> "+(commands.get(t.trim().toLowerCase())||"未收录的命令，输入 help 查看选项。"));q("input").value=""}
   all("button").slice(1).forEach(b=>b.onclick=()=>run(b.textContent));
   q("form").onsubmit=e=>{e.preventDefault();run(q("input").value)};run("about");
 },
 J03(){
   set(`<div class="op"></div><div class="marks"><b>WÀN　/　图形工作室</b><h2>万向<sup>®</sup></h2><output></output>${keys("旋转|波纹|偏移")}</div>`);
   choose(i=>{
     const shapes=[()=>repeat(28,k=>`<ellipse rx="114" ry="22" transform="rotate(${k*6.43})"/>`),
       ()=>repeat(22,k=>`<circle cx="${Math.sin(k/5)*14}" r="${6+4.7*k}"/>`),
       ()=>repeat(17,k=>`<rect x="-75" y="-75" width="150" height="150" rx="24" transform="rotate(${k*5}) translate(${k*1.2})"/>`)];
     q(".op").innerHTML=svg(250,250,`<g transform="translate(125 125)" fill="none" stroke="${s.colors[i===0?2:i===1?1:3]}" stroke-width="3">${shapes[i]()}</g>`);
     out(["2025 — Orbit　轨道","2024 — Echo　涟漪","2023 — Shift　移轴"][i]);
   });
 },
 K01(){
   set(`${photo(3,"白鹭掠过落日")}<div class="heron"><small>WETLAND　FILM FEST.</small><h2>鹭过</h2><b>湿地影展　/　九月</b>${keys("14 日　黄昏|15 日　满场|16 日　清晨")}<output></output><button class="issue"></button></div>`);
   let slot=0,issued=false;
   function draw(){
     all(".pick button").forEach(b=>b.disabled=issued);
     out((issued?"票根 № 07　":"")+["18:30　西岸","已满　请重选","06:00　北堤"][slot]);
     q(".issue").disabled=slot===1;
     q(".issue").textContent=issued?"退回重选":slot===1?"满场":"生成票根　↗";
   }
   choose(i=>{slot=i;draw()});q(".issue").onclick=()=>{issued=!issued;draw()};
 },
 K02(){
   set(`${photo(5,"橙红跑道上的短跑选手")}<h2>RUSH<span>↗</span></h2><b>破风夜跑　/　配速实验</b><div class="pace"><div>${keys("5 km|10 km")}<output></output></div><label><span></span>${range("每公里秒数",180,540,315,5)}</label></div>`);
   let km=5;function draw(){const x=+q("input").value,t=km*x;out(pad(Math.floor(t/60))+":"+pad(t%60));q("label span").textContent=`配速　${Math.floor(x/60)}′${pad(x%60)}″ / km`}
   choose(i=>{km=i?10:5;draw()});slide(draw);
 },
 K03(){
   set(`<div class="sleeve"><div class="lp"><output></output></div></div><div class="jazz"><b>JAZZ WEEKENDER　✳　切分</b><h2>Off<br><i>Beat.</i></h2>${keys("17:00　橘色三重奏|19:30　蓝线四人组|21:00　午夜大乐团")}</div>`);
   choose(i=>out("SIDE "+"ABC"[i]+"\n"+["17:00","19:30","21:00"][i]+"\n"+["露台","花园","主舞台"][i]));
 },
 L01(){
   set(`<div class="riad"><small>沙 庭　/　MARRAKECH</small><h2>Casa<br><i>Sola</i></h2>${keys("庭院房|露台房")}<div class="flex"><button aria-label="减少晚数">−</button><span></span><button aria-label="增加晚数">+</button></div><output></output></div>${photo(2,"庭院水池与陶土拱门")}`);
   let nights=2,rate;
   const [minus,plus]=all(".flex button");
   function draw(){minus.disabled=nights===1;plus.disabled=nights===7;q(".flex span").textContent=nights+" 晚";out("¥"+rate+" / 晚　共 ¥"+nights*rate)}
   minus.onclick=()=>{nights--;draw()};plus.onclick=()=>{nights++;draw()};choose(i=>{rate=i?980:780;draw()});
 },
 L02(){
   const points=[[83,232],[217,116],[350,61]];
   const ridges=[[108,205,27],[341,66,28],[362,290,19],[-32,-44,29]].map(([x,y,n],k)=>repeat(n,i=>{
     const d=repeat(90,j=>{const t=j*Math.PI/45,r=(i+1)*5.55*(1+.09*Math.cos(t*4+k)+.045*Math.sin(t*7+i*.08)+.02*Math.cos(t*13));return (j?"L":"M")+(x+Math.cos(t)*r).toFixed(1)+" "+(y+Math.sin(t)*r*.76).toFixed(1)});
     return `<path d="${d}Z" stroke-width="${i%5?.6:1.4}"/>`;
   })).join("");
   set(`<div class="relief">${svg(440,300,`<g fill="none" opacity=".75" stroke="#86b890">${ridges}</g><path d="M83 232L110 195 101 172 141 158 165 171 217 116 276 132 298 94 346 92 350 61" fill="none" stroke="#ffb52b" stroke-width="4"/>${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="white" stroke="#103e32" stroke-width="3"/>`).join("")}<circle class="pin" r="13" fill="none" stroke="#ffb52b" stroke-width="3"/><path d="M29 60l7 -26 7 26 -7 -6Z" fill="#eee"/><text x="32" y="29" fill="white" font-size="11">N</text>`)}</div>
   <div class="hike"><small>FIELD NOTES / 04</small><h2>灰脊</h2><output></output>${keys("01 营地|02 山口|03 高地")}</div>`);
   choose(i=>{q(".pin").setAttribute("cx",points[i][0]);q(".pin").setAttribute("cy",points[i][1]);out(["1.2 km\n爬升 65 m","4.6 km\n爬升 320 m","7.8 km\n爬升 580 m"][i])},1);
 },
 L03(){
   set(`<div class="mail"><div class="flex"><b>✈　VIA AIR MAIL　/　越洋</b><em>WINTER</em></div>
   <div class="clocks"><div>北京时间<strong></strong></div><div class="seal"></div><div><span></span><output></output></div></div>
   ${range("北京时间",0,23,9)}${keys("东京|伦敦|纽约")}</div>`);
   let city;function draw(){const h=+q("input").value,t=h+[1,-8,-13][city];q("strong").textContent=pad(h)+":00";q(".seal").textContent=t<0?"前一天":t>23?"次日":"同日";q(".clocks span").textContent=["东京 UTC+9","伦敦 UTC+0","纽约 UTC−5"][city];out(pad((t+24)%24)+":00")}
   choose(i=>{city=i;draw()},2);slide(draw);
 },
 M01(){
   set(`<div class="whale">${photo(6,"座头鲸铜版画")}${svg(400,400,`<path d="M326 102L370 48M212 230L230 343M62 243L34 182" fill="none" stroke="#80381e" stroke-width="1.2"/>${[[326,102],[212,230],[62,243]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="13" fill="#faf1d8" stroke="#80381e"/><text y="5" fill="#80381e" font-size="15" text-anchor="middle">${"ⅠⅡⅢ"[i]}</text></g>`).join("")}`)}</div>
   <div class="cetacea"><small>蓝 色 志　／　PL. 06</small><h2>座头鲸</h2><i>Megaptera <br>novaeangliae</i>${keys("头部|胸鳍|尾鳍")}<output></output></div>`);
   choose(i=>out(["Ⅰ　头部有一列列突起，分布在吻部和下颌。","Ⅱ　修长的胸鳍可帮助它在水中转向。","Ⅲ　尾鳍腹面的花纹常被用来辨认个体。"][i]));
 },
 M02(){
   set(`<div class="koi">${photo(8,"红锦鲤与浪纹")}<div class="proof">${photo(8,"印刷模拟")}</div><div class="edge"></div></div>
   <div class="scroll"><small>木版套色　/　見本</small><h2>游鳞</h2><output></output>${keys("墨线|青版")}${range("成品占比",0,100,82)}</div>`);
   let layer;
   function draw(){
     const x=q("input").value;
     q(".proof").style.clipPath="inset(0 0 0 "+x+"%)";
     q(".edge").style.left=x+"%";
     q(".proof").style.filter=layer?"grayscale(1) sepia(1) hue-rotate(138deg) saturate(1.5)":"grayscale(1) contrast(1.6)";
     out("成品 "+x+"%　/　"+(layer?"青":"墨"));
   }
   choose(i=>{layer=i;draw()},1);slide(draw);
 },
 M03(){
   set(`<div class="mix"><div></div><div></div><div></div></div>
    <div class="bau"><small>FARBE　/　03</small><h2>Colour <br>Lab.</h2><b>叠色实验</b><label>蓝圆位置${range("蓝圆位置",0,100,68)}</label><label>透明度${range("透明度",0,100,12)}</label><output></output></div>`);
   const blue=q(".mix div:last-child");
   function draw(){const [x,t]=all("input").map(el=>+el.value);blue.style.left=x*.42+"%";blue.style.opacity=1-t/100;out("X "+x+"　/　透明 "+t+"%")}
   all("input").forEach(el=>el.oninput=draw);draw();
 },
 N01(){
   set(`<div class="split"><small>LOCAL LEDGER　/　01</small><h2>小聚<br>AA<span>.</span></h2><b>账 单 分 摊</b></div><div class="bill"><b>✳　SPLIT RECEIPT</b><label>金额 ¥<input aria-label="总金额" inputmode="decimal" value="128.00" maxlength="9"></label><div class="flex">人数<button aria-label="少一人">−</button><strong></strong><button aria-label="多一人">+</button></div><output></output><i></i></div>`);
   let n=3;
   const [a,b]=all("button");
   function draw(){const val=q("input").value.trim();a.disabled=n===2;b.disabled=n===20;q("strong").textContent=n;
     if(!/^\d{1,6}(\.\d{1,2})?$/.test(val)||Number(val)<=0)return out("请输入正数，最多两位小数");
     const cents=Math.round(+val*100),each=Math.floor(cents/n),r=cents%n;
     const line=(m,v)=>m+" 人 × ¥"+(v/100).toFixed(2);
     out((r?line(r,each+1)+"\n":"")+line(n-r,each));
   }
   a.onclick=()=>{n--;draw()};b.onclick=()=>{n++;draw()};q("input").oninput=draw;draw();
 },
 N02(){
   set(`<div class="lens">${svg(400,400,`<defs><radialGradient id="glass"><stop stop-color="#1a2340"/><stop offset=".44" stop-color="#030515"/><stop offset=".78" stop-color="#191834"/><stop offset=".98" stop-color="#624675"/></radialGradient><linearGradient id="blade" x2="1" y2=".6"><stop stop-color="#111"/><stop offset="1" stop-color="#585858"/></linearGradient><path id="letters" d="M50 200a150 150 0 0 1 300 0"/></defs>
     <circle cx="200" cy="200" r="181" fill="#1d1d1d" stroke="#050505" stroke-width="12"/>
     ${repeat(100,i=>`<path d="M200 19v${i%5?4:9}" transform="rotate(${i*3.6} 200 200)" stroke="#888"/>`)}
     <text fill="#fff" font-size="14" letter-spacing="3.4"><textPath href="#letters" startOffset="50%" text-anchor="middle">NOCTIS　 1 : 1.4　 /　 50 mm</textPath></text>
     <circle cx="200" cy="200" r="136" stroke="#070707" stroke-width="7" fill="url(#glass)"/>
     <g class="iris" transform="translate(200 200)"></g>
     <ellipse cx="148" cy="128" rx="55" ry="16" transform="rotate(-34 148 128)" fill="#9bb7ff" opacity=".25"/>
     <circle cx="248" cy="234" r="9" fill="#67ffcb" opacity=".35"/>
     <path d="M192 361l8 -15 8 15z" fill="#ff8527"/>`)}</div><div class="fstop"><small>暗 箱　/　APERTURE</small><h2></h2><output></output>${range("光圈档位",0,7,3)}<div class="flex"><span>ƒ1.4</span><span>ƒ16</span></div></div>`);
   slide(i=>{
     const f=[1.4,2,2.8,4,5.6,8,11,16][i],r=110*1.4/f;
     q(".iris").innerHTML=repeat(9,k=>`<path d="M0 -${r} L${r*.643} -${r*.766} L132.5 -11.6 A133 133 0 0 0 94.05 -94.05 L 0 -${r}" transform="rotate(${40*k})" fill="url(#blade)" stroke="#0e0e0e" stroke-width=".9"/>`);
     q("h2").textContent="ƒ"+f;out("相对进光量　"+(100*(1.4/f)**2).toFixed(1)+"%");
   });
 },
 N03(){
   set(`<div class="diary"><small>日 隙　/　STUDIO</small><h2></h2><b>2027 · FEBRUARY</b><output></output>${keys("上午|下午")}</div>
   <div class="month"><div class="flex"><b>二月档期</b><small>周一至周日</small></div><div class="dates">${[..."一二三四五六日"].map(d=>`<span>${d}</span>`).join("")}${repeat(28,i=>`<button ${[1,2,8,12,14,18,25].includes(i)?"disabled":""}>${i+1}</button>`)}</div></div>`);
   choose(i=>{q("h2").textContent=pad(i+1);out("请选时段");all(".pick button").forEach(b=>b.setAttribute("aria-pressed",false))},15,".dates button");
   all(".pick button").forEach(b=>b.onclick=()=>{all(".pick button").forEach(el=>el.setAttribute("aria-pressed",el===b));out(q("h2").textContent+" 日　"+(b.textContent==="上午"?"10:00":"15:00"))});
 },
 O01(){
   set(`<div class="rose"></div><div class="vitrail"><small>ROSETTE　/　工坊</small><h2>花窗</h2><output></output>${range("花瓣数",6,16,12)}${keys("孔雀|蔷薇")}<button class="export">下载 SVG ↓</button></div>`);
   let color;
   function draw(){
     const n=+q("input").value,[one,two,three]=color?["#ec5874","#ffb377","#9f477b"]:["#107d93","#6ce4cb","#5055bf"];
     const gold="#f6cc80";
     const html=svg(500,500,`<g transform="translate(250 250)" stroke="${gold}" stroke-width="2" fill="#131631">
      <circle r="235"/><circle r="226"/><circle r="198"/>
      ${repeat(n*4,k=>`<circle transform="rotate(${k*90/n})" cy="-216" r="5" fill="${k%2?one:two}"/>`)}
      ${repeat(n,k=>`<g transform="rotate(${360*k/n}) scale(${12/n} 1)">
      <path d="M0 -28Q-91 -158 0 -209Q91 -158 0 -28" fill="${k%2?one:three}"/>
      <path d="M0 -62Q-49 -132 0 -182Q49 -132 0 -62" fill="${two}"/>
      <path d="M0 -81L-12 -132 0 -170 12 -132Z" fill="${one}"/>
      <circle cy="-194" r="5" fill="${gold}"/></g>`)}
      ${repeat(n,k=>`<path transform="rotate(${(k+.5)*360/n}) scale(${12/n} 1)" d="M0 -10Q-43 -74 0 -113Q43 -74 0 -10" fill="${k%2?three:one}"/>`)}
      <circle r="47"/><circle r="37" fill="${one}"/>${repeat(8,k=>`<path transform="rotate(${45*k})" d="M0 0l-8 -21 8 -11 8 11Z" fill="${two}"/>`)}<circle r="10" fill="${gold}"/></g>`);
     q(".rose").innerHTML=html;out(n+" 瓣　/　"+(color?"蔷薇":"孔雀"));
     q(".export").onclick=()=>{const link=document.createElement("a");link.download="rosette-"+n+".svg";link.href="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(html);link.click()};
   }
   choose(i=>{color=i;draw()});slide(draw);
 },
 O02(){
   set(`<div class="waves">${svg(600,480,repeat(7,k=>`<text x="300" y="${65+k*67}" font-weight="1000" font-family="Arial,Microsoft YaHei,sans-serif" font-size="85" text-anchor="middle" textLength="472" lengthAdjust="spacingAndGlyphs" fill="${k===3?s.colors[2]:s.colors[1]}"></text>`))}</div>
    <div class="acid"><b>TYPE<br>WAVE<span>✳</span></b><label>字样<input type="text" maxlength="7" aria-label="字样" value="SWELL"></label><label>位移幅度${range("位移幅度",0,60,53)}</label><output></output></div>`);
   function draw(){const word=q("input").value.trim()||"SWELL",n=+q("[type=range]").value;
     all("text").forEach((el,k)=>{el.textContent=word;el.setAttribute("x",300+n*Math.sin(k*1.05))});
     out(word+" / "+n);
   }
   all("input").forEach(el=>el.oninput=draw);draw();
 },
 O03(){
   set(`<div class="stamp">${svg(330,330,`<defs><filter id="carve" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".17" numOctaves="3" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
    <g filter="url(#carve)"><rect x="15" y="15" width="300" height="300" rx="16" stroke="#a92515" stroke-width="11"/><g font-family="SimSun,serif" font-weight="bold" font-size="136" text-anchor="middle">${repeat(4,k=>`<text x="${k<2?236:94}" y="${k%2?282:139}"></text>`)}</g></g>`)}</div>
   <div class="carve"><h2>留朱</h2><small>四字闲章　/　印笺</small><label>印文<input maxlength="4" aria-label="印文" value="山水之间"></label>${keys("朱文|白文")}<output></output></div>`);
   function word(){const txt=Array.from(q("input").value.trim());all("text").forEach((el,k)=>el.textContent=txt[k]||"");out("自右而左　·　"+txt.length+" 字")}
   choose(i=>{q("rect").setAttribute("fill",s.colors[i?2:0]);all("text").forEach(el=>el.setAttribute("fill",s.colors[i?0:2]))},1);
   q("input").oninput=word;word();
 },
 P01(){
   set(`<div class="city"></div><div class="blocks"><small>ISO　/　BLOCKS</small><h2>方庭</h2>${keys("1|2|3|4|5|6|7|8|9")}<div class="flex"><button aria-label="降低一层">−</button><b></b><button aria-label="加高一层">+</button></div><output></output></div>`);
   const levels=[5,3,2,3,6,4,1,2,1];let current;
   const [less,more]=all(".flex button");
   function draw(){
     q(".city").innerHTML=svg(420,410,repeat(9,k=>{
       const x=k%3,y=Math.floor(k/3),h=levels[k]*25;
       return `<g transform="translate(${210+62*(x-y)} ${189+32*(x+y)})" stroke="#203e5b" stroke-linejoin="round" stroke-width="1.4">
       <path fill="#a8bcd8" d="M-57 0L0 29 0 ${29-h} -57 -${h}Z"/><path fill="#577898" d="M57 0L0 29 0 ${29-h} 57 -${h}Z"/>
       ${repeat(levels[k],i=>`<path transform="translate(0 ${-i*25-12})" d="M-48 -1l38 20M48 -1l-38 20" stroke="#193b5c" stroke-width="6"/>`)}
       <g transform="translate(0 -${h})"><path d="M-57 0L0 29 57 0 0 -29Z" fill="${current===k?"#ff5427":"#fbfbf9"}"/><text y="6" font-size="17" text-anchor="middle" fill="#142b40" stroke="none">${k+1}</text></g></g>`;
     }));
     const n=levels[current];q(".flex b").textContent=n+" 层";less.disabled=n===1;more.disabled=n===7;out("总层数　"+levels.reduce((a,b)=>a+b));
   }
   less.onclick=()=>{levels[current]--;draw()};more.onclick=()=>{levels[current]++;draw()};choose(i=>{current=i;draw()},4);
 },
 P02(){
   set(`<div class="stars"></div><div class="astro"><small>STELLAR ATLAS</small><h2>北 天</h2>${keys("北斗七星|仙后座|夏季大三角")}<output></output><button class="lines"></button></div>`);
   const sets=[[[83,145],[119,164],[155,177],[175,216],[241,265],[278,221],[216,174],[175,216]],[[83,221],[139,152],[187,207],[223,140],[291,189]],[[120,106],[305,190],[164,307],[120,106]]];
   let idx,visible=true;
   function draw(){
     let seed=188;const next=()=>((seed=seed*16807%2147483647)/2147483647);
     const points=sets[idx];q(".stars").innerHTML=svg(400,400,`<g fill="none" stroke="#a9b9df" stroke-width=".55">
       ${repeat(6,k=>`<circle cx="200" cy="200" r="${30*(k+1)}"/>`)}
       ${repeat(24,k=>`<path d="M200 20v180" transform="rotate(${k*15} 200 200)" opacity=".4"/>`)}
       ${repeat(180,k=>`<path d="M200 10v${k%5?4:9}" transform="rotate(${k*2} 200 200)" stroke="#ebc884"/>`)}</g>
       ${repeat(480,()=>{const t=next()*6.283,r=176*Math.sqrt(next());return `<circle cx="${200+Math.sin(t)*r}" cy="${200+Math.cos(t)*r}" r="${.3+next()**4*1.35}" fill="white"/>`})}
       ${visible?`<polyline points="${points.join(" ")}" stroke="#efca82" fill="none" stroke-width="1.6"/>`:""}
       ${points.map(([x,y])=>`<path d="M0 -12L2 -2 11 0 2 2 0 12 -2 2 -11 0 -2 -2Z" transform="translate(${x} ${y})" fill="#ffe9b1"/>`).join("")}`);
     q(".lines").textContent=visible?"隐藏连线":"显示连线";out(["七星连成斗形","五颗亮星构成 W 形","织女 · 天津四 · 牛郎"][idx]);
   }
   choose(i=>{idx=i;draw()});q(".lines").onclick=()=>{visible=!visible;draw()};
 },
 P03(){
   set(`<div class="marquee">${svg(600,150,`<g stroke="#dfa652" fill="none" stroke-width="1.3">${repeat(35,i=>`<path d="M300 187L${i*22-74} 0"/>`)}<path d="M30 150Q300 -45 570 150V200H30Z" fill="#231417" stroke-width="20" stroke="#231417"/><path d="M30 150Q300 -45 570 150" stroke-width="2"/></g>`)}<h2>金 幕</h2><small>THE GRAND　/　舞台</small></div>
   <div class="audience">${repeat(3,row=>`<div>${repeat(6,i=>`<button aria-label="${row+1}排${i+1}座" style="--lift:${(i-2.5)**2*.4}cqw" ${[0,4,7,14,15].includes(6*row+i)?"disabled":"aria-pressed=false"}>${[0,4,7,14,15].includes(6*row+i)?"×":i+1}</button>`)}</div>`)}</div>
   <div class="ticket"><small>入场券　/　ADMIT</small><p></p><output></output></div>`);
   function draw(){
     const seats=all("button[aria-pressed=true]");
     q(".ticket p").textContent=seats.map(el=>el.getAttribute("aria-label")).join(" · ")||"请选座　× 已售";
     out("¥"+seats.reduce((t,b)=>t+[180,150,120][+b.getAttribute("aria-label")[0]-1],0));
   }
   all("button:enabled").forEach(b=>b.onclick=()=>{const on=b.getAttribute("aria-pressed")==="true";b.setAttribute("aria-pressed",!on);b.textContent=on?b.getAttribute("aria-label")[2]:"✓";draw()});
   draw();
 }
 };
 list[s.id]();
 all("img").forEach(el=>{
   const missing=()=>{el.hidden=true;box.classList.add("missing")};
   if(el.complete&&!el.naturalWidth)missing();else el.onerror=missing;
 });
}
