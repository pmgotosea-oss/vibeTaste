"use strict";
// Curate by project intent. A work may have several uses and visual styles.
function createDiscovery(entries){
  const labels={
    all:"全部作品",personal:"个人主页",brand:"品牌官网",events:"活动展览",
    tools:"实用工具",travel:"旅行交通",reading:"阅读科普",play:"创意互动"
  };
  const facets={
    A01:["events","复古 排版","电影 影展 选片 日程 排期 场次 活动报名 沙龙 读书会 海报 红圈"],
    A02:["events","拟物 复古","电影 影展 时间表 排期 胶片 旋钮 选片 场次 活动报名"],
    A03:["events play","东方 趣味","电影 影展 选片 舞台 剪影 故事 绘本 互动展览 月亮"],
    B01:["personal","极简 排版","作品集 个人网站 档案 设计师 简历 字体 排版 瑞士风 文字"],
    B02:["personal","趣味 排版","个人网站 作品集 项目展示 程序员 独立开发 像素猫 粗野风 简历"],
    B03:["personal reading","趣味 自然","个人网站 个人博客 文章 日记 手账 旅行游记 插画师"],
    C01:["brand","极简 自然 东方","品牌展示 器物 产品展示 家居 陶瓷 手作 商店 电商 商品详情 日式 侘寂风"],
    C02:["reading brand","排版","时尚 摄影作品集 服装 画册 杂志封面 电子刊物 品牌展示 编辑"],
    C03:["brand","自然 东方","国风 茶叶 茶饮 茶馆 品牌展示 商品详情 中国风 山水 产品展示"],
    D01:["brand tools","极简 科技","AI工具 人工智能 SaaS 落地页 软件 产品首页 生成 总结 文本"],
    D02:["tools","科技","数据看板 仪表盘 数据可视化 大屏 图表 曲线 控制台 dashboard 海洋 潮位"],
    D03:["tools","拟物","番茄钟 倒计时 计时器 效率 学习 时间管理 新拟态"],
    E01:["tools","复古 趣味","咖啡店 咖啡馆 餐饮 餐厅 菜单 下单 点餐 购物车 小票 价格"],
    E02:["reading tools","自然 排版","菜谱 做饭 意大利面 餐饮 餐厅 美食 厨房 烹饪 用量换算"],
    E03:["brand","极简 科技","产品展示 工业设计 硬件 电子产品 电商 商品详情 音响 产品介绍"],
    F01:["travel","复古 自然","旅游 景区 旅行攻略 雪山 海报 风景 车站 徒步 路线 插画"],
    F02:["travel tools","极简","公交 交通 换乘 地图 路线规划 地铁站 导航 线路图"],
    F03:["travel tools","拟物 复古","航班 机场 时刻表 航站楼 信息屏 登机口 看板 交通"],
    G01:["reading","自然 排版","植物 生物 标本 百科 博物馆 教育 学习 观察 科学 自然"],
    G02:["reading tools","科技","空间设计 室内设计 家具 户型 平面图 装修 房间 图纸 建筑 面积"],
    G03:["reading play","科技 自然","日食 日蚀 月亮 太阳 宇宙 天文 教育 学习 科学 实验 互动演示"],
    H01:["play tools","趣味 排版","生成器 海报设计 平面设计 孟菲斯风 几何 拼贴 图形 编辑器 SVG 下载 导出"],
    H02:["play","复古 趣味","Y2K 祝福 明信片 电子卡片 写信 情书 生日 邀请函 爱心 镭射"],
    H03:["play tools","趣味","像素画 格子画 拼豆 图纸 十字绣 毛线 手工 绘画 编辑器 SVG 下载 导出"]
  };
  const dimensions={
    mood:["风格","极简","复古","科技","东方","拟物","趣味","自然","排版"],
    media:["素材","无需配图","摄影","插画","纯文字"],
    tone:["色调","浅色","深色","暖色","高饱和"]
  };
  const normalize=v=>v.normalize("NFKC").toLowerCase().replace(/[·\s-]/g,"");
  const index=new Map(entries.map(s=>{
    const [uses,styles,extra]=s.tags||facets[s.id];
    const categories=uses.split(" ");
    const media=[s.media];
    if(["纯文字","无图"].includes(s.media))media.push("无需配图","无图");
    const searchable=[s.id,s.name,s.project,s.use,...categories.map(k=>labels[k]),styles,...media,s.tone,extra];
    return [s.id,{categories,mood:styles.split(" "),tone:[s.tone],media,search:normalize(searchable.join("|"))}];
  }));
  const info=s=>index.get(s.id);
  const belongs=(s,key)=>key==="all"||info(s).categories.includes(key);
  // Show the most direct examples first. Keep the curated gallery order for the rest.
  const leads={
    personal:["J01","B02","J03","B01","J02"],brand:["I01","E03","I02","D01","C01"],events:["K01","P03","K02","A01","K03"],
    tools:["D02","N01","N03","D03","F02","N02"],travel:["L01","F02","L02","F01","L03","F03"],
    reading:["M01","C02","P02","G01","M03"],play:["O01","H02","P01","O02","H01","O03"]
  };
  function ranked(pool,key){
    if(key==="all")return pool;
    const first=leads[key];
    const score=s=>first.includes(s.id)?first.indexOf(s.id):first.length;
    return pool.filter(s=>belongs(s,key)).sort((a,b)=>score(a)-score(b));
  }
  const category=s=>labels[info(s).categories[0]];
  function refine(order,{filters,term,legacy,onlySaved},marks){
    const words=term.trim().split(/\s+/).map(normalize);
    return order.filter(s=>(!legacy||/^[E-H]/.test(s.id))&&(!onlySaved||marks.has(s.id))&&
      Object.entries(filters).every(([key,value])=>info(s)[key].includes(value))&&
      words.every(word=>info(s).search.includes(word)));
  }
  const fresh=()=>({group:"all",filters:{},term:"",onlySaved:false,legacy:false});
  function read(hash){
    const state=fresh();
    if(hash==="season2"){state.legacy=true;return state}
    const [path,options]=hash.split("?");
    const group=path.split("/")[1];
    if(Object.hasOwn(labels,group))state.group=group;
    const params=new URLSearchParams(options||"");
    for(const [k,values] of Object.entries(dimensions)){
      const v=params.get(k);
      if(values.slice(1).includes(v))state.filters[k]=v;
    }
    state.term=(params.get("q")||"").slice(0,80);
    state.onlySaved=params.get("saved")==="1";
    return state;
  }
  function href({group,term,onlySaved,filters,legacy}){
    if(legacy)return "#season2";
    const query=new URLSearchParams(filters);
    if(term.trim())query.set("q",term.trim());
    if(onlySaved)query.set("saved","1");
    const suffix=query.toString();
    return group==="all"&&!suffix?"#all":"#browse/"+group+(suffix?"?"+suffix:"");
  }
  return {labels,dimensions,belongs,category,refine,ranked,fresh,read,href};
}
