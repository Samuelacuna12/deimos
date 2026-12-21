const fs=require('node:fs'),path=require('node:path');
process.chdir(path.resolve(__dirname,'..'));
const {watches,straps,lens,piel}=require('./datos.json');
const categories={relojes:'Relojes',lentes:'Lentes de sol',bolsos:'Bolsos',carteras:'Carteras'};
const features={relojes:'onix',lentes:'lentes',bolsos:'bolsos',carteras:'carteras'};
const colors={negro:'#211e1c',grano:'#80462a',caucho:'#38393b',textil:'#21484e',liso:'#6a211f'};
const frame=(m,id,name)=>{const base='media/productos/'+m.sku+'-'+id+'-'+name;return {src:base+'.webp',src480:base+'-480.webp',alt:m.nombre+' en '+m.colores[id].nombre+', '+(name==='frente'?'vista frontal':'vista trasera')}};
for(const m of watches){
  m.categoria='relojes';m.tipo=m.linea+' · '+m.caja.anchoMm+' mm';
  m.variantes=straps.filter(s=>s.id.length>1||s.id===m.sku[3]).sort((a,b)=>(b.id===m.correa.id)-(a.id===m.correa.id)).map(s=>({...s,nombre:(s.id.length===1?'Brazalete ':'')+s.nombre,hex:colors[s.id]||'#acaeac',src:m.imagenes.frente.src,src480:s.id===m.correa.id?m.imagenes.frente.src480:"media/pulsos/"+m.sku+"-"+s.id+".webp"}));
}
for(const m of [...lens,...piel]){
 m.imagenes={frente:frame(m,0,'frente'),reverso:frame(m,0,'reverso')};
 m.variantes=m.colores.map((c,i)=>({...frame(m,i,'frente'),reverso:frame(m,i,'reverso'),id:String(i),...c}));
}
const all=[...watches,...lens,...piel];
for(const m of all)m.url=m.categoria+'/'+m.slug+'/index.html';
const get=id=>all.find(m=>m.sku===id),cop=p=>'$'+p.toLocaleString('es-CO')+' COP';
fs.writeFileSync('catalogo.js','window.catalogo='+JSON.stringify(all)+';\n');
const icons={
 arrow:'M2 12h19m-6-6 6 6-6 6',back:'M22 12H3m6-6-6 6 6 6',down:'M12 2v19m6-6-6 6-6-6',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 search:'M16.5 16.5 22 22M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Z',
 heart:'M12 21 3.4 12.6C-1.6 7.1 5.1-.4 11 5.1l1 1 1-1c5.9-5.5 12.6 2 7.6 7.5Z',
 bag:'M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 1 1 8 0v3',
 x:'M4 4l16 16M20 4 4 20',menu:'M2 8h20M2 16h20',up:'M12 22V3M6 9l6-6 6 6',zoom:'M16.5 16.5 22 22M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM7 10.5h7M10.5 7v7',cube:'m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5m-9 5v10',reset:'M3 4v6h6M3 10a9 9 0 1 1 0 5'
};
const icon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const arrow=icon('arrow');
const action=(attr,label,k)=>`<button class="iconbtn" ${attr} aria-label="${label}" title="${label}">${icon(k)}</button>`;
const catLink=(c)=>c+'/index.html',img=(file,alt='',cls='',lazy=true)=>`<img class="${cls}" ${lazy?'loading="lazy"':'fetchpriority="high"'} src="media/escenas/${file}.jpg" alt="${alt}">`;
const brand=`<a class="brand" href="index.html"><img src="identidad/DEIMOS-Cochin.svg" alt="DEIMOS"></a>`;
const navlinks=c=>Object.keys(categories).map(k=>`<a href="${catLink(k)}" ${k===c?'aria-current="page"':''}>${k==='lentes'?'Lentes':categories[k]}</a>`).join('');
const buttons=`<div class="actions">${action('data-find','Buscar','search')}${action('data-saved','Favoritos','heart')}<button class="iconbtn" data-bolsa aria-label="Mi bolsa">${icon('bag')}<span data-count></span></button></div>`;
const header=c=>`<header id="topbar">${action('id="navbtn"','Abrir menú','menu')}<nav>${navlinks(c)}</nav>${brand}<div class="right"><a class="house" href="index.html#universo">Universo</a>${buttons}</div></header>`;
const footer=`<footer><div class="foot-row">${brand}<nav>${navlinks()}<a href="index.html#casa">La casa</a></nav>${action('data-top','Volver arriba','up')}</div><div class="foot-note"><span>© DEIMOS &nbsp; · &nbsp; Colombia &nbsp; / &nbsp; COP</span><button data-credits>Créditos</button><span>Vista previa de colección. Precios y especificaciones sujetos a validación.</span></div></footer>
<dialog id="drawer" aria-labelledby="drawer-title"><div class="drawerhead"><h2 id="drawer-title">Colecciones</h2>${action('data-close','Cerrar','x')}</div><div id="drawerbody"></div></dialog>
<dialog id="zoom" aria-label="Vista ampliada">${action('data-close','Cerrar','x')}<img alt=""></dialog>`;
const heart=m=>action('data-heart="'+m.sku+'" aria-pressed="false"','Guardar '+m.nombre,'heart');
const card=(m)=>`<article class="item" data-price="${m.precioObjetivoCOP}" data-line="${m.linea||m.tipo}" data-ref="${m.sku}">${heart(m)}<a href="${m.url}"><div class="item-img ${m.categoria}"><img loading="lazy" src="${m.imagenes.frente.src480}" alt="${m.imagenes.frente.alt}"><img loading="lazy" src="${m.imagenes.reverso.src480}" alt=""></div><div class="item-caption"><h3>${m.nombre}</h3><span>${m.tipo}</span><span class="price">${cop(m.precioObjetivoCOP)}</span></div></a></article>`;
const rail=(name,cat,list)=>`<section class="rail" id="${name}"><div class="rail-top"><div><p class="label">Selección de la casa</p><h2>${categories[cat]}</h2></div><div class="shift">${action('data-move="-1"','Anteriores','back')}${action('data-move="1"','Siguientes','arrow')}</div></div><div class="rail-track">${list.map(k=>card(get(k))).join('')}</div><a class="link" href="${catLink(cat)}">Toda la colección ${arrow}</a></section>`;
const slides=[
 ['polo','Relojería y marroquinería','El umbral<br><em>del mañana</em>','','Ir al universo','index.html#universo','Polo bajo el cielo de Marte'],
 ['onix','Colección Luxury','Ónix','Automático &nbsp; · &nbsp; 38 mm','Descubrir el reloj',get('DM-C13').url,'Reloj Ónix de esfera negra y correa de cuero sobre seda granate'],
 ['carteras','Marroquinería','Carteras','Cuero y oficio','Ver la colección',catLink('carteras'),'Cartera granate junto a la ventana de un camarote']
];
const hero=`<section class="hero" aria-label="Campaña de la casa" aria-roledescription="carrusel">${slides.map(([file,tag,name,desc,cta,url,alt],i)=>`<div class="slide ${i?'':'active'}" ${i?'inert':''}>${i?img(file,alt,'poster',true):'<div class="skybox">'+img('polo',alt,'sky-photo',false)+'<div class="atmosphere"></div><img class="mars" alt="" src="media/horizonte.png"><canvas id="stars" aria-hidden="true"></canvas></div>'}<div class="slide-copy"><p class="label">${tag}</p><${i?'h2':'h1'}>${name}</${i?'h2':'h1'}><p class="modeltext">${desc}</p><a href="${url}" class="ghost">${cta} ${arrow}</a></div></div>`).join('')}
<div class="hero-controls"><div class="progress"><span id="slide-n">01</span><i></i>03</div><button class="descend" data-jump="universo">Explorar ${icon('down')}</button><div class="shift">${action('data-slide="-1"','Campaña anterior','back')}${action('data-slide="1"','Campaña siguiente','arrow')}</div></div></section>`;
const story=`<section id="casa" class="casa"><div class="story-art">${img('polo','Jugador de polo a caballo bajo la luna')}</div><div class="story-text reveal"><img loading="lazy" src="identidad/simbolo-dos-caballos.svg" alt="El carro de Ares" class="seal"><p class="label">La casa Deimos</p><h2>El umbral<br><em>del mañana</em></h2><p>Deimos, la más lejana de las dos lunas de Marte, tarda algo más de treinta horas en completar su órbita. En la mitología griega acompañaba a Ares al campo de batalla y daba nombre al temor.</p><p>Nos interesa ese instante que le sigue. La mano ajusta las riendas, el caballo da el primer paso. En el fondo de nuestros relojes, dos caballos tiran del carro de Ares. En el frente, la aguja vuelve a empezar su vuelta.</p><a class="link" href="relojes/index.html">Conocer los relojes ${arrow}</a></div></section>`;
const home=hero+'<section id="universo" aria-label="Universo Deimos"></section>'+rail('coleccion','relojes',['DM-C13','DM-A01','DM-A11','DM-D15','DM-C08','DM-B12','DM-A14','DM-B04'])+
`<section id="mecanismo" aria-label="Anatomía interactiva de Ónix" data-model="DM-C13"></section>
<section class="halls"><h2 class="reveal">Fuera de la pista</h2><div>${[['lentes','tenis','Tenis'],['bolsos','golf','Golf'],['carteras','carteras','Viaje']].map(([k,f,r])=>`<a href="${catLink(k)}">${img(f,r)}<div><span class="label">${r}</span><h3>${categories[k]} ${arrow}</h3></div></a>`).join('')}</div></section>`+story+
`<section class="edition"><div class="reveal"><p class="label">Presentación Deimos</p><h2>Dos estuches.<br>Una firma.</h2><p>La línea Esenciales abre en un cajón marfil. Luxury se presenta en un estuche rígido granate con interior claro. En ambos, los caballos de la casa.</p><div class="switch"><button data-case="esenciales" aria-pressed="true">Esenciales</button><button data-case="luxury" aria-pressed="false">Luxury</button></div></div>${img('esenciales','Estuche Deimos Esenciales','casepic')}</section>`;
function collection(k){
 let list=all.filter(m=>m.categoria===k);
 if(k==='relojes'){list=[get('DM-C13'),get('DM-A01'),get('DM-D15'),...list.filter(m=>!['DM-C13','DM-A01','DM-D15'].includes(m.sku))]}
 return `<section class="cat-lead cat-${k}">${img(features[k],'','',false)}<div><p class="label">Deimos &nbsp; / &nbsp; Colección</p><h1>${categories[k]}</h1></div></section>
 <section class="collection"><div class="filters"><div>${k==='relojes'?['Todos','Esenciales','Luxury'].map((n,i)=>`<button data-linea="${i?n:''}" aria-pressed="${!i}">${n}</button>`).join(''):`<select id="typefilter" aria-label="Tipo de pieza"><option value="">Todos los estilos</option>${list.map(m=>`<option>${m.tipo}</option>`).join('')}</select>`}</div><div><span id="quantity">${list.length} piezas</span><select id="sort" aria-label="Ordenar por"><option value="">Ordenar por</option><option value="asc">Menor precio</option><option value="desc">Mayor precio</option><option value="az">Nombre A–Z</option></select></div></div>
 <div id="grid">${list.map(card).join('')}</div></section>`;
}


const rows=arr=>`<dl>${arr.filter(r=>r[1]).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const faq=arr=>arr.map(([q,a])=>`<details><summary>${q} ${icon('plus')}</summary><div>${a}</div></details>`).join('');
const facts=arr=>arr.map(({titulo,texto},i)=>`<div class="statement"><span>0${i+1}</span><div><h3>${titulo}</h3><p>${texto}</p></div></div>`).join('');
function product(m){
 const w=m.categoria==='relojes',gl=m.categoria==='lentes',c=m.caja,s=m.esfera,k=m.calibre,cat=m.categoria;
 const basics=w?[
  {titulo:'Cuerda automática',texto:'El rotor aprovecha el movimiento de tu muñeca para dar cuerda al calibre '+k.id+'. '+(k.reservaDeMarcha?'Reserva de marcha de '+k.reservaDeMarcha.toLowerCase()+'.':'Funciona sin pila.')},
  {titulo:'Perfil de '+c.grosorMm.toLocaleString('es-CO')+' mm',texto:c.forma+'. La caja mide '+c.anchoMm+' mm de ancho y '+c.largoConAsasMm+' mm de asa a asa.'},
  {titulo:'Correa intercambiable',texto:'Entre las asas hay '+c.entreAsasMm+' mm. Puedes vestir el reloj con cuero, tejido, caucho o el brazalete de su familia.'}
 ]:m.detalles;
 let info=w?[
  ['Caja y cristal',rows([['Material',c.material],['Ancho',c.anchoMm+' mm'],['Grosor',c.grosorMm+' mm'],['Entre asas',c.entreAsasMm+' mm'],['Bisel',c.bisel],['Cristal',c.cristal],['Fondo',c.fondo.tipo+' · '+c.fondo.fijacion]])],
  ['Esfera y agujas',rows([['Color',s.color],['Acabado',s.acabado],['Índices',s.indices],['Agujas',s.agujas]])],
  ['Movimiento automático',rows([['Calibre',(k.marca==='Genérico'?'':k.marca+' ')+k.id],['Funciones',k.funciones],['Rubíes',k.rubies],['Frecuencia',k.frecuencia],['Reserva de marcha',k.reservaDeMarcha],['Construcción',k.disposicion]])],
  ['Correa y cierre','<span id="band-spec"></span>']
 ]:[['Material y medidas',rows([['Material',m.material],[gl?'Lente, puente y varilla':'Ancho, alto y fondo',m.medidas],['Colores',m.colores.map(x=>x.nombre).join(' · ')]])],[gl?'El ajuste':'Cómo medir la pieza',gl?'Compara las tres cifras de la montura con las de tus gafas actuales. La última indica la longitud de cada varilla, desde la bisagra hasta el extremo.':'Las medidas corresponden al cuerpo principal, sin la altura de las asas ni los herrajes que sobresalen.'],['Conservación',gl?'Mantén los lentes dentro del estuche y evita que los cristales queden en contacto directo con superficies duras.':'Un paño de algodón suave retira el polvo sin alterar el grano. Para conservar la forma, evita rellenar los compartimentos en exceso.']];
 const qs=[...(w?[
 ['¿Cómo funciona el movimiento de '+m.nombre+'?','Al mover la muñeca, una masa giratoria carga el muelle real. Su energía pasa por un tren de ruedas al escape. El volante regula el avance de las agujas. '+k.funciones],
 ['¿Puedo cambiar la correa después?','El diseño admite correas rectas de '+c.entreAsasMm+' mm y el brazalete de la familia '+m.familia+'. La compatibilidad física está pendiente de la prueba de ajuste.'],
 ['¿Cómo queda en la muñeca?','La distancia entre los extremos de las asas es de '+c.largoConAsasMm+' mm. Compárala con el ancho de la cara superior de tu muñeca o con un reloj que uses a diario.'],
 ['¿Es resistente al agua?','Todavía no hay una clasificación de hermeticidad verificada para esta referencia. Evita sumergirlo o usarlo en la ducha.']
 ]:gl?[
 ['¿Cómo interpreto las medidas?',m.medidas+'. Los tres valores indican el ancho de un lente, el del puente y la longitud de cada varilla. Puedes compararlos con las cifras impresas en tus gafas.'],
 ['¿Qué protección ofrecen los lentes?','La categoría del filtro y la protección UV están pendientes de certificación. El color que ves en pantalla representa el diseño.'],
 ['¿Cómo se guardan?','Pliega las varillas y guarda las gafas en el estuche de cuero. Limpia los cristales con un paño de microfibra.']
 ]:[
 ['¿Cuánto mide '+m.nombre+'?',m.medidas+' de ancho, alto y fondo, respectivamente. Son las medidas previstas del diseño.'],
 ['¿Cómo cuido el cuero?','Usa un paño suave y seco. Si se moja, déjalo secar a la sombra. Guárdalo lejos de fuentes de calor y evita el contacto con perfumes o alcohol.'],
 ['¿Puedo ver los otros colores?','Elige '+m.colores.map(x=>x.nombre).join(', ').replace(/, ([^,]*)$/,' o $1')+' en la ficha. La vista en tres dimensiones cambia con tu elección.']
 ]),['¿Cómo armo un conjunto?','Añade dos o tres piezas a la selección inicial. En la bolsa puedes personalizar cada una y descargar un resumen con el precio total en pesos colombianos.'],
 ['¿Ya puedo comprar?','Esta es una presentación previa de la colección. Puedes guardar tus favoritos y preparar una selección. Las ventas, los envíos y las garantías se habilitarán al abrir la tienda.']];
 const cover=w?m.empaque:cat;
 return `<section class="product-intro">
  <div class="gallery ${w?'relojes':''}"><div id="hero-media"><img id="product-img" fetchpriority="high" src="${m.imagenes.frente.src}" alt="${m.imagenes.frente.alt}"><div id="band-preview" hidden></div></div>
  ${action('id="expand"','Ampliar imagen','zoom')}
  <div class="gallerybar">${action('data-angle="-1"','Vista anterior','back')}<div class="angles"><button data-view="0" aria-pressed="true">Frente</button><button data-view="1" aria-pressed="false">Reverso</button><button data-jump="mecanismo">${icon('cube')} 3D</button></div>${action('data-angle="1"','Vista siguiente','arrow')}</div></div>
  <div class="buy"><div class="crumb"><a href="${catLink(cat)}">${categories[cat]}</a> &nbsp; / &nbsp; ${m.sku}</div>
  <p class="label">${w?m.linea+' &nbsp; · &nbsp; Automático &nbsp; · &nbsp; '+c.anchoMm+' mm':m.tipo}</p>
  <div class="buytitle"><h1>${m.nombre}</h1>${heart(m)}</div><div class="buyprice">${cop(m.precioObjetivoCOP)}</div><p class="description">${m.descripcion}</p>
  <div class="variant-info">${w?'Correa':'Color'} &nbsp; <strong id="selected-name">${m.variantes[0].nombre}</strong></div>
  <div class="swatches" role="group" aria-label="${w?'Elegir correa':'Elegir color'}">${m.variantes.map((v,i)=>`<button data-variant="${v.id}" title="${v.nombre}" aria-label="${v.nombre}" aria-pressed="${!i}"><i style="--tint:${v.hex}" class="${w?(v.id.length===1?'steel':v.id):''}"></i></button>`).join('')}</div>
  <button class="solid" data-add>Agregar a la bolsa ${icon('bag')}</button>
  <button class="tocombo" data-jump="conjunto">Armar un conjunto ${icon('plus')}</button>
  <p class="fine">Precio de referencia · Colección en preestreno</p></div>
 </section>
 <section id="conjunto"></section>
 <section class="benefits"><div class="reveal"><p class="label">${m.sku} &nbsp; / &nbsp; Diseño</p><h2>${w?'En la muñeca':gl?'Sobre el rostro':'En tus manos'}</h2></div><div>${facts(basics)}</div></section>
 ${w?`<section id="mecanismo" data-model="${m.sku}" aria-label="Despiece y reloj en 3D"></section>`:
 `<section class="parts"><div class="reverse-art"><img loading="lazy" src="${m.imagenes.reverso.src}" alt="${m.imagenes.reverso.alt}"></div><div><p class="label">Anatomía &nbsp; / &nbsp; ${m.sku}</p><h2>La construcción</h2>${facts(m.partes)}</div></section>
 <section class="objects" id="mecanismo" aria-label="Modelo interactivo"><div class="interactive"><div class="modelpad"><img src="${m.imagenes.frente.src480}" loading="lazy" alt="${m.nombre}"><canvas aria-label="Gira ${m.nombre} con el dedo o las flechas del teclado" tabindex="0"></canvas></div><div class="modelname"><p class="label">Despiece &nbsp; / &nbsp; 3D</p><h2>${m.nombre}</h2></div><p class="draghelp">Arrastra para girar</p><p class="offline">La vista 3D requiere WebGL.</p><div class="tools"><button data-obj="explode">Separar</button><button data-obj="spin">Girar</button>${action('data-obj="minus"','Alejar','minus')}<output>100 %</output>${action('data-obj="plus"','Acercar','plus')}${action('data-obj="reset"','Restablecer vista','reset')}</div></div></section>`}
 <section class="specs"><div><p class="label">Ficha técnica &nbsp; / &nbsp; ${m.sku}</p><h2>${w?'Caja y movimiento':gl?'La montura':'El cuero'}</h2><p>${w?c.fondo.descripcion:gl?'Una línea de cuero en las varillas y un estuche a juego acompañan la montura.':m.material+'. '+(cat==='bolsos'?'El cuerpo y las asas se unen con refuerzos en los puntos de tensión.':'Los cantos definen el contorno y protegen los bordes de cada capa de piel.')}</p>${faq(info)}<p class="fine">Medidas y materiales de diseño. El modelo 3D es ilustrativo.</p></div>${img(cover,'Presentación de la línea '+(w?m.linea:categories[cat]))}</section>
 <section id="resenas"></section>
 <section class="faqs"><h2>Preguntas<br><em>frecuentes</em></h2><div>${faq(qs)}</div></section>
 <div id="quickbuy" inert><span>${m.nombre} <small>${cop(m.precioObjetivoCOP)}</small></span><button class="solid" data-add>Agregar a la bolsa ${icon('bag')}</button></div>`;
}
function page(url,title,desc,body,c='',sku=''){
 const base='../'.repeat(url.split('/').length-1)||'./', watch=c==='relojes'||!c;
 fs.mkdirSync(path.dirname(url),{recursive:true});
 const styles=['estilo',...(!c?['orbitas']:[]), 'bolsa',...(sku?['resenas','combo']:[]),...(watch?['mecanismo']:[])];
 const scripts=['catalogo',...(!c?['orbitas']:[]),'bolsa',...(sku?['resenas','combo']:[]),'tienda'];
 fs.writeFileSync(url,`<!DOCTYPE html>
<html lang="es-CO"><head><meta charset="utf-8"><base href="${base}"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title><meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:image" content="https://yosoysamuelacuna.com/deimos/${sku?get(sku).imagenes.frente.src:c?'media/escenas/'+features[c]+'.jpg':'media/escenas/polo.jpg'}"><meta name="description" content="${desc.replaceAll('"','&quot;')}"><meta name="theme-color" content="#230e0d"><link rel="icon" href="identidad/simbolo-dos-caballos.svg" type="image/svg+xml">
${styles.map(name=>'<link rel="stylesheet" href="'+name+'.css">').join('\n')}
${scripts.map(name=>'<script defer src="'+name+'.js"></script>').join('\n')}</head>
<body class="${sku?'product':c?'category':'home'}" data-sku="${sku}">${header(c)}<main>${body}</main>${footer}</body></html>`)
}
page('index.html','DEIMOS · El umbral del mañana','Relojes automáticos, lentes de sol y marroquinería para hombre. Descubre la colección DEIMOS en Colombia.',home);
for(const [k,v] of Object.entries(categories))page(catLink(k),v+' para hombre · DEIMOS','Explora la colección de '+v.toLowerCase()+' de DEIMOS. Personaliza tu selección en tres dimensiones.',collection(k),k);
for(const m of all)page(m.url,m.nombre+' · '+categories[m.categoria]+' · DEIMOS',m.descripcion,product(m),m.categoria,m.sku);
console.log('Generadas '+all.length+' páginas de producto, cuatro colecciones y la portada.');

