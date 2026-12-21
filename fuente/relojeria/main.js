import * as T from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { makeWatch } from './watch.js'

const models=__GEOMETRY__, bands=__STRAPS__, instances=new WeakMap()
const PI=Math.PI
const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x))
const smooth=x=>(x=clamp(x),x*x*(3-2*x))
const ramp=(p,from,to)=>smooth((p-from)/(to-from))
const mix=(a,b,x)=>a+(b-a)*x
const paths={
 menos:'M4 12h16',mas:'M4 12h16M12 4v16',pausa:'M8 5v14M16 5v14',
 reproducir:'M7 4l12 8-12 8Z',inicio:'M3 10a9 9 0 1 1 2 8 M3 4v6h6',
 mano:'M8 8l-5 4 5 4M16 8l5 4-5 4M3 12h18',
 flecha:'M12 3v17m-6-6 6 6 6-6'
}
const icon=id=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[id]+'"/></svg>'
const control=(id,label)=>'<button type="button" data-dm-action="'+id+'" title="'+label+'" aria-label="'+label+'">'+icon(id)+'</button>'
const modes={frente:'Frente',despiece:'Despiece',motor:'Calibre',atras:'Reverso',correa:'Correa'}
function disposeObject(root){
 const items=new Set()
 root?.traverse(o=>{if(!o.isMesh)return;items.add(o.geometry)
  for(const m of [].concat(o.material)){items.add(m);for(const x of Object.values(m))if(x?.isTexture)items.add(x)}
 })
 items.forEach(x=>x.dispose())
}
function studio(canvas,mini){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})
 if(!gl)throw Error('WebGL 2')
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,mini?2:1.7))
 renderer.outputColorSpace=T.SRGBColorSpace
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=mini?.81:.77
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(20,1,1,900),mount=new T.Group()
 scene.add(mount)
 const room=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer)
 function strip(x,y,z,w,h,a,level){
  const light=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color().setScalar(level),side:T.DoubleSide}))
  light.position.set(x,y,z); light.rotation.y=a;room.add(light)
 }
 strip(-2.4,.6,2.2,.92,7.5,-.63,1.53)
 strip(-1.22,.3,1.62,.31,6,-.48,.004)
 strip(1.22,.3,-1.56,.61,6,-.46,.023)
 strip(1.86,.45,2.3,2.1,7,.32,.001)
 strip(2.97,.6,1.9,.41,7,.56,4.2)
 strip(1.6,.6,-2.1,.81,6,-.73,3.3)
 strip(-1.4,.12,-2.6,1.6,7,.1,.008)
 const map=pm.fromScene(room,.014)
 scene.environment=map.texture;scene.environmentIntensity=.49
 room.dispose();pm.dispose()
 const shine=(x,y,z,intensity,color)=>{
  const light=new T.DirectionalLight(color,intensity)
  light.position.set(x,y,z);scene.add(light)
 }
 shine(-.75,.62,1,1.36,0xfff6ea);shine(.56,.55,-1,1.44,0xe7f3ff)
 shine(.7,-.42,1,.51,0xeaf4ff);shine(-1,-.5,-1,.7,0xffedf0)
 scene.add(new T.HemisphereLight(0xfff5ef,0xc4b9b0,.2))
 return {renderer,scene,camera,mount,close(){
  disposeObject(mount);map.dispose();renderer.dispose()
  if(!gl.isContextLost())renderer.forceContextLoss()
 }}
}
function mount(root,data,id,mini){
 if(!root)return ()=>{}
 instances.get(root)?.()
 const m=models[data?.sku]
 if(!m)return ()=>{}
 const fits=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(bands,k)&&(k.length>1||k===m.f)
 let band=fits(id)?id:fits(data?.correa?.id)?data.correa.id:m.s
 const node=document.createElement('div')
 node.className=mini?'dm3d-mini':'dm3d-story'
 node.innerHTML=mini?'<div class="dm3d-field"><canvas role="img"></canvas></div>':`
 <section class="dm3d-stage" aria-label="Anatomía del reloj">
  <div class="dm3d-meta"><span class="dm3d-ref"></span><span>Modelo 3D ilustrativo</span></div>
  <div class="dm3d-field">
   <canvas tabindex="0" role="img" aria-label="Reloj en tres dimensiones. Arrastra o usa las flechas para girarlo. Pulsa más o menos para cambiar la escala."></canvas>
   <div class="dm3d-lines" aria-hidden="true"><svg></svg></div>
   <div class="dm3d-pins"></div>
  </div>
  <div class="dm3d-copy">
   <div class="dm3d-kicker"></div>
   <h2 class="dm3d-title"></h2>
   <p class="dm3d-note" aria-live="polite" aria-atomic="true"></p>
   <div class="dm3d-gesture"><span>${icon('flecha')}Desliza para descubrir</span><span>${icon('mano')}Arrastra para girar</span></div>
  </div>
  <div class="dm3d-foot">
   <div class="dm3d-tabs" role="group" aria-label="Vistas del reloj">${Object.entries(modes).map(([k,v])=>'<button type="button" data-dm-view="'+k+'" aria-pressed="false">'+v+'</button>').join('')}</div>
   <div class="dm3d-tools" role="group" aria-label="Controlar modelo">
    ${control('menos','Alejar')}${control('mas','Acercar')}${control('inicio','Restablecer vista')}${control('pausa','Pausar mecanismo')}
   </div>
  </div>
 </section>`
 root.append(node)
 const $=s=>node.querySelector(s),field=$('.dm3d-field'),canvas=$('canvas'),stage=$('.dm3d-stage')||node
 const text=(cl,t)=>{$('.dm3d-'+cl).textContent=t}
 const ctrl=new AbortController(),signal=ctrl.signal
 const listen=(el,ev,fn,opt={})=>el.addEventListener(ev,fn,{...opt,signal})
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let rear=false; let world,watch,io,ro,alive=true,failed=false,active=false,booted=false
 let w=0,h=0,nav=0,lastTime=0,t=0,frame=0,dirty=true
 let playing=!mini&&!motion.matches,manual=mini,view=mini?'frente':'',progress=0,scrollBase=0
 let state=null,target=null,selection=null,drag=null,z=1,rendered=0,pins=[],pinChanged=false
 const title=$('.dm3d-title'),tabs=[...node.querySelectorAll('[data-dm-view]')],lines=$('.dm3d-lines svg')
 const setMiniName=()=>canvas.setAttribute('aria-label',m.n+' con '+bands[band][0]+'. Modelo 3D ilustrativo.')
 if(mini)setMiniName()
 else text('ref',m.n+'  /  '+m.ref)
 function description(v){
  switch(v){
   case 'frente':return ['Anatomía del reloj','Bajo el','cristal',data.descripcion||m.story]
   case 'despiece':return ['Vista en despiece','Pieza a','pieza','La caja de '+m.mm+' mm une el cristal y el fondo. En su interior, un aro mantiene el calibre en posición.']
   case 'motor':return ['Movimiento automático','Calibre',m.id,'Al mover la muñeca, el rotor gira y da cuerda al muelle que impulsa las agujas.']
   case 'atras':return [m.cierre==='presión'?'Encaje a presión':m.cierre==='tornillos'?'Fijación con tornillos':'Tapa roscada','El','reverso',m.back==='Visto'?'La ventana central permite observar el rotor en movimiento y el volante que regula la marcha.':'El fondo macizo cubre el movimiento y se apoya en la parte posterior de la caja.']
   default:return ['Entre asas · 20 mm',band.length===1?'Brazalete':bands[band][0].split(' ')[0],band.length===1?bands[band][0]:bands[band][0].split(' ').slice(1).join(' '),bands[band][1]+'. '+bands[band][2]+'.']
  }
 }
 function caption(v,force=false){
  if(mini||view===v&&!force)return
  selection=null;view=v
  const [small,a,b,body]=description(v)
  text('kicker',small)
  const second=document.createElement('em');second.textContent=b
  title.replaceChildren(document.createTextNode(a+' '),second)
  text('note',body)
  for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.dmView===view))
  node.dataset.mode=v
  if(!failed&&watch)makePins()
 }
 function fallback(){
  if(failed||!alive)return
  failed=true;playing=false
  cancelAnimationFrame(frame);io?.disconnect();ro?.disconnect()
  world?.close();world=null
  node.classList.add('dm3d-static')
  const img=document.createElement('img');img.decoding='async'
  field.replaceChildren(img)
  function photo(v){
   const side=v==='atras'?'reverso':'frente',x=data.imagenes?.[side]
   img.src=x?.src||'media/relojes/'+m.ref+'-'+side+'.webp'
   img.alt=x?.alt||m.n+' '+side
   if(mini)return
   caption(v,true)
   text('kicker','Vista fotográfica')
   title.textContent=v==='atras'?'El reverso':m.n
   text('note',v==='atras'?(data.caja?.fondo?.descripcion||m.nota):data.descripcion||m.story)
  }
  if(!mini){
   $('.dm3d-meta span:last-child').textContent='Vista 3D no disponible'
   for(const tab of tabs){
    if(!['atras','frente'].includes(tab.dataset.dmView))tab.remove()
    else listen(tab,'click',()=>photo(tab.dataset.dmView))
   }
   $('.dm3d-tools').remove();$('.dm3d-gesture').remove()
  }else{
   const label=document.createElement('span');label.className='dm3d-error';label.textContent='Vista 3D no disponible. Se muestra la correa original.';node.append(label)
  }
  photo(mini?'frente':'atras')
 }
 function makePins(){
  const L=watch.layers,r=m.mm/2,classic=m.k==='double'
  const sets={
   frente:[
    ['Esfera',3,[-10.3,5.8,3],-1,-1,m.col+' · '+m.finish+'. Índices de tipo '+m.ix.toLowerCase()+'.'],
    ['Corona',5,[(r+1.9),0,0],1,1,classic?'La corona inferior ajusta la hora. La superior gira el bisel interior.':'La corona permite poner en hora el reloj y dar cuerda al movimiento.']
   ],
   despiece:[
    ['Cristal',0,[-1,9,5],-1,-1,m.glass+'. Protege la esfera y deja espacio para el giro de las agujas.'],
    ['Esfera',3,[-1,-10,3],-1,1,m.col+' · '+m.finish+'. Las agujas giran sobre el eje de la esfera.'],
    ['Caja',4,[5,17,0],1,-1,m.box+'. Su diámetro es de '+m.mm+' mm y la separación entre asas de 20 mm.'],
    ['Calibre',7,[0,-6,-2],1,1,'El '+m.id+' es un movimiento automático. '+(data.calibre?.disposicion||'')]
   ],
   motor:[
    ['Rotor',watch.engine.rotor,[-2.4,10.2,-2.4],1,-1,'La masa oscilante aprovecha el movimiento de la muñeca para dar cuerda al reloj.'],
    ['Volante',watch.engine.balance,[0,0,-1],1,1,'El volante oscila en ambos sentidos. Junto con la espiral regula la marcha.'],
    ['Puente',watch.engine.core,[8.85,3.46,-1.23],-1,-1,'Los puentes sostienen los ejes del tren de ruedas y mantienen sus distancias.']
   ],
   atras:[
    ['Fondo',8,[-10,10,4.9],-1,-1,m.back==='Visto'?'La tapa combina un aro de metal y una ventana transparente.':'El fondo de metal protege el movimiento alojado en la caja.'],
    ['Cierre',8,[9,-11.6,4.9],1,1,m.cierre==='rosca'?'La tapa gira sobre una rosca en la caja.':m.cierre==='presión'?'El borde de la tapa se encaja a presión.':'Cuatro tornillos sujetan la tapa a la caja.']
   ],
   correa:[
    ['Terminal',9,[0,m.len*.5,0],-1,-1,'El terminal ocupa los 20 mm entre las asas. Un pasador lo mantiene en posición.'],
    [band.length===1?'Brazalete':'Correa',9,[3,-m.len*.5-7,0],1,1,bands[band][1]+'. '+bands[band][2]+'.']
   ]
  }
  const holder=$('.dm3d-pins')
  lines.replaceChildren();holder.replaceChildren()
  pins=sets[view].map(([name,origin,coords,sx,sy,msg])=>{
   const anchor=typeof origin==='number'?L[origin]:origin
   const group=document.createElementNS('http://www.w3.org/2000/svg','g')
   group.innerHTML='<path/><circle r="3.5"/>'
   lines.append(group)
   const tag=document.createElement('button')
   tag.type='button';tag.textContent=name;tag.setAttribute('aria-pressed','false')
   tag.onclick=()=>{
    selection=selection===tag?null:tag
    for(const k of pins){k.tag.setAttribute('aria-pressed',String(selection===k.tag));k.group.classList.toggle('dm3d-lit',selection===k.tag)}
    text('note',selection?msg:description(view)[3])
   }
   holder.append(tag)
   return {anchor,coords,sx,sy,group,tag,point:new T.Vector3(),width:0}
  })
  pinChanged=true
 }
 function project(){
  if(mini||!pins.length)return
  const noLabels=drag?.moved||state.zoom>1.19||Math.abs(state.yaw-target.yaw)>.13||Math.abs(state.expand-target.expand)>.17||
    (view==='despiece'?state.expand<.57||state.lift>.04:view==='motor'?state.lift<.91:state.expand>.18||state.lift>.1)||
    Math.abs(heading(state.yaw-home(view).yaw))>.78||Math.abs(state.pitch-home(view).pitch)>.72
  const holder=$('.dm3d-pins')
  if(noLabels){if(!holder.hidden){holder.hidden=true;lines.style.visibility='hidden'}return}
  if(holder.hidden){holder.hidden=false;lines.style.visibility='visible';pinChanged=true}
  if(pinChanged){pins.forEach(p=>p.width=p.tag.offsetWidth);pinChanged=false}
  const bounds=Math.min(w,h)
  for(const p of pins){
   const {point:q,anchor:a,coords,sx,sy,tag,group,width}=p
   q.set(...coords).applyMatrix4(a.matrixWorld).project(world.camera)
   const x=Math.round((q.x+1)*w*.5),y=Math.round((1-q.y)*h*.5)
   const tx=clamp(w*.5+sx*Math.min(w*.469-width/2,bounds*.463+width*.5),width*.5+3,w-width*.5-3)
   const ty=clamp(h*.5+sy*Math.min(h*.45-2,Math.max(bounds*.30,Math.abs(y-h*.5)+bounds*.092)),21,h-21)
   const tx2=tx-sx*(width*.5-3),bend=tx2-sx*clamp(Math.abs(tx2-x)*.44,6,45)
   tag.style.transform='translate3d('+Math.round(tx-width/2)+'px,'+Math.round(ty-22)+'px,0)'
   const line=group.children[0],dot=group.children[1]
   line.setAttribute('d','M'+x+' '+y+'L'+bend+' '+ty+'H'+tx2)
   dot.setAttribute('cx',x);dot.setAttribute('cy',y)
  }
 }
 const heading=a=>Math.atan2(Math.sin(a),Math.cos(a))
 function home(v){
  const [pitch,yaw,roll,span,across,expand,lift]=({
   frente:mini?[0,0,0,69,64,0,0]:[-.17,-.35,.07,60,65,0,0],
   despiece:[-.42,-1.14,-.05,81,99,1,0],
   motor:[-.19,-PI+.26,-.07,34,41,0,1],
   atras:[.11,-PI-.18,.035,60,65,0,0],
   correa:[-.04,-.38,.10,92,77,0,0]
  })[v]
  return {pitch,yaw,roll,span,across,expand,lift,zoom:1}
 }
 function between(a,b,p){
  const o={};for(const key in a)o[key]=mix(a[key],b[key],p);return o
 }
 function timeline(p){
  const reveal=ramp(p,.035,.425),open=ramp(p,.53,.742),turn=ramp(p,.673,.919)
  const layer=between(home('frente'),home('despiece'),reveal)
  const full=between(layer,home('motor'),turn)
  full.lift=open
  full.yaw+=.035*Math.sin(PI*p)
  return full
 }
 function scroll(){
  if(mini||failed||!active||!world)return
  const box=node.getBoundingClientRect(),high=stage.offsetHeight
  nav=parseFloat(getComputedStyle(stage).top)||0
  const extent=box.height-high
  const value=extent>2?clamp((nav-box.top)/extent):0
  if(manual){
   if(motion.matches||Math.abs(value-scrollBase)<.034)return
   if(drag)return
   manual=false;z=1
  }
  progress=value
  target=timeline(value)
  node.classList.toggle('dm3d-explore',value>=.755||motion.matches)
  caption(value<.223?'frente':value<.715?'despiece':'motor')
  refresh()
 }
 function freeze(){
  if(!manual){manual=true;scrollBase=progress}
  node.classList.add('dm3d-explore')
 }
 function go(v,reset=false){
  if(failed||!world)return
  freeze();z=1
  const next=home(v)
  if(v==='frente'&&!reset){next.pitch=next.yaw=next.roll=0}
  next.yaw=state.yaw+heading(next.yaw-state.yaw)
  target=next
  caption(v,true)
  refresh()
 }
 function draw(){
  const {renderer,camera,scene,mount}=world
  const o=state
  const dist=mini?430:178
  camera.position.z=dist
  camera.aspect=w/h
  const span=Math.max(o.span,o.across/camera.aspect)/o.zoom
  camera.fov=Math.atan(span*.5/dist)*360/PI
  camera.updateProjectionMatrix()
  mount.rotation.set(o.pitch,o.yaw,o.roll,'YXZ')
  const showBand=mini||view==='correa'
  watch.update(t,o.expand,showBand?'frente':'despiece')
  for(const [i,part] of watch.layers.entries())if(i!==5&&i!==9)part.position.x=0
  if(o.lift>0){
   const e=o.lift
   watch.layers.forEach((part,i)=>{
    if(i===7){part.position.z*=1-e;return}
    if(e>=.995){part.visible=false;return}
    if(i===9){part.visible=showBand&&e<.22;return}
    const d=i===8?-1:1
    const step=e*d*(i===8?116:190-i*11)
    const lateral=Math.abs(Math.cos(o.yaw))**3
    part.position.z+=step*(1-.65*lateral)
    part.position.x+=step*lateral
   })
   watch.engine.update(t,o.expand*(1-e))
  }
  renderer.render(scene,camera)
  project()
 }
 function refresh(){
  dirty=true
  if(active&&!frame&&world&&!failed&&alive)frame=requestAnimationFrame(tick)
 }
 function tick(now){
  frame=0
  if(!alive||!world||failed||!active||w<1||h<1)return
  const dt=lastTime?Math.min(.095,(now-lastTime)/1000):.016
  lastTime=now
  let moving=false
  if(!state||motion.matches||drag)state={...target}
  else{
   const ease=1-Math.exp(-(manual?9:17)*dt)
   for(const k in target){
    const d=target[k]-state[k]
    if(Math.abs(d)<(k==='across'||k==='span'?.015:.0006))state[k]=target[k]
    else{moving=true;state[k]+=ease*d}
   }
  }
  if(playing)t+=dt
  const animate=playing&&(view!=='atras'||m.back==='Visto')
  const rate=view==='motor'||view==='despiece'||view==='atras'||m.id==='82S5'?30:9
  if(dirty||moving||animate&&now-rendered>1000/rate){
   try{draw()}catch(err){console.error('DEIMOS 3D',err);fallback();return}
   dirty=false;rendered=now
  }
  if((moving||animate)&&!frame)frame=requestAnimationFrame(tick)
 }
 function resize(){
  if(!world||!alive||failed)return
  const width=field.clientWidth,height=field.clientHeight
  if(width<1||height<1)return
  if(width!==w||height!==h){
   w=width;h=height;pinChanged=true
   world.renderer.setSize(w,h,false)
  }
  if(!mini)scroll()
  refresh()
 }
 function changeBand(e){
  const choice=e.detail
  if(!fits(choice)||choice===band||failed)return
  band=choice
  if(mini)setMiniName()
  if(!watch)return
  disposeObject(watch.swapBand(band))
  if(view==='correa')caption(view,true)
  refresh()
 }
 function zoom(u){
  freeze();z=clamp(z*u,.58,3.6)
  target.zoom=z
  refresh()
 }
 function playLabel(){
  const toggle=$('[data-dm-action="pausa"]')
  if(!toggle)return
  const label=playing?'Pausar mecanismo':'Animar mecanismo'
  toggle.title=label;toggle.setAttribute('aria-label',label)
  toggle.innerHTML=icon(playing?'pausa':'reproducir')
 }
 function controls(){
  playLabel()
  listen(window,'scroll',scroll,{passive:true})
  listen(motion,'change',()=>{playing=!motion.matches;playLabel();resize()})
  listen(stage,'click',e=>{
   if(failed)return
   const btn=e.target.closest('button')
   if(!btn)return
   if(btn.dataset.dmView)go(btn.dataset.dmView)
   const key=btn.dataset.dmAction
   if(key==='menos'||key==='mas')zoom(key==='menos'?1/1.22:1.22)
   if(key==='inicio')go(view,true)
   if(key==='pausa'){playing=!playing;playLabel();refresh()}
  })
  listen(canvas,'pointerdown',e=>{
   if(e.button!==0||!e.isPrimary)return
   drag={x:e.clientX,y:e.clientY,id:e.pointerId,moved:false}
   canvas.setPointerCapture(e.pointerId)
  })
  listen(canvas,'pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y
   if(!drag.moved){
    if(Math.hypot(dx,dy)<4)return
    if(e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx))return
    freeze();target={...state};z=target.zoom;drag.moved=true
    field.classList.add('dm3d-dragging')
   }
   target.yaw+=dx*.011
   target.pitch=clamp(target.pitch+dy*.011,-1.45,1.45)
   drag.x=e.clientX;drag.y=e.clientY
   refresh()
  })
  function release(){drag=null;field.classList.remove('dm3d-dragging');refresh()}
  listen(canvas,'lostpointercapture',release)
  listen(canvas,'pointercancel',release)
  listen(canvas,'keydown',e=>{
   const k=e.key
   if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(k)){
    e.preventDefault()
    if(k==='Home')return go(view,true)
    if(k==='+'||k==='='||k==='-')return zoom(k==='-'?1/1.22:1.22)
    freeze()
    target.yaw+=k==='ArrowRight'?.18:k==='ArrowLeft'?-.18:0
    target.pitch=clamp(target.pitch+(k==='ArrowUp'?-.14:k==='ArrowDown'?.14:0),-1.45,1.45)
    refresh()
   }
  })
 }
 function boot(){
  if(booted||!alive)return
  booted=true
  try{
   world=studio(canvas,mini)
   watch=makeWatch(m,band,mini)
   world.mount.add(watch.root)
   target=home('frente')
   if(mini&&rear){target.yaw=-PI-.145;target.pitch=.09} if(!mini)controls()
   listen(canvas,'webglcontextlost',fallback)
   resize()
   state={...target}
   if(w&&h)draw()
   node.classList.add('dm3d-ready')
   ro=new ResizeObserver(resize);ro.observe(field)
  }catch(err){if(err?.message!=='WebGL 2')console.warn('DEIMOS 3D',err);fallback()}
 }
 function visible(on){
  if(!alive||failed)return
  active=on
  if(active){boot();lastTime=0;resize()}
  else{cancelAnimationFrame(frame);frame=0}
 }
 function cleanup(){
  if(!alive)return
  alive=false
  ctrl.abort();io?.disconnect();ro?.disconnect()
  cancelAnimationFrame(frame);world?.close()
  node.remove();instances.delete(root)
 }
 instances.set(root,cleanup)
 listen(root,'deimos:correa',changeBand)
 if(mini)listen(root,'deimos:reverso',e=>{rear=!!e.detail;if(target){target.yaw=rear?-PI-.145:0;target.pitch=rear?.09:0;refresh()}})
 if('IntersectionObserver' in window){
  io=new IntersectionObserver(([entry])=>visible(entry.isIntersecting),{rootMargin:'160px 0px'})
  io.observe(node)
 }else visible(true)
 return cleanup
}
window.deimosMecanismo=(root,m)=>mount(root,m,m?.correa?.id,false)
window.deimosPulso=(root,m,idCorrea)=>mount(root,m,idCorrea,true)
