// Збирає все, що застосунок говорить уголос: node tools/voice-list.js > файл.json
const fs=require('fs'),vm=require('vm'),R=__dirname+'/../';const c={console,localStorage:{getItem(){return null},setItem(){}},document:{querySelector(){}}};c.window=c;vm.createContext(c);
let s='';for(const f of ['words','grammar','test','test2','texts','dialogs','glossary'])s+=fs.readFileSync(R+`data/${f}.js`,'utf8')+'\n';
s+=fs.readFileSync(R+'js/core.js','utf8')+`
;globalThis.OUT=(()=>{const out=[],seen={};
const put=(g,t,v)=>{const id=sayId(t,v);if(seen[id]){if(seen[id]!==v+'|'+t.toLowerCase().replace(/\\.$/,''))throw Error('збіг '+t+' / '+seen[id]);return}seen[id]=v+'|'+t.toLowerCase().replace(/\\.$/,'');out.push({g,id,v,t:t.replace(/\\u00a0/g,' ')})};
const add=(g,t)=>{const v=/^B:/.test(t)?'b':'a';for(const p of sayParts(t))put(g,p,v)},word=(g,t)=>put(g,sayClean(t),'a');
WORDS.forEach((w,i)=>{const g='w'+w.l+'-'+(Math.floor(WORDS.filter(x=>x.l===w.l).indexOf(w)/20));word(g,w.en);add(g,stripB(w.ex))});
for(const g of GR){for(const e of g.ex)add('g'+g.l,e.split('|')[0]);for(const q of g.q){if(q.k==='o'){add('g'+g.l,q.s);continue}for(const a of Array.isArray(q.a)?q.a:[q.a])add('g'+g.l,fullOf(q,a))}}
DATA.testListening.forEach(r=>r.say.forEach(x=>add('t',x)));DATA.listening.forEach(r=>r.say.forEach(x=>add('l',x)));DATA.reading.forEach((r,i)=>rawSents(r.text).forEach(x=>add('r'+i,x)));
const bot="Hi! Let's have a little chat.|Goodbye!|Sure, no problem.|Could you tell me a bit more?|Interesting.|Can you say a little more about that?|Sorry, I didn't quite get that.|Hmm, let me ask again.|Oh, I'm sorry to hear that.|That sounds wonderful!|I love your enthusiasm!|Fair enough.|I understand.|Interesting!|I see.|Right.|Okay.|That's nice.|Good question!|I'm only a simple bot, so your answer is more interesting than mine.|What about you?|Can you tell me why, in a full sentence?|It was really nice talking to you.|See you next time!|Let's talk about something else.|Hello! This is how I sound. Shall we start?";
bot.split('|').forEach(x=>add('bot',x));DATA.freeTalk.forEach(f=>{add('bot',f.q);add('bot',f.f)});
for(const d of DATA.dialogs){const slot={};for(const k in d.nodes)for(const x of d.nodes[k].x||[])for(const m of String(x[0]).matchAll(/\\(\\?<(\\w+)>([^)]*)\\)/g))slot[m[1]]=m[2].split('|').flatMap(y=>/towels\\?/.test(y)?['towel','towels']:/wi-/.test(y)?['wifi','wi-fi']:[y]);
 const f=t=>{const m=t&&t.match(/\\{(\\w+)\\}/);if(!m)return t&&add('d-'+d.id,t);if(m[1]==='name')return add('d-'+d.id,t.replace(', {name}',''));for(const v of slot[m[1]])add('d-'+d.id,t.replace(m[0],v))};
 for(const k in d.nodes){const n=d.nodes[k];f(n.b);(n.x||[]).forEach(x=>f(x[2]));n.ex.forEach(f)}}
Object.keys(GLOSS).filter(k=>/^[a-z][a-z' -]*$/i.test(k)).sort().forEach((k,i)=>word('z'+Math.floor(i/130),k));
for(const k in IRR)if(k.includes("'"))word('z0',k);
return out})();`;
s=s.replace(';globalThis.OUT',`;const fullOf=(q,a)=>FULL(q.s,a);globalThis.OUT`);
const rs=fs.readFileSync(R+'js/extra.js','utf8').match(/const rawSents = .*/)[0];s=s.replace(';const fullOf',';'+rs+';const fullOf');
const src=fs.readFileSync(R+'js/lesson.js','utf8'),m=src.match(/const sayFull = .*/);if(!m)throw Error('sayFull');
s=s.replace(';const fullOf',';'+m[0]+';const FULL=sayFull;const fullOf');
vm.runInContext(s,c);process.stdout.write(JSON.stringify(c.OUT));
