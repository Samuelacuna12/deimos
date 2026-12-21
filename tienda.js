(()=>{
'use strict';
const $=(sel,el=document)=>el.querySelector(sel),$$=(sel,el=document)=>Array.from(el.querySelectorAll(sel));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, scrollStyle=reduced?'instant':'smooth';
const get=key=>catalogo.find(m=>m.sku===key), current=get(document.body.dataset.sku),home=document.body.classList.contains('home');
const money=p=>'$'+p.toLocaleString('es-CO')+' COP';
const go=id=>document.getElementById(id)?.scrollIntoView({behavior:scrollStyle});
const once=(node,fn,margin='280px')=>{if(!node)return;let observer=new IntersectionObserver(entries=>{if(entries[0]?.isIntersecting){observer.disconnect();fn()}},{rootMargin:margin});observer.observe(node)};
const cache={};
function script(name){
 return cache[name]||=new Promise((resolve,reject)=>{
  function load(retry){
   const s=document.createElement('script');
   s.onload=resolve;
   s.onerror=()=>{s.remove();if(!retry){setTimeout(()=>load(true),320);return}delete cache[name];reject(new Error('No se pudo cargar '+name))};
   s.src=name+'.js?v=9'+(retry?'&retry=1':'');
   document.head.append(s)
  }
  load(false)
 })
}
const header=$('#topbar'),fly=$('#drawer'),inner=$('#drawerbody'),sticky=$('#quickbuy');
const jump=()=>{if(!home)header.classList.add('filled');if(sticky){const show=scrollY>450&&$('#complementos').getBoundingClientRect().bottom<90&&$('footer').getBoundingClientRect().top>innerHeight;sticky.toggleAttribute('inert',!show);sticky.classList.toggle('shown',show)}};
addEventListener('scroll',jump,{passive:true});jump();
$$('[data-jump]').forEach(b=>b.onclick=()=>{if(b.dataset.jump==='mecanismo')activate3D();go(b.dataset.jump)});
$('[data-top]').onclick=()=>scrollTo({top:0,behavior:scrollStyle});
for(let d of [fly,$('#zoom')]){
 $('[data-close]',d).onclick=()=>d.close();
 d.addEventListener('click',e=>{const b=d.getBoundingClientRect();if(e.target===d&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))d.close()})
}
const drawerTitle=$('#drawer-title'),backToMenu=$('#menu-back');
function open(title,body){
 const fromMenu=fly.open&&fly.hasAttribute('data-navigation');
 fly.removeAttribute('data-navigation');
 if(!fly.open)backToMenu.hidden=true;
 else if(fromMenu)backToMenu.hidden=false;
 drawerTitle.textContent=title;
 inner.innerHTML=body;
 if(!fly.open)fly.showModal();
 if(fromMenu){fly.scrollTop=0;backToMenu.focus({preventScroll:true})}
}
const demoSwitch=$('[data-demo]');
const parametro=new URLSearchParams(location.search).get('presentacion');
let demo=parametro==='1';
try{
 if(parametro===null)demo=sessionStorage.getItem('deimos:presentacion')==='1';
 else sessionStorage.setItem('deimos:presentacion',demo?'1':'0');
}catch{}
function mostrarPresentacion(){
 demoSwitch.textContent=demo?'Salir de la presentación':'Modo presentación';
 demoSwitch.setAttribute('aria-pressed',String(demo));
 const item=$('.review-demo');
 if(item){
  item.hidden=!demo;
  if(demo){const photo=$('[data-delivery]',item);photo.src=photo.dataset.delivery}
 }
}
mostrarPresentacion();
demoSwitch.onclick=()=>{
 demo=!demo;
 try{sessionStorage.setItem('deimos:presentacion',demo?'1':'0')}catch{}
 if(location.protocol!=='file:'){
  const u=new URL(location.href);u.searchParams.set('presentacion',demo?'1':'0');history.replaceState(null,'',u.href)
 }
 mostrarPresentacion();if(current)go('resenas')
};
let saved=[];
try{saved=JSON.parse(localStorage.getItem('deimos:fav')||'[]').filter(k=>get(k))}catch{}
function orderedResults(list){
 const byLine=['Luxury','Esenciales'].map(name=>[name,list.filter(m=>m.linea===name)]);
 const extras=list.filter(m=>m.categoria!=='relojes');
 if(!byLine.some(([,a])=>a.length))return extras.map(result).join('');
 return byLine.map(([name,a])=>a.length?`<h3 class="hits-title">Relojes ${name}</h3>${a.map(result).join('')}`:'').join('')+(extras.length?'<h3 class="hits-title">Accesorios</h3>'+extras.map(result).join(''):'');
}
const showFav=()=>{
 for(let b of $$('[data-heart]')){let on=saved.includes(b.dataset.heart),m=get(b.dataset.heart);b.setAttribute('aria-pressed',on);b.title=(on?'Quitar de favoritos · ':'Guardar · ')+m.nombre;b.setAttribute('aria-label',b.title)}
 $('[data-saved]').classList.toggle('hasHearts',!!saved.length)
};
function result(m){return `<div class="hit"><a href="${m.url}"><img src="${m.imagenes.frente.src480}" alt=""><span><strong>${m.nombre}</strong><small>${m.tipo}</small>${money(m.precioObjetivoCOP)}</span></a><button data-heart="${m.sku}" class="iconbtn">${$('[data-saved]').innerHTML}</button></div>`}
function favorites(){open('Favoritos',saved.length?orderedResults(saved.map(get)):'<p>Guarda una pieza con el corazón para volver a verla aquí.</p><a class="link" href="relojes/index.html">Explorar relojes →</a>');showFav()}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-heart]');if(!btn)return;
 const key=btn.dataset.heart;saved=saved.includes(key)?saved.filter(k=>k!==key):[key,...saved];
 try{localStorage.setItem('deimos:fav',JSON.stringify(saved))}catch{}
 if(fly.open&&$('#drawer-title').textContent==='Favoritos')favorites();else showFav()
});
showFav();
$('[data-saved]').onclick=favorites;
$('[data-credits]').onclick=()=>open('Créditos','<div class="credits"><h3>Deimos</h3><p>Dirección de colección, emblema y piezas de DEIMOS. Imágenes de concepto y escenas de campaña creadas con asistencia de inteligencia artificial. Los modelos 3D son representaciones de diseño.</p><h3>Marte</h3><p>Textura de <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener">Solar System Scope</a>, bajo licencia <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Proyección esférica, luz y color adaptados para DEIMOS. Datos orbitales de <a href="https://science.nasa.gov/mars/moons/deimos/" target="_blank" rel="noopener">NASA Science</a>.</p><h3>Tecnología</h3><p>Modelado interactivo con Three.js. La bolsa, los favoritos y tus reseñas se guardan en este navegador.</p></div>');
const horses=new Image(108,53);
horses.alt='Menú de DEIMOS';
horses.src='identidad/simbolo-dos-caballos.svg';
fly.addEventListener('close',()=>{
 if(fly.open)return;
 fly.removeAttribute('data-menu-side');
 fly.removeAttribute('data-navigation');
 backToMenu.hidden=true;
});
function showMenu(){
 fly.setAttribute('data-menu-side','');
 fly.setAttribute('data-navigation','');
 backToMenu.hidden=true;
 drawerTitle.replaceChildren(horses);
 inner.replaceChildren($('#menu-panel').content.cloneNode(true));
 const here=new URL(location.href);
 const path=here.pathname.replace(/index\.html$/,'');
 for(const link of $$('a',inner)){
  const target=new URL(link.href);
  if(target.pathname.replace(/index\.html$/,'')===path&&target.hash===here.hash)link.setAttribute('aria-current','page');
 }
 $('#favs').onclick=favorites;
 $('#search-menu').onclick=()=>$('[data-find]').click();
 $('#cart-menu').onclick=()=>{fly.close();$('[data-bolsa]').click()};
 if(!fly.open)fly.showModal();
 fly.scrollTop=0;
}
$('#navbtn').onclick=showMenu;
backToMenu.onclick=()=>{
 const previous=drawerTitle.textContent==='Buscar'?'#search-menu':'#favs';
 showMenu();$(previous).focus()
};
inner.addEventListener('click',e=>{if(e.target.closest('a'))fly.close()});
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
$('[data-find]').onclick=()=>{
 open('Buscar','<label><input type="search" id="query" aria-label="Buscar piezas" placeholder="Nombre, colección o material…"></label><div id="results" aria-live="polite"></div>');
 const field=$('#query');
 field.oninput=()=>{let term=normalize(field.value.trim()),hits=term?catalogo.filter(m=>{let words=normalize([m.sku,m.nombre,m.categoria,m.tipo,m.familia,m.descripcion,m.material,m.caja?.material,m.calibre?.id,m.esfera?.color,m.categoria==='relojes'?'automático':m.categoria==='lentes'?'gafas solar sol':'cuero',m.variantes.map(v=>v.nombre).join(' ')].join(' '));return term.split(/\s+/).every(t=>words.includes(t))}):['DM-C13','DM-A01','DL-01','DB-01','DC-01'].map(get);
 $('#results').innerHTML='<p class="label">'+(term?hits.length+' resultados':'Selección de la casa')+'</p>'+orderedResults(hits)+(!hits.length?'<p>Prueba con otro nombre o material.</p>':'');showFav()};
 field.oninput();field.focus();
};
if(!reduced){for(let el of $$('.reveal')){el.classList.add('ready');once(el,()=>el.classList.add('entered'),'-4% 0px')}}
if(home){
 const cine=$('#cine'),club=$('.club'),chapters=$$('.club-slide'),dial=$('.macro-crop');
 const stickyClub=$('.club-sticky',club),quiet=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp01=n=>Math.max(0,Math.min(1,n));
 // El recorte solo afecta a la fotografía. Título, número y enlace siguen el mismo índice.
 function clubRange(){
  const rect=club.getBoundingClientRect();
  const top=parseFloat(getComputedStyle(stickyClub).top)||0;
  return {start:scrollY+rect.top-top,length:Math.max(1,rect.height-stickyClub.offsetHeight)};
 }
 function updateClub(){
  if(quiet.matches)return;
  const {start,length}=clubRange();
  const phase=clamp01((scrollY-start)/length)*(chapters.length-1);
  const active=Math.round(phase);
  chapters.forEach((slide,i)=>{
   const p=clamp01((phase-i+.72)/.44);
   const reveal=p*p*(3-2*p);
   if(slide.style.getPropertyValue('--u')!==String(reveal))slide.style.setProperty('--u',reveal);
   slide.toggleAttribute('data-current',i===active);
  });
 }
 let navAnchor=Math.max(0,scrollY);
 function navDirection(y){
  y=Math.max(0,y);
  // La tolerancia descarta los rebotes de un gesto táctil al terminar.
  if(y<=20||navAnchor-y>=5){
   header.classList.remove('nav-away');
   navAnchor=y;
  }else if(y-navAnchor>=12){
   if(y>36&&!header.querySelector(':focus-visible'))header.classList.add('nav-away');
   navAnchor=y;
  }
 }
 header.addEventListener('focusin',()=>{
  navAnchor=Math.max(0,scrollY);
  header.classList.remove('nav-away');
 });
 const position=()=>{if(!cine)return;const h=innerHeight,sv=scrollY;
 navDirection(sv);
 const first=Math.min(1,sv/(h*.59));
 const progress=sv/Math.max(1,cine.offsetHeight-$('.cine-scene',cine).offsetHeight);
 const after=sv>=(cine.classList.contains('cine-live')?cine.offsetHeight:$('.portada').offsetHeight)-55;
 header.classList.toggle('filled',after);
 header.classList.toggle('light-film',!after&&cine.classList.contains('cine-live')&&((progress>.10&&progress<.665)||progress>.936));
 header.classList.toggle('amber-film',!after&&cine.classList.contains('cine-live')&&progress>.06&&progress<.142);
 if(!reduced&&sv<=h) dial.style.setProperty('--scale',1+first*.3);
 updateClub();
 };
 let running=false;
 const frame=()=>{if(running)return;running=true;requestAnimationFrame(()=>{running=false;position()})};
 addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame);position();
 const initCine=script('cine').then(()=>{window.deimosCine(cine);position()}).catch(()=>cine.classList.add('cine-static'));
 for(const b of $$('[data-cine]'))b.onclick=async()=>{await initCine;if(cine.offsetHeight>innerHeight*1.5)scrollTo({top:innerHeight*.8,behavior:scrollStyle});else go('coleccion')};
 quiet.addEventListener('change',frame);
 if(window.ResizeObserver)new ResizeObserver(frame).observe(club);
 chapters.forEach((ch,i)=>ch.addEventListener('focus',()=>{
  if(quiet.matches||!ch.matches(':focus-visible'))return;
  const {start,length}=clubRange();
  scrollTo({top:start+length*i/(chapters.length-1),behavior:'instant'});
  updateClub();
 }));
 if(location.hash==='#universo'||location.hash==='#casa')initCine.then(()=>requestAnimationFrame(()=>document.querySelector(location.hash)?.scrollIntoView({behavior:'instant'})));

 $$('[data-move]').forEach(b=>b.onclick=()=>{const track=$('.rail-track',b.closest('.rail'));track.scrollBy({left:+b.dataset.move*($('article',track).offsetWidth+18),behavior:scrollStyle})});
 for(const parent of $$('.rail')){
  const track=$('.rail-track',parent),bounds=()=>{$('[data-move="-1"]',parent).disabled=track.scrollLeft<3;$('[data-move="1"]',parent).disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-3};
  track.onscroll=bounds;addEventListener('resize',bounds);bounds()
 }
 $$('[data-case]').forEach(b=>b.onclick=()=>{$$('.switch button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('.casepic').src='media/escenas/'+b.dataset.case+'.jpg';$('.casepic').alt='Estuche Deimos '+b.textContent});
 if(window.deimosUniverso)window.deimosUniverso($('#universo'));
 if(location.hash==='#universo'||location.hash==='#casa')requestAnimationFrame(()=>document.querySelector(location.hash)?.scrollIntoView({behavior:'instant'}))
}
if($('#grid')){
 const all=$$('.item'),grid=$('#grid'),sort=$('#sort');let type='';
 function update(){
   let items=all.filter(x=>!type||x.dataset.line===type);
   if(sort.value==='az')items.sort((a,b)=>get(a.dataset.ref).nombre.localeCompare(get(b.dataset.ref).nombre,'es'));
   else if(sort.value)items.sort((a,b)=>(a.dataset.price-b.dataset.price)*(sort.value==='asc'?1:-1));
   grid.replaceChildren(...items);$('#quantity').textContent=items.length+(items.length===1?' pieza':' piezas');showFav()
 }

 if($('#typefilter'))$('#typefilter').onchange=e=>{type=e.target.value;update()};sort.onchange=update;
}
const model=$('#mecanismo');
let loadObject;
function activate3D(){
 if(!model?.classList.contains('studio-preview'))return;
 model.classList.remove('studio-preview');
 $('.modelpad canvas',model).tabIndex=0;
 loadObject?.()
}
const launch=$('[data-activate]');
if(launch)launch.onclick=()=>{activate3D();$('.modelpad canvas',model).focus({preventScroll:true})};
if($('#interior .calibre-info')){
 const notes={
  rotor:$('#engine-note').textContent,
  ruedas:'A medida que el muelle se desenrolla, transmite energía por el tren de ruedas. Sus distintas relaciones de giro hacen que cada aguja avance a su velocidad.',
  volante:'El volante oscila de un lado a otro. A cada paso, el escape deja avanzar el tren de ruedas una pequeña distancia.'
 };
 for(const button of $$('[data-engine]'))button.onclick=()=>{
   for(const option of $$('[data-engine]'))option.setAttribute('aria-pressed',String(button===option));
   $('#engine-note').textContent=notes[button.dataset.engine]
 };
 $('[data-rear]').onclick=()=>{
  const dialog=$('#zoom'),photo=$('img',dialog);
  photo.classList.remove('large');photo.src=current.imagenes.reverso.src;photo.alt='Reverso original de '+current.nombre;
  dialog.showModal()
 };
}
let variant=current?.variantes[0],view=0;
const send=(el,detail,type='deimos:correa')=>el.dispatchEvent(new CustomEvent(type,{detail}));
if(model){
 if(sticky)new IntersectionObserver(([e])=>model.classList.toggle('is-visible',e.isIntersecting)).observe(model);
 let m=current||get(model.dataset.model),w=m.categoria==='relojes';
 loadObject=async()=>{
  try{await script(w?'mecanismo':'objetos');
  if(w){deimosMecanismo(model,m);if(variant&&variant.id!==m.correa.id)send(model,variant.id)}
  else deimosObjeto(model,m,+variant.id)}
  catch(err){console.warn(err);model.classList.add('sinwebgl');if(w)model.innerHTML=`<div class="model-error"><img src="${m.imagenes.reverso.src480}" alt="Reverso"><p>No se pudo cargar la vista 3D. <button onclick="location.reload()">Reintentar</button></p></div>`}
 };
 if(w)once(model,loadObject,'760px');
 else if(location.hash==='#mecanismo')activate3D();
}
if(!current)return;
const m=current,w=m.categoria==='relojes',pic=$('#product-img'),controls=$$('[data-view]');
function present(){
 controls.forEach((b,i)=>b.setAttribute('aria-pressed',i===view));
 $('.gallery').dataset.angle=view;
 if(w){
  controls[0].firstElementChild.src=variant.src480;
  controls[0].dataset.source=variant.src;
  controls[3].firstElementChild.src=variant.pulso;
  controls[3].dataset.source=variant.pulso;
  controls[3].setAttribute('aria-label','Detalle de '+variant.nombre);
  $('.original-note').hidden=variant.id===m.correa.id||!(view===1||view===2);
  $('#band-spec').textContent=variant.material+'. '+variant.cierre+'. '+variant.anclaje+'.';
 }else {
  for(const sel of ['.macro-area img','.reverse-art img']){
   const img=$(sel);img.src=variant.reverso.src;img.alt=variant.reverso.alt;
  }
  for(const sel of ['.orbital-item img:last-child','.modelpad img']){
   const img=$(sel);img.src=variant.src;img.alt=variant.alt;
  }
  controls[0].firstElementChild.src=variant.src480;
  controls[1].firstElementChild.src=variant.reverso.src480;
  controls[0].dataset.source=variant.src;
  controls[1].dataset.source=variant.reverso.src;
 }
 const url=view===0?variant.src:controls[view].dataset.source;
 pic.alt=m.nombre+' · '+controls[view].getAttribute('aria-label')+(w&&view?'':' · '+variant.nombre);
 pic.onerror=()=>{pic.onerror=null;pic.src=view===1?(variant.reverso||m.imagenes.reverso).src480:variant.src480};
 pic.src=url;
 if(!reduced)pic.animate([{opacity:.65,transform:'scale(.98)'},{opacity:1,transform:'scale(1)'}],{duration:370,easing:'ease-out'});
}
function switchVariant(v){
 variant=v;
 if(location.protocol!=='file:'&&(v!==m.variantes[0]||location.search)){const u=new URL(location.href);u.searchParams.set('variante',v.id);history.replaceState(null,'',u.href)}
 view=0;
 $$('[data-variant]').forEach(b=>b.setAttribute('aria-pressed',v.id===b.dataset.variant));
 $('#selected-name').textContent=v.nombre;
 if(w)send(model,v.id);else send(model,+v.id,'tinte');
 present();
 const combo=$('#conjunto');m.fotoSeleccion=v.src480;$('#complementos').dispatchEvent(new Event('actualizar'));const img=$('.combo-fila img',combo);if(img)img.src=m.fotoSeleccion
}
$$('[data-variant]').forEach(b=>b.onclick=()=>switchVariant(m.variantes.find(v=>v.id===b.dataset.variant)));
$('[data-inspect]').onclick=async()=>{
  activate3D();
  model.scrollIntoView({behavior:'instant',block:'start'});
  const control=()=>w?$('.dm3d-ready [data-dm-view=atras]',model):
    model.classList.contains('loaded')&&$('[data-obj=explode]',model);
  for(let i=0;i<130&&!control()&&!model.classList.contains('sinwebgl');i++)await new Promise(res=>setTimeout(res,100));
  if(!control())return;
  await new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(res)));
  const rect=model.getBoundingClientRect();
  if(rect.bottom<=0||rect.top>=innerHeight)return;
  if(!w)$('[data-obj=reset]',model)?.click();
  control()?.click()
};
const swipe=$('#hero-media');let start;
swipe.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
swipe.addEventListener('touchend',e=>{if(!start)return;const end=e.changedTouches[0],d=end.clientX-start.clientX;
 if(Math.abs(d)>Math.max(55,Math.abs(end.clientY-start.clientY))){view=(view+controls.length+(d<0?1:-1))%controls.length;present()}start=null
},{passive:true});
$('#product-img').onclick=()=>$('#expand').click();

$$('[data-view]').forEach(b=>b.onclick=()=>{view=+b.dataset.view;present()});
$('#expand').onclick=()=>{let z=$('#zoom');$('img',z).src=pic.src;$('img',z).alt=pic.alt;z.showModal()};
$('#zoom').addEventListener('close',()=>$('#zoom img').classList.remove('large'));
$('#zoom img').onclick=e=>e.target.classList.toggle('large');
$$('[data-add]').forEach(b=>b.onclick=()=>deimosBolsa([{sku:m.sku,variante:variant.id}]));
deimosCombo($('#conjunto'),m,catalogo.filter(q=>q.categoria===m.categoria&&(!w||q.linea===m.linea)),keys=>deimosBolsa(keys.map(sku=>({sku,variante:sku===m.sku?variant.id:get(sku).variantes[0].id}))));
deimosResenas($('#resenas'),m);
deimosComplementos(m,()=>variant);
for(const b of $$('[data-tier]'))b.onclick=()=>{
  send($('#conjunto'),+b.dataset.tier,'oferta');go('conjunto')
};
const option=new URLSearchParams(location.search).get('variante');
switchVariant(m.variantes.find(v=>v.id===option)||m.variantes[0]);
jump();
})();
