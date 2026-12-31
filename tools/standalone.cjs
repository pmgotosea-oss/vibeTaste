// node tools/standalone.cjs ../moth.html
const fs=require("node:fs");
const path=require("node:path");
const dest=path.resolve(process.argv[2]||"../moth.html");
fs.mkdirSync(path.dirname(dest),{recursive:true});
process.chdir(path.join(__dirname,".."));
const read=name=>fs.readFileSync(name,"utf8");
const uri=(name,type)=>"data:image/"+type+";base64,"+fs.readFileSync(name).toString("base64");
require("./pack.cjs");
const script=["films.js","resources.js","deck/deck.js","theatre/puppets.js","theatre/theatre.js","library/library.js","studio/season-two.js","studio/collection.js","studio/works.js","studio/discovery.js","studio/catalog.js","app.js"]
  .map(read).join("\n").replace(/assets\/(?:atlas|moon|stills|clay|tea|mode|radio|fern|alpine|pasta|[A-P]0[123])\.webp/g,name=>uri(name,"webp"))
  .replaceAll("assets/vt.svg",uri("assets/vt.svg","svg+xml"))
  .replace(/<\/script/gi,"<\\/script");
const html=read("index.html")
  .replace('<body>',["A01","A02","A03"].includes(process.argv[3])?`<body data-start="${process.argv[3]}">`:'<body>')
  .replaceAll("assets/vt.svg",uri("assets/vt.svg","svg+xml"))
  .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,f)=>"<style>"+read(f)+"</style>")
  .replaceAll("assets/mark.svg",uri("assets/mark.svg","svg+xml"))
  .replaceAll("../assets/grain.svg",uri("assets/grain.svg","svg+xml"))
  .replaceAll("assets/grain.svg",uri("assets/grain.svg","svg+xml"))
  .replaceAll("assets/moth.webp",uri("assets/moth.webp","webp"))
  .replace(/<script src="[^"]+" defer><\/script>/g,"")
  .replace("</body>",()=>"<script>"+script+"</script></body>");
fs.writeFileSync(dest,"<!doctype html>\n<!--\n"+read("LICENSE")+"\n"+read("ASSETS.md")+"\n-->\n"+html.replace("<!doctype html>",""));
