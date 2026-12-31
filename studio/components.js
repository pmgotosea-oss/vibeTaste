"use strict";
taste("组件","B02","按钮按下去有多深","按钮 手感 点击 触感 阴影 位移 像素","按住按键，移出后松开，再用空格确认。","e3e2dc 302e2a 879489 f7f5ed",[
 "硬阴影|按下时位移 5px，原 7px 实色投影同步缩至 2px。松开恢复，点击确认只执行一次。|适合游戏和玩具。密集工具栏会因大位移显得跳。",
 "只变色|不移动按钮，按住时反转前景与底色，松开恢复并保留确认文字。|适合精确点按，单靠颜色不宜表达持久状态。",
 "轻压|按下缩至 96%，120ms 内回弹，减弱动态时保留色差。|适合触摸，别把热区跟着缩小。"],{n:0},
({m,s,act,btn})=>{
 btn("清空计数",()=>s.n=0);
 return {html:`<div class="vt-pad" data-depth="${m}"><b>RETURN    /    ${String(s.n).padStart(2,"0")}</b>${act("确认　↵",()=>s.n++)}<span>PRESS   &   RELEASE</span></div>`,note:"已确认 "+s.n+" 次"};
});
taste("组件","D03","暂停键的光向","播放 暂停 计时器 拟物 软阴影","从暂停切回播放，遮住装饰看状态。","dce2e7 213748 b56036 ffffff",[
 "凹凸面|光从左上来，按下时把亮暗边改为内阴影，同时替换动作文字。|用于独立控制器。灰度边缘很淡时要留深色图标。",
 "平面|移除所有投影，用实心底、轮廓和播放状态区分操作。|适合高频操作，少一层材质更利于扫读。"],{i:1},
({m,s,act,btn})=>{
 btn(s.i?"暂停播放":"继续播放",()=>s.i=!s.i);
 return {html:`<div class="vt-pad vt-soft" data-flat="${m}"><b>STUDIO　/　07</b>${act(s.i?"Ⅱ":"▶",()=>s.i=!s.i,undefined,false,'aria-label="'+(s.i?"暂停":"继续")+'"')}<strong>${s.i?"播放中":"已暂停"}</strong></div>`};
});
taste("组件","A02","时间刻度，直接点还是逐格拨","时间轴 旋钮 导航 选片 固定指针","先找 19:30，再前后浏览两场。","202121 f2edda ff8a38 6b6b60",[
 "刻度直达|五个时刻提供直接选择，固定高亮指针，刻度带移动到选中值。|已知时间时点一次就能到。",
 "逐格拨动|用上一个和下一个控制刻度带，每次走一格，首尾禁用。|适合按顺序探索，长清单要补直达。"],{i:2},
({s,m,t,mid,rect,repeat,path,k,a,b,p,btn,pick,track,hit})=>{
 const slots="14:00/16:10/18:00/19:30/21:40".split("/");
 if(!m)track(0,143,480,122,(u,v,z)=>{if(z==='up')s.i=Math.max(0,Math.min(4,s.i+Math.round((u-.5)*4)))},false,'pointer');
 if(!m)pick(slots.join("/"));else{btn("← 前一场",()=>s.i--,undefined,!s.i);btn("后一场 →",()=>s.i++,undefined,s.i===4)}
 return rect(0,156,480,118,"#171818")+t(24,38,"FILM   /   "+(s.i+1),18,a)+mid(240,126,slots[s.i],82)+repeat(45,i=>rect(240+(i-22)*12,168,1,i%10===2?26:10,b))+slots.map((v,i)=>Math.abs(i-s.i)>1?'':mid(240+(i-s.i)*120,239,v,20,i===s.i?a:k)).join("")+path("M230 151h20l-10 17Z",a,1,a);
});
taste("组件","N03","换日期要不要保留时段","日历 预约 选择器 日期 时间 换场","选上午，再选 18 日，确认能否提交。","f4f3ee 253f37 984b2f e2e5dc",[
 "重新选时|切换日期时清空已选时段。未选时禁用确认，重新查询余量。|排班不固定时最稳妥，多一次选择。",
 "沿用可用项|切日后只保留当天仍开放的时段，不可用时清空并说明。|适合固定课表，必须以最新余量为准。"],{i:0,j:-1,done:false},
({s,m,k,a,b,mid,t,rect,repeat,btn,hit})=>{
 const time=["上午","下午"];
 repeat(4,i=>{let choose=()=>{if(!m||i===2&&s.j===0)s.j=-1;s.i=i;s.done=false};btn((16+i)+' 日',choose,i===s.i);hit(278,38+i*54,155,46,'选择 '+(16+i)+' 日',choose,i===s.i)});
 time.forEach((v,i)=>btn(v,()=>{s.j=i;s.done=false},i===s.j,s.i===2&&!i));
 btn("确认预约",()=>s.done=true,undefined,s.j<0||s.done);
 return t(30,48,"二月　/　FEB",24)+t(25,198,16+s.i,150,k,440)+repeat(4,i=>rect(278,38+i*54,155,46,i===s.i?k:b,6)+mid(355,69+i*54,(16+i)+" 日",23,i===s.i?"white":k))+t(32,266,s.done?"已预约 · "+time[s.j]:s.j<0?"请选择时段":"待确认 · "+time[s.j],23,a)+(s.i===2?t(275,269,"上午已满",21,k):"");
});
taste("组件","P03","选座与票面联动","选座 剧场 总价 座位 取消 多选","选两座，取消其中一个，核对座号和金额。","242624 f3f1e5 efbf83 424641",[
 "逐一列座|在舞台图标明排号和座号，票面同时列出所有选中座位和总价。|核对最清晰，座位多时需换行。",
 "合并数量|保留座位的选中标记，底部只列张数与总价。|浏览时省空间，付款前必须再展示详细座号。"],{seats:[1,4]},
({s,m,mid,rect,t,a,b,p,k,path,repeat,btn,hit,line,ring})=>{
 const label=i=>(i<4?"A":"B")+(i%4+1);
 const seats=s.seats;
 return path('M64 43Q240 3 416 43',a,1.5)+mid(240,51,'舞　台',14)+repeat(8,i=>{
 const x=90+i%4*100,y=108+Math.floor(i/4)*70+8*Math.abs(i%4-1.5),on=seats.includes(i);
 const choose=()=>{if(on)seats.splice(seats.indexOf(i),1);else seats.push(i)};btn(label(i),choose,on,i===2);if(i!==2)hit(x-35,y-26,70,52,'座位 '+label(i),choose,on);
 return rect(x-29,y-26,58,45,i===2?'#303230':on?a:b,10)+rect(x-27,y+22,54,5,i===2?'#303230':on?a:b,2)+mid(x,y+3,i===2?'×':label(i),17,on?p:k);
 })+t(24,268,!seats.length?"未选座":m?seats.length+" 张":seats.slice().sort().map(label).join(" "),seats.length>5?16:19)+t(450,268,"¥"+seats.length*60,28,a,700,"end");
});
taste("组件","J02","输错命令时，给一条出路","终端 搜索 指令 输入 帮助 新手","输入 work 回车，再故意输错一个字。","191e1d c6e6c7 f4f5ed 7c8d85",[
 "带示例|提供可点的 work 和 help 示例，和键盘共用解析逻辑，失败提示可用命令。|适合新用户，别遮挡主输入。",
 "纯输入|保留输入框与回车执行，未知命令返回清晰帮助。|熟悉命令的人更快，首次访问可能无从下手。"],{text:"work",log:"HELLO · 试试 work"},
({s,m,mono,t,a,k,edit,btn})=>{
 const run=()=>{const v=s.text.trim().toLowerCase();s.log=v==="work"?"01  字体研究  /  02  海报设计":v==="help"?"命令列表　work　help":"未找到，请输入 help"};
 edit("命令",14);btn("执行 ↵",run,undefined,false,"data-submit");
 if(!m)["work","help"].forEach(v=>btn(v,()=>{s.text=v;run()}));
 return mono(27,45,"LOCAL SHELL   /   01")+mono(27,121,"> "+s.text+"_",32,a)+t(27,188,s.log,22)+mono(27,261,m?"ENTER TO RUN":"[ work ]    [ help ]",20);
});
taste("组件","H03","织样编辑与反悔","像素 网格 编辑 撤销 导出 SVG","改三针，撤回一针并导出，检查文件。","203936 f0e9d8 e29a6d 306752",[
 "逐步撤销|按编辑顺序记录每次落针，撤销仅回退最后一针，导出使用当前快照。|精修图案时可保留此前的工作。",
 "整幅还原|提供回到原样的入口，与清空图案分开标明，导出当前快照。|试色时直接，但要重新做之前的修改。"],{bits:341,past:[]},
({s,m,rect,k,a,b,mid,repeat,btn,hit})=>{
 const cells=()=>repeat(9,i=>rect(139+i%3*69,30+Math.floor(i/3)*69,62,62,s.bits&(1<<i)?a:k,5)+mid(170+i%3*69,69+Math.floor(i/3)*69,i+1,21,"#20291e"));
 repeat(9,i=>{const go=()=>{s.past.push(s.bits);s.bits^=1<<i};btn(i+1,go,!!(s.bits&(1<<i)));hit(139+i%3*69,30+Math.floor(i/3)*69,62,62,'翻转第 '+(i+1)+' 针',go,!!(s.bits&(1<<i)))});
 btn(m?"还原整幅":"撤销一针",()=>{if(m){s.bits=341;s.past=[]}else s.bits=s.past.pop()},undefined,!s.past.length);
 btn("导出 SVG",()=>{
 const link=document.createElement("a");link.download="weave.svg";
 link.href="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="135 25 210 210">'+cells().replace(/<text[^>]*>.*?<\/text>/g,"")+'</svg>');link.click()});
 return cells()+mid(240,270,"第 "+s.past.length+" 针　/　WEAVE",20);
});
taste("组件","N02","光圈盘的吸附刻度","相机 参数 滑块 刻度 仪表 金属","先选 f/4，再比较相邻档的进光量。","181b22 f3f2ee ff9a45 6478aa",[
 "整档吸附|滑杆只停在有效档位，刻度、光圈、进光量用同一数据更新。|适合实际设备的离散选项。",
 "连续预览|连续调整孔径，并同步计算相对进光量，标明模拟值。|便于理解规律，不能暗示设备支持全部数值。"],{n:3},
({s,m,slide,repeat,path,rect,circle,mid,t,a,k,b,p,track,ring,mono,line,tint,paint,mask})=>{
 slide("档位",0,6,m?.1:1);
 track(34,20,254,254,(u,v)=>{let r=Math.atan2(u-.5,.5-v)*180/Math.PI;let n=Math.max(0,Math.min(6,(r+135)/45));s.n=m?Math.round(10*n)/10:Math.round(n)},false,'grab');
 const n=m?s.n:Math.round(s.n),f=1.4*2**(n/2);
 return tint('steel',['#5b606a','#23262a','#474b52'],true)+circle(161,148,130,paint('steel'))+ring(161,148,131,'#858992',1)+repeat(64,i=>`<g transform="rotate(${i*5.625} 161 148)">${rect(160,23,2,i%8?9:20,k)}</g>`)+circle(161,148,97,'#08090a')+ring(161,148,91,'#696a6f',1)+mask('blades',circle(161,148,87,k),repeat(9,i=>'<g transform="rotate('+(i*40+n*6)+' 161 148)">'+path('M161 148L161 52Q213 50 258 137Z','#676b71',.7,i%2?'#393c43':'#272c33')+'</g>'))+circle(161,148,80*1.4/f,'#0d111a')+ring(161,148,80*1.4/f,'#727b8d',1)+mono(312,69,'APERTURE',13,k)+`<g transform="rotate(${n*45-135} 161 148)">${path("M152 45h18l-9 18Z",a,2,a)}</g>`+t(308,123,"ƒ/"+f.toFixed(1),43)+t(308,177,(100/2**n).toFixed(1)+"%",29,a)+t(308,211,"相对进光量",15);
});
