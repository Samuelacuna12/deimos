const fs=require('node:fs'),path=require('node:path');
process.chdir(path.resolve(__dirname,'..'));
const {watches,straps,lens,piel}=require('./datos.json');
const usos=require('./uso.cjs');
const opiniones=require('./opiniones-demo.json');
const categories={relojes:'Relojes',lentes:'Lentes de sol',bolsos:'Bolsos',carteras:'Carteras'};
const features={relojes:'onix',lentes:'lentes',bolsos:'bolsos',carteras:'carteras'};
const colors={negro:'#211e1c',grano:'#80462a',caucho:'#38393b',textil:'#21484e',liso:'#6a211f'};
const frame=(m,id,name)=>{const base='media/estudio/'+m.sku+'-'+id+'-'+name;return {src:base+'.webp',src480:base+'-480.webp',alt:m.nombre+' en '+m.colores[id].nombre+', '+(name==='frente'?'vista frontal':'vista trasera')}};
for(const m of watches){
  m.categoria='relojes';m.tipo=m.linea+' · '+m.caja.anchoMm+' mm';
  const base='media/sesion/'+m.sku;
  m.imagenes.angulo={src:base+'.webp',src480:base+'-640.webp',alt:m.nombre+' en tres cuartos con '+m.correa.nombre.toLowerCase()};
  m.variantes=straps.filter(s=>s.id.length>1||s.id===m.sku[3]).sort((a,b)=>(b.id===m.correa.id)-(a.id===m.correa.id)).map(s=>{
    const principal=s.id===m.correa.id, nombre=(s.id.length===1?'Brazalete ':'')+s.nombre;
    return {...s,nombre,hex:colors[s.id]||'#acaeac',
      src:principal?m.imagenes.frente.src:base+'-'+s.id+'.webp',
      src480:principal?m.imagenes.frente.src480:base+'-'+s.id+'-mini.webp',
      pulso:'media/estudio/pulso-'+s.id+'.webp'};
  });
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
const lines=[
 {id:'luxury',name:'Luxury',photo:'media/escenas/onix.jpg',lead:'DM-C13'},
 {id:'esenciales',name:'Esenciales',photo:'media/relojes/DM-A01-frente.webp',lead:'DM-A01'}
];
for(const line of lines){
 line.path=catLink('relojes/'+line.id);
 line.items=watches.filter(m=>m.linea===line.name).sort((a,b)=>(b.sku===line.lead)-(a.sku===line.lead));
 line.min=cop(Math.min(...line.items.map(m=>m.precioObjetivoCOP)));
}
const lineFor=m=>lines.find(l=>l.name===m?.linea);
const navlinks=c=>[...lines.map(l=>[l.id,l.path,'Relojes '+l.name]),['lentes',catLink('lentes'),'Lentes'],['bolsos',catLink('bolsos'),'Bolsos'],['carteras',catLink('carteras'),'Carteras']].map(([id,path,text])=>`<a href="${path}" ${id===c?'aria-current="page"':''}>${text}</a>`).join('');
const buttons=`<div class="actions">${action('data-find','Buscar','search')}${action('data-saved','Favoritos','heart')}<button class="iconbtn" data-bolsa aria-label="Mi bolsa">${icon('bag')}<span data-count></span></button></div>`;
const barra=`<div class="sale-nav"><span>COLOMBIA &nbsp; / &nbsp; COP</span><span>Compra 2 y ahorra 20 % &nbsp; · &nbsp; Compra 3 y ahorra 30 %</span><a href="index.html#casa">La casa DEIMOS</a></div>`;
const menuButton=action('id="navbtn" aria-haspopup="dialog" aria-controls="drawer"','Abrir menú','menu');
const menuLink=(path,name,label=name)=>`<a href="${path}" aria-label="${label}"><span>${name}</span>${arrow}</a>`;
const menuPanel=`<template id="menu-panel">
 <nav class="house-menu" aria-label="Colecciones">
  <div class="house-links">
   <section aria-labelledby="menu-watches"><h3 id="menu-watches">Relojes</h3>
    ${lines.map(l=>menuLink(l.path,l.name,'Relojes '+l.name)).join('')}
   </section>
   <section aria-labelledby="menu-accessories"><h3 id="menu-accessories">Accesorios</h3>
    ${['lentes','bolsos','carteras'].map(k=>menuLink(catLink(k),categories[k])).join('')}
   </section>
   <div class="house-stories"><a href="index.html#casa">La casa</a><a href="index.html#universo">Universo</a></div>
  </div>
  <a class="house-cover" href="${get('DM-C13').url}" aria-label="Ónix, ver el reloj">
   <img src="media/escenas/onix.jpg" alt=""><span>Ónix</span><small>Ver el reloj ${arrow}</small>
  </a>
 </nav>
 <div class="house-tools">
  <button id="search-menu">${icon('search')}Buscar</button>
  <button id="favs">${icon('heart')}Favoritos</button>
  <button id="cart-menu">${icon('bag')}Mi bolsa</button>
 </div>
</template>`;
const header=c=>c?`${barra}<header id="topbar">${menuButton}${brand}<nav>${navlinks(c)}<a href="index.html#universo">Universo</a></nav><div class="right">${buttons}</div></header>`:`<header id="topbar" class="home-nav">
 ${menuButton}
 ${brand}
 <button class="iconbtn" data-bolsa aria-label="Mi bolsa">${icon('bag')}<span data-count></span></button>
 <div hidden>${action('data-find','Buscar','search')}${action('data-saved','Favoritos','heart')}</div>
 </header>`;
const footer=`<footer><div class="foot-row">${brand}<nav>${navlinks()}<a href="index.html#casa">La casa</a></nav>${action('data-top','Volver arriba','up')}</div><div class="foot-note"><span>© DEIMOS &nbsp; · &nbsp; Colombia &nbsp; / &nbsp; COP</span><button data-credits>Créditos</button><button data-demo>Modo presentación</button><span>Vista previa de colección. Precios y especificaciones sujetos a validación.</span></div></footer>
${menuPanel}
<dialog id="drawer" aria-labelledby="drawer-title"><div class="drawerhead">${action('id="menu-back" hidden','Volver al menú','back')}<h2 id="drawer-title">Colecciones</h2>${action('data-close','Cerrar','x')}</div><div id="drawerbody"></div></dialog>
<dialog id="zoom" aria-label="Vista ampliada">${action('data-close','Cerrar','x')}<img alt=""></dialog>`;
const heart=m=>action('data-heart="'+m.sku+'" aria-pressed="false"','Guardar '+m.nombre,'heart');
const card=(m)=>`<article class="item" data-price="${m.precioObjetivoCOP}" data-line="${m.linea||m.tipo}" data-ref="${m.sku}">${heart(m)}<a href="${m.url}"><div class="item-img ${m.categoria}"><img loading="lazy" src="${(m.imagenes.angulo||m.imagenes.frente).src480}" alt="${(m.imagenes.angulo||m.imagenes.frente).alt}"><img loading="lazy" src="${m.categoria==='relojes'?m.imagenes.frente.src480:m.imagenes.reverso.src480}" alt=""></div><div class="item-caption"><h3>${m.nombre}</h3><span>${m.tipo}</span><span class="price">${cop(m.precioObjetivoCOP)}</span></div></a></article>`;
const rail=`<div id="coleccion">${lines.map(l=>`<section class="rail serie-${l.id}" id="${l.id}" aria-labelledby="titulo-${l.id}">
 <div class="rail-top"><div><p class="label">Relojes automáticos &nbsp; / &nbsp; ${l.items.length} modelos</p><h2 id="titulo-${l.id}"><a href="${l.path}">${l.name}</a></h2></div><div class="shift">${action('data-move="-1"','Anteriores de '+l.name,'back')}${action('data-move="1"','Siguientes de '+l.name,'arrow')}</div></div>
 <div class="rail-track">${l.items.map(card).join('')}</div><a class="link" href="${l.path}">Ver relojes ${l.name} ${arrow}</a>
 </section>`).join('')}</div>`;
const openHero=`<section id="cine" aria-label="El movimiento de Ónix">
 <section class="portada">
   <div class="macro-crop"><img class="hero-dial" fetchpriority="high" src="media/onix-abertura.webp" alt="Ónix, caja pulida y esfera de laca negra"><div class="glint"></div></div>
   <div class="hero-center"><h1>DM-C13</h1><button data-cine aria-label="Recorrer el reloj">${icon('down')}</button></div>
   <div class="hero-info"><p>Ónix. Bajo la esfera de laca negra,<br>el pulso del calibre 9039.</p></div>
   <div class="hero-meta"><button data-cine>Explorar ${icon('down')}</button><a href="${lines[0].path}">Colección Luxury</a><span>Ø 38 mm</span></div>
 </section><div class="cine-scene"></div>
</section>`;
const story=`<section class="story-new" id="casa"><div class="horizon">${img('polo','Jugador de polo en las montañas','landscape')}<img class="planet" loading="lazy" src="media/horizonte.png" alt=""><div class="night"></div></div><div class="story-label"><img loading="lazy" src="identidad/simbolo-dos-caballos.svg" alt="Carro de Ares"><h2>El umbral<br><em>del mañana</em></h2><a href="index.html#universo" class="ghost">Ir al universo ${arrow}</a></div></section>
<section class="origen"><p class="label">La casa &nbsp; / &nbsp; Colombia</p><div><h2>Una vuelta en treinta horas.</h2><p>Ese es el tiempo que tarda Deimos en recorrer su órbita alrededor de Marte. En la mitología griega, Deimos encarnaba el temor y acompañaba a Ares al campo de batalla.</p><p>Elegimos el instante siguiente. El jinete ajusta las riendas y los caballos dan el primer paso. Esa escena queda grabada en el fondo del reloj. En la esfera, el segundero emprende otra vuelta.</p></div></section>`;
const club=`<section class="club"><div class="club-sticky">${[['lentes','tenis','Lentes de sol','Arcilla'],['bolsos','viaje','Bolsos','Diario y viaje'],['carteras','carteras','Carteras','Cuero']].map(([c,f,name,sub],i)=>`<a class="club-slide" ${i===0?'data-current ':''}href="${catLink(c)}" aria-label="Ver colección de ${name}"><span class="club-visual">${img(f)}</span><span class="club-txt"><span class="label">0${i+1} &nbsp; / &nbsp; ${sub}</span><span class="club-title">${name}</span><span class="link">Ver colección ${arrow}</span></span></a>`).join('')}</div></section>`;
const home=openHero+rail+story+'<section id="universo" aria-label="Universo Deimos"></section>'+club+`<section class="edition"><div class="reveal"><p class="label">La presentación</p><h2>El estuche</h2><p>Un cajón marfil para Esenciales. Una caja granate de interior claro para Luxury. En la tapa de ambos, los dos caballos de Deimos.</p><div class="switch"><button data-case="esenciales" aria-pressed="true">Esenciales</button><button data-case="luxury" aria-pressed="false">Luxury</button></div></div>${img('esenciales','Estuche Deimos Esenciales','casepic')}</section>`;
const intro=l=>`<div class="line-image"><img fetchpriority="high" src="${l.photo}" alt=""></div><div class="line-caption"><p class="label">Relojes automáticos &nbsp; / &nbsp; ${l.items.length} modelos</p><span class="line-title">${l.name}</span><p>Desde ${l.min}</p></div>`;
function collection(k,line){
 if(k==='relojes'&&!line)return `<section class="line-choice" aria-label="Colecciones de relojes"><h1 class="visually-hidden">Relojes DEIMOS</h1>${lines.map(l=>`<a class="line-cover cover-${l.id}" href="${l.path}">${intro(l)}<span class="link">Ver relojes ${l.name} ${arrow}</span></a>`).join('')}</section>`;
 const list=line?line.items:all.filter(m=>m.categoria===k);
 if(k==='bolsos')list.sort((a,b)=>a.linea.localeCompare(b.linea));
 const opciones=k==='bolsos'?'<option value="Diario">De diario</option><option value="Viaje">De viaje</option>':list.map(m=>`<option>${m.tipo}</option>`).join('');
 
 const heading=line?`<div class="line-cover cover-${line.id}">${intro(line).replace('<span class="line-title">','<h1 class="line-title">').replace('</span>','</h1>')}</div>`:`<div class="cat-name"><h1>${categories[k]}</h1><span>${k==='lentes'?'Monturas y cuero':k==='bolsos'?'Diario y viaje':'Marroquinería'} &nbsp; / &nbsp; ${list.length} modelos</span></div>`;
 return `<section class="collection${line?' serie-'+line.id:''}">${heading}
 <div class="filters"><div>${line?`<span class="line-list-title">Relojes ${line.name}</span>`:`<select id="typefilter" aria-label="Tipo de pieza"><option value="">Todos los estilos</option>${opciones}</select>`}</div><div><span id="quantity">${list.length} piezas</span><select id="sort" aria-label="Ordenar por"><option value="">Ordenar por</option><option value="asc">Menor precio</option><option value="desc">Mayor precio</option><option value="az">Nombre A–Z</option></select></div></div>
 <div id="grid">${list.map(card).join('')}</div></section>
 <a href="index.html#universo" class="category-finale">${img(line?line.id:features[k])}<span>Ir al universo ${arrow}</span></a>`;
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
 ]),['¿Cómo funciona el descuento?','Al comprar dos piezas ahorras el 20 %. Al comprar tres o más, ahorras el 30 %. Puedes combinar relojes, lentes, bolsos y carteras. Las correas extra se cobran por separado.'],
 ['¿Ya puedo comprar?','Esta es una presentación previa de la colección. Puedes guardar tus favoritos y preparar una selección. Las ventas, los envíos y las garantías se habilitarán al abrir la tienda.']];
 const cover=w?m.empaque:cat;
 const [utilidad,uso]=usos[m.sku];
 const opinion=opiniones[m.sku];
 const interior=w?`<section class="calibre-view" id="interior" aria-labelledby="interior-title">
   <div class="calibre-close"><img src="media/calibres/${m.sku}.webp" alt="Modelo tridimensional del calibre ${k.id} aislado de la caja de ${m.nombre}" loading="lazy" width="1120" height="1120"></div>
   <div class="calibre-info"><p class="label">Movimiento fuera de la caja</p>
   <h2 id="interior-title">Calibre ${k.id}</h2>
   <p>${k.id==='9075'?'Una aguja adicional da la vuelta a la esfera en 24 horas. La aguja local se ajusta por separado.':k.id==='82S5'?'La abertura de la esfera de Alba deja ver el volante. La aguja pequeña cuenta los segundos en su propio círculo.':k.id==='9039'?'Tres agujas centrales marcan horas, minutos y segundos. La esfera queda libre de ventanas de fecha.':k.id==='9015'?'El tren de ruedas mueve las tres agujas. El mecanismo de calendario permite corregir la fecha por separado.':'El movimiento acciona tres agujas centrales y un disco de fecha. Al avanzar el disco, cambia el número que ves en la ventana.'}</p>
   <div class="calibre-parts" role="group" aria-label="Cómo funciona el calibre"><button data-engine="rotor" aria-pressed="true">Rotor</button><button data-engine="ruedas" aria-pressed="false">Engranajes</button><button data-engine="volante" aria-pressed="false">Volante</button></div>
   <p id="engine-note" aria-live="polite">Al mover la muñeca, el rotor gira. Un mecanismo de carga transmite ese giro al muelle real, donde se almacena la energía.</p>
   <p class="calibre-disclosure">Modelo 3D ilustrativo. ${c.fondo.tipo==='Visto'?'El fondo de '+m.nombre+' tiene una ventana al mecanismo.':'El fondo de '+m.nombre+' es cerrado. El movimiento queda oculto al llevar el reloj.'}</p>
   <button class="rear-link" data-rear>Ver el reverso de ${m.nombre} ${arrow}</button></div>
  </section>`:'';
 const demo=`<article class="review-demo" hidden>
  <div class="review-photo"><img loading="lazy" data-delivery="media/escenas/entrega-${cover}.jpg" alt="Imagen de ejemplo de la entrega de ${w?'un reloj':gl?'unos lentes':cat==='bolsos'?'un bolso':'una cartera'}"></div>
  <div class="review-copy"><p class="label">Reseñas de ejemplo &nbsp; / &nbsp; ${m.nombre}</p>
   <span class="review-score" role="img" aria-label="${opinion.estrellas} de 5 estrellas">${'★'.repeat(opinion.estrellas)+'☆'.repeat(5-opinion.estrellas)}</span>
   <blockquote>«${opinion.texto}»</blockquote><p class="review-who">${opinion.nombre}</p>
  </div></article>`;
 const views=[m.imagenes.frente.src,m.imagenes.reverso.src];
 if(w)views.push(m.imagenes.angulo.src,m.variantes[0].pulso);
 const miniaturas=[m.imagenes.frente.src480,m.imagenes.reverso.src480,m.imagenes.angulo?.src480];
 return `<div class="subnav"><a href="${w?lineFor(m).path:catLink(cat)}">${w?m.linea:categories[cat]}</a><span>/</span><button data-jump="ficha">${m.nombre}</button><button data-jump="tecnica">Detalles</button><button data-jump="interior">${w?'Calibre':'Piezas'}</button><button data-jump="mecanismo">Vista 3D</button><button data-jump="resenas">Reseñas</button></div>
 <section id="ficha" class="product-intro">
  <div class="gallery ${w?'relojes':''}">
   <div class="pov">${views.map((src,i)=>`<button data-view="${i}" data-source="${src}" aria-label="${['Frente','Reverso','Vista en ángulo','Detalle de la correa'][i]}" aria-pressed="${!i}"><img alt="" src="${miniaturas[i]||src}"></button>`).join('')}</div>
   <div id="hero-media"><img id="product-img" fetchpriority="high" src="${views[0]}" alt="${m.imagenes.frente.alt}">${w?'<span class="original-note" hidden>Detalle con la correa original</span>':''}${action('id="expand"','Ampliar imagen','zoom')}</div>
   <button class="link3d" data-jump="mecanismo">${icon('cube')} Ver en 3D</button>
  </div>
  <div class="buy"><div class="ref"><span>${w?m.linea:m.sku}</span>${w?m.sku:m.tipo}</div><div class="buytitle"><h1>${m.nombre}${w?'<br><span>Automático</span>':''}</h1></div>
   <div class="price-line"><strong class="buyprice">${cop(m.precioObjetivoCOP)}</strong><span>${w?c.anchoMm+' mm':m.medidas}</span></div>
   <div class="swatches" role="group" aria-label="${w?'Elegir correa':'Elegir color'}">${m.variantes.map((v,i)=>`<button data-variant="${v.id}" title="${v.nombre}" aria-label="${v.nombre}" aria-pressed="${!i}"><img src="${v.src480}" alt=""></button>`).join('')}</div>
   <div class="variant-info">${w?'Correa':'Color'} &nbsp; / &nbsp; <strong id="selected-name">${m.variantes[0].nombre}</strong></div>
   <div class="buyline"><button class="solid" data-add>${icon('bag')} Agregar a la bolsa</button>${heart(m)}</div>
   <div class="offers"><div class="pair">${[2,3].map(n=>`<button data-tier="${n}"><span>Compra ${n} y ahorra <b>${n*10} %</b></span><small hidden></small>${arrow}</button>`).join('')}</div></div>
   <button class="moreitems" data-jump="complementos">${icon('plus')}<span>${w?'Agregar correas, carteras o lentes':'Ver otros accesorios'}</span></button>
   <p class="fine">Preestreno · Precio de referencia</p>
  </div>
 </section>
 <div class="purchase-extras"><section id="conjunto"></section><section id="complementos"></section></div>
 <section class="technical" id="tecnica" aria-label="Beneficios de ${m.nombre}"><div class="macro-area${w?' session-angle':''}"><img src="${w?m.imagenes.angulo.src:m.imagenes.reverso.src}" loading="lazy" alt="${w?'Vista en ángulo de ':'Construcción de '}${m.nombre}"></div>
 <div class="tech-copy"><div class="label">${m.sku} &nbsp; / &nbsp; Detalles</div><h2>${w?m.nombre+'<br>'+c.anchoMm+' mm':m.tipo}</h2><p>${w?m.descripcion+' El movimiento se carga al llevarlo puesto, sin necesidad de pila.':m.detalles[0].texto+' '+m.detalles[1].texto}</p>
 ${faq(basics.map(t=>[t.titulo,t.texto]))}
 <div class="mini-specs"><span>${w?c.material:m.material}</span><span>${w?c.cristal:m.medidas}</span>${w?'<span>Calibre '+k.id+'</span>':''}</div></div></section>

 ${interior}${w?`<section id="mecanismo" data-model="${m.sku}" aria-label="Despiece y reloj en 3D"></section>`:
 `<section class="parts" id="interior"><div class="reverse-art"><img loading="lazy" src="${m.imagenes.reverso.src}" alt="${m.imagenes.reverso.alt}"></div><div><p class="label">Anatomía &nbsp; / &nbsp; ${m.sku}</p><h2>La construcción</h2>${facts(m.partes)}</div></section>
 <section class="objects studio-preview" id="mecanismo" aria-label="Modelo interactivo"><div class="interactive"><button class="show-object" data-activate>${icon('cube')} Explorar en 3D</button><div class="modelpad"><img src="${m.imagenes.frente.src}" loading="lazy" alt="${m.nombre}"><canvas aria-label="Gira ${m.nombre} con el dedo o las flechas del teclado" tabindex="-1"></canvas></div><div class="modelname"><p class="label">Despiece &nbsp; / &nbsp; 3D</p><h2>${m.nombre}</h2></div><p class="draghelp">Arrastra para girar</p><p class="offline">La vista 3D requiere WebGL.</p><div class="tools"><button data-obj="explode">Separar</button><button data-obj="spin">Girar</button>${action('data-obj="minus"','Alejar','minus')}<output>100 %</output>${action('data-obj="plus"','Acercar','plus')}${action('data-obj="reset"','Restablecer vista','reset')}</div></div></section>`}
 <section class="space-band" id="beneficios" aria-label="Beneficios de uso"><div><p class="label">${m.nombre} &nbsp; / &nbsp; ${m.sku}</p><h2>${utilidad}</h2><p>${uso}</p><button class="ghost" data-inspect>${w?'Ver el reverso en 3D':'Separar las piezas'} ${arrow}</button></div><div class="orbital-item${w?' watch-space':' studio-orbit'}"><img src="media/horizonte.png" alt="" loading="lazy">${w?'':`<img loading="lazy" src="${m.imagenes.frente.src}" alt="${m.nombre}">`}</div></section>
 <section class="specs"><div><p class="label">${m.sku} &nbsp; / &nbsp; DEIMOS</p><h2>Especificaciones</h2>${faq(info)}<p class="fine">Medidas y materiales de diseño. El modelo 3D es ilustrativo.</p></div>${img(cover,'Presentación de la línea '+(w?m.linea:categories[cat]))}</section>
 <section id="resenas" aria-label="Reseñas">${demo}</section>
 <section class="faqs" id="preguntas"><h2>Preguntas frecuentes</h2><div>${faq(qs)}</div></section>
 <div id="quickbuy" inert><span>${m.nombre} <small>${cop(m.precioObjetivoCOP)}</small></span><button class="solid" data-add>Agregar a la bolsa ${icon('bag')}</button></div>`;
}

function page(url,title,desc,body,c='',sku='',line=lineFor(get(sku))){
 const base='../'.repeat(url.split('/').length-1)||'./', watch=c==='relojes'||!c;
 fs.mkdirSync(path.dirname(url),{recursive:true});
 const styles=['estilo',...(!c?['orbitas','cine']:[]), 'bolsa',...(sku?['resenas','combo','ofertas']:[]),...(watch&&sku?['mecanismo']:[]),'deimos','editorial'];
 const scripts=['catalogo','promociones',...(!c?['orbitas']:[]),'bolsa',...(sku?['resenas','combo']:[]),'tienda'];
 fs.writeFileSync(url,`<!DOCTYPE html>
<html lang="es-CO"><head><meta charset="utf-8"><base href="${base}"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title><meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:image" content="https://yosoysamuelacuna.com/deimos/${sku?(get(sku).imagenes.angulo||get(sku).imagenes.frente).src:line?line.photo:c?'media/escenas/'+features[c]+'.jpg':'media/escenas/onix.jpg'}"><meta name="description" content="${desc.replaceAll('"','&quot;')}"><meta name="theme-color" content="#080808"><link rel="icon" href="identidad/simbolo-dos-caballos.svg" type="image/svg+xml">
${styles.map(name=>'<link rel="stylesheet" href="'+name+'.css?v='+(['estilo','deimos','editorial'].includes(name)?11:9)+'">').join('\n')}
${scripts.map(name=>'<script defer src="'+name+'.js?v='+(name==='tienda'?11:10)+'"></script>').join('\n')}</head>
<body class="${sku?'product':c?'category':'home'}" data-sku="${sku}" data-serie="${line?.id||''}">${header(line?.id||c)}<main>${body}</main>${footer}</body></html>`)
}
page('index.html','DEIMOS · El umbral del mañana','Relojes automáticos, lentes de sol y marroquinería para hombre. Descubre la colección DEIMOS en Colombia.',home);
for(const [k,v] of Object.entries(categories))page(catLink(k),v+' para hombre · DEIMOS','Explora la colección de '+v.toLowerCase()+' de DEIMOS. Personaliza tu selección en tres dimensiones.',collection(k),k);
for(const l of lines)page(l.path,'Relojes '+l.name+' · DEIMOS',l.items.length+' relojes automáticos de la colección '+l.name+' desde '+l.min+'. Elige el modelo y personaliza tu correa.',collection('relojes',l),'relojes','',l);
for(const m of all)page(m.url,m.nombre+' · '+(m.categoria==='relojes'?'Relojes '+m.linea:categories[m.categoria])+' · DEIMOS',m.descripcion,product(m),m.categoria,m.sku);
console.log('Generadas '+all.length+' páginas de producto, cuatro categorías, dos colecciones de relojes y la portada.');


// Mantener enlaces guardados de las dos referencias sustituidas durante la presentación.
for(const [slug,sku] of [['fairway-db-07','DB-07'],['reves-db-08','DB-08']]){
 const modelo=get(sku), destino='../'+modelo.slug+'/index.html';
 fs.mkdirSync('bolsos/'+slug,{recursive:true});
 fs.writeFileSync('bolsos/'+slug+'/index.html','<!doctype html><html lang="es"><meta charset="utf-8"><meta name="robots" content="noindex"><title>'+modelo.nombre+' · DEIMOS</title><meta http-equiv="refresh" content="0;url='+destino+'"><a href="'+destino+'">Ver '+modelo.nombre+'</a></html>');
}
