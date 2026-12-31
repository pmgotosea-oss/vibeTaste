"use strict";
taste("动效","page","从列表打开详情","页面转场 过渡 共享元素 路由 动画 返回","打开唱片，返回，再换一种转场。","e9e6dc 282c2c cd5837 faf9f5",[
 "封面展开|用同一张封面作为位置线索，从列表缩略图扩至详情，320ms 缓出，返回反向缩回。|图片主导的内容容易保持方向，列表原位置要留住。",
 "横向推入|详情从右侧滑入，返回从左侧复位，260ms 缓出，保留选中项。|适合层级导航，不适合同级标签。",
 "立即切换|移除动画，保留同一个标题和位置标记，返回后还原选中和焦点。|适合高频查询和减弱动态效果。"],{open:false},
({s,m,rect,circle,mid,t,k,a,b,p,repeat,btn,animate,hit,ring})=>{
 hit(24,24,s.open?225:432,s.open?225:76,'切换唱片详情',()=>s.open=!s.open);
 btn(s.open?"← 返回列表":"打开唱片 →",()=>s.open=!s.open);
 const cover=(x,y,r)=>rect(x,y,r,r,k)+circle(x+r/2,y+r/2,r*.42,a)+repeat(8,i=>ring(x+r/2,y+r/2,r*(.24+i*.022),p+'70',.7))+circle(x+r/2,y+r/2,r*.22,p)+circle(x+r/2,y+r/2,r*.045,k);
 const details=t(275,91,"赤道",48)+t(277,130,"SIDE　A",21)+t(277,214,"03′ 45″",29);
 const list=repeat(3,i=>rect(24,24+i*88,432,76,i?b:k,5)+t(123,72+i*88,["赤道","子夜","潮声"][i],25,i?k:b)+t(392,72+i*88,"↗",26,i?k:b));
 const sleeve=s.open?cover(24,24,225):cover(24,24,76);
 const body=(s.open?details:list)+(m?sleeve:animate(s.open?"grow":"shrink",sleeve,320));
 return m===1?animate(s.open?"push":"back",body,260):body;
});
taste("动效","A03","视差滚动时，哪一层该静止","视差 滚动 层次 剪影 舞台","拖到画面两端，观察文字与月亮的相对位置。","06232d ffe7b3 fca347 1f5455",[
 "轻视差|只让近景平移指针位移的 20%，远景 6%，月心和标题固定。|给故事增加景深，同时保留阅读位置。",
 "静止|移除景深位移，仅移动选择标记。|连续阅读、晕动敏感时更稳。",
 "强视差|近景位移 50%，远景 20%，固定文字层，提供关闭入口。|能展示纵深，但容易分散选片注意力。"],{n:40},
({s,m,slide,path,circle,mid,move,k,p,b,a,track,repeat})=>{
 slide('横移',0,100);track(0,0,480,300,u=>s.n=Math.round(u*100),true);
 const x=matchMedia("(prefers-reduced-motion:reduce)").matches?0:(s.n-50)*4;
 return repeat(46,i=>circle(i*61%480,i*71%165,1,k+'88'))+circle(260,132,105,k)+move(x*[.06,0,.2][m],0,path("M-150 229Q10 15 160 161T580 55V310H-150Z",b,0,b))+move(x*[.2,0,.5][m],0,path("M-160 198Q40 263 230 170T660 175V310H-160Z",p,0,p)+path("M50 230L90 71 126 230Z M335 196L380 84 402 186Z",p,0,p))+mid(240,244,"山 中 来 信",29)+circle(25+4.3*s.n,278,6,a);
});
taste("动效","F03","翻牌时刻表，只翻变化的那一行","航班 翻牌 数字 动画 状态 延误","更新一趟航班，再找出哪一行有变化。","162028 f7f1d5 ffc02c 2c3942",[
 "只翻变化项|航班号、列宽和行高固定。仅更新的时间与状态沿横轴翻入，300ms，并给出文字。|延误提示容易定位，不打断其他行。",
 "整板翻入|整板随切换同时翻入一次，行内容保持对齐，连续切换打断上次动画。|适合切换航站楼，单个值刷新时干扰较多。"],{i:0},
({s,m,rect,t,mono,k,p,a,b,animate,repeat,btn,hit})=>{
 hit(20,136,440,66,'切换航班状态',()=>s.i=1-s.i);
 btn(s.i?"恢复准点":"更新航班",()=>s.i=1-s.i);
 const rows=repeat(3,i=>{
 const y=60+i*76,changed=s.i&&i===1;
 const data=mono(186,y+43,changed?"18:45":["16:30","17:20","20:50"][i],30,changed?a:k)+t(363,y+42,changed?"延误":"准点",23,changed?a:k);
 return rect(20,y,440,66,b,5)+mono(37,y+43,["TA 09","AM 12","FT 57"][i],28)+(!m&&i===1?animate("flip",data,300):data)+rect(20,y+31,440,1,p+'37');
 });
 return t(23,38,"出发　/　DEPARTURES",21,a)+(m?animate("flip",rows,300):rows);
});
taste("动效","G03","拖进度条，如何停在全食","日食 遮罩 月亮 拖动 进度条","把月面移至日面正中，再回到初亏。","11162a f7edd5 ffd35f ff8539",[
 "连续遮罩|移动前景圆形遮罩，保留太阳轮廓与实时进度，用方向键精调。|适合理解过程，精确找阶段要多一步。",
 "阶段直达|将滑动进度量化到五个关键位置，提供文字按钮和当前位置。|适合讲解单个阶段，过渡细节较少。"],{n:32},
({s,m,circle,mid,a,b,p,k,repeat,slide,btn,track,ring})=>{
 slide("月面位置",0,100,m?25:1);
 track(56,0,368,300,u=>s.n=m?Math.round(u*4)*25:Math.round(u*100));
 if(m)["初亏","居中","复圆"].forEach((name,i)=>btn(name,()=>s.n=25*(i+1)));
 const n=m?Math.round(s.n/25)*25:s.n;
 return repeat(62,i=>circle(i*89%480,i*77%300,i%3===1?1.15:.6,k+'60'))+repeat(42,i=>circle(240,130,134-i,b+'08'))+circle(240,130,92,a)+circle(240+(n-50)*7.36,130,90,p)+mid(240,271,"ECLIPSE    /    "+n+"%",20);
});
taste("动效","J03","视错觉需要旋转吗","欧普 视觉 旋转 徽标 动画 同心圆","改变偏心量，再点播放观察静态与动态区别。","eeeae1 1d3536 c95737 f7db2c",[
 "旋转一周|用户触发后仅图形围绕中心旋转一周，900ms 停止，不移动旁边的文字。|适合短暂展示，不要无限循环。",
 "静态偏心|由内向外错开同心线的圆心，只靠疏密制造方向感，保持图形静止。|适合长时间阅读和动态敏感场景。"],{n:31,i:0},
({s,m,repeat,circle,mid,p,k,a,slide,btn,animate,hit})=>{
 hit(70,0,340,300,'重播',()=>s.i++);
 slide("偏心",0,55);btn("播放一次",()=>s.i++);
 const art=repeat(26,i=>circle(240+s.n*(i/25-.5),150,137-i*5.2,i%2?p:k))+circle(240+s.n/2,150,7,a);
 return (m?art:animate("spin",art,900))+mid(44,165,"◎",30);
});
taste("动效","M02","分色长卷的揭幕","擦除 图片对比 滑动 拖动 分步","拉开分色边界，比较墨线、套蓝、成品。","eee5c9 142a3c b43521 13567d",[
 "拉开边界|将同构的两张图对齐，用可调裁切线从左向右揭开成品。|适合看局部差别，要给滑动以外的操作。",
 "按版切换|按墨线、套蓝、成品三步切换，图框与主体位置不动。|适合教学说明，局部色差需要记忆。"],{n:55},
({s,m,tile,rect,mid,p,k,a,btn,slide,track,circle})=>{
 if(!m)track(0,0,480,300,u=>s.n=Math.round(u*100));
 slide("揭开",0,100);
 ["墨线","套蓝","成品"].forEach((v,i)=>btn(v,()=>s.n=i*50));
 const img=tile(8);
 const frame=f=>`<g style="filter:${f}">${img}</g>`;
 const phases=[frame("grayscale(1) contrast(1.4)"),frame("grayscale(1) sepia(1) hue-rotate(160deg)"),img];
 return (m?phases[Math.round(s.n/50)]:phases[0]+`<svg width="${4.8*s.n}" height="300" overflow="hidden">${img}</svg>`+rect(4.8*s.n-1,0,2,300,p)+circle(4.8*s.n,150,16,p)+mid(4.8*s.n,155,'‹ ›',17,k))+rect(22,22,56,132,a)+[..."分色稿"].map((v,i)=>mid(50,58+i*39,v,26,p)).join("");
});
