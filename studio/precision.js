"use strict";
taste("排版","fontaxis","一根字重轴，两种标题气质","可变字体 variable font 粗细 英文 字重 海报","在字面上左右拖动，找出细笔画仍然清楚的最轻一档。","efe7d8 27251f c14829 d4c8b6",[
 "连续字重|字体使用 Inter 可变字重轴，100 到 900 连续映射到拖动位置。固定起始基线，保留两侧安全区。|适合标题试排，字面会随粗细略微变宽。",
 "分档字重|把连续输入就近吸附到 300、450、600、800 四档，用数字标明实际采用的值。|适合为产品挑选可重复使用的有限字阶。"],{n:375},
({s,m,k,p,a,b,t,track,slide,mono,endText,line,repeat,rect,circle})=>{
 slide("字重",100,900,5);track(24,0,432,300,u=>s.n=100+5*Math.round(u*160));
 const n=m?[300,450,600,800].reduce((l,r)=>Math.abs(s.n-l)<Math.abs(s.n-r)?l:r):s.n;
 return mono(27,37,"INTER  /  VARIABLE",14)+endText(452,37,"wght   "+n,16,a)+line(26,59,454,59,b)+line(26,205,454,205,b)+
 `<text x="18" y="205" fill="${k}" font-family="VT Inter,Arial" font-size="162" letter-spacing="-11" font-weight="${n}">Graft</text>`+
 repeat(81,i=>rect(24+i*5.4,245,1,i%10?7:17,k))+rect(22+432*(n-100)/800,237,4,33,a,1)+mono(24,286,"100",12)+endText(456,286,"900",12);
});
taste("排版","punct","引号要不要探出左边界","悬挂标点 字距 中文排版 引文 对齐","切换开头的标点，观察第一行汉字和第二行的左边缘。","f4efe3 242721 b63524 ccc3ae",[
 "悬挂标点|单独测量行首开引号，将其放进左侧留白，第一枚汉字仍落在正文起线。|大字号引文左边缘更齐，窄边栏要预留一字。",
 "标点进栏|标点占一字格，和正文一起进入版心，保持整行边界。|适合严格的方格版式，引文首字会缩进一格。"],{i:0,n:31},
({s,m,k,p,a,b,repeat,mono,serif,pick,slide,line,t})=>{
 pick("双引号/书名号/单引号");slide("字号",24,36);
 const ch=["“”","《》","‘’"][s.i],x=80,y=119;
 return mono(28,37,"MARGIN    /    01",13,a)+line(x,58,x,244,a+"99",.8)+line(30,251,450,251,b)+
 serif(m?x:x-s.n,y,ch[0],s.n,a)+serif(m?x+s.n:x,y,"风从书页里",s.n,k)+serif(x,y+s.n*1.7,"吹过整个夏天。"+ch[1],s.n,k)+t(80,276,"卷一　　　夏日札记",13);
});
taste("排版","kern","把 VA 中间的白收回来","西文 字偶距 字距 字体 光学对齐 Logo 字间距","盯着 V 和 A 之间的三角空隙，向左拖，再看看后面的字。","212d37 f2ead8 f19b69 51616b",[
 "只调字偶|只让 A 及其后所有字平移同一距离，其他相邻间隔不变，用竖线标记调整处。|解决局部负空间，适合固定字标。",
 "整行追踪|将同一增量加到每一组字间距上，末字累计位移，首字不变。|整体节奏改变，检查末尾是否逼近边缘。"],{n:-12},
({s,m,k,p,a,b,slide,track,mono,line,repeat,serif,endText})=>{
 slide("字距",-18,10);track(40,45,400,201,u=>s.n=Math.round(-18+u*28));
 return mono(32,38,"OPTICAL   /   AV",14,a)+endText(447,38,(s.n>0?"+":"")+s.n+" px",15,k)+line(29,197,451,197,b)+line(29,110,451,110,b)+
 repeat(4,i=>serif([36,124,214,294][i]+s.n*(m?i:i?1:0),197,"VALE"[i],129,k))+
 line(124+s.n,78,124+s.n,225,a,1)+line(124,226,124,245,b)+line(124+s.n,235,124,235,a,2)+mono(31,273,m?"TRACKING":"KERNING",14,a);
});
taste("排版","measure","数字变长，单位站在哪里","大数字 中英文 基线 参数 单位 对齐","把读数从一位拖到三位，再换单位，留意单位与数字的底边。","e5e6dd 233329 9a432f bdc5b9",[
 "跟随基线|数值和单位共用基线，间隔按数字字号的 10% 计算，单位字号保持不变。|读者能把数值和单位视为一组。",
 "固定单位栏|数字右对齐到固定列，单位占单独一栏，不随读数长度移动。|适合多行仪表，左端留白会有变化。"],{n:38,i:0},
({s,m,k,p,a,b,slide,pick,t,repeat,rect,line,mono,endText,track})=>{
 pick("温度/湿度");slide("数值",1,120);track(36,210,406,76,u=>s.n=1+Math.round(u*119));
 let v=s.i?Math.min(100,s.n):s.n,str=String(v),width=str.length*69,x=m?327-width:35;
 return mono(35,46,s.i?"HUMIDITY":"TEMPERATURE",15)+endText(444,46,"ROOM   /   01",13)+line(35,203,445,203,b)+
 repeat(str.length,i=>t(x+i*69,191,str[i],112,k,420))+t(x+width+11,191,s.i?"%":"°C",36,a)+repeat(61,i=>rect(36+i*6.8,229,2,i%5?10:24,b))+rect(35+408*v/120,220,4,42,a,2);
});
taste("改造","decimal","一列数字，先找小数点","报表 表格 金额 右对齐 小数位 数字 字体","把第二笔从 9.8 改成 1200，观察整数和小数的分界。","f0eee6 151d1e b6482a d8d4c7",[
 "锚定小数点|独立排整数和小数部分，整数向右、小数向左。整数无小数时仍保留小数位置。|适合精度不同的用量表，位数相差大也能比较。",
 "整串右对齐|完整数字串按右缘对齐，不补末尾零，保留原输入精度。|同精度金额很稳，不同精度时小数点会漂移。"],{i:0},
({s,m,k,a,b,t,mono,line,endText,repeat,pick})=>{
 pick("9.8/1200/0.025");
 return t(44,52,"纸张用量",23,k,570)+endText(432,51,"重量 / kg",14)+line(42,74,435,74,k)+
 ["125.45",["9.8","1200","0.025"][s.i],"7","54.08"].map((v,i)=>{let y=112+43*i,[l,r]=v.split("."),c=i===1?a:k;return t(44,y,["米色书纸","铜版纸","压纹纸","牛皮纸"][i],16,c)+
 (m?endText(431,y,v,21,c):endText(372,y,l,21,c)+(r?t(372,y,"."+r,21,c):""))+line(44,y+14,435,y+14,b)}).join("")+(!m?line(374,80,374,261,a+"55"):"");
});
taste("排版","truncate","很长的文件名，省略哪一截","溢出 省略号 截断 版本区分 列表 文字","缩窄文件栏，看看还能不能区分送印版和校样版。","252830 f1f3f7 b9c7fd 363b48",[
 "保留首尾|文件名按可用字格截取，末端保留用途和扩展名，中间用一个省略号。完整名称另行提供。|适合收尾处包含版本号和格式的文档。",
 "保留开头|从右侧截断，始终展示前缀并预留省略号，选中行显示全名。|适合首字具有区分度的题名，这组文件会难以分辨。"],{n:11,i:0},
({s,m,k,p,a,b,mono,rect,t,repeat,hit,btn,slide,track,line})=>{
 const rows=["春季植物图鉴第一卷送印版","春季植物图鉴第一卷校样版","春季植物图鉴第一卷存档版"];
 slide("可见字格",8,17);track(113,42,228,179,u=>s.n=8+Math.round(u*9),false,"ew-resize");
 btn("查看下一行",()=>s.i=(s.i+1)%3);let w=44+s.n*20;
 return mono(35,35,"INDEX   /   PDF",14,a)+repeat(3,i=>{let str=rows[i],v=s.n>=15?str+".pdf":m?(str+".pdf").slice(0,s.n-1)+"…":str.slice(0,s.n-6)+"…"+str.slice(-3)+".pdf";
 hit(35,56+55*i,68,46,"选择文件 "+(i+1),()=>s.i=i);
 return rect(35,56+55*i,w,46,i===s.i?b:p,6)+t(50,86+55*i,v,18,i===s.i?a:k)})+line(35+w,53,35+w,219,a)+t(35,264,rows[s.i]+".pdf",17,k);
});
taste("动效","curve","同样半秒，为什么一个更利落","贝塞尔 动画 曲线 缓动 速度 easing 小球","拖动控制点，再点播放，看下方小球如何起步和刹车。","15171d f7f7f7 c8ed94 333840",[
 "自定缓出|横轴表示时间，纵轴表示位移。起始控制点可拖，终点控制点固定在终点，运动耗时 500 毫秒。|在一半时间内走完大段距离，末尾有余量停稳。",
 "匀速基准|保留同样的起点、终点和 500 毫秒时长，改为线性时间函数。|测量距离容易，界面元素停下时会显得突然。"],{n:18,y:86,i:0},
({s,m,k,p,a,b,rect,path,repeat,line,circle,ring,slide,btn,track,t,mono,hit,trigger})=>{
 slide("时间",0,100);slide("位移",0,100,1,"y");const play=()=>s.i++;btn("播放半秒",play);hit(22,230,436,55,"播放运动",play);
 track(38,36,210,168,(u,v)=>{s.n=Math.round(100*u);s.y=Math.round(100-100*v)},false,"crosshair");
 const x=38+s.n*2.1,y=204-s.y*1.68,fn=m?"linear":"cubic-bezier("+s.n/100+","+s.y/100+",1,1)",replay=trigger&&s.i;
 return repeat(7,i=>line(38+35*i,36,38+35*i,204,b)+line(38,36+28*i,248,36+28*i,b))+
 (m?line(38,204,248,36,a,3):line(38,204,x,y,k+"99",1)+path("M38 204C"+x+" "+y+" 248 36 248 36",a,3)+circle(x,y,7,a)+ring(x,y,12,a+"66"))+
 circle(38,204,4,k)+circle(248,36,4,k)+mono(285,70,"DURATION",14,a)+t(282,119,"500",46,k)+t(374,119,"ms",18)+mono(285,165,m?"LINEAR":s.n/100+" , "+s.y/100,15)+
 line(38,254,441,254,b,3)+`<g style="--from-x:-403px;${replay?"animation:vt-shift .5s "+fn:""}">`+circle(replay?441:38,254,13,a)+"</g>"+ring(441,254,13,a,1);
});
taste("视觉","donut","悬停图例，扇区该不该动","饼图 圆环 数据 图例 高亮 占比","沿右侧图例上下移动，注意百分比与扇区的对应。","f0f0ea 1c3330 497969 c9cfbf",[
 "降低其余项|选中扇区保持原位，其余扇区降到 25% 不透明度。圆心显示当前占比。|适合精确看比例，不会改变圆环的几何关系。",
 "扇区外移|活动扇区沿中线外移 9px，其他扇区保留颜色，图例同步加粗。|对比色不足时仍可定位，外移距离不宜过大。"],{i:0},
({s,m,k,p,a,b,t,mid,path,track,pick,repeat,circle,move,endText})=>{
 const items=["自然光","棚拍","夜景","其他"],v=[46,24,19,11],colors=["#275749","#c16b38","#5379ab","#9d8765"];
 pick(items.join("/"));track(282,55,175,196,(u,y)=>s.i=Math.min(3,Math.floor(y*4)),true,"pointer");
 let start=-Math.PI/2;
 return repeat(4,i=>{let end=start+v[i]*Math.PI/50,cen=(start+end)/2,r=m&&s.i===i?9:0,point=u=>(145+90*Math.cos(u))+" "+(150+90*Math.sin(u));
 let arc=move(r*Math.cos(cen),r*Math.sin(cen),`<path d="M${point(start+.02)}A90 90 0 0 1 ${point(end-.02)}" fill="none" stroke="${colors[i]}" stroke-width="44" opacity="${m||s.i===i?1:.25}"/>`);start=end;
 return arc+circle(298,79+i*49,5,colors[i])+t(314,85+i*49,items[i],16,k,s.i===i?660:400)+endText(443,85+i*49,v[i]+"%",15,k)})+mid(145,155,v[s.i]+"%",35,k)+mid(145,182,items[s.i],14,k);
});
taste("视觉","heat","一格热力图里藏着哪一天","日历 热力图 悬浮 数据 贡献图 读数","扫过不同深浅的格子，比较离散分档和连续色阶。","142324 f1f6ea cbee95 263b39",[
 "五档阶梯|空值单独着色，正数按四档映射。悬停和键盘选择都显示日期与确切分钟数。|快速寻找活跃周期，不依赖颜色读精确值。",
 "连续亮度|非零值在固定范围内连续映射至亮度，色域不随选中格子变化。|小幅变化更平滑，低对比时需保留边框和读数。"],{n:72},
({s,m,k,p,a,b,rect,track,slide,t,mono,repeat,pad,endText})=>{
 const mins=i=>Math.floor(Math.abs(56*Math.sin(i*.137)*Math.cos(i*3.7))),v=mins(s.n);
 slide("第几天",1,112);track(40,79,400,175,(u,y)=>s.n=Math.min(15,Math.floor(16*u))*7+Math.min(6,Math.floor(y*7))+1,true,"crosshair");
 const date=new Date(Date.UTC(2026,5,s.n));
 return mono(40,48,"READING   /   "+pad(date.getUTCMonth()+1)+"."+pad(date.getUTCDate()),16)+endText(435,50,v+" min",25,a)+
 repeat(112,i=>{let x=40+Math.floor(i/7)*25,y=79+(i%7)*25,n=mins(i+1),c=m?a+Math.round(30+225*n/56).toString(16).padStart(2,"0"):[b,"#325241","#4b875e","#82bc6b",a][Math.ceil(n/14)];return(s.n===i+1?rect(x-2,y-2,24,24,k,5):"")+rect(x,y,20,20,n?c:b,4)})+t(40,280,"16 周阅读记录",13)+endText(438,280,"2026",13);
});
taste("改造","baseline","同一组柱子，差距到底多大","柱状图 纵轴 误导 数据 可视化 比较 截断","打开并排对照，拖动截断基线到 90，比较同一组数看起来差多少。","eeeae0 25271e ba4824 ccc7ba",[
 "从零开始|柱形高度按零到一百的统一刻度映射，末端直接标注原数值，不因选区改变比例。|整体规模一眼可比，细微变化用数字补充。",
 "截断纵轴|把纵轴下限显式标在左侧并画出折断符，显示截断后柱长带来的夸张差异。|用来识别视觉误导。表达微差时更适合改成点图。"],{n:88},
({s,m,k,a,b,t,mid,repeat,rect,line,slide,path,endText,track})=>{
 slide("截断基线",0,90);track(0,70,100,175,(u,v)=>s.n=Math.round(90*(1-v)),false,"ns-resize");
 const floor=m?s.n:0;return t(33,40,"准时率",19)+t(107,40,m?"从 "+floor+" 起算":"零基线固定",14,a)+endText(446,40,"相差 4 个百分点",14,a)+line(82,79,446,79,b)+line(82,242,446,242,k)+endText(68,84,"100",14)+endText(68,247,floor,14)+
 (floor?path("M76 239l6-6 5 6 6-6",a,2):"")+[92,96].map((v,i)=>{let h=(v-floor)*163/(100-floor),x=134+i*153;return rect(x,242-h,102,h,i?a:k,3)+mid(x+51,232-h,v+"%",17)+mid(x+51,271,i?"本月":"上月",15)}).join("");
});
