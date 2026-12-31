"use strict";
// Mouse and keyboard operations on a real desktop work surface.
taste("交互","reorder","拖动一行，插到哪里","拖放 排序 歌单 列表 交换 占位","按住任意一行往下拖过两行。松手前，看看原来的第二行去了哪里。","18191d f7f6f1 f3bf87 303137",[
 "腾出插槽|拖动中预先空出目标行，其他条目顺移，松手才写入最终序列。|适合歌单和大纲，插入不会打乱其余顺序。",
 "两项互换|保留无关项目的位置，只交换源和目标两行。落点显示将换入的条目。|适合有固定槽位的列表，跨越多行时区别明显。"],{items:[0,1,2,3],i:1,to:1,drag:false},
({s,m,k,p,a,b,track,btn,t,rect,repeat,line,circle,mid,mono,hit,pad})=>{
 const place=(from,to)=>{let list=s.items.slice();if(m)[list[from],list[to]]=[list[to],list[from]];else list.splice(to,0,list.splice(from,1)[0]);return list};
 const commit=i=>{s.items=place(s.i,i);s.i=s.to=i;s.drag=false};
 track(40,45,400,216,(u,v,z)=>{let i=Math.min(3,Math.floor(v*4));if(z==="down"){s.i=i;s.drag=true} s.to=i;if(z==="up")commit(i)},false,"grab");
 btn("选下一行",()=>s.i=(s.i+1)%4);btn("上移",()=>commit(s.i-1),undefined,!s.i);btn("下移",()=>commit(s.i+1),undefined,s.i===3);
 const list=place(s.i,s.drag?s.to:s.i);
 return mono(48,29,"QUEUE   /   04",13,a)+list.map((j,i)=>{
 let y=45+i*54,on=i===(s.drag?s.to:s.i),c=on?p:k;
 return rect(40,y,400,49,on?a:b,8)+repeat(6,l=>circle(59+l%2*5,y+19+Math.floor(l/2)*5,1.25,c))+
 mono(86,y+30,pad(j+1),15,c)+t(128,y+31,["North Pier","Sunday Paper","Morning Fog","At Sea"][j],18,c)+mono(372,y+30,["3:45","5:28","4:01","3:57"][j],14,c)+(on?repeat(5,j=>rect(322+j*4,y+16+4*Math.cos(j*4),2,18-8*Math.cos(j*4),c,1)):"")
 }).join("")+mid(240,285,s.drag?"松开以放到第 "+(s.to+1)+" 行":"已选第 "+(s.i+1)+" 行",12,k);
});
taste("组件","column","拖窄表格，先藏哪一列","表格 拖拽 列宽 文件管理器 元数据 表头","拖动标题右侧的蓝线，尝试读出最长文件的后缀和大小。","eef1f5 252930 3c68ce ffffff",[
 "优先保留文件名|放宽文件名时，剩余宽度不足就隐藏日期列，大小始终可读。|适合靠文件名查找，删除前还要确认版本。",
 "三列常驻|保持日期和大小的最小宽度，到达限制后停止拖动。名称过长保留扩展名。|适合核对最近改动时间，列宽可调范围更小。"],{n:207},
({s,m,k,p,a,b,t,rect,line,repeat,slide,track,endText,circle,mono})=>{
 slide("名称列",127,304);track(157,43,177,206,u=>s.n=Math.round(127+177*u));
 const w=Math.min(m?227:304,s.n),x=30+w;
 return rect(23,37,434,225,b,12)+rect(33,48,414,37,p,7)+
 repeat(5,i=>{const y=72+i*40,names=["文件名","水面之下_试印稿.pdf","山川田野_第三版.zip","装帧说明.txt","书封网格.svg"],pair=names[i].split("."),limit=Math.floor((w-79)/15);
 return (i?rect(46,y-12,13,16,["", "#ef9d8b","#eabe68","#94bda7","#7ca4ee"][i],2):"")+t(i?70:46,y,i&&pair[0].length>limit?pair[0].slice(0,limit)+"…."+pair[1]:names[i],i?14:13,k,i?430:560)+
 (w<228?t(x+12,y,["最近修改","今天 13:20","昨天 17:30","周二 14:11","周一 09:45"][i],13,k):"")+endText(430,y,["大小","2.4 MB","318 MB","34 KB","12 KB"][i],13,k)})+line(x,50,x,244,a,1.5)+rect(x-4,56,8,21,a,4)+mono(x-24,282,w+" px",13,a);
});
taste("交互","command","键盘能走完一次搜索吗","命令面板 搜索 键盘 上下键 回车 快捷操作","输入「图」，按上下方向键选中一项，回车执行。再试「纸」。","202126 eaeaed b5beff 373841",[
 "包含匹配|按命令完整名称和同义词匹配，上下键循环移焦，回车只执行当前条目，无结果时禁用。|只记得动词或对象也能找到，别让无结果触发上次命令。",
 "从头匹配|先去除首尾空格，再从命令名首字匹配，键盘路径保持一致。|熟悉命令的用户能迅速缩小范围，代价是需要记住名字。"],{text:"",i:1,done:""},
({s,m,k,b,a,p,t,rect,repeat,line,mid,ring,edit,btn,hit,endText})=>{
 const rows=["新建画板","导出图片","复制图层","导入文件"].filter((v,i)=>m?v.startsWith(s.text.trim()):(v+["白纸","下载","副本","打开"][i]).includes(s.text.trim()));
 const n=rows.length,i=n?s.i%n:0,go=j=>{s.i=j;s.done=rows[j]||""};
 edit("查找命令",12);btn("↑",()=>s.i=(i+n-1)%n,undefined,!n,"data-up");btn("↓",()=>s.i=(i+1)%n,undefined,!n,"data-down");btn("执行 ↵",()=>go(i),undefined,!n,"data-submit");
 return rect(53,25,374,239,"#2a2b32",13)+ring(83,55,8,k,1.7)+line(88,61,95,68,k,2)+t(109,61,s.text||"搜索命令…",16,s.text?k:"#adb0bf")+line(69,83,411,83,"#454751")+
 (n?repeat(n,j=>{hit(65,91+41*j,350,39,rows[j],()=>go(j));return (i===j?rect(65,91+41*j,350,39,b,7):"")+t(82,117+41*j,rows[j],16,i===j?a:k)+endText(392,117+41*j,i===j?"↵":"",18,a)}):mid(240,176,"没有匹配，试试「导出」",16,k))+mid(240,286,s.done?"模拟执行 · "+s.done:"↑ ↓  选择　　 ↵  执行",13,a);
});
taste("交互","tags","一次粘贴多个标签","标签 输入 粘贴 去重 逗号 token","粘贴「摄影，色彩，摄影」，按回车，再点掉一枚标签。","e4ede7 1a4337 285949 fffffe",[
 "拆分去重|识别中英文逗号，修剪首尾空格，按出现顺序去重，空标签不入列。一次最多保留六项。|从表格搬运关键词只需一次确认，达到上限要给提示。",
 "整条保留|仅修剪首尾空格，保留内容中的逗号，完整文本去重。|适合带标点的短语，避免误拆作品名。"],{tags:["纸张","字体","摄影"],text:"摄影，色彩，摄影",note:""},
({s,m,k,a,b,p,hit,btn,edit,t,rect,line,repeat,mid,endText})=>{
 edit("标签",12);btn("添加 ↵",()=>{let list=(m?[s.text]:s.text.split(/,|，/)).map(v=>v.trim()).filter(Boolean),all=[...new Set([...s.tags,...list])];s.note=all.length>6?"最多六项，超出部分未加入":"新增 "+(all.length-s.tags.length)+" 项";s.tags=all.slice(0,6);s.text=""},undefined,false,"data-submit");
 let chips=s.tags.map((tag,i)=>{let remove=()=>{s.tags.splice(i,1);s.note="已移除 "+tag};btn("移除 "+tag,remove);let x=53+i%3*127,y=111+Math.floor(i/3)*43;hit(x,y,117,34,"移除标签 "+tag,remove);return rect(x,y,117,34,p,17)+t(x+12,y+22,tag.length>5?tag.slice(0,4)+"…":tag,14,k)+t(x+92,y+22,"×",18,k)}).join("");
 return {html:'<svg viewBox="0 0 480 300">'+rect(30,41,420,219,b,17)+t(54,83,"作品标签",19,k,590)+endText(427,83,s.tags.length+" / 6",14,a)+chips+line(53,197,426,197,p)+t(54,232,s.text||"输入新标签",15,s.text?k:"#737c76")+endText(423,232,"↵",21,a)+"</svg>",note:s.note||s.tags.join(" · ")};
});
taste("改造","rename","改文件名，后缀跟着丢了","重命名 文件 扩展名 双击 输入 保存","输入「封面定稿」并确认，再换做法重新保存，核对后缀。","eef0f5 222e43 4464b5 d5def0",[
 "锁住后缀|主名可编辑，扩展名保留为单独的只读片段。粘贴同名后缀时去除重复，拒绝空主名。|不会因为全选改名而丢掉文件类型。",
 "允许改格式名|整个名称可编辑，失去原后缀时先显示警告，确认后仅修改名称，不转换文件。|适合需要改扩展名的高级场景，必须说明后果。"],{text:"封面定稿",file:"初稿.psd",warn:false},
({s,m,k,a,b,p,rect,t,mid,edit,btn,mono,path})=>{
 const name=s.text.trim(),stem=name.replace(/\.psd$/i,""),next=m?name:stem+".psd",warning=m&&!/\.psd$/i.test(name),pending=warning&&s.warn===next;
 edit("新名称",15);btn(pending?"仍然改名":"确认改名",()=>{if(warning&&!pending)s.warn=next;else{s.file=next;s.warn=false}},undefined,!stem,"data-submit");
 return path("M202 35H252L278 61V130H202Z","#ffffff",1,"#ffffff")+path("M252 35V61H278",b,1,b)+rect(191,79,71,34,"#162f54",5)+mid(226,102,"PSD",19,"#98d9ff")+mid(240,158,s.file,16,k)+rect(59,177,362,47,"#ffffff",8)+t(76,207,(m?name:stem)||"请输入名称",16,k)+(m?"":rect(349,182,66,37,b,5)+mid(382,206,".psd",15,k))+mid(240,255,pending?"会失去原后缀，文件内容不会转换":!stem?"名称不能为空":m?"编辑完整文件名":"只修改主文件名",14,pending?"#b44121":a);
});
taste("交互","multiselect","选一段，还是逐个点","列表 Shift 连选 批量 多选 文件夹","先点第二行，按住 Shift 再点第四行。也可以用下面的连选开关。","f3f2ee 242322 3654bd e4e9ff",[
 "从锚点连续选|普通点击切换单项并记录锚点，按 Shift 点击时替换为闭区间，反向选择同样生效。|整理成组文件时省去多次勾选，锚点保持不动。",
 "独立勾选|每行单独切换，无论是否按 Shift 都保留其他选择。|适合稀疏选择，误触不会改掉一整段。"],{bits:6,anchor:1,range:false},
({s,m,k,a,b,p,repeat,rect,path,track,btn,t,endText,mono})=>{
 const go=(i,shift)=>{if(!m&&(s.range||shift)){let l=Math.min(i,s.anchor),h=Math.max(i,s.anchor);s.bits=(2**(h-l+1)-1)<<l}else{s.bits^=1<<i;s.anchor=i}};
 track(55,56,370,210,(u,v,z,e)=>{if(z==="up")go(Math.min(4,Math.floor(v*5)),e.shiftKey)},false,"pointer");
 btn("连选",()=>s.range=!s.range,s.range,!!m);
 return rect(39,15,402,269,"white",15)+t(68,45,"底片清单",16,k,590)+endText(404,45,"已选 "+s.bits.toString(2).replaceAll("0","").length+" 项",13,a)+repeat(5,i=>{
 let y=56+i*42,on=!!(s.bits&1<<i);btn("第 "+(i+1)+" 行",()=>go(i,false),on);
 return rect(54,y,372,40,on?b:"white",5)+rect(69,y+11,18,18,on?a:"#dddddb",4)+(on?path("M73 "+(y+20)+"l4 4 7-8","white",2):rect(70,y+12,16,16,"white",3))+mono(104,y+25,"IMG_037"+i+".RAW",16)+endText(405,y+25,s.anchor===i&&!m?"锚点":(24+i)+".6 MB",13,s.anchor===i&&!m?a:"#666762")});
});
taste("改造","delete","删掉一张图，给几秒后悔","撤销 删除 照片 恢复 弹窗 提示条","移除中间一张照片，试试恢复。倒计时结束后再操作一次。","efece6 2a2926 a34c31 ffffff",[
 "撤销窗口|立即移除并保留原位置五秒，显示撤销和剩余秒数。到期后只能从回收站还原。|适合可逆操作，删除后不用反复确认。",
 "先确认|先显示明确的文件名与确认操作，取消不改变原列表。确认后依然可以从回收站恢复。|停顿能减少误删，也会打断连续整理。"],{removed:false,wait:0,confirm:false},
({s,m,k,a,b,p,tile,rect,mask,btn,hit,t,endText,repeat,mid})=>{
 const undo=()=>{s.removed=false;s.confirm=false;s.wait=0};
 const drop=()=>{if(m&&!s.confirm)s.confirm=true;else{s.removed=true;s.confirm=false;s.wait=m?0:5}};
 const label=s.removed?s.wait?"撤销":"从回收站恢复":s.confirm?"确认移除":"移除 02",go=s.removed?undo:drop;
 btn(label,go);if(s.confirm)btn("取消",undo);
 hit(288,212,143,57,label,go);
 const body=[2,0,5].map((j,i)=>{if(i===1&&s.removed)return "";let x=36+140*i+(s.removed?(i===2?-70:70):0);return mask("photo"+i,rect(x,38,128,130,b,6),tile(j,x,38,128,130))+t(x,190,"0"+(i+1)+"  /  JPG",13,k)}).join("")+
 rect(33,211,414,57,k,10)+t(52,245,s.removed?s.wait?"已移除 02 · "+s.wait+" 秒":"已移到回收站":s.confirm?"移除 02.JPG？":"选中 02.JPG",15,b)+endText(423,245,label,15,"#f0c9a0");
 return {html:'<svg viewBox="0 0 480 300">'+body+"</svg>",tick:s.wait?()=>s.wait--:null,delay:1000};
});
taste("组件","crumb","很深的路径，怎么回到上一级","面包屑 导航 层级 省略 目录 返回","点击省略号找「设计」，再还原整条路径，试试窄一点的宽度。","e6e8ee 202633 3b59c5 ffffff",[
 "中间折叠|保留根目录和当前页，宽度允许时显示父级。用省略菜单展开隐藏层级，点任意一级回退。|用户仍知道所在项目，适合多层素材库。",
 "尾部优先|只展示能放下的末尾层级。开头的省略菜单列出全部上级。|回到临近目录更快，项目间切换时缺少根目录。"],{n:365,i:5,open:true},
({s,m,k,p,b,a,rect,t,btn,hit,slide,mid,repeat})=>{
 const names=["项目","设计","春季","图册","终稿","封面"],go=i=>{s.i=i;s.open=false};
 slide("可用宽度",264,426,1,"n","px");btn("还原完整路径",()=>go(5));
 let cap=Math.floor((s.n-14)/65),ids=names.map((_,i)=>i).slice(0,s.i+1);if(ids.length>cap)ids=m?[-1,...ids.slice(1-cap)]:[0,-1,...ids.slice(2-cap)];
 const left=240-s.n/2;
 let body=rect(left,32,s.n,53,b,10)+ids.map((j,i)=>{let fn=()=>j<0?s.open=!s.open:go(j),x=left+16+65*i;btn(j<0?"展开上级":names[j],fn);hit(x-6,36,51,45,j<0?"切换菜单":"进入"+names[j],fn);return t(x,64,j<0?"•••":names[j],15,j===s.i?k:a)+(i<ids.length-1?t(x+44,65,"›",20,"#9598a3"):"")}).join("");
 if(s.open&&ids.includes(-1)){let x=left+ids.indexOf(-1)*65,hidden=names.map((_,i)=>i).filter(i=>i<s.i&&!ids.includes(i));body+=rect(x,92,119,hidden.length*37+13,b,10)+hidden.map((j,i)=>{btn(names[j],()=>go(j));hit(x,98+i*37,118,37,"回到"+names[j],()=>go(j));return t(x+17,121+i*37,names[j],15,k)}).join("")}
 return body;
});
taste("交互","split","双栏编辑器，拖到多窄会收起","分栏 调整宽度 编辑器 拖动 侧栏 折叠","拖动中间分隔条到左边缘，再试恢复上次的宽度。","22262b f2f2eb e1ad67 373d45",[
 "过阈值收起|侧栏拖到 88px 内折叠为图标栏，保存最后可读宽度，点恢复回到该位置。|画布能得到更多空间，文件入口仍然保留。",
 "守住最小宽度|将分隔线限制在 130 到 250px，始终显示文件名，避免文字挤成一列。|需要频繁切换文件时更合适。"],{n:162,last:162},
({s,m,k,p,a,b,rect,circle,line,repeat,track,slide,btn,t,mono,clamp,mask,photo})=>{
 slide("分栏",40,250);btn("恢复宽度",()=>s.n=s.last);
 track(40,23,210,255,(u,v,z)=>{s.n=Math.round(40+210*u);if(s.n>=130)s.last=s.n},false,"col-resize");
 let x=!m&&s.n<88?43:Math.max(130,s.n);
 return rect(0,0,x,300,b)+repeat(4,i=>{let y=69+46*i;return (i===1?rect(6,y-23,x-12,40,p,6):"")+rect(15,y-9,13,13,i===1?a:"#8b939d",3)+(x>90?t(41,y+3,["地貌.jpg","北峰.jpg","营地.jpg","备忘.txt"][i],14,k):"")})+
 line(x,0,x,300,a,1.5)+rect(x-3,128,6,43,a,3)+mask("edit",rect(x+21,40,438-x,209,k,4),photo("alpine",x+21,40,438-x,209))+mono(x+21,273,"ALPINE   /   02",13,k);
});
taste("改造","sync","自动保存失败，别丢掉刚写的字","草稿 重试 同步 离线 网络断开 保存 输入","点模拟断网，修改标题，等一秒再恢复联网，对照本地和已保存的版本。","f0eee8 282725 356751 fffffe",[
 "重连自动补存|编辑后延迟 800 毫秒同步，离线保留本地最新值，重连只补存最后一次修改。|中断很短时可以自然继续，别把本地暂存写成已同步。",
 "手动重试|失败时保留编辑内容和上次成功版本，恢复连接后等用户确认再上传。|协作内容可能已经变更时，先给人复核的机会。"],{text:"岸边的风",saved:"岸边的风",manual:"岸边的风",offline:false},
({s,m,k,p,b,a,edit,btn,t,rect,circle,line,endText,serif,mono})=>{
 edit("标题",12);btn(s.offline?"恢复联网":"模拟断网",()=>s.offline=!s.offline);const saved=m?s.manual:s.saved,dirty=s.text!==saved,auto=s.text!==s.saved&&!s.offline&&s.text.trim();
 if(m)btn("重试保存",()=>s.manual=s.text,undefined,s.offline||!dirty||!s.text.trim());
 let status=!s.text.trim()?"标题不能为空":s.offline?"离线 · 仅本地":!dirty?"已同步":auto&&!m?"等待同步":"待保存";
 const art=rect(41,29,398,242,b,13)+mono(68,65,"DRAFT / 02",14)+endText(406,65,status,13,s.offline?"#ba5422":a)+line(68,85,412,85,p,2)+t(68,146,s.text||"未命名",26,k,560)+t(68,182,"清晨的潮水漫过堤岸，远处传来汽笛声。",15,"#676762")+line(68,212,412,212,p,2)+t(68,244,"上次保存　"+saved,14,a);
 return {html:'<svg viewBox="0 0 480 300">'+art+'</svg>',tick:auto?()=>s.saved=s.text:null,delay:800,note:"本地模拟，不发送网络请求。"};
});
