// Перевірка матеріалу: node tools/check.js
const fs=require('fs'),vm=require('vm'),path=require('path');const R=path.join(__dirname,'..');
const ctx={window:{},console,localStorage:{getItem(){return null},setItem(){}},document:{querySelector(){}}};ctx.window=ctx;vm.createContext(ctx);
let src='';for(const f of ['words','grammar','test','test2','texts','dialogs','glossary'])if(fs.existsSync(`${R}/data/${f}.js`))src+=fs.readFileSync(`${R}/data/${f}.js`,'utf8')+'\n';
src+=fs.readFileSync(R+'/js/core.js','utf8')+`\n;globalThis.X={WORDS,GR,GLOSS,lookup,lint,norm,lemmas,LINT,parseLines,IRR,splitQ,GRID,tileParts,better};`;
vm.runInContext(src,ctx);const X=ctx.X,D=ctx.DATA;let bad=0;const err=(...a)=>{bad++;console.log('!',...a)};
const ids=new Set();for(const w of X.WORDS){if(ids.has(w.en))err('повтор',w.en);ids.add(w.en);if(!w.exuk||!/\[.+\]/.test(w.ex))err('рядок',w.en);}
for(const w of X.WORDS){const t=w.ex.replace(/[\[\]]/g,'');if(X.norm(X.tileParts(t).join(' '))!==X.norm(t))err('плитки',t)}
for(const g of X.GR)for(const q of g.q)if(q.k==='o'&&X.norm(X.tileParts(q.s).join(' '))!==X.norm(q.s))err('плитки',q.s);
const good=[];const texts=[];const add=(t,ok=1)=>{texts.push(t);if(ok)good.push(t)};
for(const w of X.WORDS){add(w.ex.replace(/[\[\]]/g,''));add(w.en,0)}
for(const g of X.GR){for(const e of g.ex)add(e.split('|')[0]);for(const q of g.q){if(q.k==='o'){add(q.s);continue}
 const a=Array.isArray(q.a)?q.a[0]:q.a;if(!q.s.includes('___'))err('нема ___',q.s);add(q.s.replace(/\([^)]*\)/g,'').replace('___',a==='—'?'':a).replace(/ +/g,' ').replace(/ '/g,"'"));
 if(q.k==='c'){if(new Set(q.o).size!==q.o.length||q.o.length<3)err('варіанти',q.s);q.o.forEach(o=>add(o,0))}}}
for(const p of X.parseLines(D.testGrammar)){if(!X.GRID[p[1]])err('тема',p[1]);if(p.length!==7)err('рядок тесту',p[2]);add(p[2].replace('___',p[3]))}
for(const p of X.parseLines(D.testVocab)){if(p.length!==6)err('слово тесту',p[1]);add(p[1],0)}
for(const r of D.testReading.concat(D.reading)){add(r.text);r.q.forEach(q=>{const s=X.splitQ(q);if(s.o.length!==3)err('читання',q);add(s.q);s.o.forEach(o=>add(o,0))})}
for(const r of D.testListening.concat(D.listening))r.say.forEach(s=>add(s.slice(3)));
for(const w of D.testWriting){const n=X.norm(w.sample);for(const m of w.must)if(!new RegExp(m).test(n))err('зразок не проходить',w.sample,m);add(w.sample)}
for(const p of X.parseLines(D.writing))add(p[2]);
const fb=(re,s)=>re.test(s);
for(const d of D.dialogs){const seen=new Set(),go=k=>{if(k==='END'||seen.has(k))return;seen.add(k);const n=d.nodes[k];if(!n)return err('вузол',d.id,k);(n.x||[]).forEach(x=>go(x[1]));if(n.any)go(n.any)};go(d.start);
 for(const k in d.nodes){const n=d.nodes[k];if(!seen.has(k))err('недосяжний',d.id,k);add(n.b);(n.x||[]).forEach(x=>x[2]&&add(x[2].replace(/\{\w+\}/g,'')));
  for(const e of n.ex){add(e);const t=e.toLowerCase();if(!n.any&&!(n.x||[]).some(x=>fb(x[0],t)))err('приклад не розпізнано',d.id,k,e);if(n.min&&e.split(' ').length<n.min)err('короткий приклад',e)}}}
for(const f of D.freeTalk){add(f.q);add(f.f)}
for(const g of good)for(const l of X.lint(g))err('хибна тривога:',l.bit,'|',l.msg.slice(0,40),'|',g.slice(0,90));
const FX=[['I am agree with you','I agree with you'],['Hello, I want book a table','Hello, I want to book a table'],['She like cats','She likes cats'],["He don't work","He doesn't work"],["I didn't went there","I didn't go there"],['I can to swim','I can swim'],['I enjoy to read','I enjoy reading'],['Can you give me an advice?','Can you give me some advice?'],['I very like it','I really like it'],['It is more colder then here','It is colder than here'],['How much it costs?','How much does it cost?'],['yesterday I go to the park','Yesterday I went to the park'],['We go to the park yesterday','We went to the park yesterday'],['I listen music','I listen to music'],['It depends from you','It depends on you'],['I go to home','I go home'],['See you in monday','See you on Monday'],['I have two cat','I have two cats'],['It is a apple','It is an apple'],['i think i know','I think I know'],['She said that he have a car','She said that he has a car'],['There are many peoples','There are many people'],['My friend have a cat and we was happy','My friend has a cat and we were happy'],['She study and he watch TV','']];
for(const [a,b] of FX){const r=X.better(a);if(r!==b)err('виправлення',a,'->',r)}
const miss={};for(const t of texts)for(const w of t.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)||[])if(!X.lookup(w)){const k=w.toLowerCase();miss[k]=(miss[k]||0)+1}
const ms=Object.keys(miss).sort();console.log('слів:',X.WORDS.length,'вправ граматики:',X.GR.reduce((a,g)=>a+g.q.length,0),'без перекладу:',ms.length,'зауважень:',bad);
if(process.argv[2]==='miss')console.log(ms.join(' '));
