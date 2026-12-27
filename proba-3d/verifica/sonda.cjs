// node sonda.cjs <id> <pasul> <de la> <până la> <ieșire.json>
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [id,pas,dela,panala,o]=process.argv.slice(2);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:480,height:300}});const er=[];
p.on('console',m=>{if(m.type()=='error')er.push(m.text().slice(0,300))});p.on('pageerror',e=>er.push(e.message.slice(0,300)));await p.addInitScript(()=>{globalThis.__proba=true});const t=Date.now();
await p.goto('file:///tmp/verifica/pag/'+id+'.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.body.classList.contains('gata'),null,{timeout:150000,polling:300});
const L=await p.evaluate(()=>__T.lung),t1=Date.now();p.setDefaultTimeout(0);
const f=eval(fs.readFileSync(__dirname+'/sonda.js','utf8'));const r=await p.evaluate(f,{pas:+pas,dela:+dela,panala:Math.min(L,+panala||L)});r.er=er;r.L=L;
fs.writeFileSync(o,JSON.stringify(r));console.log(id,L,'gata',t1-t,'sonda',Date.now()-t1,'spate',r.spate.length,'drum',r.drum.length,'aer',r.aer.length,'trepte',r.trepte.length,'er',er.length);await b.close()})()
