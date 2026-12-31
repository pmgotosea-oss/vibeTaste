const fs=require("node:fs");
const season=require("./season.cjs");
const kit=require("./kit.cjs");

module.exports=function addEditions(data,output){
  data.season=season;
  const license=fs.readFileSync("LICENSE","utf8");
  data.license=license;
  for(const s of season.slice(3)){
    const [paper,ink,accent,secondary]=s.colors;
    const brief=`${s.name}，${s.font}。背景 ${paper}，正文 ${ink}，主强调 ${accent}，辅助 ${secondary}。${s.rule}`;
    const prompts=[
      `为我的${s.use}做一个可操作的中文响应式页面，采用${brief}请把以下交互换成等价的真实业务操作。${s.tryIt}${s.limit}使用我提供的内容和有授权的素材，交付手机和桌面版。`,
      `先检查现有代码和信息结构，仅把选定区域改为${brief}保留接口、路由、表单值与键盘焦点，现有数据驱动视图。${s.limit}检查 320px、长标题、缺素材、禁用和减弱动效，说明修改范围。`
    ].map(p=>p+" 如果提供了配套 DESIGN.md 与 tokens.css，请先读这两个文件。");
    const design=`# ${s.id} · ${s.name}

示例为「${s.project}」。适合${s.use}，素材方向为${s.media}。

## 构图与颜色

${brief}强调色用于标记和图形，避免在未确认对比度时直接用于小字。用 data-taste="${s.id}" 标记局部容器。

## 操作与限制

${s.tryIt}${s.limit}

## 新增一页

沿用相同字号层次、强调色用途和主操作位置。把标题换成原来两倍长，关闭图片和动画，仍需能找到当前状态和返回入口。窄屏按阅读顺序改为单列，键盘焦点可见，操作目标至少 44px。示例素材不随包提供。

## 接入参数

在项目自己的 CSS 之后引入 tokens.css。将 data-taste="${s.id}" 放在目标区域上，别给整个站点套选择器。正文在普通屏幕用 16px，字号层级随容器宽度变化。示例使用 container-type: inline-size，1cqw 是容器宽度的百分之一。容器不超过 640px 时进入紧凑排版。

${s.layout||({
 B01:"字样用 29cqw，字距 -0.018em。用 26cqw 的圆平衡文字，项目表放到下一行。移动端年份与项目分两层。不要给大标题添加描边阴影。",
 B02:"主标题 15cqw，行高 0.94，头像宽 34%。项目按钮边框 0.35cqw，选中时底色改紫、硬阴影缩短并加 aria-pressed。手机三键竖排。",
 B03:"纸纹行距 5cqw，日记标题 7.6cqw，正文落在横格上。桌面插画宽 48%，窄屏放到文字下方，翻页时更新日期和页码。",
 C01:"照片与题签按 62 比 38 分栏。标题 6.25cqw，器物与养护切换时只换参数，动作加下划线和 aria-pressed。窄屏先图后文。",
 C02:"人像占右侧 53%，刊名 17.6cqw，副标题 7.7cqw。手机减至 15cqw 刊名。内页放大照片局部，保持原返回位置，避免小字印在人脸上。",
 C03:"题字 10.5cqw，以 vertical-rl 竖排。选中茶名用深红字配下划线。参数行窄屏移到品种下方，避免数字竖排。",
 D01:"曲面占 28cqw 高，标题 6.4cqw，行动按钮用白字深蓝底。手机将标题调至 10cqw。切换结果时保持按钮位置，注明示例与真实处理的区别。",
 D02:"潮高读数 9cqw，时刻 3.6cqw。24 格横轴配 4 格纵轴，原生 range 支持键盘和拖动。所有数字从同一时间值派生，缺测留白并显示提示。",
 D03:"钟面宽 34cqw，数字 7.45cqw，手机分别为 65cqw 和 14cqw。按钮文字明确显示开始、暂停和继续。用截止时间计算剩余秒数，切换模式重置。"
 })[s.id]}

优先使用系统字体。动效只辅助反馈，开启减弱动效时取消位移和过渡。检查按键的焦点、按下和不可用状态，别用单一颜色替代文字。`;
    const tokens=`[data-taste="${s.id}"] {
  --paper: ${paper};
  --ink: ${ink};
  --accent: ${accent};
  --secondary: ${secondary};
  --type: ${s.type};
  --gap: clamp(16px, 3vw, 48px);
  color: var(--ink);
  background: var(--paper);
  font-family: var(--type);
}
`;
    const files={"DESIGN.md":design+"\n","tokens.css":tokens,"PROMPTS.md":`# ${s.id} · ${s.name}\n\n## 新建页面\n\n${prompts[0]}\n\n## 改已有项目\n\n${prompts[1]}\n`,LICENSE:license};
    const zip=kit(files);
    s.pack={prompts,zip:zip.toString("base64")};
    if(output)fs.writeFileSync(output+"/vibeTaste-"+s.id+".zip",zip);
  }
};
