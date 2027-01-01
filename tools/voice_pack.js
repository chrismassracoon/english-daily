// Збирає готові mp3 у пакети audio/*.js і список data/audio.js: node tools/voice_pack.js <list.json> <тека mp3>
const fs=require('fs'),R=__dirname+'/../',[,,L,D]=process.argv,H=require('crypto');
const items=JSON.parse(fs.readFileSync(L,'utf8')),g={};let miss=0;
for(const x of items){const f=`${D}/${x.id}.mp3`;if(!fs.existsSync(f)){miss++;console.log('нема запису:',x.t);continue}(g[x.g]=g[x.g]||{})[x.id]=fs.readFileSync(f).toString('base64')}
if(miss&&!process.argv.includes('--part'))process.exit(1);
fs.mkdirSync(R+'audio',{recursive:true});for(const f of fs.readdirSync(R+'audio'))if(/^[\w-]+-[0-9a-f]{8}\.js$/.test(f))fs.unlinkSync(R+'audio/'+f);
const out=[];let sum=0;for(const k in g){const b=JSON.stringify(g[k]),name=k+'-'+H.createHash('md5').update(b).digest('hex').slice(0,8),t=`AUDIO_PACK(${JSON.stringify(name)},${b});\n`;fs.writeFileSync(`${R}audio/${name}.js`,t);sum+=t.length;out.push([name,Object.keys(g[k]).join(' ')])}
fs.writeFileSync(R+'data/audio.js','/* Створено tools/voice_pack.js: у якому пакеті лежить кожен запис. Голоси Kokoro-82M (Apache 2.0). */\nwindow.DATA = window.DATA || {};\nDATA.audio = '+JSON.stringify(out)+';\n');
console.log('пакетів',out.length,'записів',items.length-miss,'МБ',(sum/1e6).toFixed(1));
