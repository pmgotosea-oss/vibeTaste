"use strict";
taste("动效","progress","下载到一半，进度藏在哪","进度 环形 下载 中断 暂停 继续 文件","暂停下载，模拟一次中断，再从原位置恢复到完成。","181d24 f2f4f8 86d9c3 333e48",[
 "环绕图标|进度沿图标外圈顺时针增长，中心切换继续、暂停和完成图标，读数独立显示。|单项下载容易追踪，圆环不遮挡名称。",
 "行内进度|在文件名下方留固定轨道，暂停和断开都保留已完成长度。到达 100% 后显示已完成。|适合多项任务按行比较。"],{n:63,mode:0},
({s,m,k,p,a,b,rect,circle,ring,mid,t,path,hit,btn,mono,animate,repeat})=>{
 const done=s.n===100,running=s.mode===1,go=()=>{if(done)s.n=0;s.mode=running?0:1};
 let label=done?"重新模拟":running?"暂停下载":s.mode===2?"重试下载":"继续下载";
 btn(label,go);btn("模拟中断",()=>s.mode=2,undefined,done||s.mode===2);hit(53,78,140,144,label,go);
 let c=s.mode===2?"#ffac7c":a;
 const progress=`<circle cx="124" cy="150" r="59" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="${s.n} 100" transform="rotate(-90 124 150)"/>`;
 let art=(m?circle(124,148,39,b):ring(124,150,59,b,7)+progress)+
 (done?path("M108 149l11 11 21-22",a,4):running?rect(112,135,8,30,c,2)+rect(128,135,8,30,c,2):path("M115 134l25 16-25 16Z",c,2,c))+
 t(219,115,"原片归档.zip",18,k)+t(216,177,s.n+"%",52,k,470)+mono(219,215,done?"COMPLETE":s.mode===2?"OFFLINE":running?"DOWNLOADING":"PAUSED",15,c)+(m?rect(219,235,198,5,b,3)+rect(219,235,s.n*1.98,5,c,3):"");
 return {html:'<svg viewBox="0 0 480 300">'+art+'</svg>',tick:running&&!done?()=>{s.n=Math.min(100,s.n+2);if(s.n===100)s.mode=0}:null,delay:115,note:"本地进度模拟，未下载文件。"};
});
taste("组件","hold","按住确认，松手还能反悔","长按 危险操作 删除 确认 按钮 鼠标取消","按住画面里的按钮一秒，先试提前松开，再试完整按住。","f0ece6 292623 b33b28 fffffb",[
 "长按蓄力|按住一秒才确认，提前释放、移出或失焦时清零。键盘提供二次确认。|适合低频高代价操作，需要替代长按的入口。",
 "二次确认|第一次点击仅进入待确认，再点一次才执行，取消时恢复原样。|给人时间读清后果，确认按钮要有明确动词。"],{n:0,held:false,ask:false,done:false},
({s,m,k,p,a,b,t,mid,rect,mask,circle,line,path,hit,btn,track,trigger})=>{
 const finish=()=>{s.held=false;s.done=true;s.n=100;s.ask=false},next=()=>{if(s.done){s.done=false;s.n=0}else if(s.ask)finish();else s.ask=true};
 const cancel=()=>{s.held=false;s.ask=false;s.n=0};btn(s.done?"还原示例":s.ask?"确认清空":"分步确认",next);if(s.ask||s.held)btn("取消",cancel);
 if(!m&&!s.done&&!s.ask)track(103,116,274,68,(u,v,z)=>{if(z==="down"){s.held=true;s.n=0;s.start=performance.now()}if((z==="cancel"||z==="up"||u===0||u===1||v===0||v===1)&&!s.done)cancel()},false,"pointer");
 else hit(103,116,274,68,"确认操作",next);
 let v=s.done?"已清空":s.ask?"确定清空 12 项？":m?"清空回收站":"按住清空",fg=c=>mid(240,157,v,19,c,550);
 let art=mid(240,76,s.done?"0 个文件":"12 个文件",17,k)+rect(103,116,274,68,s.done?k:b,34)+fg(s.done?b:a)+(!s.done?mask("hold",rect(103,116,274,68,b,34),rect(103,116,2.74*s.n,68,a)+mask("fill",rect(103,116,2.74*s.n,68,a),fg(b))):"")+mid(240,229,s.done?"点击还原":s.ask?"取消可回到上一步":m?"点击后再次确认":s.held?"松开取消 · "+s.n+"%":"持续 1 秒",14,k);
 return {html:'<svg viewBox="0 0 480 300">'+art+"</svg>",tick:s.held&&!m?()=>{s.n=Math.min(100,Math.floor((performance.now()-s.start)/10));if(s.n>=100)finish()}:null,delay:32,note:"仅模拟清空，不会访问文件。"};
});
taste("动效","copy","复制后的对勾，停留多久","按钮 提示 复制链接 成功 失败 状态 微交互","点复制，再切换到失败场景，留意反馈是否盖住原文。","eff0f4 242838 177154 ffffff",[
 "原位对勾|按钮图标在成功后变为对勾，1.6 秒后恢复；失败保持原文并提示手动复制。|视线留在操作点，短时间连续点击只保留最后一次反馈。",
 "下方提示|按钮位置和图标都不变，在下方保留一行可读反馈，成功自动收起，失败持续提示。|适合解释失败原因，占用额外一行空间。"],{ok:0,fail:false},
({s,m,k,a,b,p,rect,mid,t,path,mono,btn,hit,animate})=>{
 const run=()=>s.ok=s.fail?-1:1;
 btn("模拟复制",run);btn("模拟失败",()=>{s.ok=0;s.fail=!s.fail},s.fail);hit(343,112,57,56,"复制示例链接",run);
 let art=rect(60,103,360,74,b,15)+mono(86,146,"vibetaste.design/folio",17,k)+rect(348,117,46,46,s.ok===1&&!m?a:p,10)+
 (s.ok===1&&!m?animate("focus",path("M360 140l8 8 14-16",b,2.5)):path("M364 134h13v16h-13ZM368 130h13v16",k,1.8))+
 (s.ok<0?mid(240,212,"复制失败，请选中文字手动复制",15,"#983b27"):m&&s.ok===1?animate("lift",mid(240,212,"链接已复制",15,a)):"");
 return {html:'<svg viewBox="0 0 480 300" style="user-select:text">'+art+"</svg>",tick:s.ok===1?()=>s.ok=0:null,delay:1600,note:"模拟复制反馈，不改系统剪贴板。"};
});
taste("改造","loading","图片加载完，文字跳了多少","加载 占位图 骨架屏 版面偏移 CLS 图片 高度","点加载图片，盯住下面那行标题的位置。换做法再加载一次。","f1efe8 242926 b56038 fffefa",[
 "预留比例|按真实图片宽高预留容器，先显示低清色块，原图到位后仅改变清晰度。|正文和阅读位置不变，预览也提供构图线索。",
 "无占位|去掉预留高度，展示图片到位时标题被推开的距离。|用来复现跳动问题，正式页面应预留尺寸。"],{show:false},
({s,m,k,b,p,photo,mask,rect,btn,hit,t,mono,line,animate,endText})=>{
 const go=()=>s.show=!s.show;btn(s.show?"卸载图片":"加载图片",go);hit(42,22,396,256,"切换图片状态",go);
 let y=m&&!s.show?66:224;
 let pic=photo("tea",62,37,356,150);
 return rect(44,19,392,262,b,9)+(m&&!s.show?"":mask("guide",rect(62,37,356,150,b,4),s.show?animate("develop",pic):'<g style="filter:blur(8px)">'+pic+'</g>'))+t(63,y,"雾中的远岫",22,k,560)+mono(64,y+31,"FIELD NOTES    /    06",13,k)+endText(415,y+30,s.show?"已载入":"等待图片",13);
});
taste("视觉","contrast","底色变了，该用黑字还是白字","颜色 亮度 WCAG 对比度 文字 可读性 色卡","横拖色带，找到系统从白字切成黑字的位置；再试固定白字。","e6e5df 161719 c54323 ffffff",[
 "比较亮度|把色块转换为线性 sRGB 亮度，选择黑白之中对比度更高的一种。标出实测比值。|纯色不透明背景下有客观判断，照片需逐区域检测。",
 "固定白字|保持纯白文字，实时标出其对比度。低于普通文字 4.5 比 1 时显示警告。|可快速筛出不适合叠白字的品牌底色。"],{n:42},
({s,m,p,k,a,b,slide,track,t,mid,rect,repeat,line,mono,circle,ring})=>{
 const hex=n=>"#"+[.16+.72*n,.22+.67*n,.40+.38*n].map(c=>Math.round(c*255).toString(16).padStart(2,"0")).join("");
 slide("明度",0,100);track(36,29,408,242,u=>s.n=Math.round(u*100));
 const bg=hex(s.n/100),L=bg.slice(1).match(/../g).map(v=>parseInt(v,16)/255).reduce((sum,v,i)=>sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4),0),white=1.05/(L+.05),black=(L+.05)/.05,c=m||white>black?"#ffffff":"#000000",r=m?white:Math.max(white,black);
 return rect(0,0,480,300,bg)+t(33,161,"Aa",126,c,470)+mono(39,202,bg.toUpperCase(),17,c)+t(288,130,r.toFixed(2),46,c,550)+t(289,167,r<4.5?"普通文字未达标":"普通文字达标",16,c)+repeat(102,i=>rect(36+i*4,242,4.2,18,hex(i/101)))+ring(36+4.08*s.n,251,13,k,4)+ring(36+4.08*s.n,251,13,b,2.5);
});
taste("视觉","grain","一层颗粒要加在哪","纸张 噪点 质感 颗粒 渐变 印刷 背景","拖动颗粒强度，看看细线和小字是否也被覆盖。","ece6d6 24221e d04421 153852",[
 "只给底图加颗粒|把噪点裁进渐变圆盘，小字和辅助线保持独立清晰；固定随机种子避免闪烁。|有纸感，同时能看清编号和小字。",
 "全幅铺纹理|用同一随机种子和不透明度覆盖整个画面，连文字也参与混合。|适合模拟整张扫描件，细字最容易被吃掉。"],{n:28},
({s,m,k,a,b,p,uid,tint,paint,rect,circle,mask,slide,track,mono,t,line,serif})=>{
 slide("强度",0,80);track(0,20,480,260,u=>s.n=Math.round(u*80));
 let noise=`<filter id="${uid}paper"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="3" seed="4"/><feColorMatrix type="saturate" values="0"/></filter><rect width="480" height="300" filter="url(#${uid}paper)" opacity="${s.n/80}" style="mix-blend-mode:multiply"/>`;
 return tint("ink",["#f8ad64",a,"#842d42",b],true)+circle(291,147,131,paint("ink"))+(!m?mask("sun",circle(291,147,131,k),noise):"")+mono(27,38,"NO. 07",14,k)+serif(19,172,"Soleil",91,k)+line(27,211,453,211,k,.8)+t(28,253,"印刷色样",16,k,480)+mono(30,273,"OFFSET   /   90 GSM",12,k)+(m?noise:"");
});
taste("排版","highlight","划重点时，线从哪里落笔","下划线 高亮 文字 链接 动效 阅读","点击三个词组，观察下划线和底色如何切换。","f5f0e6 20201e b24a2e f0c875",[
 "手绘下划线|基于目标词宽绘制一段二次曲线，按阅读方向用 480 毫秒描完。只处理当前短语。|保留文字本身的墨色，适合少量批注。",
 "荧光底色|将高亮置于字形下方，覆盖下半行，不改变字重和行高。|多种语言混排时更稳定，底色不能压低对比。"],{i:1},
({s,m,k,p,a,b,path,line,hit,btn,rect,t,serif,mono,repeat,trigger})=>{
 const words=["温度","留白","分寸"];
 return mono(40,43,"NOTES    /    03",14,a)+repeat(3,i=>{
 const y=105+i*64,x=204;let go=()=>s.i=i;btn(words[i],go,s.i===i);hit(x-8,y-34,88,52,words[i]+"标注",go,s.i===i);
 return (i===s.i?(m?rect(x-4,y-17,73,24,b,2):`<path d="M${x-3} ${y+9} q32 -5 71 0" fill="none" stroke="${a}" stroke-width="2.6" stroke-linecap="round" pathLength="1" class="${trigger?"vt-ink":""}"/>`):"")+serif(41,y,["纸张自有","字间需要","落笔要有"][i],32,k)+serif(x,y,words[i]+"。",32,k)+mono(411,y,"0"+(i+1),14,a)});
});
taste("交互","anchor","缩放时，指针下的对象留在哪","画布 缩放 原点 放大 焦点 定位 锚点","点画面里的一处建筑，再放大。观察橙色十字有没有离开它。","e8e6db 123248 cc4828 fefcf6",[
 "以指针为锚|用屏幕坐标反算图内坐标，按新倍率重算偏移，保持锚点下的图形不动。|局部查看不必来回平移，边缘允许裁切。",
 "以画心为锚|缩放中心始终为画面中点，标记留在点击时的屏幕位置。|全局预览很自然，但靠边的主体可能移出视野。"],{x:324,y:106,n:125},
({s,m,k,b,a,p,track,slide,btn,rect,line,path,mono,repeat,ring,circle,hit})=>{
 slide("缩放",100,240,5,"n","%");btn("放大",()=>s.n=Math.min(240,s.n+40));btn("还原",()=>s.n=100);btn("换锚点",()=>{s.x=s.x>240?126:324;s.y=s.x>240?106:188;s.n=100});
 track(0,0,480,300,(u,v,z)=>{if(z==="down"){s.x=Math.round(u*480);s.y=Math.round(v*300);s.n=100}},false,"crosshair");
 const x=m?240:s.x,y=m?150:s.y;
 return `<g transform="translate(${x} ${y}) scale(${s.n/100}) translate(${-x} ${-y}) rotate(-14 240 150)">`+
 repeat(9,i=>repeat(6,j=>{let x=i*78-86,y=j*67-40;return rect(x,y,68,56,b,2)+rect(x+4,y+5,33,46,k+"42")+rect(x+41,y+5,21,22,k+"65")+rect(x+41,y+31,21,20,k+"24")}))+
 path("M-50 280Q148 130 286 215T530 74","#729da5",21)+path("M80 -80V400M394 -80V400",b,10)+"</g>"+ring(s.x,s.y,19,a,2)+line(s.x-25,s.y,s.x+25,s.y,a,1.5)+line(s.x,s.y-25,s.x,s.y+25,a,1.5)+rect(19,17,78,30,k,5)+mono(32,38,s.n+"%",16,b);
});
taste("动效","route","让一条路径带出方向","地图 路线 方向 描边 轨迹 里程 跑步","点重放，跟着橘色路线看到终点。切换成只移动光点。","142d31 f7efd9 ff975b 375760",[
 "画出路程|按累计距离对折线路径做描边动画，起点固定，终点到达后才亮起。|适合第一次解释路线，周围地形不需要跟着移动。",
 "只移动光点|完整路线始终保留，进度点沿同一路径按距离运动，结束后停住。|反复回看时，用户可以预知下一段方向。"],{n:64,go:false},
({s,m,k,a,b,p,repeat,path,circle,line,ring,btn,track,slide,mono,endText,pad,hit})=>{
 const play=()=>{s.go=!s.go;if(s.go){s.n=0;s.start=performance.now()}};
 btn(s.go?"暂停":"重放",play);hit(0,0,480,300,"播放或暂停",play);
 const pts=[[48,213],[109,198],[118,147],[167,137],[191,74],[221,96],[225,154],[289,178],[306,137],[334,129],[377,52],[431,75]],dist=[0];
 pts.slice(1).forEach(([x,y],i)=>dist.push(dist[i]+Math.hypot(x-pts[i][0],y-pts[i][1])));
 let total=dist.at(-1),v=s.n*total/100,j=Math.max(1,dist.findIndex(d=>d>=v)),f=(v-dist[j-1])/(dist[j]-dist[j-1]),[x,y]=pts[j].map((r,l)=>r*f+pts[j-1][l]*(1-f));
 let art=repeat(32,i=>path("M-70 "+(i*9)+"Q115 "+(i*15)+" 217 "+(i*11-40)+"T540 "+(i*9+26),b,.7))+
 path("M"+pts.join(" "),b,5)+`<path d="M${pts.join(" ")}" stroke="${a}" pathLength="100" stroke-linejoin="round" stroke-dasharray="${m?100:s.n} 100" stroke-width="4" fill="none"/>`+
 circle(48,213,6,k)+circle(431,75,7,s.n>=100?a:p)+ring(431,75,7,k,2)+circle(x,y,17,a+"47")+circle(x,y,7,k)+mono(26,36,"RIDGE   /   05",14)+endText(453,270,(s.n*.075).toFixed(2)+" km",21,k);
 return {html:'<svg viewBox="0 0 480 300">'+art+"</svg>",tick:s.go?()=>{s.n=Math.min(100,(performance.now()-s.start)/18);if(s.n>=100)s.go=false}:null,delay:24};
});
taste("交互","spotlight","密集照片墙，如何找回刚才那张","悬停 焦点 图片墙 网格 导航 图片选择","在九宫格中滑过，点击一张锁定，再移向另一张。","17191b fffdf4 efad63 383c41",[
 "暗下四周|指针经过时只降低相邻图亮度，点击锁定，移走指针仍保留。再次点选解除。|图片本身不会位移，适合密集选片。",
 "留一圈边|不改相邻图片亮度，目标图内绘制双色边框，锁定后加勾。|需要同时比较周围颜色时更可靠。"],{i:4,lock:false},
({s,m,k,p,a,b,tile,rect,mask,repeat,path,circle,mono,mid,pad,track,btn})=>{
 const flip=()=>s.lock=!s.lock;btn("上一张",()=>s.i=(s.i+8)%9,undefined,s.lock);btn("下一张",()=>s.i=(s.i+1)%9,undefined,s.lock);btn(s.lock?"解除锁定":"锁定",flip);
 track(63,12,354,252,(u,v,z)=>{let i=Math.min(2,Math.floor(u*3))+3*Math.min(2,Math.floor(v*3));if(!s.lock)s.i=i;if(z==="up")flip()},true,"pointer");
 return repeat(9,i=>{let x=65+i%3*118,y=14+Math.floor(i/3)*84;return mask("cell"+i,rect(x,y,114,80,k,4),tile(i,x,y,114,80)+
 (s.i===i?(m?`<rect x="${x+2}" y="${y+2}" width="110" height="76" rx="3" stroke="white" stroke-width="3" fill="none"/><rect x="${x+4}" y="${y+4}" width="106" height="72" stroke="black" fill="none"/>`:"")+(s.lock?circle(x+98,y+15,10,k)+path("M"+(x+93)+" "+(y+15)+"l4 4 6-8",p,2):""):m?"":rect(x,y,114,80,p+"9a")))})+mid(240,285,(s.lock?"已锁定":"选片")+"    /    "+pad(s.i+1),14,k);
});
