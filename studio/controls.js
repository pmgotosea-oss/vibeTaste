"use strict";
taste("动效","dock","图标放大，邻居要让多少","悬停 工具栏 停靠栏 鼠标 放大 反馈","从左往右慢扫图标，点选后再移到相邻图标。","e7e9ed 151a22 f4f6fc 596478",[
 "邻近联动|以指针到图标中心的距离平滑分配尺度，重新计算整列宽度并居中，保持底线不变。|适合低频打开工具，指针经过时有连续的空间反馈。",
 "仅抬起|每个热点固定为等宽，当前图标抬高 12px，提示跟随焦点，选中另用圆点。|高频工具不移动命中范围，能靠肌肉记忆点中。"],{n:45,i:1},
({s,m,k,a,b,track,slide,btn,repeat,rect,circle,path,move,tint,paint,mid,ring,clamp,hit})=>{
 const labels=["照片","时钟","调色","图层","笔记","收件箱"],colors=["#dd633f","#26292f","#4864ba","#216655","#edb548","#7a64a4"],i=clamp(Math.floor(s.n*.06),0,5);
 slide("指针",0,100);btn("打开"+labels[i],()=>s.i=i);
 const widths=colors.map((_,j)=>m?51:47+39*Math.exp(-((s.n*.06-j-.5)**2)*1.55)),left=(480-widths.reduce((a,b)=>a+b)-45)/2;
 let cursor=left,centers=[];
 const icons=repeat(6,j=>{let x=cursor,w=widths[j],y=203-w-(m&&i===j?12:0);cursor+=w+9;centers.push(x+w/2);
 const icon=[circle(24,23,11,a)+circle(42,40,12,a+"af"),ring(32,32,22,a,2)+path("M32 15V32L43 37",a,3),repeat(7,l=>circle(32+13*Math.cos(l*.898),32+13*Math.sin(l*.898),9,a+"aa")),path("M11 26l21-12 21 12-21 12zM12 35l20 12 20-12M13 43l19 11 19-11",a,2),rect(15,14,34,37,k,4)+repeat(3,l=>rect(21,24+l*7,20,2,"#edb548")),path("M11 18H53V47H11ZM12 20L32 37 52 20",a,2.4)][j];
 return move(x,y,`<g transform="scale(${w/64})" style="filter:drop-shadow(0 3px 4px #17233a2a)">`+tint("i"+j,[colors[j],"#10171b55"],true)+rect(0,0,64,64,colors[j],16)+rect(0,0,64,64,paint("i"+j),16)+icon+"</g>")+(s.i===j?circle(x+w/2,215,2.8,k):"")});
 track(0,35,480,206,(u,v,z)=>{let pos=u*480,closest=centers.reduce((r,x,j)=>Math.abs(pos-x)<Math.abs(pos-centers[r])?j:r,0);if(z==="up")s.i=closest;else s.n=Math.round(clamp((pos-52)/376)*100)},true,"pointer");
 return tint("bg",["#d7dfed","#ede8e2"],true)+rect(0,0,480,300,paint("bg"))+rect(left-15,139,510-2*left,87,"#ffffff99",24)+icons+rect(centers[i]-42,69,84,32,k,9)+mid(centers[i],90,labels[i],15,a)+mid(240,271,"当前打开　·　"+labels[s.i],13,b);
});
taste("组件","calendar","选到月底，住几晚","日期区间 日历 酒店 到店 离店 鼠标悬停","先点入住日，掠过更晚的日期预看晚数，再点一次确认。","efeee9 203933 265f51 e1eee8",[
 "预览区间|第一次点击设置起点，悬停只预览，第二次点击后计算晚数。早于起点的日期改做新起点。|跨周选择前可核对范围，离店当天不算住宿。",
 "点两次确认|悬停不改变任何日期，第二次选择后再连接两端，点同一天保持等待离店状态。|减少指针经过日历时的视觉噪声。"],{i:10,j:17,n:10},
({s,m,p,k,a,b,rect,circle,mid,t,endText,repeat,track,slide,btn})=>{
 const choose=d=>{if(s.j||d<=s.i){s.i=d;s.j=0}else s.j=d;s.n=d};
 slide("日期",1,30);btn("选择 "+s.n+" 日",()=>choose(s.n));
 track(72,82,336,165,(u,v,z)=>{let day=Math.min(6,Math.floor(u*7))+7*Math.min(4,Math.floor(v*5))+1;if(day<=30){s.n=day;if(z==="up")choose(day)}},true,"pointer");
 let last=s.j||(!m&&s.n>s.i?s.n:s.i);
 return rect(46,13,388,274,"#ffffff",16)+t(85,51,"六月",22,k,580)+t(144,51,"2026",14,a)+endText(395,49,last>s.i?(s.j?"":"预计 ")+(last-s.i)+" 晚":"选择离店日",15,a)+repeat(7,i=>mid(96+48*i,76,"一二三四五六日"[i],12,"#858d87"))+
 repeat(30,i=>{const d=i+1,x=96+i%7*48,y=99+Math.floor(i/7)*33,h=d===s.i||d===last&&!!s.j;return (d>=s.i&&d<=last&&last>s.i?rect(x-(d===s.i?0:24),y-14,d===s.i||d===last?24:48,28,b):"")+(h?circle(x,y,14,a):d===s.n&&!s.j?circle(x,y,14,"#bae0d2"):"")+mid(x,y+5,d,14,h?"white":k)})+mid(240,269,"入住  6 / "+s.i+"　　→　　离店  "+(last>s.i?"6 / "+last:"待选"),13,a);
});
taste("组件","rate","半颗星怎么点准","评价 星级 打分 预选 点击 星星","在同一颗星的左右两半来回移动，按下确认，再移开。","f3eee6 28241f cd722f e4ddd4",[
 "半星预选|用星标的中心划分左右，预览按 0.5 进位，点击才保存。已保存值单独显示。|适合评分有细小差别时，数字能补足半星识别。",
 "整星预选|将整颗星及右侧一半间距视作一个选择区，按整星取值。|目标更大，减少在边缘来回修正。"],{n:3.5,i:3},
({s,m,p,k,a,b,mask,rect,repeat,path,mid,t,serif,track,slide,btn,move})=>{
 const v=m?Math.ceil(s.n):s.n;slide("评分",.5,5,.5);btn("确认评分",()=>s.i=v);btn("清除评分",()=>s.i=0);
 track(78,131,324,68,(u,y,z)=>{s.n=Math.max(m?1:.5,Math.ceil(u*(m?5:10))/(m?1:2));if(z==="up")s.i=s.n},true,"pointer");
 const star=c=>path("M0 -23 7 -8 24 -6 12 6 15 23 0 15 -15 23 -12 6 -24 -6 -7 -8Z",c,3,c);
 return serif(240,100,v.toFixed(1),74,k,"middle")+repeat(5,i=>move(110+i*65,163,star(b)+mask("s"+i,rect(-28,-28,Math.min(1,Math.max(0,v-i))*56,56,k),star(a))))+mid(240,240,s.i?"已评  "+s.i+"  /  5":"未评分",15);
});
taste("动效","segment","切换视图时，滑块怎么走","分段控件 选项卡 滑动 胶囊 tab","从周跳到年，再点月，观察背景和文字的相对运动。","e9eee9 172e27 327457 d8e6dd",[
 "滑块跟随|先固定文本基线，再移动一层圆角底板。跨两档也在 320 毫秒内完成。|相邻视图容易建立空间关系，重复点击当前项不重播。",
 "原位切换|底色直接移到目标标签，文字和图表同一时刻切换。|高频比对和减弱动态时更快。"],{i:1,from:1},
({s,m,k,a,p,b,mid,rect,repeat,t,endText,btn,hit,trigger,move})=>{
 const names=["周","月","年"],change=i=>{s.from=s.i;s.i=i};
 return rect(49,31,382,238,"#ffffff",18)+t(76,79,"阅读时长",16)+endText(401,78,["6.2 h","28.3 h","316 h"][s.i],23)+
 repeat(25,i=>{let h=13+52*(.5+.5*Math.cos(.53*i+s.i*4))*Math.abs(Math.cos(i+.3*s.i));return rect(77+13.2*i,170-h,8,h,i%5===s.i?a:b,4)})+
 rect(77,196,326,48,p,12)+`<g class="${trigger&&!m?"vt-shift":""}" style="--from-x:${(s.from-s.i)*106}px">`+rect(81+106*s.i,200,106,40,k,10)+"</g>"+repeat(3,i=>{let go=()=>change(i);btn(names[i],go,s.i===i);hit(81+i*106,200,106,40,names[i]+"视图",go,s.i===i);return mid(134+106*i,226,names[i],16,i===s.i?"white":k)});
});
taste("动效","switch","开关按下后，等服务器吗","开关 乐观更新 延迟 失败 回滚 通知","切换通知，勾选模拟失败后再试。观察等待时的开关位置。","edeff1 182435 137858 adb7c1",[
 "先切换再回退|立即显示目标状态，确认中锁定重复操作，失败时恢复原值并显示原因。|轻量偏好反馈快，但必须让回退可见。",
 "等待后提交|保持原位，等待请求成功才切换。提交失败保留旧状态。|适合重要设置，确认前不给人已生效的错觉。"],{on:true,fail:false,busy:false,err:false},
({s,m,p,k,a,b,hit,btn,t,mid,rect,circle,path,line,trigger})=>{
 const go=()=>{if(!s.busy){s.busy=true;s.err=false}};btn("切换通知",go,undefined,s.busy);btn("模拟失败",()=>{s.fail=!s.fail;s.err=false},s.fail,s.busy);if(!s.busy)hit(310,119,77,48,"切换邮件通知",go,s.on);
 const on=s.busy&&!m?!s.on:s.on;
 const art=rect(44,80,392,140,"#ffffff",22)+circle(102,142,27,p)+path("M88 133H116V152H88ZM89 134L102 144 115 134",k,1.7)+t(145,140,"每周精选",20)+t(145,164,"周五  09:00",13,"#727884")+rect(313,124,70,38,on?a:b,20)+circle(on?364:332,143,15,"#ffffff")+mid(240,198,s.busy?"正在确认…":s.err?"未保存，已保留原设置":s.on?"已开启":"已关闭",13,s.err?"#bc4628":a);
 return {html:'<svg viewBox="0 0 480 300">'+art+'</svg>',tick:s.busy?()=>{if(!s.fail)s.on=!s.on;s.err=s.fail;s.busy=false}:null,delay:950};
});
taste("交互","popover","贴着边缘，气泡往哪开","提示框 tooltip 翻转 视口 溢出 避让","移动锚点到四个角，观察气泡的尖角还指向哪里。","e3e7db 192f2a d85637 f8f8ee",[
 "自动翻面|上方不足时改到下方，气泡横向约束在容器内，尖角单独跟着锚点。|靠边目标仍能被指认，提示不被截掉。",
 "底部常驻|提示正文固定在底栏，用一根引线指回当前锚点。|内容较长或频繁换点时，阅读位置稳定。"],{n:76,y:41},
({s,m,k,p,a,b,track,slide,t,path,line,rect,circle,repeat,ring,clamp,mid})=>{
 slide("水平",0,100);slide("垂直",0,100,1,"y");track(20,20,440,260,(u,v)=>{s.n=Math.round(u*100);s.y=Math.round(v*100)},true,"crosshair");
 const x=20+s.n*4.4,y=20+2.6*s.y,u=m?144:clamp(x-96,6,282),down=y<93,v=m?(y>204?14:226):down?y+19:y-77;
 return repeat(21,i=>path("M-35 "+(60+i*11)+"C85 "+(-120+i*22)+" 247 "+(333-i*13)+" 532 "+(50+i*11),"#82947f75",1))+path("M-24 93Q175 320 234 185T514 44","#ffffffcc",12)+line(x,y,m?240:x,v>y?v:v+58,k,2)+rect(u,v,192,58,k,10)+(!m?path("M"+x+" "+(down?v-7:v+65)+"l-7 "+(down?8:-8)+"h14Z",k,1,k):"")+mid(u+96,v+24,"观景台  ·  1,840 m",15,b)+mid(u+96,v+43,"X "+s.n+"    /    Y "+s.y,11,b)+circle(x,y,9,a)+ring(x,y,10,"white",3);
});
taste("组件","range","筛价格，先看货在哪一档","价格筛选 分布 直方图 滑杆 预算 商品","拖动两端的价格把手，留意结果数量和柱形分布。","f1efe9 23362c 347954 d9e0d7",[
 "分布预览|区间外柱子变灰，保留完整纵轴和横轴基线。端点按 100 元一档，最少一档。|用户能判断提高预算能多看到多少结果。",
 "只看端点|保留范围条与实时计数，隐藏分布图，价位限制不变。|筛选空间紧张时占用更少，但看不到空档。"],{l:4,r:15},
({s,m,p,k,a,b,track,slide,rect,repeat,circle,ring,t,endText,line,mid})=>{
 const counts=[1,2,3,7,12,16,23,21,14,13,7,4,5,9,13,16,12,6,5,2];
 slide("最低档",0,s.r-1,1,"l");slide("最高档",s.l+1,20,1,"r");
 track(65,167,350,70,(u,v,z)=>{let n=Math.round(20*u);if(z==="down")s.edge=Math.abs(n-s.l)<Math.abs(n-s.r)?0:1;if(!s.edge)s.l=Math.min(n,s.r-1);else s.r=Math.max(n,s.l+1)});
 const left=65+s.l*17.5,right=65+s.r*17.5;
 return rect(35,27,410,246,"#fffefa",18)+t(65,73,"每晚预算",19,k,600)+endText(415,73,counts.slice(s.l,s.r).reduce((a,b)=>a+b)+" 间",16,a)+
 (!m?repeat(20,i=>rect(67+i*17.5,192-counts[i]*3.8,13,counts[i]*3.8,i>=s.l&&i<s.r?a:b,3)):mid(240,145,"¥"+s.l*100+" – ¥"+s.r*100,32))+
 line(65,209,415,209,b,4)+line(left,209,right,209,a,5)+[left,right].map(x=>circle(x,209,10,"white")+ring(x,209,10,a,2)).join("")+t(65,248,"¥ "+s.l*100,16)+endText(415,248,"¥ "+s.r*100,16);
});
taste("组件","tree","勾选一半，父项显示什么","复选框 indeterminate 部分选中 树形 全选 权限","点父项全选，再取消其中一项。观察横线和对勾的区别。","eef0f5 222634 444bbc d9dce6",[
 "三态复选框|子项选中数在零和总数之间时，父项显示短横。点击短横补齐全部，点击全选清空。|适合多层目录，局部状态不会被误读为全部。",
 "显示数量|父项只显示选中数和全选或清空动作，子项继续使用复选框。|数量比符号明确，适合浅层清单。"],{bits:5},
({s,m,k,p,a,b,hit,btn,t,rect,path,line,repeat,endText})=>{
 const n=s.bits.toString(2).split("1").length-1;
 return rect(68,27,344,246,"#ffffff",17)+repeat(4,i=>{
 let x=i?137:100,y=68+i*54,check=i?!!(s.bits&(1<<(i-1))):n>0,name=["导出内容","原始图片","排版文件","字体许可"][i],go=()=>s.bits=i?s.bits^(1<<(i-1)):n===3?0:7;
 btn(i?name:n===3?"清空":"全选",go,i?check:undefined);hit(x-6,y-22,388-x,44,"切换"+name,go,i?check:undefined);
 return (i?line(111,y-39,111,y,b,1.5)+line(111,y,129,y,b,1.5):"")+(i||!m?rect(x,y-11,22,22,check?a:b,6)+(check?path(!i&&n<3?"M105 68h12":"M"+(x+5)+" "+y+"l4 4 8-9","#ffffff",2):rect(x+1.5,y-9.5,19,19,"#ffffff",5)):"")+t(m&&!i?x:x+35,y+6,name,i?16:18,k,i?420:600)+(!i?endText(376,y+5,m?n+" / 3　"+(n===3?"清空":"全选"):n+" / 3",14,a):"")});
});
taste("动效","focus","搜索框展开时，谁来让位","搜索 动效 展开 工具栏 输入框 焦点","打开搜索，再输入关键词。观察右侧头像和导航的位置。","e6e8e4 272b28 367458 c8ceca",[
 "从右展开|固定搜索图标右缘和头像，搜索向左扩展，暂时收起次级导航。收起后恢复原位。|保留工具栏高度，适合导航项少的页面。",
 "下方展开|保留整行导航，搜索输入区从下一行展开，内容向下让位。|保留入口，代价是占用更多纵向空间。"],{open:true,text:"植物"},
({s,m,p,k,a,b,t,circle,rect,hit,btn,edit,ring,line,animate,repeat})=>{
 const go=()=>s.open=!s.open;btn(s.open?"收起搜索":"打开搜索",go);if(s.open)edit("关键词",8);
 hit(317,82,64,58,"切换搜索",go,s.open);
 let y=m?172:111,x=m?57:137,w=m?366:232;
 return rect(23,62,434,177,"#ffffff",16)+t(51,120,"Leaf",28,k,680)+circle(411,111,17,"#ecd5bb")+circle(411,106,5,k)+pathBody()+
 (m||!s.open?t(151,116,"图库　　 选集　　 关于",14)+ring(344,109,8,k,2)+line(350,115,357,122,k,2):"")+
 (s.open?animate("focus",rect(x,y-20,w,40,p,10)+ring(x+19,y-1,6,k,1.7)+line(x+24,y+4,x+28,y+8,k,1.7)+t(x+40,y+5,s.text||"搜索",15)+t(x+w-25,y+6,"×",19),240):"")+
 repeat(3,i=>rect(53+i*128,m&&s.open?210:165,116,m&&s.open?6:44,[b,"#e9e0d5",p][i],5));
 function pathBody(){return rect(402,114,18,8,k,5)}
});
taste("动效","bookmark","点收藏，书签如何落定","图标 微动效 描边 路径 动画 收藏 取消","点书签收藏，再连点两次，检查图标和数量是否一致。","ece8e1 232623 b7442e fffefb",[
 "描边收口|收藏后沿轮廓画出书签，末端轻微回弹，计数同步加一。取消时恢复空心。|用于偶尔发生的确认，避免持续动画。",
 "直接填色|用实心与空心切换，动作标签和计数同帧更新，无缩放。|连续整理大量收藏时更平静。"],{on:true},
({s,m,k,p,a,b,hit,btn,rect,photo,t,path,circle,mask,animate,trigger})=>{
 const go=()=>s.on=!s.on;btn(s.on?"移出收藏":"加入收藏",go,s.on);hit(317,105,68,88,"切换书签",go,s.on);
 let mark=`<path d="M334 122h34v51l-17-12-17 12Z" pathLength="1" class="${!m&&trigger?"vt-ink":""}" fill="${s.on?a:"none"}" stroke="${s.on?a:k}" stroke-width="2.8" stroke-linejoin="round"/>`;
 return rect(45,72,390,156,b,14)+mask("fern",rect(61,88,118,124,p,7),photo("fern",61,88,118,124))+t(201,137,"林下手记",22)+t(202,168,(s.on?129:128)+" 次收藏",14,"#6c6b63")+circle(351,149,47,p)+(!m?animate("focus",mark,260):mark);
});
