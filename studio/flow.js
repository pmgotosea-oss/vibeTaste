"use strict";
taste("交互","map","展开地图面板，别挡住终点","手机移动端 地图 拖拽 手势 底部面板 抽屉 导航","拖动把手或点半开、展开，检查终点是否可见。","e1e7e3 243932 c05c3a fefefb",[
 "跟随可视区|底部抽屉支持三个停靠点，按剩余地图可见高度重设焦点，提供等效按钮。|目标始终可见，重设中心时要避免眩晕。",
 "固定地图|固定地图中心，只让抽屉改变高度。|有助于维持地理参照，面板升起后可能遮住目标。"],{i:1},
({s,m,k,a,b,p,rect,path,circle,mid,t,pick,repeat})=>{
 pick("收起/半开/展开");
 const h=[49,126,206][s.i],y=m?156:(300-h)*.52;
 const map=repeat(11,i=>path("M"+(i*64-150)+" 0l120 300","white",9))+repeat(6,i=>path("M0 "+(i*66)+"l480-105","white",11))+
 path("M22 231L116 190 95 "+(y+32)+" 295 "+y,"#367766",6)+circle(295,y,16,a)+circle(295,y,6,b)+rect(309,y-23,112,36,k,12)+mid(365,y+2,"北岸美术馆",18,b);
 return {html:`<svg viewBox="0 0 480 300" width="480" height="300">${map}</svg><div class="vt-sheet" style="height:${h/3}%"><div data-grip><i></i></div>${s.i?"<strong>北岸美术馆　·　步行 12 分钟</strong>":""}${s.i===2?"<p>沿河路向北　→　穿过石桥</p>":""}</div>`,note:s.i===0?"上拉把手或点「半开」。":"上下拖动把手，或用按钮切换高度。"};
});
taste("交互","stream","读到一半，AI 还在写","流式回答 AI 跟随 滚动 回到最新 对话 聊天","开始生成后上翻回看，再回到最新一段。","20272c f5f4ee b9d9c5 313b41",[
 "上翻即停|靠近底部时跟随，一旦用户上翻即保留阅读位置。提供回到最新按钮，回答继续生成。|适合长回答，需明确提示还有新内容。",
 "始终跟随|在每次追加内容后滚动到末尾。|适合无人操作的演示，上翻回看会被打断。"],{n:6,hold:false,running:false},
({s,m,btn,repeat})=>{
 const lines=["从东门往前，先经过一座钟楼。","清晨的河堤很适合散步。","穿过桥，沿着梧桐树向左转。","书店在红砖墙的尽头。","午后去找一间老咖啡店。","窗边可以看到返航的渡船。","如果下雨，改走有顶的连廊。","桥西有一家修理照相机的小店。","傍晚在北岸看落日。","末班渡轮在六点半离港。","可以沿江边步道返回东门。","今天的路线到这里结束。"];
 btn(s.running?"暂停生成":s.n===12?"重新生成":"继续生成",()=>{if(s.n===12){s.n=6;s.hold=false}s.running=!s.running});
 btn("回到最新 ↓",()=>s.hold=false);
 return {html:`<div class="vt-chat"><b>✳　河边一日　/　模拟回答</b><div data-log role="region" aria-label="可滚动回答" tabindex="0">${repeat(s.n,i=>`<p>${i+1}　${lines[i]}</p>`)}</div></div>`,note:(s.running?"正在生成":s.n===12?"已完成":"已暂停")+" · "+s.n+" / 12"+(!m&&s.hold?" · 停留在阅读位置":""),tick:s.running?()=>{s.n++;if(s.n>=12)s.running=false}:null,delay:1200};
});
taste("交互","ticket","从领票页到我的票夹","读书会 H01 多页 一致性 取消 确认 空状态 昵称 领票","输入昵称领票，换场后再进票夹，取消并重新领票。","ffd2e3 221923 fff041 2748c5",[
 "延续规则|领票与票夹共用粗标题、黑色边框和粉黄几何，复用票面组件。换场保留昵称，取消前确认。|适合作为跨页基准，空状态也要保留重领入口。",
 "换页换样|保留领票状态和返回路径，单独对比票夹采用另一套配色和标题时的辨识度。|用于排查新增页面时的风格漂移。"],{i:0,text:"小林",page:0,ticket:null},
({s,m,p,k,a,b,rect,circle,t,edit,pick,btn})=>{
 const names=["周六 10:00","周日 15:00"],drift=m&&s.page;
 if(!s.page){
   edit("昵称",10);pick("周六上午/周日下午");
   btn(s.ticket?"确认换场":"领取入场票",()=>{if(!s.text.trim()){s.error=true;return}s.ticket={name:s.text.trim(),slot:s.i};s.page=1;s.error=false});
   btn("我的票夹",()=>s.page=1);
 }else if(s.page===1){
   btn(s.ticket?"返回换场":"重新领票",()=>{if(s.ticket){s.text=s.ticket.name;s.i=s.ticket.slot}s.page=0});
   if(s.ticket)btn("取消领票",()=>s.page=2);
 }else{
   btn("保留票",()=>s.page=1);btn("确认取消",()=>{s.ticket=null;s.page=1});
 }
 const ink=drift?"#fff":k;
 const line=s.page?(s.ticket?s.ticket.name+"　"+names[s.ticket.slot]:"票夹是空的"):s.text+"　"+names[s.i];
 return rect(0,0,480,300,drift?b:p)+circle(410,39,75,drift?"#6687dc":a)+t(29,53,"BOOK CLUB　/　07",21,ink)+t(25,146,["周末读书会","我的票夹","确认取消？"][s.page],drift?38:62,ink)+rect(26,182,428,77,k,drift?24:0)+rect(30,186,420,69,drift?"#ffffff":a,drift?20:0)+t(46,231,s.error&&!s.page&&!s.text.trim()?"请先填昵称":line,20);
});
taste("交互","A01","选中和收藏，怎样一眼分清","选片 收藏 场刊 选中 状态 印章","先保存第一部，再切到第二部并找回已存项。","f0e4d0 19232b c32c20 dcc4a9",[
 "圈选与印章|当前项用手绘圈，已保存项另加文字章，切换当前项不清除收藏。|适合可反复挑选的清单。",
 "共用底色|用同一底色标识当前与已保存项，保留独立数据。|用于观察状态混淆，生产页应补文字区分。"],{i:0,keep:[false,false,false]},
({s,m,t,rect,a,k,b,path,repeat,pick,btn,hit})=>{
 pick("第一场/第二场/第三场");btn(s.keep[s.i]?"取消保存":"保存当前",()=>s.keep[s.i]=!s.keep[s.i]);
 return t(24,40,"周六场刊　/　09",22)+repeat(3,i=>{
 const y=94+i*79;hit(20,y-40,426,62,'选择第 '+(i+1)+' 场',()=>s.i=i);
 return (m&&(s.keep[i]||i===s.i)?rect(15,y-41,448,64,b):"")+t(33,y,["16:30","18:00","19:30"][i],24)+t(141,y,["薄暮","山中来信","夜行巴士"][i],30)+(!m&&i===s.i?`<ellipse cx="210" cy="${y-10}" rx="91" ry="30" transform="rotate(-6 210 ${y-10})" fill="none" stroke="${a}" stroke-width="4"/>`:"")+(!m&&s.keep[i]?rect(344,y-35,105,45,a)+t(362,y-4,"已保存",22,"white"):"")+path("M25 "+(y+28)+"h430",k,1);
 });
});
taste("交互","D01","摘要失败后从哪里继续","AI 生成 失败 等待 重试 原文 恢复","模拟一次失败，再重试并查看原文。","202334 f7f4fa cbc1fa 363a52",[
 "原地恢复|保留原文与选段，在同一位置展示等待、失败和重试。重试只请求失败任务。|适合编辑器，状态不能替换用户输入。",
 "单独结果页|结果与原文分屏，失败后提供明确返回路径，保留编辑内容。|适合阅读长摘要，需多一步查看上下文。"],{text:"河边散步，午后看展。",phase:0},
({s,m,t,rect,circle,p,a,k,b,btn,edit})=>{
 if(!s.phase){edit("原文",16);btn("模拟失败",()=>s.phase=1);btn("生成摘要",()=>s.phase=5)}
 if(s.phase===2)btn("重试",()=>s.phase=3);
 if(s.phase)btn("返回原文",()=>s.phase=0);
 const message=["待生成","请求中…","连接失败，请重试","正在重试…","摘要 · "+s.text.slice(0,9),"生成中…"][s.phase];
 return {html:`<svg viewBox="0 0 480 300">${circle(394,68,83,b)+circle(394,68,56,p)+t(30,54,"✳　文摘",26,a)+(!m||!s.phase?t(30,124,s.text,22):"")+rect(24,176,432,83,b,14)+t(46,227,message,23,k)}</svg>`,tick:[1,3,5].includes(s.phase)?()=>s.phase=s.phase===1?2:4:null,delay:930,note:"本地截句演示，不会发送输入内容。"};
});
taste("交互","F02","起点终点一键互换","地铁 路线 地图 旅行 导航 反向","交换两站，核对端点、方向和摘要。","f4eede 133738 009467 e65a31",[
 "端点加文字|互换后同步更新线路方向和站名，起点实心，终点空心，摘要同源刷新。|适合通勤，颜色之外有形状提示。",
 "箭头主导|端点保持同形，在连线上增加方向箭头并更新摘要。|短线很清楚，复杂换乘要重复标注方向。"],{i:0},
({s,m,circle,path,t,mid,k,a,p,b,btn,hit,repeat,line})=>{
 hit(23,64,431,218,"交换两站",()=>s.i=1-s.i);btn("⇄ 互换起终点",()=>s.i=1-s.i);
 return t(28,48,"环岛线　/　02",22)+path("M60 184H197L288 95H419",a,11)+repeat(4,i=>circle([115,167,331,375][i],i<2?184:95,3.4,p))+circle(60,184,18,k)+circle(419,95,18,k)+circle(s.i?60:419,s.i?184:95,15,p)+(m?circle(s.i?419:60,s.i?95:184,15,p):"")+circle(244,139,18,k)+mid(244,146,s.i?'↙':'↗',21,p)+t(29,143,"北港",23)+t(386,156,"白沙湾",22)+t(26,266,s.i?"白沙湾　→　北港":"北港　→　白沙湾",30);
});
taste("交互","I03","试戴之后还原原貌","商品定制 试戴 预览 还原 撤销","试戴眼镜或王冠，放弃修改后核对已保存款式。","c9beec 332356 f6994c fff1d2",[
 "预览再确认|将预览和已保存配置分开，确认后才写入，返回可放弃预览。|复杂定制更安心，需要额外一步。",
 "即选即用|选择立即应用，提供还原原貌入口，明确当前款式。|低成本试色更快，重要更改需增加确认。"],{i:1,saved:0},
({s,m,tile,rect,t,path,k,a,b,p,circle,btn,hit})=>{
 hit(0,0,300,300,'试下一款',()=>{s.i=(s.i+1)%3;if(m)s.saved=s.i});
 const v=["原貌","眼镜","王冠"];
 v.forEach((x,i)=>btn(x,()=>{s.i=i;if(m)s.saved=i},i===s.i));
 if(!m){btn("确认",()=>s.saved=s.i);btn("放弃预览",()=>s.i=s.saved)}
 return tile(7,0,0,300,300)+rect(300,0,180,300,p)+t(320,92,m?"当前":"预览",21)+t(320,141,v[s.i],41)+t(320,227,"已用 · "+v[m?s.i:s.saved],20)+(s.i===1?`<g stroke="${k}" stroke-width="6" fill="none"><circle cx="119" cy="120" r="27"/><circle cx="181" cy="120" r="27"/><path d="M145 120h10"/></g>`:s.i===2?path("M101 73L86 20 126 44 149 5 175 44 216 20 202 73Z",k,4,a):"");
});
taste("交互","K01","满场后的下一步","报名 领票 满员 满场 反馈 重选","试选满场日期，换一场出票，再退回重选。","243b59 f6eddb e29357 435972",[
 "说明并推荐|允许查看满场原因，同时禁用出票并推荐下一可选场次。|让人明白为什么不能选，仍有下一步。",
 "提前禁用|列表中写明满场并禁用该项。出票后锁定日期，保留退回重选。|适合短列表，缺少额外信息。"],{i:0,ticket:false},
({s,m,rect,t,circle,p,k,a,b,btn,hit})=>{
 ["14 日","15 日满场","16 日"].forEach((label,i)=>btn(label,()=>s.i=i,s.i===i,s.ticket||!!m&&i===1));
 if(!s.ticket)hit(20,35,420,145,'切换日期',()=>s.i=m?(s.i===2?0:2):(s.i+1)%3);
 if(s.i===1)btn("换到 16 日",()=>s.i=2);
 btn(s.ticket?"退回重选":"出票",()=>s.ticket=!s.ticket,undefined,s.i===1);
 return circle(365,111,108,a)+t(26,51,"WETLAND　/　09",22)+t(22,169,(14+s.i)+" 日",105)+rect(22,206,435,72,k)+t(42,253,s.ticket?"已出票　№ 07":s.i===1?"满场　·　16 日仍有位置":"可预约　/　"+(s.i?"06:00":"18:30"),25,p);
});
taste("交互","P01","到底在改哪一栋","编辑 选中 高亮 楼体 等距 画布","切换楼体，增减层数，预测总层数。","e2eddf 213638 fc5b29 8eb8a8",[
 "跟随对象|选中时给目标屋顶加色并显示楼号，更新只作用于当前对象。|适合多对象编辑，颜色之外要有编号。",
 "只标控制栏|仅在外部选择器标记当前项，图中对象保持原样。|能看到真实材质，容易改错邻近对象。"],{i:1,heights:[3,5,2]},
({s,m,repeat,path,k,b,a,t,mid,pick,btn,hit,line})=>{
 pick("A 座/B 座/C 座");btn("加一层",()=>s.heights[s.i]++,undefined,s.heights[s.i]>=6);btn("减一层",()=>s.heights[s.i]--,undefined,s.heights[s.i]<=1);
 return t(24,39,"总层数　"+s.heights.reduce((x,y)=>x+y),21)+repeat(3,i=>{
 const x=90+i*150,h=s.heights[i]*24,y=227-h;hit(x-57,y-25,114,h+62,'选择 '+'ABC'[i]+' 座',()=>s.i=i);
 return path("M"+(x-57)+" "+y+"v"+h+"l57 25 57-25v-"+h+"Z",k,2,b)+path("M"+x+" "+(y+25)+"v"+h,k,2)+path("M"+x+" "+(y-25)+"l57 25-57 25-57-25Z",k,2,!m&&i===s.i?a:"#fff")+repeat(s.heights[i]-1,j=>line(x-57,y+24*(j+1),x,y+24*(j+1)+25,k+"52",.8)+line(x+57,y+24*(j+1),x,y+24*(j+1)+25,k+"52",.8))+mid(x,284,"ABC"[i]+" · "+s.heights[i],21);
 });
});
