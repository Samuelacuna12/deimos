const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
global.window=global;
require('../catalogo.js');
const all=window.catalogo;
require('../promociones.js');
assert.equal(correasExtra.length,9);

const prueba=(cantidad,extras=[])=>deimosTotal([{sku:'DM-A01',cantidad},...extras]);
const base=all.find(p=>p.sku==='DM-A01').precioObjetivoCOP;
assert.equal(prueba(1).porcentaje,0);
assert.equal(prueba(2).total,2*base-Math.round(base*0.4));
assert.equal(prueba(3).total,3*base-Math.round(base*0.9));
assert.equal(prueba(3,[{sku:'DP-GRANO'}]).total,prueba(3).total+69000);
assert.equal(prueba(4).porcentaje,30);
assert.equal(prueba(1,[{sku:'DP-GRANO'}]).porcentaje,0);
assert.equal(prueba(1,[{sku:all.find(m=>m.categoria==='lentes').sku}]).porcentaje,20);
assert.equal(new Set(all.map(m=>m.sku)).size,45);
assert.equal(new Set(all.map(m=>m.url)).size,45);
assert.deepEqual(['relojes','lentes','bolsos','carteras'].map(c=>all.filter(p=>p.categoria===c).length),[15,10,10,10]);
const check=f=>assert.ok(fs.existsSync(f)&&fs.statSync(f).isFile(),f);
function inspect(o){if(!o||typeof o!=='object')return;for(const [k,v] of Object.entries(o))if(k==='src'||k==='src480')check(v);else inspect(v)}
correasExtra.forEach(item=>inspect(item.imagenes));
for(let m of all){
 if(m.categoria==='relojes')for(const v of m.variantes)check(v.pulso);
 assert.ok(m.precioObjetivoCOP>0);assert.equal(m.variantes.length,m.categoria==='relojes'?6:3);
 inspect(m);
 const page=fs.readFileSync(m.url,'utf8');
 let n=-1;
 for(const id of ['ficha','conjunto','complementos','tecnica','interior','mecanismo','beneficios','resenas','preguntas']){
  const next=page.indexOf('id="'+id+'"');assert(next>n,m.sku+' / '+id);n=next
 }
 assert(page.includes('Reseñas de ejemplo')&&!page.includes('review-tag')&&!page.includes('data-play')&&page.includes('class="review-demo" hidden'));
 check(page.match(/data-delivery="([^"]+)"/)[1]);
 if(m.categoria==='relojes') {
  check('media/calibres/'+m.sku+'.webp');
  assert(page.includes('data-view="1" data-source="'+m.imagenes.reverso.src+'"'));
  assert(page.includes('Movimiento fuera de la caja'));
 }
 for(let k of ['id="resenas"','id="mecanismo"','id="conjunto"','class="faqs"','data-sku="'+m.sku+'"'])assert.ok(page.includes(k));
}
const colecciones=['relojes/luxury/index.html','relojes/esenciales/index.html'];
check('identidad/simbolo-dos-caballos.svg');
const home=fs.readFileSync('index.html','utf8');
assert(!home.includes('glass-nav')&&!home.includes('data-shot')&&home.includes('class="home-nav"'));
for(const m of all.filter(m=>m.categoria==='relojes')){
 assert(home.includes(m.imagenes.angulo.src480)&&m.imagenes.angulo.src480.startsWith('media/sesion/'));
 assert(!/media\/(?:enteros|configurados|opciones)\//.test(fs.readFileSync(m.url,'utf8')));
}
for(const [ix,key] of ['Luxury','Esenciales'].entries()){
 const list=all.filter(m=>m.linea===key);
 assert.equal(list.length,[5,10][ix]);
 const body=fs.readFileSync(colecciones[ix],'utf8');
 const rail=home.split('id="'+key.toLowerCase()+'"')[1].split('</section>')[0];
 for(const text of [rail,body])assert.deepEqual([...text.matchAll(/data-ref="([^"]+)"/g)].map(m=>m[1]).sort(),list.map(m=>m.sku).sort());
 for(const m of list)assert.ok(fs.readFileSync(m.url,'utf8').includes('class="subnav"><a href="'+colecciones[ix]+'">'));
}
for(const url of ['index.html',...colecciones,...new Set(all.map(m=>m.categoria+'/index.html')),...all.map(m=>m.url)]){
  let html=fs.readFileSync(url,'utf8');
  const menu=html.match(/<template id="menu-panel">([\s\S]*?)<\/template>/)?.[1];
  assert(menu&&['menu-watches','menu-accessories','favs','search-menu','cart-menu'].every(id=>menu.includes('id="'+id+'"')),url);
  assert(colecciones.every(path=>menu.includes('href="'+path+'"')),url);
  assert.ok(!html.includes('undefined')&&!html.includes('[object Object]'),url);
  for(const attr of html.matchAll(/(?:href|src)="([^"#?]+)(?:[^"]*)"/g)){
    if(!attr[1].startsWith('.')&&!attr[1].startsWith('http'))check(attr[1])
  }
}
console.log('52 páginas, 45 referencias y '+all.reduce((s,p)=>s+p.variantes.length,0)+' variantes. Todas las rutas locales resuelven.');
const bolsos=all.filter(m=>m.categoria==='bolsos');
for(const linea of ['Diario','Viaje'])assert.equal(bolsos.filter(m=>m.linea===linea).length,5);
const vistas=new Set();
for(const m of all) {
 const ficha=fs.readFileSync(m.url,'utf8');
 assert(!/media\/(?:pulsos|productos)\//.test(ficha));
 assert.equal(new Set(m.variantes.map(v=>v.src)).size,m.variantes.length);
 if(m.categoria==='relojes')continue;
 assert(ficha.includes('data-activate'));
 for(const v of m.variantes)for(const foto of [v,v.reverso]){
  assert(foto.src.startsWith('media/estudio/'+m.sku+'-'+v.id+'-'));
  vistas.add(foto.src)
 }
}
assert.equal(vistas.size,180);
assert.equal((home.match(/class="club-visual"/g)||[]).length,3);
assert.equal((home.match(/class="club-slide" data-current/g)||[]).length,1);
console.log('180 vistas de accesorios, 90 configuraciones de reloj y dos líneas de bolsos comprobadas.');
