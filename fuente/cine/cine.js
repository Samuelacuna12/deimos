import * as T from 'three'
import {makeWatch} from '../relojeria/watch.js'
import {estudio,acabado,dispose} from './luz.js'

const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>(x=clamp(x),x*x*(3-2*x))
const between=(p,a,b)=>ease((p-a)/(b-a))
const envelope=(p,a,b,c,d)=>between(p,a,b)*(1-between(p,c,d))
const mounted=new WeakMap()
const product='relojes/onix-dm-c13/index.html'
const night=p=>envelope(p,.659,.748,.892,.96)

// El montaje y la descomposición siguen el mismo eje en los dos sentidos de la órbita.
function cameraPose(p,ratio) {
  const portrait=ratio<=1.25, sideSpace=between(ratio,.56,1.19)
  const path=[
   // avance, giro horizontal, elevación, inclinación, alto de campo, ancho mínimo, distancia
   [0, .05,-.02,.015,57,49,185],
   [.111,.055,-.04,.04,57,49,185],
   [.184,0,0,0,56.5,50,182],
   [.217,-.12,-.061,.06,58,51,182],
   [.31,-1.065,-.44,.24,82,92,163],
   [.341,-1.226,-.488,.185,84,100,153],
   [.383,-1.665,-.395,.075,64,74,138],
   [.437,-2.58,-.28,.135,29,32+13*sideSpace,95],
   [.477,-2.89,-.16,.05,20.3,24+16.6*sideSpace,78],
   [.526,-2.928,-.125,.025,20.1,23.9+16.6*sideSpace,78],
   [.571,-3.39,.135,-.27,14,16,65],
   [.609,-2.755,.35,-.265,38,43,104],
   [.642,-1.94,.42,-.18,79,96,154],
   [.681,-2.51,.222,-.225,64,65,127],
   [.708,-2.66,.135,-.183,47,51,109],
   [.753,-2.007,-.047,-.02,21,23,74],
   [.792,-1.962,-.032,0,12.91,9.1,46],
   [.814,-1.855,-.011,0,11.53,8.45,42],
   [.86,-1.425,.012,0,11.19,9.3,42],
   [.908,-.85,-.06,portrait?.135:-.12,19,24,66],
   [.964,-.266,-.135,portrait?.30:-.25,portrait?54.2:37,portrait?47:52,112],
   [1,-.22,-.074,portrait?.31:-.235,portrait?53:35,portrait?46:51,119]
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
  const orbit=new T.Group(),pivot=new T.Group()
  scene.add(orbit);orbit.add(pivot);pivot.add(watch.root)
  const parts=watch.layers
  let W=1,H=1,ratio=1,portrait=true,nav=70
  function size(width,height,bar){
    W=Math.max(1,width);H=Math.max(1,height);ratio=W/H;portrait=ratio<=1.25;nav=bar
    const dpr=Math.min(window.devicePixelRatio||1,1.85,Math.sqrt(2150000/(W*H)))
    renderer.setPixelRatio(dpr)
    renderer.setSize(W,H,false)
  }
  function draw(p,time) {
    const split=envelope(p,.219,.329,.643,.697)
    const focus=envelope(p,.31,.43,.593,.648)
    const clear=envelope(p,.346,.417,.596,.643)
    const strip=envelope(p,.218,.303,.651,.698)
    const detail=envelope(p,.694,.789,.86,.964)
    const end=between(p,.893,.974)
    const motor=clear>.995
    const [,yaw,pitch,roll,hr,wr,dist]=cameraPose(p,ratio)
    const field=Math.max(hr,wr/ratio)
    camera.aspect=ratio;camera.position.z=dist
    camera.fov=Math.atan(field/(2*dist))*360/Math.PI
    camera.updateProjectionMatrix()
    pivot.rotation.set(pitch,yaw,roll,'YXZ')
    orbit.rotation.z=envelope(p,.681,.802,.848,.966)*(-1.274-.317*between(p,.764,.874))
    orbit.position.x=field*ratio*end*(portrait?.025+.105*between(ratio,.54,.98):.208)
    orbit.position.y=field*(-nav/H*.43+(portrait?-.035+.124*end:0))
    watch.update(time,split,motor?'motor':'frente')
    parts[7].visible=split>.018
    watch.root.position.set(-20.85*detail,0,16.8*split*focus)
    const lift=clear*Math.max(104,field*ratio*.69)
    for(let i=0;i<parts.length;i++){
      const part=parts[i]
      if(i===7)continue
      if(i===9){
        part.visible=strip<.995
        part.children.forEach((half,j)=>{half.position.y=(j===0?1:-1)*strip*108})
      }else{
        if(i!==5)part.position.x=lift*(i===8?-.98:.98)*between(-yaw,1.92,2.86)
        if(i===5){part.position.x+=lift*1.6;part.position.y+=lift*.85}
        part.position.z+=lift*(i===8?-1.24:1.4-i*.053)
      }
    }
    // El calibre conserva su propio eje mientras las capas exteriores abandonan el encuadre.
    const inner=watch.engine
    inner.update(time,split*(1-focus)*.66)
    const turn=.42*between(p,.375,.478)+.58*between(p,.528,.614)
    inner.group.rotation.z=focus*(-.34+1.46*turn)
    inner.rotor.rotation.z+=focus*(.56+2.38*turn)
    scene.environmentRotation.set(.11*detail,.17*Math.sin(p*Math.PI*2)-.19*end+.49*detail*between(p,.76,.906),-.06*detail)
    renderer.toneMappingExposure=.91-.43*night(p)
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
  stage.innerHTML=`<div class="cine-wipe"><p>El movimiento</p></div><canvas class="cine-frame" role="img" aria-label="Ónix en tres dimensiones. La caja se abre para mostrar el calibre automático. Al cerrarse se aprecian el relieve de la corona y la esfera."></canvas><p class="cine-txt cine-left"></p><p class="cine-txt cine-right"></p><div class="cine-stop" inert><h2>Ónix</h2><a href="${product}">Ver el reloj <svg viewBox="0 0 30 20" aria-hidden="true"><path d="M1 10h27m-8-8 8 8-8 8"/></svg></a></div>`
  const curtain=stage.querySelector('.cine-wipe')
  const canvas=stage.querySelector('canvas'),left=stage.querySelector('.cine-left'),right=stage.querySelector('.cine-right'),cta=stage.querySelector('.cine-stop')
  let world,raf=0,active=true,fallback=false,dirty=true,alive=true,started=false,loaded=false
  let progress=0,target=0,time=0,prior=0,lastDraw=0,length=1,phrase=-1,observer,resizeObserver
  const captions=[
    [.147,.177,.216,.245,'Ónix<br>38 mm','Acero pulido<br>Cuero negro'],
    [.278,.306,.335,.357,'Cristal<br>de zafiro','Agujas<br>de hoja'],
    [.438,.472,.523,.541,'Calibre<br>automático','Miyota<br>9039']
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
    const alpha=1-between(p,.061,.085)
    root.style.setProperty('--cine-alpha',alpha)
    root.style.setProperty('--cine-factor',1+.072*between(p,0,.093))
    if(cover.inert!==(alpha===0))cover.inert=alpha===0
    const rise=between(p,.009,.087),leave=between(p,.097,.178)
    stage.style.opacity=p>.001?'1':'0'
    curtain.style.transform='translate3d(0,'+100*(1-rise-leave)+'%,0)'
    const value=Math.round(239-234*night(p))
    stage.style.backgroundColor=p<.091?'transparent':'rgb('+value+','+value+','+value+')'
    stage.style.setProperty('--cine-halo',between(p,.934,.964))
    canvas.style.visibility=p<.091?'hidden':'visible'
    chooseText(p)
    const fade=between(p,.924,.962)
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
    const animated=progress>.103&&progress<.694||progress>.888
    const interval=progress>.307&&progress<.69?1000/32:116
    if(animated)time+=delta
    if(dirty||moving||animated&&now-lastDraw>=interval){
      if(moving||dirty)layers(progress)
      if(world&&progress>.091){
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
      if(active&&progress<=.091)world.draw(.17,0)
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
