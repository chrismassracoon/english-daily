// Збирає js/old.js, копію коду для старих iPhone (iOS 12): node tools/old.js <шлях до node_modules/esbuild>. Запускати після кожної зміни в js/.
const fs=require('fs'),R=__dirname+'/../',es=require(require('path').resolve(process.argv[2]||'esbuild'));
const src=['core','lesson','level','talk','call','games','extra','cabinet','sync','app'].map(f=>fs.readFileSync(`${R}js/${f}.js`,'utf8')).join('\n;\n');
const o=es.transformSync(src,{target:'es2018',charset:'utf8',minifyWhitespace:true,loader:'js'});
if(o.warnings.length){console.log(o.warnings.map(w=>w.text+' '+(w.location||{}).lineText).join('\n'));process.exit(1)}
if(/\(\?<[=!]/.test(o.code))throw Error('є пошук назад (?<= / (?<!, старий Safari його не знає');
fs.writeFileSync(R+'js/old.js','/* Створено tools/old.js, руками не правити */\n'+o.code);
for(const f of ['js/fix','sw',...fs.readdirSync(R+'data').filter(x=>/\.js$/.test(x)).map(x=>'data/'+x.slice(0,-3))]){const t=fs.readFileSync(R+f+'.js','utf8');if(/\?\.[a-z(\[]|\?\?|\(\?<[=!]/i.test(t.replace(/new Function.*/,'').replace(/'[^'\n]*'|"[^"\n]*"|`[^`]*`/g,'')))console.log('перевір',f)}
console.log('js/old.js',(o.code.length/1024).toFixed(0),'КБ');
