"use strict";
taste("视觉","M03","透明色片的交叠","配色 混色 包豪斯 透明度 叠加","固定三原色，调节透明度并改变叠放顺序。","f0ebdf 262721 ca462d 23588d",[
 "正片叠底|色片采用 multiply 混合，文字置于独立图层，不参与叠色。|像叠印，深背景下交集可能太暗。",
 "普通叠放|按固定图层顺序用透明度合成，文字单独绘制并检查对比。|层级更直观，最上层颜色占优。"],{n:85,i:0},
({s,m,pick,slide,mid,t,circle,a,b,mono,track})=>{
 track(0,0,480,300,u=>s.n=20+Math.round(16*u)*5);slide("不透明度",20,100,5,"n","%");pick("蓝在上/红在上");
 const layers=[circle(169,171,111,a),circle(251,114,100,"#f3be2d"),circle(316,192,97,b)];
 return (s.i?layers.reverse():layers).map(x=>`<g style="opacity:${s.n/100};mix-blend-mode:${m?"normal":"multiply"}">${x}</g>`).join("")+mono(22,35,"RGB / 03")+t(20,277,s.n+"%",22);
});
taste("视觉","C02","人像上的刊名安全区","时尚 人像 裁切 摄影 封面 避让","拖动照片，检查字是否碰到眉眼。","efece5 241716 281f1f f5f2ed",[
 "图文分区|刊名置于独立色带，图片裁切不改变字的位置。|保证标题可读，人物的显示面积变小。",
 "全幅压字|刊名覆盖照片顶端，调整裁切焦点避开眼睛。|冲击力强，每张新图都需复核。"],{n:0},
({s,m,photo,rect,t,k,b,a,slide,track,serif,mono})=>{
 track(0,0,480,300,(u,v)=>s.n=Math.round(v*100),false,"ns-resize");slide("裁切位置",0,100);
 return photo("mode",0,(m?0:98)-s.n*2,480,500,"xMidYMin")+(!m?rect(0,0,480,98,b):"")+serif(17,79,"PRISM",92,m?b:a)+mono(368,76,"N° 09",19,m?b:k);
});
taste("视觉","F01","窄幅海报留住缆车","旅行 海报 站名 天空 留白 窄屏","把海报收窄，看看站名与车厢还能否同时辨认。","dfd8c3 14374a e65337 fcf9ec",[
 "跟随焦点|窄屏保留画面中心的车厢，站名固定在顶部，空间不足先隐藏副题。|目的地信息优先，装饰可以让步。",
 "左侧取景|左侧对齐裁图，保留副题并观察重要图像是否被裁掉。|适合主体在左的照片，替换素材需复查。"],{n:380},
({s,m,t,rect,b,photo,slide,track})=>{
 track(0,0,480,300,u=>s.n=200+10*Math.round(28*u));slide("画幅",200,480,10);
 return `<svg x="${(480-s.n)/2}" width="${s.n}" height="300" overflow="hidden">${photo("alpine",m?0:s.n-480,0,480,300)+rect(15,18,159,(!m&&s.n<300)?55:80,b)+t(26,59,"北峰站",36)+((m||s.n>=300)?t(27,85,"ALPINE / 06",18):"")}</svg>`;
});
taste("视觉","I01","主图怎样融进底色","背景 取色 渐变 香水 商品 图片 过渡","更改照片明度，观察底色交界与文字对比。","66122c fff0df ea9674 260a13",[
 "边缘渐隐|取图像暗部作底，用横向透明渐变衔接照片，正文留在实色区。|适合氛围图，避免渐变遮住瓶身。",
 "硬边拼接|把商品照裁成独立画框，与信息栏清楚分开。|商品种类多、色彩跨度大时更稳定。"],{n:100},
({s,m,t,p,rect,tile,slide,mono,track,serif,tint,paint})=>{
 track(0,0,480,300,u=>s.n=40+5*Math.round(u*24));slide("亮度",40,160,5,"n","%");
 return `<g style="filter:brightness(${s.n}%)">${tile(0,154,0,326,300)}</g>`+(!m?tint("edge",[p,p+"00"])+rect(153,0,104,300,paint("edge")):"")+mono(20,42,"N° 04")+serif(17,158,"晚香",54)+t(22,201,"花瓣与雪松",20);
});
taste("视觉","J01","同一张底片，取景留多宽","相册 作品集 焦距 裁切 灯塔 取景","调整镜头倍率和左右位置，比较环境与主体。","202222 f5f4e8 ff7335 949691",[
 "横向画幅|保持横向照片框，选择风景和主体同时可见的缩放下限。|适合叙事，缩略时主体可能太小。",
 "方形局部|居中切成方框，记录裁切焦点，缩放只作用于图片层。|主体更突出，地平线可能失去延伸。"],{n:115,x:50},
({s,m,slide,tile,mono,rect,repeat,k,a,track})=>{
 track(0,33,480,230,(u,v)=>{s.x=Math.round(u*100);s.n=100+5*Math.round((1-v)*22)},false,"move");slide("倍率",100,210,5,"n","%");slide("焦点",0,100,1,"x");
 const w=m?228:426,h=228,z=s.n/100;
 return `<svg x="${(480-w)/2}" y="34" width="${w}" height="228" overflow="hidden">${tile(1,-w*(z-1)*s.x/100,-h*(z-1)/2,w*z,h*z)}</svg>`+mono(27,24,"FRAME 12",16,a)+mono(28,287,"FILM / 400",17,a)+repeat(9,i=>rect(205+i*29,275,18,11,k,2));
});
taste("视觉","H02","高光划过留言","金属 镭射 材质 反光 光影 贺卡","移动光带穿过文字，检查最亮处能否阅读。","25283d fffffa c9c4de d9ebe1",[
 "分开图文|把镜面高光限制在装饰层，留言放在不透明文字区。|适合问候卡和产品徽章。",
 "整面高光|让光带扫过整个卡面，在最亮位置检查前景对比。|用于识别高光遮字的风险，不用于正文。"],{n:55,text:"祝你常有好心情"},
({s,m,slide,edit,path,a,b,k,p,rect,mid,repeat,track,mask,tint,paint,mono})=>{
 track(0,0,480,300,u=>s.n=Math.round(100*u),true);slide("光带",0,100);edit("留言",12);
 const shine=repeat(46,i=>path("M"+(s.n*7-220+i*3)+" 270l130-240","rgba(255,255,255,"+(.96*Math.sin(i*Math.PI/46)**2)+")",4));
 const note=rect(65,184,350,70,p,15)+mid(240,229,s.text,24,k);
 return tint("prism",["#efccd9","#ddd8f5","#c4dfef","#f9efd5"])+tint("heart",["#61589e","#a899e5","#ffffff","#97bfd9","#5b5b99"],true)+mask("frame",rect(38,30,404,240,a,18),rect(38,30,404,240,paint("prism"))+path("M240 167Q105 83 197 60Q225 55 240 82Q262 36 303 68Q349 100 240 167Z",k,1.5,paint("heart"))+(m?note+shine:shine+note));
});
taste("视觉","O01","彩窗缩成图标","图标 色块 线宽 花瓣 玻璃 纹样","把窗花缩到最小，观察负空间与铅条。","122e33 dfc88c c75039 5aa596",[
 "简化花瓣|缩小后只保留六瓣，轮廓相对图形的占比略加粗。|适合小图标，优先让外轮廓可辨。",
 "完整纹样|保留十二瓣和中心装饰，按比例缩放描边。|适合大图，小图里线条可能粘连。"],{n:92},
({s,m,slide,repeat,path,circle,k,a,b,p,track})=>{
 track(0,0,480,300,u=>s.n=10+Math.round(u*45)*2);slide("尺寸",10,100,2,"n","%");
 const n=m?12:6;
 return `<g transform="translate(240 150) scale(${s.n/100})">${circle(0,0,146,k)+circle(0,0,140,p)+repeat(n,i=>`<g transform="rotate(${360*i/n}) scale(${m?.58:1} 1)">${path("M0 0 Q-90-70 0-135 Q90-70 0 0Z",k,m?4:7,i%2?a:b)}</g>`)+circle(0,0,20,k)}</g>`;
});
taste("视觉","L02","一条路线从图里跳出来","地图 等高线 强调色 纹理 密度 导航","调高等高线密度，检查路线还容易追踪吗。","ece7d2 293d32 ee4318 88998a",[
 "底图退后|等高线降低对比，路线下衬一条纸色描边，节点另用实心圆。|适合导航，仍需文字站名。",
 "等重底图|保留高对比底纹和细路线，用密度测试判断何时出现干扰。|适合研究地形，关键路径容易被淹没。"],{n:29},
({s,m,repeat,path,k,a,b,p,circle,rect,t,slide,track})=>{
 track(0,0,480,300,u=>s.n=5+Math.round(u*50));slide("密度",5,55);
 const line="M50 233Q135 256 140 160T305 158T430 59";
 return repeat(s.n,i=>path("M-10 "+(i*370/s.n)+"q130-182 225-76t300-37",m?k:b,m?2:1))+path(line,p,m?0:15)+path(line,a,m?3:7)+circle(50,233,11,k)+circle(430,59,11,k)+rect(18,25,124,41,p)+t(27,54,"西岭  4 km",21);
});
