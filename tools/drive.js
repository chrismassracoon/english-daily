// Автопрохід для перевірок: вставляється в консоль сторінки. Звук заглушено.
window.__said=[];window.__err=[];speechSynthesis.speak=u=>{__said.push(u.text);setTimeout(()=>u.onend&&u.onend(),5)};
window.__rec=0;HTMLMediaElement.prototype.play=function(){if(this.src.startsWith('data:audio/mpeg'))__rec++;setTimeout(()=>this.onended&&this.onended(),5);return Promise.resolve()};
addEventListener('error',e=>__err.push(e.message));addEventListener('unhandledrejection',e=>__err.push('rej '+e.reason));
window.zz=ms=>new Promise(r=>setTimeout(r,ms));
window.shiftDays=n=>{const p=P();for(const c of Object.values(p.cards)){c.due=addDays(c.due,-n);if(c.last)c.last=addDays(c.last,-n);c.add=addDays(c.add,-n);}for(const g of Object.values(p.gram)){g.due=addDays(g.due,-n);g.last=addDays(g.last,-n);}p.days=Object.fromEntries(Object.entries(p.days).map(([k,v])=>[addDays(k,-n),v]));Store.save();};
window.solve=async(rate=0.15)=>{const kinds={};let n=0,ov=[];const el=s=>document.querySelector(s);
while(S&&n<250){n++;const t=S.tasks[S.i],i=S.i;if(!t)break;kinds[t.k]=(kinds[t.k]||0)+1;if(document.documentElement.scrollWidth>innerWidth)ov.push(t.k+':'+(t.id||t.g));
const w=t.id&&wordOf(t.id),bad=Math.random()<rate,opts=[...document.querySelectorAll('.opt')],lab=o=>o.querySelector('span').textContent;
if(t.k==='intro'||t.k==='rule'||t.k==='echo'){el('#go').click();await zz(2);continue;}
if(t.k==='compose'){el('#in').value='Yesterday I talked about '+w.en+' with my friend.';el('#go').click();await zz(20);el('#go').click();await zz(2);continue;}
if(t.k==='text'){for(let k=0;k<t.r.q.length;k++){const q=splitQ(t.r.q[k]),d=[...document.querySelectorAll('.q')].pop();[...d.querySelectorAll('.opt')].find(o=>lab(o)===q.a).click();await zz(2);}el('#go').click();await zz(2);continue;}
if(t.k==='write'){el('#in').value='I like this text because it is funny. My friend have a cat and she like to sleep. Yesterday I go to the park.';el('#go').click();await zz(30);window.__rev=el('#out').innerText;el('#go').click();await zz(2);continue;}
if(t.k==='fix'&&!opts.length){el('#in').value=bad?'xyz abc':t.v.ok;el('#in').oninput();el('#go').click();await zz(2);if(!bad&&!/ok/.test(el('#foot').className))__err.push('fix '+t.v.ok);el('#go').click();await zz(2);continue;}
if(el('#line')){const s=t.s||stripB(w.ex);let rest=norm(s),g=0;
if(bad){let c=0;while(el('#tiles .tile:not(:disabled)')&&c++<40)[...document.querySelectorAll('#tiles .tile:not(:disabled)')].pop().click();}
else while(rest&&g++<40){const b=[...document.querySelectorAll('#tiles .tile:not(:disabled)')].filter(x=>(rest+' ').startsWith(norm(x.textContent)+' ')).sort((a,b)=>b.textContent.length-a.textContent.length)[0];if(!b){__err.push('tiles '+s+' | '+rest);return;}rest=rest.slice(norm(b.textContent).length).trim();b.click();}
if(el('#go').disabled){__err.push('tile go '+s);return;}el('#go').click();}
else if(opts.length){const right=t.k==='fix'?(t.v.q.a==='—'?'без артикля':t.v.q.a):t.k==='tgap'?t.w:t.k==='gram'?(t.q.a==='—'?'без артикля':t.q.a):t.k==='en-uk'?w.uk:w.en,b=opts.find(o=>bad?lab(o)!==right:lab(o)===right);if(!b){__err.push('opt '+t.k+' '+right);return;}b.click();}
else if(el('#in')){const f=w?(w.ex?stripB(w.ex):w.en):'',v=t.k==='gram'?t.q.a[0]:t.k==='dictate'?(f.split(' ').length>7?target(w.ex):f):w.ex?target(w.ex):w.en;el('#in').value=bad?'xyz':v;el('#in').oninput();el('#go').click();}
await zz(2);const f=el('#foot').className;if(!bad&&!/ok/.test(f))__err.push('graded wrong '+t.k+' '+(t.id||t.g));if(i===S?.i){el('#go').click();await zz(2);}}
return{n,kinds,ov};};
