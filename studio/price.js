"use strict";
function createPriceStudy(){
  const ids=["L01","I02","N01"];
  const names=["民宿预订","甜品加料","账单分摊"];
  const methods=["直接换","显示差额","数字滚动"];
  const rules=[
    "新金额原位更新，等宽数字靠右对齐，保留币种、小数点与单位的位置，不播放动画。",
    "立即更新金额，在固定的下一行用文字与正负号标明本次相对上次有效金额的差额，零差额写明不变。首次加载、价格未确认或输入无效时隐藏差额，不让布局跳动。",
    "仅变化的数字按增减方向上下换位，180 毫秒缓出，所有数位同时开始。只显示旧值与新值，单位和分隔符不滚动。连点时打断上次动画，系统减弱动态效果时直接更新。"
  ];
  const guidance=[
    ["反复比较房型时，视线始终落在同一个位置。适合快速查价，微小涨幅容易被忽略。","多住一晚要多付多少？把差额放在总价旁边，写清「本次」，避免误读为额外收费。","滚动方向能提示涨跌。数字越长，越难一眼看清差多少，结算前应让金额静止。"],
    ["连续选配料时，每次点击都能立刻核对。价格离按钮太远时，细小变化容易漏看。","适合核对刚才的加价。配料按钮已经标价，空间紧张时可以省下这行。","一次只动个位，像转动价签。适合轻松的点单场景，连点时要能立即停在最新价格。"],
    ["分账先看清每一分钱。把余分单列，比让数字跳动更容易核对。","人均变化能帮你估算预算。实际收款请看分摊明细，不能用四舍五入后的人均数收款。","滚动能看出大致方向，但会干扰逐分核对。分摊明细始终保持静止。"]
  ];
  const scope=[
    "在现有预订页里，只改房型或晚数变化后的总价反馈。保留上下限，旧请求不得覆盖最新确认的报价。",
    "在现有点单页里，只改增减配料后的总价反馈。保留已有选项、定价与撤选行为。",
    "在现有分账页里，只改人数变化后的人均估算反馈。差额如有，按两次显示的人均估算计算。保留按分处理的实际分摊明细，不改变余分分配，不对明细做动画。"
  ];
  const keywords="价格变了 价格变化 总价 金额 数字变化 数字滚动 动效 动画 交互 反馈 直接换 显示差额 差价 加一晚 民宿预订 订房 酒店 房价 甜品加料 冰淇淋 账单分摊 分账 细节 局部 L01 I02 N01";
  function matches({term,onlySaved,group,legacy,filters}){
    return !onlySaved&&!legacy&&!Object.keys(filters).length&&["all","travel","tools","brand"].includes(group)&&
      term.trim().toUpperCase().split(/\s+/).every(t=>keywords.includes(t));
  }
  function link(id=""){
    return `<a class="studyLink" href="#detail/price${id?"/"+id:""}"><span>细节实验</span><strong>价格变了，怎么让人看清？</strong><i>直接换　/　显示差额　/　数字滚动</i><b>试一试 ↗</b></a>`;
  }
  // The illustrations use the same two inks as each scene's controls.
  const art=[
    `<circle cx="95" cy="48" r="25" fill="var(--sun)"/>
     <path d="M0 67 38 48 108 76 150 53v97H0" opacity=".2"/>
     <path d="M6 144V77h39V38h18v17h44v26h32v63H96v-43q-21-37-42 0v43z"/>
     <path fill="var(--paper)" d="M14 90h8v30h-8zM31 90h8v30h-8zm80 7h17v17h-17z"/>
     <path d="M29 85Q37 52 26 32" fill="none" stroke="currentColor" stroke-width="4"/>
     <path d="M26 35Q12 13 2 24l19 8Q3 30 2 48l22-12Q8 48 17 60l10-23q9 3 18 15-1-17-15-19l23-7Q43 14 29 30 31 9 19 7z"/>
     <path d="M52 144h46m-52 5h58" stroke="currentColor" stroke-width="2"/>`,
    `<path d="M40 74h70L75 149z"/><path d="m55 87 30 33m-23-17 21 23m11-32-23 25m16-34-25 25" stroke="var(--paper)" stroke-width="3"/>
     <circle cx="55" cy="57" r="31"/><circle cx="93" cy="54" r="31" fill="var(--sun)"/>
     <path d="M21 68q42 9 109-2l-5 13q-73 11-104-1z"/><circle cx="85" cy="25" r="12"/><path d="M85 26Q81 10 103 3" stroke="currentColor" stroke-width="4" fill="none"/>
     <path d="m37 45 9 3m9 8 7-8m32 11 5-7m11-11 5 6" stroke="var(--paper)" stroke-width="5"/>`,
    `<g transform="rotate(-10 75 75)"><path d="M26 12l10 6 10-6 10 6 10-6 10 6 10-6 10 6 10-6v127l-10-6-10 6-10-6-10 6-10-6-10 6-10-6-10 6z"/>
     <path d="M38 39h56M38 55h25m14 0h17M38 68h25m14 0h17M38 81h25m14 0h17M38 105h56" stroke="var(--paper)" stroke-width="5"/></g>
     <circle cx="109" cy="100" r="32" fill="var(--sun)"/><path d="m94 85 15 19 15-19m-15 15v20m-14-17h28m-28 8h28" stroke="currentColor" stroke-width="5" fill="none"/>`
  ];
  const amount=(n,decimal=false)=>(n/100).toLocaleString("en-US",{minimumFractionDigits:decimal?2:0,maximumFractionDigits:2});
  function mount(root,hash,back,onChange=()=>{}){
    const [, ,origin,style]=hash.split("/");
    let scene=Math.max(0,ids.indexOf(origin)),method=["plain","delta","roll"].indexOf(style);
    const records=[
      {count:2,options:[true,false],last:null},
      {options:[false,false],last:null},
      {count:3,last:null}
    ];
    const preferred=[1,2,0];
    if(method<0)method=preferred[scene];
    const q=s=>root.querySelector(s);
    const group=(key,values)=>values.map((v,i)=>`<button data-${key}="${i}">${v}</button>`).join("");
    root.innerHTML=`<div class="path"><a href="${back}">← 风格画廊</a><span>动效　/　3 种做法</span></div>
      <h1>价格变了，怎么让人看清？</h1>
      <div class="studyGrid"><section aria-label="价格操作">
      <div class="scenes" role="group" aria-label="切换场景">${group("scene",names)}</div>
      <div class="priceBoard"><div class="slip">
        <div class="slipHead"><b></b><span></span></div>
        <div class="ticketFace"><svg viewBox="0 0 150 154" fill="currentColor" aria-hidden="true"></svg>
         <div class="figures"><strong></strong><div class="number" aria-hidden="true"></div><div class="change"></div></div>
        </div>
        <div class="ticketInfo"></div>
      </div>
      <div class="priceControls"></div></div>
      <div class="studyFoot"><a class="original"></a><button id="replay">↻ 重放刚才的变化</button></div>
      <div class="announce" aria-live="polite" aria-atomic="true"></div>
      </section>
      <div class="explain"><h2>换一种反馈</h2>
      <div class="methods" role="group" aria-label="反馈方式">${group("method",methods)}</div>
      <p class="tip"></p><p class="advice"></p>
      <label><input type="checkbox" id="general"> 通用版，去掉场景要求</label>
      <textarea readonly aria-label="局部修改提示词"></textarea>
      <button class="primary" id="copy">复制给 AI　↗</button></div></div>`;
    const value=()=>{
      const {count,options}=records[scene];
      if(scene===0)return count*(options[0]?78000:98000);
      if(scene===1)return 2400+200*options[0]+300*options[1];
      return Math.round(12800/count);
    };
    function prompt(){
      q("textarea").value=(q("#general").checked?"只修改现有项目中目标金额的变化反馈。":scope[scene])+
        rules[method]+"保留现有计算逻辑、货币格式、品牌样式和其他组件，不新增依赖。读屏只播报最终结果，装饰数字不重复播报。请用快速连续操作、键盘、窄屏长金额和减弱动态效果验证，说明修改了什么。";
      q("textarea").scrollTop=0;
    }
    let replayTimer;
    function price(before,animate){
      const now=value(),fmt=n=>amount(n,scene===2);
      const current=fmt(now),old=before===null?"":fmt(before).padStart(current.length);
      const delta=now-before,show=method===1&&before!==null;
      const motion=animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
      const number=q(".number");
      number.innerHTML="<small>¥</small>";
      [...current].forEach((digit,i)=>{
        const slot=document.createElement("span");
        slot.textContent=digit;
        number.append(slot);
        const prev=old.at(i-current.length);
        if(!motion||method!==2||digit===prev||!/[0-9]/.test(digit))return;
        const direction=delta>0?1:-1;
        const frames=[{transform:"translateY("+direction+"em)"},{transform:"translateY(0)"}];
        const next=document.createElement("b");
        next.textContent=digit;slot.replaceChildren(next);
        const timing={duration:180,easing:"ease-out"};
        next.animate(frames,timing);
        if(/[0-9]/.test(prev)){
          const prior=document.createElement("b");prior.className="prior";prior.textContent=prev;
          slot.append(prior);
          prior.animate([{transform:"translateY(0)"},{transform:"translateY("+(-direction)+"em)"}],timing).onfinish=()=>prior.remove();
        }
      });
      const change=q(".change");
      change.classList.toggle("hint",before===null);
      change.textContent=before===null?["点 + 多住一晚","点配料试试","点 + 多一人"][scene]:show?(delta?"本次 "+(delta>0?"+":"−")+"¥"+fmt(Math.abs(delta)):"本次不变"):"";
      if(show&&motion)change.animate([{opacity:.2},{opacity:1}],180);
      q(".announce").textContent=q(".figures strong").textContent+current+" 元 "+change.textContent+" "+q(".ticketInfo").textContent;
    }
    function draw(animate=false,replay=false){
      clearTimeout(replayTimer);
      const {options,count,last}=records[scene];
      root.dataset.kind=ids[scene];
      for(const [key,active] of Object.entries({scene,method,option:options})){
        root.querySelectorAll("[data-"+key+"]").forEach((b,i)=>b.setAttribute("aria-pressed",key==="option"?active[i]:i===active));
      }
      q(".slipHead b").textContent=["沙庭旅宿","双球冰淇淋","小聚 AA"][scene];
      q(".slipHead span").textContent=["CASA SOLA","PALLA!","LOCAL LEDGER"][scene];
      q(".figures strong").textContent=["住宿总价","合计","人均约"][scene];
      if(scene===2){
        const each=Math.floor(12800/count),r=12800%count;
        const row=(n,x)=>n+"人 × ¥"+amount(x,true);
        q(".ticketInfo").textContent=(r?row(r,each+1)+"　":"")+row(count-r,each);
      }else if(!scene){
        q(".ticketInfo").textContent=(options[0]?"庭院房　¥780":"露台房　¥980")+" / 晚　×　"+count+" 晚";
      }else{
        q(".ticketInfo").textContent="双球 ¥24"+(options[0]?"　脆粒 +2":"")+(options[1]?"　巧克力 +3":"");
      }
      if(scene!==1){
        q("[data-step='-1']").disabled=count===(scene?2:1);
        q("[data-step='1']").disabled=count===(scene?8:7);
        q(".steps b").textContent=count+(scene?" 人":" 晚");
      }
      q("#replay").disabled=last===null;
      q(".tip").textContent=(preferred[scene]===method?"本场推荐　":"")+["固定位置，立即更新","金额与变化量一起看","只滚动变化的数位"][method];
      q(".advice").textContent=guidance[scene][method];
      if(method===2&&matchMedia("(prefers-reduced-motion: reduce)").matches)q(".advice").textContent+=" 系统已开启减弱动效，当前直接更新。";
      records[scene].currentInfo=q(".ticketInfo").textContent;
      if(replay){
        const info=q(".ticketInfo").textContent;
        q(".ticketInfo").textContent=records[scene].previousInfo;
        q(".number").innerHTML="<small>¥</small>"+amount(last,scene===2);
        q(".change").textContent="上次金额";
        replayTimer=setTimeout(()=>{
          q(".ticketInfo").textContent=info;
          price(last,true);
        },420);
      }else price(last,animate);
      prompt();
      const route="#detail/price/"+ids[scene]+"/"+["plain","delta","roll"][method];
      try{history.replaceState(null,"",route)}catch{}
      onChange(route,names[scene]+" · "+methods[method]);
    }
    function setup(){
      const label=scene?"一人":"一晚";
      q(".priceControls").innerHTML=(scene===2?"<strong>总额 ¥128</strong>":group("option",scene?["脆粒 +2","巧克力 +3"]:["庭院房","露台房"]))+
        (scene===1?"":`<div class="steps"><button data-step="-1" aria-label="减少${label}">−</button><b></b><button data-step="1" aria-label="增加${label}">+</button></div>`);
      q(".ticketFace svg").innerHTML=art[scene];
      q(".original").href="#work/"+ids[scene];
      q(".original").textContent="看原作 "+ids[scene]+" ↗";
      draw();
    }
    q("#general").onchange=prompt;
    root.onclick=e=>{
      const b=e.target.closest("button");
      if(!b)return;
      const data=b.dataset,r=records[scene];
      if(data.scene!==undefined){
        scene=Number(data.scene);method=preferred[scene];setup();
      }else if(data.method!==undefined||b.id==="replay"){
        if(data.method!==undefined)method=Number(data.method);
        draw(false,r.last!==null);
      }else if(data.step||data.option!==undefined){
        const previous=value();
        if(data.step)r.count+=Number(data.step);
        else if(scene===0){
          if(r.options[data.option])return;
          r.options=[data.option==="0",data.option==="1"];
        }else r.options[data.option]=!r.options[data.option];
        r.previousInfo=r.currentInfo;
        r.last=previous;draw(true);
      }
    };
    setup();
    return ()=>clearTimeout(replayTimer);
  }
  return {ids,matches,link,mount,methods,rules,guidance,keywords,scope};
}
const priceStudy=createPriceStudy();
