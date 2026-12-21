import * as T from 'three'
import {makeWatch} from '../relojeria/watch.js'
import {estudio,acabado,dispose} from './luz.js'

const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>(x=clamp(x),x*x*(3-2*x))
const between=(p,a,b)=>ease((p-a)/(b-a))
const envelope=(p,a,b,c,d)=>between(p,a,b)*(1-between(p,c,d))
const mounted=new WeakMap()
const product='relojes/onix-dm-c13/index.html'

// El montaje y la descomposición siguen el mismo eje en los dos sentidos de la órbita.
function cameraPose(p,ratio) {
  const portrait=ratio<=1.25, sideSpace=between(ratio,.56,1.19)
  const path=[
   // avance, giro horizontal, elevación, inclinación, alto de campo, ancho mínimo, distancia
   [0,    .045,-.04, .035,30,31,154],
   [.123, 0,0,0,58,50,182],
   [.163,-.08,-.041,.06,59,51,182],
   [.307,-1.05,-.44,.24,82,92,163],
   [.367,-1.22,-.49,.19,84,100,153],
   [.42,-1.6,-.38,.075,64,74,138],
   [.493,-2.67,-.19,.042,29,33+13*sideSpace,95],
   [.564,-3.07,.082,-.14,20.3,24+16.6*sideSpace,78],
   [.622,-3.36,.23,-.275,22.4,27+15*sideSpace,84],
   [.672,-2.81,.38,-.21,38,43,104],
   [.739,-1.995,.45,-.18,84,98,156],
   [.781,-2.144,.405,-.22,79,93,166],
   [.865,-3.11,.026,-.02,59,50,182],
   [.893,-Math.PI,0,0,58,50,181],
   [1,-3.41,.13,portrait?-.395:-.23,portrait?53:31.5,portrait?45:49,119]
  ]
  let i=0
  while(i<path.length-2 && p>path[i+1][0])i++
  const v=path[i],w=path[i+1],prev=path[i-1]||v,next=path[i+2]||w
  const dt=w[0]-v[0],u=clamp((p-v[0])/dt)
  return v.map((a,k)=>{
    const b=w[k]
    const tangent=(x,y,z,d)=>((y-x)*(z-y)>0?(z-x)*dt/d:0)
    const l=tangent(prev[k],a,b,w[0]-prev[0]),r=tangent(a,b,next[k],next[0]-v[0])
    return a+(b-a)*ease(u)+u*(1-u)*((1-u)*l-u*r)
  })
}

function shot(canvas){
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})
  if(!gl)throw Error('WebGL 2')
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
  renderer.outputColorSpace=T.SRGBColorSpace
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=.89
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,1,720)
  const env=estudio(renderer,scene)
  const watch=makeWatch(__ONIX__,'negro')
  acabado(watch)
  const pivot=new T.Group()
  scene.add(pivot);pivot.add(watch.root)
  const parts=watch.layers
  let W=1,H=1,ratio=1,portrait=true,nav=70
  function size(width,height,bar){
    W=Math.max(1,width);H=Math.max(1,height);ratio=W/H;portrait=ratio<=1.25;nav=bar
    const dpr=Math.min(window.devicePixelRatio||1,1.85,Math.sqrt(2150000/(W*H)))
    renderer.setPixelRatio(dpr)
    renderer.setSize(W,H,false)
  }
  function draw(p,time) {
    const split=envelope(p,.174,.352,.746,.867)
    const focus=envelope(p,.349,.471,.656,.751)
    const clear=envelope(p,.378,.463,.665,.735)
    const strip=envelope(p,.174,.287,.768,.865)
    const end=between(p,.892,1)
    const motor=clear>.995
    const [,yaw,pitch,roll,hr,wr,dist]=cameraPose(p,ratio)
    const field=Math.max(hr,wr/ratio)
    camera.aspect=ratio;camera.position.z=dist
    camera.fov=Math.atan(field/(2*dist))*360/Math.PI
    camera.updateProjectionMatrix()
    pivot.rotation.set(pitch,yaw,roll,'YXZ')
    pivot.position.x=field*ratio*end*(portrait?.025+.105*between(ratio,.54,.98):.204)
    pivot.position.y=field*(-nav/H*.43+(portrait?-.035+.124*end:0))
    watch.update(time,split,motor?'motor':'frente')
    parts[7].visible=split>.018
    watch.root.position.z=16.8*split*focus
    const lift=clear*Math.max(104,field*ratio*.69)
    for(let i=0;i<parts.length;i++){
      const part=parts[i]
      if(i===7)continue
      if(i===9){
        part.visible=strip<.995
        part.children.forEach((half,j)=>{half.position.y=(j===0?1:-1)*strip*108})
      }else{
        if(i!==5)part.position.x=0
        if(i===5){part.position.x+=lift*1.6;part.position.y+=lift*.85}
        part.position.z+=lift*(i===8?-1.24:1.4-i*.053)
      }
    }
    // El calibre conserva su propio eje mientras las capas exteriores abandonan el encuadre.
    const inner=watch.engine
    inner.update(time,split*(1-focus)*.66)
    inner.group.rotation.z=focus*(-.34+1.38*between(p,.42,.65))
    inner.rotor.rotation.z+=focus*(.56+2.16*between(p,.4,.664))
    scene.environmentRotation.y=.17*Math.sin(p*Math.PI*2)-.13*end
    renderer.render(scene,camera)
  }
  return {draw,size,close(){dispose(pivot);env.dispose();renderer.dispose();if(!gl.isContextLost())renderer.forceContextLoss()}}
}

window.deimosCine=function deimosCine(root){
  if(!root)return ()=>{}
  mounted.get(root)?.()
  const cover=root.querySelector('.portada'),stage=root.querySelector('.cine-scene')
  if(!cover||!stage)return ()=>{}
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  const abort=new AbortController()
  const on=(target,name,fn)=>target.addEventListener(name,fn,{passive:true,signal:abort.signal})
  stage.innerHTML=`<canvas class="cine-frame" role="img" aria-label="Ónix en tres dimensiones. La caja se abre para mostrar el calibre automático y vuelve a cerrarse por el reverso."></canvas><p class="cine-txt cine-left"></p><p class="cine-txt cine-right"></p><div class="cine-stop" inert><h2>Ónix</h2><a href="${product}">Descubrir el reloj <svg viewBox="0 0 30 20" aria-hidden="true"><path d="M1 10h27m-8-8 8 8-8 8"/></svg></a></div>`
  const canvas=stage.querySelector('canvas'),left=stage.querySelector('.cine-left'),right=stage.querySelector('.cine-right'),cta=stage.querySelector('.cine-stop')
  let world,raf=0,active=true,fallback=false,dirty=true,alive=true,started=false,loaded=false
  let progress=0,target=0,time=0,prior=0,lastDraw=0,length=1,phrase=-1,observer,resizeObserver
  const captions=[
    [.092,.126,.175,.222,'Ónix<br>38 mm','Acero pulido<br>Cuero negro'],
    [.267,.306,.365,.398,'Cristal<br>de zafiro','Agujas<br>de hoja'],
    [.474,.508,.614,.65,'Calibre<br>automático','Miyota<br>9039'],
    [.823,.865,.898,.928,'Fondo<br>a presión','Acero<br>316L']
  ]
  function chooseText(p){
    const index=captions.findIndex(([a,b,c,d])=>p>a&&p<d)
    if(index!==phrase){
      phrase=index
      left.innerHTML=index>=0?captions[index][4]:''
      right.innerHTML=index>=0?captions[index][5]:''
      left.style.opacity=right.style.opacity='0'
    }
    if(index>=0){
      const [a,b,c,d]=captions[index],fade=envelope(p,a,b,c,d)
      left.style.opacity=right.style.opacity=String(fade)
      left.style.translate='0 '+(1-fade)*12+'px'
      right.style.translate='0 '+(1-fade)*-12+'px'
    }
  }
  function layers(p){
    const alpha=1-between(p,.004,.086)
    root.style.setProperty('--cine-alpha',alpha)
    root.style.setProperty('--cine-factor',1+.24*between(p,0,.11))
    if(cover.inert!==(alpha===0))cover.inert=alpha===0
    stage.style.opacity=String(between(p,.018,.102))
    const value=Math.round(239*between(p,.04,.121))
    stage.style.backgroundColor='rgb('+value+','+value+','+value+')'
    chooseText(p)
    const fade=between(p,.914,.971)
    cta.style.opacity=String(fade)
    cta.style.translate='0 '+(1-fade)*14+'px'
    cta.inert=fade<.48
    cta.classList.toggle('cine-active',!cta.inert)
  }
  function staticView(){
    if(!alive||fallback)return
    fallback=true
    cancelAnimationFrame(raf);observer?.disconnect();resizeObserver?.disconnect()
    root.classList.remove('cine-live');root.classList.add('cine-fallback')
    cover.inert=false
    stage.removeAttribute('style')
    const img=new Image()
    img.alt='Reverso de Ónix con el grabado de la casa'
    img.loading='lazy';img.src='media/relojes/DM-C13-reverso.webp';img.className='cine-static'
    cta.classList.add('cine-active');cta.inert=false;cta.removeAttribute('style')
    stage.replaceChildren(img,cta)
    world?.close();world=null
  }
  function request(){if(!raf&&alive&&!fallback&&active)raf=requestAnimationFrame(tick)}
  function tick(now){
    raf=0
    if(!alive||!active||fallback)return
    const delta=prior?Math.min(.115,(now-prior)*.001):.016
    prior=now
    const distance=target-progress
    const moving=Math.abs(distance)>.00012
    progress=moving?progress+distance*(1-Math.exp(-delta*15)):target
    const animated=progress>.045&&progress<.858
    const interval=progress>.311&&progress<.788?1000/32:116
    if(animated)time+=delta
    if(dirty||moving||animated&&now-lastDraw>=interval){
      if(moving||dirty)layers(progress)
      if(world&&progress>.016){
        try{world.draw(progress,time)}catch(err){console.warn('Visor 3D',err);staticView();return}
      }
      lastDraw=now;dirty=false
    }
    if(moving||animated)request()
  }
  function read(){
    if(fallback||!alive)return
    target=clamp(-root.getBoundingClientRect().top/length)
    if(!loaded){progress=target;loaded=true}
    dirty=true;request()
  }
  function resize(){
    if(fallback||!alive)return
    const w=stage.clientWidth,h=stage.clientHeight
    if(!w||!h)return
    length=Math.max(1,root.offsetHeight-h)
    const bar=parseFloat(getComputedStyle(stage).getPropertyValue('--nav-h'))||70
    world?.size(w,h,bar)
    read()
  }
  function start(){
    if(started||!alive||fallback)return
    started=true
    try {
      world=shot(canvas);resize()
      if(active&&progress<=.016)world.draw(0,0)
    }catch(err){
      if(err.message!=='WebGL 2')console.warn('Visor 3D',err)
      staticView()
    }
  }
  function destroy(){
    if(!alive)return
    alive=false;abort.abort()
    observer?.disconnect();resizeObserver?.disconnect();cancelAnimationFrame(raf)
    world?.close();world=null
    root.style.removeProperty('--cine-alpha');root.style.removeProperty('--cine-factor')
    root.classList.remove('cine-live','cine-fallback')
    stage.replaceChildren();stage.removeAttribute('style');cover.inert=false;mounted.delete(root)
  }
  mounted.set(root,destroy)
  on(media,'change',()=>window.deimosCine(root))
  if(media.matches||!window.WebGL2RenderingContext){staticView();return destroy}
  root.classList.add('cine-live')
  on(canvas,'webglcontextlost',staticView)
  on(window,'scroll',read);on(window,'resize',resize)
  if('IntersectionObserver' in window){
    observer=new IntersectionObserver(([entry])=>{
      active=entry.isIntersecting
      if(!active){cancelAnimationFrame(raf);raf=0;prior=0}
      else {read();request()}
    })
    observer.observe(root)
  }
  if('ResizeObserver' in window){resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage)}
  resize()
  if(target>0)start()
  else if('requestIdleCallback' in window)requestIdleCallback(start,{timeout:500})
  else setTimeout(start,40)
  return destroy
}
