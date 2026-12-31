"use strict";
// Photograph, film and sound editing studies.
taste("交互","loupe","悬停，放大一处纹理","放大镜 对焦 商品 陶器 局部 细节 电商 鼠标","在陶碗上移动指针，比较镜片和右侧取样窗。","191915 fbf9ef daa663 827e74",[
 "随行镜片|以指针为不动点放大 2.6 倍，用圆形裁切，镜圈保留一深一浅两道边。|眼睛留在原处。靠近画框时允许镜圈裁切，不能让焦点漂走。",
 "固定取样窗|左侧原片保留十字准星，右侧独立视窗同步放大，按原片边界裁切。|适合逐处检查，固定窗口不会挡住相邻纹理。"],{n:56,y:51},
({s,m,k,p,a,t,photo,mask,rect,circle,ring,line,mono,slide,track,endText,move})=>{
 slide("横向",0,100);slide("纵向",0,100,1,"y");
 track(0,0,480,300,(u,v)=>{s.n=Math.round(100*u);s.y=Math.round(100*v)},true,"crosshair");
 const x=s.n*4.8,y=s.y*3,cx=m?366:x,cy=m?150:y,r=83;
 const cross=(x,y)=>line(x-7,y,x+7,y,k,1.3)+line(x,y-7,x,y+7,k,1.3);
 const lens=mask("optic",m?rect(270,38,192,224,k,8):circle(x,y,r,k),photo("clay",cx-x*2.6,cy-y*2.6,1248,780));
 return photo("clay",0,0,480,300)+(m?rect(260,27,211,246,p,12)+lens+cross(x,y)+cross(cx,cy):
 ring(x,y,r+2,p+"88",4)+lens+ring(x,y,r,k,1.5)+ring(x,y,r-5,k+"80",.7)+cross(x,y))+
 rect(18,18,84,26,p+"b5",14)+circle(33,31,3,a)+mono(43,36,"2.6×",15,k)+endText(458,279,"CERAMIC   /   06",11,k);
});
taste("动效","scrub","鼠标掠过，预览哪一帧","视频 进度条 悬停 拖动 定位 时间轴 胶片","在时间线上移动，再点一下锁定播放位置。","14171b f7f7f4 f0ac61 575d62",[
 "浮窗预览|悬停只更新浮窗与时间码，点击才提交播放点。浮窗离左右边界至少 12px。|可以安心试探，原来看到哪一秒仍然清楚。",
 "主画面预览|悬停直接替换大画面，保留已提交的进度点，点击才移动进度。|适合精确选帧，搜索过程中会暂时失去原画面。"],{n:39,at:16},
({s,m,p,k,a,photo,mask,rect,mono,slide,track,btn,line,circle,mid,clamp,tint,paint,repeat,pad})=>{
 slide("预览秒数",0,59);btn("定位到这一秒",()=>s.at=s.n);btn("回到播放点",()=>s.n=s.at);
 track(22,210,436,76,(u,v,z)=>{s.n=Math.round(59*u);if(z==="up")s.at=s.n},true,"pointer");
 const frame=(n,x,y,w,h)=>{let i=Math.floor(n/10);return mask("f"+w,rect(x,y,w,h,k,5),'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+(i%2*768+3)+' '+(Math.floor(i/2)*341+3)+' 762 335" preserveAspectRatio="xMidYMid slice" overflow="hidden">'+photo("stills",0,0,1536,1024)+'</svg>')};
 let x=22+s.n*436/59,y=22+s.at*436/59,u=clamp(x,79,401);
 return frame(m?s.n:s.at,0,0,480,300)+tint("shade",["#09101b00","#09101bf5"],true)+rect(0,125,480,175,paint("shade"))+
 mono(24,37,"NIGHT BUS   /   01",14)+line(22,248,458,248,"#ffffff55",3)+line(22,248,y,248,a,3)+circle(y,248,5,k)+line(x,237,x,255,k,1.4)+
 mono(22,277,"00:"+pad(s.at)+"  /  01:00",14)+(!m?rect(u-66,126,132,103,k,7)+frame(s.n,u-64,128,128,76)+mid(u,221,"00:"+pad(s.n),13,p):mid(u,225,"00:"+pad(s.n),16));
});
taste("组件","trim","裁一段声音，别切断尾音","波形 剪辑 区间 双滑块 音频 吸附","拖动蓝色区间的任意一端，让它停在波形的低谷。","101924 eef6ff 85cfed 43566d",[
 "低谷吸附|端点靠近 2 秒内的静音谷时吸附，选区最短保留 1 秒，左右不互穿。|适合口播粗剪，静音位置同时用短线标出。",
 "逐秒微调|拖动按秒对齐，不做静音吸附，两个端点各显示自己的时间。|需要保留气声时可以越过停顿点。"],{l:13,r:42},
({s,m,k,p,a,b,track,slide,repeat,rect,line,mono,mid,t,pad,endText})=>{
 const gaps=[9,22,36,49], snap=n=>m?n:gaps.find(g=>Math.abs(g-n)<=2)??n;
 slide("起点",0,s.r-1,1,"l","s");slide("终点",s.l+1,60,1,"r","s");
 track(30,80,420,138,(u,v,z)=>{let n=snap(Math.round(u*60));if(z==="down")s.edge=Math.abs(n-s.l)<Math.abs(n-s.r)?"l":"r";if(s.edge==="l")s.l=Math.min(n,s.r-1);else s.r=Math.max(n,s.l+1)});
 return mono(28,39,"VOICE   /   01",14)+endText(452,43,(s.r-s.l)+".0 s",24,k)+rect(30+s.l*7,81,(s.r-s.l)*7,138,a+"15",4)+
 repeat(141,i=>{let n=i*60/140,h=2+Math.min(1,...gaps.map(g=>Math.abs(g-n)*.42))*(14+32*Math.abs(Math.sin(i*.16)+.24*Math.cos(i*.6)))*(.5+.5*Math.sin(i*17)**2);return rect(29+i*3,150-h,1.95,2*h,n>=s.l&&n<=s.r?a:b,1)})+
 gaps.map(g=>line(30+7*g,225,30+7*g,231,b)).join("")+[s.l,s.r].map((n,i)=>{let x=30+n*7;return line(x,81,x,219,a,2)+rect(x-4,134,8,32,a,4)+mid(x,i?252:70,n===60?"1:00":"0:"+pad(n),13,a)}).join("")+repeat(61,i=>rect(30+7*i,265,1,i%5?4:9,b));
});
taste("视觉","iris","把照片收进一个字母","图片 蒙版 字体 镂空 大字 负形 海报","横拖画面，让山脊穿过字腔，再反转蒙版。","efece4 172530 c5572e ffffff",[
 "字内取景|以粗字作为裁切路径，移动底图时固定外部版式，保持笔画连续。|想让人先读字，再看到景，优先试这个。",
 "反白字腔|整幅照片铺满画框，用不透明纸白压住字形，正文加深色衬底。|适合照片本身有叙事时，关键景物要避开笔画。"],{n:53,i:0},
({s,m,k,p,a,photo,rect,t,mid,mono,mask,repeat,line,track,pick,slide})=>{
 slide("水平构图",0,100);pick("A/S/R");
 track(0,0,480,300,u=>s.n=Math.round(u*100));
 let char=t(240,245,"ASR"[s.i],272,p,850,"middle","Arial"),img=photo("alpine",-s.n*2,-45,680,414);
 return (m?img+char:mask("letter",char,img))+rect(20,17,114,21,p,2)+mono(25,32,"ALPINE   0"+(s.i+1),13)+rect(346,261,114,22,p,2)+mono(354,277,"46° 31′ N",14)+line(25,265,58,265,a,2);
});
taste("视觉","duotone","两种油墨，留住照片层次","图片 双色 调色 明暗 曲线 色调 海报 人像","调整墨量，对照头发阴影和衣领上的明暗。","f8e8cf 142243 e96138 f3b538",[
 "双色映射|先按亮度去色，再以深蓝映射阴影、杏色映射高光，最后与原片混合。|同一组照片能共用一套明暗关系，肤色会随之改变。",
 "单色覆印|保留原片颜色，在上方用正片叠底压一层橘红，支持原片回看。|保留更多原片差别，暗部容易压成一片。"],{n:92},
({s,m,p,k,a,b,photo,rect,slide,btn,mono,t,uid,serif,circle})=>{
 slide("墨量",0,100,1,"n","%");btn("对照原片",()=>s.n=s.n?0:92);
 let img=photo("mode",0,0,480,365,"xMidYMin");
 return img+`<filter id="${uid}ink" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="table" tableValues=".05 .98"/><feFuncG type="table" tableValues=".09 .66"/><feFuncB type="table" tableValues=".23 .43"/></feComponentTransfer></filter><g opacity="${s.n/100}">`+(m?`<g style="mix-blend-mode:multiply">${rect(0,0,480,300,a)}</g>`:`<g filter="url(#${uid}ink)">${img}</g>`)+"</g>"+serif(22,78,"Forme",71,p)+mono(25,101,"ÉTUDE   02",13,p)+circle(35,266,10,k)+circle(50,266,10,m?a:"#faa86d");
});
taste("动效","stack","翻一叠照片，下一张从哪来","照片 卡片 堆叠 轮播 图集 视差","点照片翻到下一张，再试上一张。留意前后景的交接。","e6e3db 22221e c34e31 fffffb",[
 "抽出前片|前片沿翻页方向移出并轻旋，后片回正补位。连续点击以最新索引为准。|实体照片有厚度感，动效结束时只看一张。",
 "原地显影|保持照片中心不动，切换时只在 220 毫秒内显影，不改变图框角度。|逐张比较构图时，减少眼球追踪。"],{i:2,dir:1},
({s,m,p,k,b,tile,rect,move,hit,btn,repeat,mono,pad,trigger,animate,mid})=>{
 const turn=d=>{s.i=(9+s.i+d)%9;s.dir=d};btn("← 上一张",()=>turn(-1));btn("下一张 →",()=>turn(1));hit(115,25,250,245,"翻到下一张",()=>turn(1));
 const sheet=(n,r)=>`<g transform="rotate(${r} 240 150)"><g style="filter:drop-shadow(0 5px 7px #30270828)">${rect(129,23,222,254,b,1)+tile((n+9)%9,137,31,206,202)+mid(240,261,"PLATE      /      "+pad((n+9)%9+1),12,k)}</g></g>`;
 return sheet(s.i+2,12)+sheet(s.i+1,-10)+animate("develop",sheet(s.i,0),m?220:380)+(!m&&trigger?animate(s.dir>0?"throw":"return",sheet(s.i-s.dir,0),390):"")+mono(20,36,"09",14)+mono(436,274,pad(s.i+1),14);
});
taste("交互","wipe","修图前后，别让照片跳一下","前后 比较 照片 修复 裂缝 滑动 对照","左右拖白线看明暗差异，换成点按后检查山顶位置。","11191e fffdf8 e78848 98acbe",[
 "拖线比对|原片和调色片保持同一尺寸与锚点，仅改变遮罩宽度，分界手柄停在画面内。|局部色差能同时看到，适合比细节。",
 "点按闪看|点击在原片和调色片间切换，无过渡、无重排，用角标标明当前版本。|快速判断整体色调时，画面里不会多一道分界。"],{n:43},
({s,m,p,k,a,tile,rect,mask,track,hit,slide,btn,mid,circle,line,path})=>{
 const img=tile(1),x=4.8*s.n;
 if(m)hit(0,0,480,300,"切换调色",()=>s.n=s.n>=50?0:100);else{slide("分界",0,100);track(0,0,480,300,u=>s.n=Math.round(100*u))}
 btn("原片",()=>s.n=0);btn("调色",()=>s.n=100);
 const label=(x,v)=>rect(x,21,62,25,p+"c4",13)+mid(x+31,38,v,13,k);
 return img+mask("wipe",rect(0,0,m?(s.n>=50?480:0):x,300,k),`<g style="filter:sepia(.75) contrast(1.08) brightness(1.22)">${img}</g>`)+(m?label(22,s.n>=50?"调色":"原片"):line(x,0,x,300,k,1.5)+circle(x,149,18,k)+path("M"+(x-3)+" 144l-5 5 5 5m6-10 5 5-5 5",p,1.6)+(x>88?label(22,"调色"):"")+(x<392?label(396,"原片"):""));
});
taste("组件","hue","在色板上微调一抹蓝","颜色 取色器 饱和度 亮度 拖动 HEX 色板","在色板上拖动拾色环。接近白色时，试试能不能停准。","e9ebef 181c22 245cff ffffff",[
 "自由取色|横轴控制饱和度，纵轴从亮到暗，用黑白双描边标明坐标，实时显示十六进制色值。|适合从细微差异里选择，色号能保留决定。",
 "色阶吸附|横纵坐标各取最近的十分位，色块、坐标和色号共用舍入后的结果。|适合重现某一档颜色，细小变化会被舍去。"],{n:74,y:16},
({s,m,k,p,b,a,tint,paint,rect,circle,ring,mono,mid,line,track,repeat,slide})=>{
 slide("饱和度",0,100,m?10:1);slide("暗度",0,100,m?10:1,"y");const q=v=>m?Math.round(v/10)*10:Math.round(v);
 track(40,48,250,200,(u,v)=>{s.n=q(u*100);s.y=q(v*100)},false,"crosshair");
 const u=q(s.n)/100,v=q(s.y)/100,x=40+u*250,y=48+v*200,hex="#"+[36,92,255].map(n=>Math.round((255-(255-n)*u)*(1-v)).toString(16).padStart(2,"0")).join("").toUpperCase();
 return rect(22,28,436,244,b,16)+tint("h",[b,a])+tint("v",["#00000000","#000000"],true)+rect(40,48,250,200,paint("h"),6)+rect(40,48,250,200,paint("v"),6)+(m?repeat(9,i=>line(65+i*25,48,65+i*25,248,b+"50")+line(40,68+i*20,290,68+i*20,b+"50")):"")+ring(x,y,9,k,4)+ring(x,y,9,b,2.5)+rect(314,48,124,124,hex,62)+ring(376,110,62,k+"18")+mid(376,210,hex,20,k)+mid(376,235,"sRGB",12,"#737780");
});
taste("视觉","frost","玻璃上的字，背景再亮也能读","玻璃 毛玻璃 反差 透明度 产品卡 图片","把浮层拖到山顶和林间，比较两种衬底。","243733 fffef6 f4b975 e0e2d9",[
 "局部磨砂|仅在卡片范围内模糊同一张背景，再加深色遮罩和细亮边，不模糊文字。|复杂纹理退后，仍保留所处环境的色彩。",
 "实色纸签|用稳定的不透明浅底承载全部文字，取消模糊。|对比最可控，也适合无法实时模糊的环境。"],{n:38,y:55},
({s,m,k,p,photo,mask,rect,track,slide,serif,mono,line,t,move,path})=>{
 slide("左右",0,100);slide("上下",0,100,1,"y");track(0,0,480,300,(x,y)=>{s.n=Math.round(x*100);s.y=Math.round(y*100)},false,"move");
 const x=15+2.16*s.n,y=12+1.38*s.y,img=photo("alpine",0,0,480,300),ink=m?p:k;
 return img+(m?"":mask("fog",rect(x,y,234,138,k,15),'<g style="filter:blur(11px)">'+img+"</g>"))+
 move(x,y,rect(0,0,234,138,m?k:"#14262bb0",15)+`<rect x="1" y="1" width="232" height="136" rx="14" fill="none" stroke="#ffffff50"/>`+mono(17,26,"JUNGFRAU",13,ink)+serif(16,83,"3,454",54,ink)+t(168,82,"m",20,ink)+line(17,98,216,98,ink+"65")+t(17,122,"雪线以上",13,ink)+path("M197 120l14-14m-11 0h11v11",ink,1.5));
});
taste("动效","folder","文件夹打开的一瞬","文件夹 展开 扇形 预览 桌面 悬停 点击","点击蓝色文件夹，看里面有几张相片，再按原处收起。","edeff3 222532 3171e9 ffffff",[
 "扇面展开|三张缩略图共用下方支点，依次向两侧展开，文件夹前盖始终留在前面。|一眼认出内容，保留收回的落点。",
 "平铺展开|缩略图等高对齐，保持相同间距，收起时不改变顺序。|便于比较封面，宽度要容得下最边缘的一张。"],{open:true},
({s,m,p,k,b,a,tile,rect,repeat,tint,paint,hit,btn,mid,path,animate})=>{
 const go=()=>s.open=!s.open;btn(s.open?"收起照片":"展开照片",go);hit(104,40,272,216,"切换文件夹",go,s.open);
 return tint("tab",["#83b8ff",a],true)+tint("face",["#79b5ff","#2871eb"],true)+
 path("M121 233V104Q121 91 134 91H192L209 106H344Q357 106 357 118V233Z",a,1,paint("tab"))+
 repeat(3,i=>{let angle=s.open&&!m?(i-1)*28:0,x=184+(i-1)*(s.open&&m?114:12),y=s.open?35:138;return `<g transform="rotate(${angle} 240 229)" style="filter:drop-shadow(0 2px 6px #0a182a32)">`+animate(s.open?"rise":"develop",rect(x,y,112,123,b,5)+tile([2,5,3][i],x+5,y+5,102,101),280+i*55)+"</g>"})+
 path("M113 154Q112 141 127 141H353Q368 141 367 154L354 235Q352 248 337 248H143Q128 248 126 235Z","#96c5ff",1,paint("face"))+mid(240,206,"03",24,b,480)+mid(240,277,"旅行底片",14,k);
});
