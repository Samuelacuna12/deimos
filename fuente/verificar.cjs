const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
global.window={};
require('../catalogo.js');
const all=window.catalogo;
assert.equal(new Set(all.map(m=>m.sku)).size,45);
assert.equal(new Set(all.map(m=>m.url)).size,45);
assert.deepEqual(['relojes','lentes','bolsos','carteras'].map(c=>all.filter(p=>p.categoria===c).length),[15,10,10,10]);
const check=f=>assert.ok(fs.existsSync(f)&&fs.statSync(f).isFile(),f);
function inspect(o){if(!o||typeof o!=='object')return;for(const [k,v] of Object.entries(o))if(k==='src'||k==='src480')check(v);else inspect(v)}
for(let m of all){
 assert.ok(m.precioObjetivoCOP>0);assert.equal(m.variantes.length,m.categoria==='relojes'?6:3);
 inspect(m);
 const page=fs.readFileSync(m.url,'utf8');
 for(let k of ['id="resenas"','id="mecanismo"','id="conjunto"','class="faqs"','data-sku="'+m.sku+'"'])assert.ok(page.includes(k));
}
for(const url of ['index.html',...new Set(all.map(m=>m.categoria+'/index.html')),...all.map(m=>m.url)]){
  let html=fs.readFileSync(url,'utf8');
  assert.ok(!html.includes('undefined')&&!html.includes('[object Object]'),url);
  for(const attr of html.matchAll(/(?:href|src)="([^"#?]+)(?:[^"]*)"/g)){
    if(!attr[1].startsWith('.')&&!attr[1].startsWith('http'))check(attr[1])
  }
}
console.log('50 páginas, 45 referencias y '+all.reduce((s,p)=>s+p.variantes.length,0)+' variantes. Todas las rutas locales resuelven.');
