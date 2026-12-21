import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {piel} from './piel/piel.js';
import {lentes} from './lentes/lentes.js';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
class Estudio {
  constructor(canvas,foto=false){
    const r=this.r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:foto,powerPreference:'high-performance'});
    r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.03;
    const s=this.s=new T.Scene(),env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);
    s.environment=pm.fromScene(env,.03).texture;s.environmentIntensity=.69;env.dispose();pm.dispose();
    const c=this.c=new T.PerspectiveCamera(24,1,.01,50);c.position.z=5;
    const light=(x,y,z,i,color)=>{const l=new T.DirectionalLight(color,i);l.position.set(x,y,z);s.add(l);return l};
    const key=light(-3,5,4,2.03,0xfff1e0); light(1,4,-3,2.35,0xffe9cd);light(4,1,2,.54,0xd5e6ff);
    if(foto){
      r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
      key.castShadow=true;key.shadow.mapSize.set(1536,1536);Object.assign(key.shadow.camera,{top:1.55,bottom:-1.55,left:-1.55,right:1.55,near:3,far:13});key.shadow.bias=-.00008;key.shadow.normalBias=.004;key.shadow.radius=3;
    }
    const floor=this.floor=new T.Mesh(new T.PlaneGeometry(20,20),new T.ShadowMaterial({opacity:.055,color:0x1f0e07}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
    const sh=document.createElement('canvas');sh.width=sh.height=128;const ctx=sh.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'rgba(24,7,1,.43)');grad.addColorStop(.5,'rgba(25,6,2,.24)');grad.addColorStop(1,'rgba(25,6,2,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
    const spot=this.spot=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(sh),transparent:true,depthWrite:false}));spot.rotation.x=-Math.PI/2;
    this.group=new T.Group();s.add(this.group,floor,spot);
  }
  load(m,idx){
    if(this.mesh){const resources=new Set();this.mesh.traverse(o=>{if(o.geometry)resources.add(o.geometry);if(o.material)for(const v of [o.material].flat()){resources.add(v);for(const p of Object.values(v))if(p?.isTexture)resources.add(p)}});resources.forEach(r=>r.dispose());this.group.clear()}
    this.m=m;const mesh=this.mesh=(m.categoria==='lentes'?lentes:piel)(T,m,m.colores[idx].hex);
    mesh.traverse(p=>{if(p.isMesh)p.castShadow=p.receiveShadow=true});
    const box=new T.Box3().setFromObject(mesh),dim=box.getSize(new T.Vector3()),origin=box.getCenter(new T.Vector3());
    mesh.position.sub(origin);this.k=1.68/Math.max(dim.x,dim.y,dim.z);
    this.group.add(mesh);this.group.scale.setScalar(this.k);
    this.items=[];mesh.traverse(o=>{if(o.userData.explode)this.items.push([o,o.position.clone(),new T.Vector3(...o.userData.explode)])});
    this.hh=dim.y*this.k/2;this.spot.scale.set(dim.x*this.k*1.48,Math.max(.49,dim.z*this.k*1.75),1);
  }
  render(y=-.46,x=.23,zoom=1,expand=0){
    const {c,r,s,group:g,spot,floor,hh}=this,can=r.domElement;
    c.aspect=can.width/can.height;c.zoom=Math.min(1,c.aspect)*zoom/(1+.34*expand);c.updateProjectionMatrix();
    for(const [o,pos,vec] of this.items)o.position.copy(pos).addScaledVector(vec,expand);
    g.rotation.set(x,y,0,'XYZ');
    spot.visible=Math.abs(x)<.69&&x>0&&expand<.04;
    floor.visible=spot.visible&&this.m.categoria==='bolsos';spot.rotation.z=y;spot.position.set(0,-hh*Math.cos(x),-hh*Math.sin(x));floor.position.copy(spot.position);floor.position.y-=.012;
    floor.rotation.x=spot.rotation.x=x-Math.PI/2;
    r.render(s,c);
  }
}
window.Estudio=Estudio;
window.deimosObjeto=(root,m,id)=>{
  const can=root.querySelector('canvas'), stage=root.querySelector('.modelpad'),hint=root.querySelector('output'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let studio;
  try{studio=new Estudio(can);studio.load(m,id)}catch(e){root.classList.add('sinwebgl');console.warn(e);return}
  let x=.21,y=-.44,z=1,ex=0,play=false,active=false,drag=null,last=0,requested=false,manual=false;
  const paint=()=>{studio.render(y,x,z,ex);hint.textContent=Math.round(z*100)+' %'};
  const resize=()=>{let rect=stage.getBoundingClientRect(),px=Math.min(2,devicePixelRatio);studio.r.setSize(Math.max(1,rect.width*px),Math.max(1,rect.height*px),false);paint()};new ResizeObserver(resize).observe(stage);resize();
  const update=(time=0)=>{
    requested=false;if(!active)return;
    if(play){y+=Math.min(66,time-last)*.0005;schedule()}
    if(!manual&&!reduce){
      let t=clamp(-root.getBoundingClientRect().top/Math.max(1,root.offsetHeight-stage.parentElement.offsetHeight));
      ex=Math.sin(Math.PI*t)**2;y=-.45-t*1.05;x=.22+.12*ex;
    }
    last=time;paint()
  };
  function schedule(){if(!requested){requested=true;requestAnimationFrame(update)}}
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting;schedule()}).observe(root);
  addEventListener('scroll',()=>{if(!manual&&active&&!reduce)schedule()},{passive:true});
  const act=(key)=>{
    manual=true;
    if(key==='plus')z=clamp(z+.25,.75,2.75);
    if(key==='minus')z=clamp(z-.25,.75,2.75);
    if(key==='reset'){x=.21;y=-.44;z=1;play=false;ex=0}
    if(key==='explode'){ex=ex>.5?0:1;if(ex)y=-.85}
    if(key==='spin')play=!play;
    root.querySelector('[data-obj=spin]').textContent=play?'Pausar':'Girar';
    root.querySelector('[data-obj=explode]').textContent=ex>.5?'Ensamblar':'Separar';
    schedule()
  };
  root.querySelectorAll('[data-obj]').forEach(b=>b.onclick=()=>act(b.dataset.obj));
  can.onpointerdown=e=>{can.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];manual=true;if(play)act('spin')};
  can.onpointermove=e=>{if(!drag)return;y+=(e.clientX-drag[0])*.012;x=clamp(x+(e.clientY-drag[1])*.01,-1.57,1.57);drag=[e.clientX,e.clientY];schedule()};
  can.onlostpointercapture=()=>drag=null;
  can.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();manual=true;if(e.key==='ArrowRight')y+=.25;if(e.key==='ArrowLeft')y-=.25;if(e.key==='ArrowUp')x-=.25;if(e.key==='ArrowDown')x+=.25;schedule()};
  root.addEventListener('tinte',e=>{studio.load(m,e.detail);schedule()});root.classList.add('loaded');paint()
};
