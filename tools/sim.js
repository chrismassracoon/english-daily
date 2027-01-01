// Чи вгадує тест рівень: 300 уявних учнів на кожен рівень
const fs=require('fs'),vm=require('vm'),R=__dirname+'/../';const ctx={console,localStorage:{getItem(){return null},setItem(){}},document:{querySelector(){}}};ctx.window=ctx;vm.createContext(ctx);
let s='';for(const f of ['words','grammar','test','test2','texts','dialogs','glossary'])s+=fs.readFileSync(R+`data/${f}.js`,'utf8')+'\n';
s+=fs.readFileSync(R+'js/core.js','utf8')+'\nconst ICON={};'+fs.readFileSync(R+'js/level.js','utf8')+`
for(const T of [1.5,2.5,3.5,4.5,5.3]){const c={};let e=0,cnt=0;for(let k=0;k<300;k++){let sum=0,w=0;const QS=testSet().set.map(k=>QKEY[k]);for(const sec of SECS){const ans={};const obs=[];for(const q of QS.filter(q=>q.sec===sec&&!q.essay)){if(testSkip(sec,ans,QS))break;cnt++;
const t=T+(Math.random()-.5)*.8,g=sec==='w'?0:.12,p=g+(1-g)/(1+Math.exp(-1.8*(t-bOf(q.l))));const ok=Math.random()<p;ans[q.key]={ok:ok?1:0};obs.push({b:bOf(q.l),ok,c:sec==='w'?0:sec==='r'||sec==='l'?.28:.2});}
const th=theta(obs);sum+=th*SKW[sec];w+=SKW[sec];}const r=sum/w;e+=Math.abs(r-T);c[bandOf(r)]=(c[bandOf(r)]||0)+1;}console.log('справжній',bandOf(T),T,'середня похибка',(e/300).toFixed(2),'питань',Math.round(cnt/300),JSON.stringify(c));}`;
vm.runInContext(s,ctx);
