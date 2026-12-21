(()=>{
'use strict';
const prices={grano:69000,liso:69000,negro:69000,caucho:55000,textil:45000,A:149000,B:189000,C:149000,D:189000};
const straps=new Map();
for(const m of catalogo.filter(p=>p.categoria==='relojes')){
  for(const v of m.variantes){
    if(straps.has(v.id))continue;
    let src='media/estudio/pulso-'+v.id+'.webp', tipo=v.id.length===1?'Brazalete':'Correa';
    straps.set(v.id,{sku:'DP-'+v.id.toUpperCase(),categoria:'correas',nombre:tipo==='Brazalete'?v.nombre:'Correa · '+v.nombre,tipo,precioObjetivoCOP:prices[v.id],descripcion:v.material,
      encaje:v.id.length===1?'Familia '+m.familia:'20 mm · Anclaje recto',familia:v.id.length===1?m.familia:null,
      id:v.id,variantes:[{nombre:v.nombre,id:v.id,hex:v.hex,src,src480:src}],imagenes:{frente:{src,src480:src}}})
  }
}
window.correasExtra=[...straps.values()];
const products=new Map([...catalogo,...correasExtra].map(m=>[m.sku,m]));
window.deimosTotal=(items)=>{
 let subtotal=0,elegible=0,piezas=0;
 for(let {sku,cantidad=1} of items){
   const m=products.get(sku);if(!m||!Number.isSafeInteger(cantidad)||cantidad<1)continue;
   const valor=m.precioObjetivoCOP*cantidad;subtotal+=valor;
   if(m.categoria!=='correas'){elegible+=valor;piezas+=cantidad}
 }
 const porcentaje=piezas>=3?30:piezas===2?20:0;
 const descuento=Math.round(elegible*porcentaje/100);
 return {subtotal,descuento,total:subtotal-descuento,piezas,porcentaje}
};
window.deimosComplementos=(m,actual)=>{
 const root=document.getElementById('complementos');
 if(!root)return;
 const lineas={luxury:'Luxury',esenciales:'Esenciales'};
 const labels={seleccion:'Para ti',correas:'Correas',carteras:'Carteras',lentes:'Lentes',bolsos:'Bolsos'};
 if(m.categoria!=='relojes'){
  for(const [k,linea] of Object.entries(lineas))labels[k]='Relojes '+linea;
 }
 const tabs=Object.keys(labels).filter(cat=>cat!==m.categoria);
 const money=p=>'$'+p.toLocaleString('es-CO')+' COP';
 let group='seleccion';
 root.setAttribute('aria-labelledby','extra-titulo');
 root.innerHTML=`<div class="extra-head"><h2 id="extra-titulo">También te puede gustar</h2>
 <div class="extra-tabs" role="group" aria-label="Explorar por categoría">${tabs.map(k=>`<button type="button" data-group="${k}"><svg aria-hidden="true" viewBox="0 0 12 12"><circle cx="6" cy="6" r="5"/></svg>${labels[k]}</button>`).join('')}</div>
 <div class="extra-nav"><button type="button" data-paso="-1" aria-label="Ver anteriores"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-paso="1" aria-label="Ver siguientes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
 <div class="extra-list" aria-live="polite"></div><p class="extra-meta">Combina categorías y ahorra el 20 % con dos piezas o el 30 % con tres o más. Las correas adicionales se venden a precio normal y no cuentan para el descuento.</p>`;
 const lines=root.querySelector('.extra-list');
 const nav=root.querySelector('.extra-nav');
 function choices(){
  const extra=correasExtra.filter(v=>!v.familia||(m.categoria==='relojes'&&v.familia===m.familia));
  const inCat=k=>k==='correas'?extra:catalogo.filter(p=>lineas[k]
   ? p.categoria==='relojes'&&p.linea===lineas[k]
   : p.categoria===k);
  const first=arr=>arr[(Number(m.sku.slice(-2))-1)%arr.length];
  if(group!=='seleccion')return inCat(group);
  const sugerencias=tabs.slice(1).filter(k=>!lineas[k])
   .map(k=>first(inCat(k).filter(p=>k!=='correas'||p.id!==actual()?.id))).filter(Boolean);
  // Desde un accesorio, mostrar un solo reloj de precio cercano. Cada pestaña de relojes es independiente.
  if(m.categoria!=='relojes'){
   const reloj=catalogo.filter(p=>p.categoria==='relojes'&&labels[p.linea?.toLowerCase()])
    .sort((a,b)=>Math.abs(a.precioObjetivoCOP-m.precioObjetivoCOP)-Math.abs(b.precioObjetivoCOP-m.precioObjetivoCOP))[0];
   if(reloj)sugerencias.push(reloj);
  }
  return sugerencias;
 }
 function navState(){
  const max=lines.scrollWidth-lines.clientWidth;
  nav.hidden=max<2;
  nav.firstElementChild.disabled=lines.scrollLeft<2;
  nav.lastElementChild.disabled=lines.scrollLeft>max-2;
 }
 function render(){
  root.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===group));
  lines.innerHTML=choices().map(p=>{
   const strap=p.categoria==='correas';
   const nombre=strap?p.nombre.replace(/^Correa · /,''):p.nombre;
   const contenido=`<div class="extra-photo"><img loading="lazy" src="${p.imagenes.frente.src480}" alt=""></div>
   <div class="extra-info"><span class="extra-type">${strap?p.tipo+' · '+p.encaje:p.categoria==='relojes'?'Relojes '+p.linea:labels[p.categoria]}</span><h3>${nombre}</h3><span class="extra-price">${money(p.precioObjetivoCOP)}</span></div>`;
   return `<article data-extra="${p.sku}" data-tipo="${p.categoria}">${strap?`<div class="extra-link">${contenido}</div>`:`<a class="extra-link" href="${p.url}">${contenido}</a>`}<button type="button" data-one="${p.sku}" aria-label="Agregar ${p.nombre} a la bolsa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18M12 3v18"/></svg>Agregar</button></article>`;
  }).join('');
  lines.scrollLeft=0;
  navState();
 }
 root.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.group){group=b.dataset.group;render()}
  if(b.dataset.one)deimosBolsa([{sku:b.dataset.one}]);
  if(b.dataset.paso){
   const ancho=lines.children[1].offsetLeft-lines.children[0].offsetLeft;
   const pagina=Math.max(1,Math.floor((lines.clientWidth+2)/ancho));
   lines.scrollBy({left:Number(b.dataset.paso)*ancho*pagina,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  }
 };
 lines.addEventListener('scroll',navState,{passive:true});
 if(window.ResizeObserver)new ResizeObserver(navState).observe(lines);
 root.addEventListener('actualizar',()=>{if(group==='seleccion')render()});
 render();
};
})();
