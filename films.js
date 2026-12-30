// id 在改名、排序和换日期时保持不变。非空的 reason 会禁止加入片单。
const films = [
  {id:"F01", date:"09.18", time:"18:00", name:"潮汐", minutes:14, intro:"退潮后，海面留下一床没叠好的被子。"},
  {id:"F02", date:"09.18", time:"19:30", name:"夜行巴士", minutes:22, intro:"末班车经过隧道，每一扇车窗都长出一对翅膀。"},
  {id:"F03", date:"09.18", time:"21:00", name:"纸桥", minutes:9, intro:"一座桥在最后一个人过河后折回信封。", reason:"满场"},
  {id:"F04", date:"09.19", time:"16:30", name:"风从旧电影院最后一排吹过", minutes:31, intro:"散场后，只有一张票还坐在原位。"},
  {id:"F05", date:"09.19", time:"18:00", name:"茧", minutes:6, intro:"一只茧把整个夏天缝在了里面。"},
  {id:"F06", date:"09.19", time:"20:00", name:"零点以前", minutes:17, intro:"钟表店里的指针约好一起迟到一分钟。", reason:"时间调整中"}
];
