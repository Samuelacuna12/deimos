import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {makeMovement, calendar9015} from './movement'
import {makeStrap} from './strap'
import paths from './paths.json'
const signs=paths.map(x=>new Path2D(x))
const tau=Math.PI*2, {sin,cos,abs,max,min,PI}=Math
const dated=id=>['DG2813','9075','9015'].includes(id)
const steel=(color,roughness=.25,metalness=.88,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra})
const group=(parent,name,x=0,y=0,z=0)=>{let g=new T.Group();g.position.set(x,y,z);g.name=name;parent?.add(g);return g}
function mesh(parent,geom,mat,x=0,y=0,z=0,r=0){
 let m=new T.Mesh(geom,mat);m.position.set(x,y,z);m.rotation.z=r;parent.add(m);return m
}
const pill=(p,m,x,y,z,w,h,d,be=.05,r=0)=>mesh(p,new RoundedBoxGeometry(w,h,d,1,be),m,x,y,z,r)
const disk=(p,m,x,y,z,r,h,n=80)=>mesh(p,new T.CylinderGeometry(r,r,h,n).rotateX(PI/2),m,x,y,z)
const circle=(r,x=0,y=0)=>new T.Shape().absarc(x,y,r,0,tau,false)
function outline(rad,count=128){
 let a=[];for(let i=0;i<count;i++){let r=rad(tau*(i/count)),t=tau*i/count;a.push(new T.Vector2(r*sin(t),r*cos(t)))}
 return new T.Shape(a)
}
function notchedBack(r){
 const q=new T.Shape(),step=tau/6,half=Math.asin(.88/r)
 // La herramienta toma seis rebajes abiertos en el canto de la tapa.
 for(let i=0;i<6;i++){
  let a=(i+1)*step
  q.absarc(0,0,r,a-step+half,a-half,false)
  for(const t of [a-half,a+half])q.lineTo((r-.89)*cos(t),(r-.89)*sin(t))
  q.lineTo(r*cos(a+half),r*sin(a+half))
 }
 return q.closePath()
}
function aperture(x,w,h){
 const left=x-w/2,right=x+w/2,bottom=-h/2,top=h/2,b=.1
 return new T.Shape().moveTo(left+b,bottom).lineTo(right-b,bottom).quadraticCurveTo(right,bottom,right,bottom+b)
  .lineTo(right,top-b).quadraticCurveTo(right,top,right-b,top).lineTo(left+b,top).quadraticCurveTo(left,top,left,top-b)
  .lineTo(left,bottom+b).quadraticCurveTo(left,bottom,left+b,bottom).closePath()
}
function extr(p,m,s,h,z,b=.04,x=0,y=0){
 b=min(b,h*.42)
 const g=new T.ExtrudeGeometry(s,{depth:h-b*2,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:46});g.translate(0,0,-h*.5+b)
 return mesh(p,g,m,x,y,z)
}
function ring(p,m,out,r,h,z,b=.04,x=0,y=0){
 const s=typeof out==='number'?circle(out):out
 s.holes.push(typeof r==='number'?circle(r):r)
 return extr(p,m,s,h,z,b,x,y)
}
function flat(g,m,shape,z,u=48,x=0,y=0){
 const geo=new T.ShapeGeometry(shape,64),uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,.5+uv.getX(i)/u,.5+uv.getY(i)/u)
 return mesh(g,geo,m,x,y,z)
}
function batch(g){
 const map=new Map()
 for(const c of [...g.children]){if(!c.isMesh||c.material.transparent||c.material.map||c.material.bumpMap)continue
 c.updateMatrix()
 if(!map.has(c.material))map.set(c.material,[])
 const a=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone()
 a.applyMatrix4(c.matrix);map.get(c.material).push(a);c.geometry.dispose();g.remove(c)}
 for(const [m,gs] of map){const geo=mergeGeometries(gs);mesh(g,geo,m);gs.forEach(x=>x.dispose())}
}
function surface(draw,size=1536,span=48){
 const c=document.createElement('canvas');c.width=c.height=size;const pen=c.getContext('2d')
 pen.translate(size*.5,size*.5);pen.scale(size/span,size/span);pen.textAlign='center';pen.textBaseline='middle';draw(pen)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}
function stamp(c,x,y,w,j,col){
 c.save();c.translate(x,y);c.scale(w/(j===1?1000:1030),w/(j===1?1000:1030));if(j!==1)c.translate(-546,-274);c.fillStyle=col;c.fill(signs[j],j===1?'nonzero':'evenodd');c.restore()
}
function arc(c,s,r,start,end,col,size){
 c.font=size+'px Georgia,serif';c.fillStyle=col;
 for(let i=0;i<s.length;i++){let a=start+(end-start)*i/(s.length-1);c.save();c.rotate(a);c.translate(0,-r);if(end<start)c.rotate(PI);c.fillText(s[i],0,0);c.restore()}
}
const horse=(p,col,w)=>{stamp(p,0,-w*1.15,w*.78,0,col);stamp(p,0,-w*.8,w,1,col)}
function dialMap(m,r,lim){
 return surface(c=>{
  const col=m.dial,ink=m.ink;let v=5427,rand=()=>((v=Math.imul(v,16807)>>>0)%65536)/65536
  c.fillStyle=col;c.fillRect(-24,-24,48,48)
  if(m.k==='onyx'){
   const grad=c.createLinearGradient(-15,-12,12,15)
   for(const [stop,color] of [[0,'#131417'],[.26,'#050506'],[.54,col],[.73,'#1d1e20'],[1,'#09090b']])grad.addColorStop(stop,color)
   c.fillStyle=grad;c.fillRect(-24,-24,48,48)
  }else if(m.finish==='Sol radial'){
   let grad=c.createConicGradient(.4,0,0)
   for(let i=0;i<9;i++)grad.addColorStop(i/8,['#00000075','#ffffff11','#00000018','#ffffff18'][i%4])
   c.fillStyle=grad;c.fillRect(-24,-24,48,48)
   for(let i=0;i<3150;i++){c.rotate(.002);c.fillStyle=rand()<.4?'#ffffff0c':'#00000017';c.fillRect(.12,0,22,.01+rand()*.013)}
  }else if(m.finish==='Guilloché'){
   for(let i=0;i<150;i++){c.rotate(tau/150);c.strokeStyle='#bbdccf39';c.lineWidth=.026;c.beginPath();c.ellipse(9,0,11,3,0,0,tau);c.stroke()}
  }else if(m.finish!=='Mate'&&m.finish!=='Granulado'){
   for(let j of (m.finish==='Lino'?[0,PI/2]:[(m.finish.includes('horizontal')?0:PI/2)])){
    c.save();c.rotate(j)
    for(let i=-24; i<24; i+=m.finish==='Estriado'?.65:.036){c.fillStyle=rand()<.4?'#ffffff16':'#0000000e';c.fillRect(-24,i,48,m.finish==='Estriado'?.22:.019)}
    c.restore()
   }
  }
  if(m.k!=='onyx')for(let i=0;i<9000;i++){c.fillStyle=rand()<.55?'#ffffff0e':'#00000012';c.fillRect(44*rand()-22,44*rand()-22,.035,.035)}
  let g=c.createRadialGradient(0,0,r*.55,0,0,r*1.09)
  g.addColorStop(0,'#00000000');g.addColorStop(.7,'#00000008');g.addColorStop(1,'#0000008d');c.fillStyle=g;c.fillRect(-24,-24,48,48)
  if(m.k==='sector'){
   c.lineWidth=r*.32;c.strokeStyle='#c7bdb1';c.beginPath();c.arc(0,0,r*.84,0,tau);c.stroke()
   c.lineWidth=.05;c.strokeStyle='#221e1b';c.beginPath();c.arc(0,0,r-.26,0,tau);c.stroke()
  }
  c.fillStyle=m.k==='sector'?'#262523':ink; c.strokeStyle=ink
  if(m.k==='onyx')for(const radius of [r-.38,r-1.04]){
   c.lineWidth=.052;c.beginPath();c.arc(0,0,radius,0,tau);c.stroke()
  }
  for(let i=0;i<60;i++){
   let a=tau*i/60,l=lim(a)-.32
   c.save();c.rotate(a)
   if(m.k==='onyx')c.fillRect(i%5?-.032:-.076,-l+.06,i%5?.064:.152,.66)
   else c.fillRect(i%5?-.04:-.08,-l,i%5?.08:.16,i%5?.45:.62)
   if(m.k==='wire'){c.lineWidth=.034;c.beginPath();c.arc(0,0,l-.54,0,tau);c.stroke()}
   c.restore()
   if(i%5===0){
    const j=i/5||12
    if(j===3&&dated(m.id))continue
    if((m.ix==='Romanos'||m.ix==='Mixtos')&&j%3===0||m.ix==='Arábigos'||m.ix==='Piloto'&&j!==12){
     if(m.id==='82S5'&&j===6)continue
     const xt=m.ix==='Romanos'?['','III','VI','IX','XII'][j/3]:j
     c.font=(m.ix==='Romanos'?'2.35px Georgia,serif':'600 2px Arial')
     c.fillText(xt,sin(a)*(l-2.14),-cos(a)*(l-2.14))
    }
   }
  }
  const w=m.k==='onyx'||m.k==='glacier'?r*.426:min(7.85,r*.5)
  if(m.id!=='8N24')horse(c,ink,w)
  if(['DG2813','9075'].includes(m.id)){
   let x=m.id==='9075'?10.2:10.35;c.fillStyle=ink;c.fillRect(x-1.58,-1.23,3.16,2.46)
   c.fillStyle='#1a1816';c.fillRect(x-1.45,-1.12,2.9,2.24);c.fillStyle='#f9f5eb';c.fillRect(x-1.27,-.94,2.56,1.94);c.font='1.65px Georgia';c.fillStyle='#171918';c.fillText('18',x,.07)
  }
  if(m.id==='82S5'){c.save();c.translate(3.748,4.621);c.strokeStyle=ink;c.fillStyle=ink;c.lineWidth=.06;c.beginPath();c.arc(0,0,3.12,0,tau);c.stroke();for(let i=0;i<60;i++){c.rotate(tau/60);c.fillRect(-.025,-3,.05,i%5?.15:.38)}c.restore()}
 })
}
function rad(m,inset=0,caseSide=false) {
 let rx=m.mm*.5-inset,ry=m.sy*.5-inset
 let k=m.k
 if(!caseSide&&['oct','cushion'].includes(k))return ()=>rx
 if(k==='oct')return a=>rx/cos((a+PI/8)%(PI/4)-PI/8)
 if(!['rect','tv','barrel','tech','cushion'].includes(k))return ()=>rx
 let n={rect:12,tv:4.3,barrel:3.9,tech:2.75,cushion:2.63}[k]
 return a=>Math.pow(Math.pow(abs(sin(a))/rx,n)+Math.pow(abs(cos(a))/ry,n),-1/n)
}
function pointer(p,mat,l,w,style,z,fill){
 let g=group(p,style,0,0,z), s=new T.Shape()
 if(style==='Hoja'){s.moveTo(0,-1.7);s.quadraticCurveTo(-w*1.08,l*.5,0,l);s.quadraticCurveTo(w*1.08,l*.5,0,-1.7)}
 else{
 let pts=({Dauphine:[[-.18,-1.5],[-.55,.19],[-.5,.29],[0,1],[.50,.29],[.55,.19],[.18,-1.5]],Alfa:[[-.15,-1],[-.17,.35],[-.52,.53],[0,1],[.52,.53],[.17,.35],[.15,-1]],Flecha:[[-.25,-1],[-.25,.7],[-.84,.7],[0,1],[.84,.7],[.25,.7],[.25,-1]],Espada:[[-.27,-1],[-.5,.77],[0,1],[.5,.77],[.27,-1]],Jeringa:[[-.28,-1],[-.44,.74],[-.1,.81],[0,1],[.1,.81],[.44,.74],[.28,-1]],Catedral:[[-.22,-1],[-.27,.32],[-.63,.56],[-.28,.77],[0,1],[.28,.77],[.63,.56],[.27,.32],[.22,-1]]})[style]||[[-.32,-1],[-.32,.95],[0,1],[.32,.95],[.32,-1]]
 s.setFromPoints(pts.map(([x,y])=>new T.Vector2(x*w,y<0?y:y*l)))
 }
 extr(g,mat,s,.155,0,.042)
 if(['Espada','Flecha','Jeringa','Catedral','Bastón'].includes(style)&&fill)pill(g,fill,0,l*.435,.093,w*.25,l*.43,.032)
 else {const ridge=new T.Shape().setFromPoints([new T.Vector2(0,l*.96),new T.Vector2(-w*(style==='Alfa'?.48:.38),l*(style==='Alfa'?.53:.27)),new T.Vector2(0,0)]);flat(g,steel(mat.color.clone().multiplyScalar(.62),.23,.74),ridge,.084)}
 return g
}
export function makeWatch(m,s,mini=false){
 const onyx=m.k==='onyx',glacier=m.k==='glacier'
 const root=group(null,m.ref),r=m.mm/2,rr=(onyx?1.6:glacier?2.41:m.k==='sport'?1.35:m.f==='B'?3.65:m.k==='tech'?3.65:m.f==='D'?2.7:2.22)
 const lim=rad(m,rr),fr=r-rr,ti=m.box.includes('Titanio')
 const satin=steel(ti?0x85888c:0xc4c6c7,.34),pol=steel(ti?0xb5b5b8:0xe8e8e9,.15),shine=steel(0xffd587,.3),dark=steel(0x1b2026,.38,.64),lume=steel(0xf4ecd6,.49,.12)
 const mark=steel(m.k==='sector'?'#292526':m.ink,.23,.72),hands=steel(m.i===0?'#174977':m.ink,.25,.72)
 const shell=group(root,'Caja'),bez=group(root,'Bisel'),front=group(root,'Esfera'),glass=group(root,'Cristal'),bs=group(root,'Fondo'),ptr=group(root,'Agujas'),key=group(root,'Corona'),ctrl=group(root,'Aro de encaje'),engine=mini&&m.back!=='Visto'&&!["9015","82S5"].includes(m.id)?{group:new T.Group(),update(){}}:makeMovement(m.id),mv=engine.group
 root.add(mv)
 const makeBand=id=>makeStrap(id,m.len*.5-1.8,glacier&&id==='D'?r:0)
 let strap=makeBand(s);root.add(strap)
 const mid=3.42, crownR=onyx?2.35:m.k==='pilot'?3.65:2.75
 const bore=Math.min(14.0,r-1.85)
 ring(shell,satin,outline(rad(m,onyx||glacier?.18:.32,true)),outline(a=>lim(a)+.24),mid*2,0,.18)
 ring(shell,satin,outline(a=>lim(a)+.5),bore,5.5,-.47,.04)
 ring(shell,pol,outline(a=>lim(a)+.28),outline(a=>lim(a)-.08),.51,3.22,.035)
 ring(shell,pol,outline(rad(m,.26,true)),bore+.05,.38,-3.4,.13)
 ring(shell,dark,outline(rad(m,.4,true)),outline(a=>lim(a)+.14),.16,3.4,.035)
 ring(ctrl,satin,bore-.06,13.07,4.95,-.03,.035)
 for(let a of [-1,1])for(let b of [-1,1]){
  const cy=m.len/2
  if(m.k==='wire'){
   let curve=new T.CatmullRomCurve3([[9,15.65,0],[11,18.3,-.15],[11.5,21.6,0],[9.9,cy-1.45,0]].map(([x,y,z])=>new T.Vector3(a*x,b*y,z)))
   mesh(shell,new T.TubeGeometry(curve,32,.88,12,false),pol);continue
  }
  const w=onyx?2.11:glacier?3.56:m.k==='field'||m.k==='tech'?4.3:m.k==='lens'?1.98:m.k==='coin'?2.5:m.k==='sport'?3.5:3.14
  const y0=m.sy/2-(m.k==='rect'||m.k==='tv'?3:7.7)
  let q=new T.Shape();q.moveTo(a*10.17,b*y0);q.lineTo(a*10.17,b*cy);q.lineTo(a*(10.17+w),b*(cy-.8));q.quadraticCurveTo(a*(11+w),b*(cy-6),a*(13+w),b*(y0-.73));q.lineTo(a*10.17,b*y0)
  const lug=extr(shell,onyx?pol:satin,q,onyx?3.55:4.12,-.06,glacier?.265:.145)
  const pos=lug.geometry.attributes.position
  if(onyx||glacier){
   // El bisel de extrusión añade material alrededor de la punta. Descontarlo por fuera del pasador.
   let tip=cy
   for(let i=0;i<pos.count;i++)tip=max(tip,abs(pos.getY(i)))
   const axis=cy-1.8
   for(let i=0;i<pos.count;i++)if(abs(pos.getY(i))>axis)pos.setY(i,b*(axis+(abs(pos.getY(i))-axis)*1.8/(tip-axis)))
  }
  for(let i=0;i<pos.count;i++){let yy=Math.abs(pos.getY(i));pos.setZ(i,pos.getZ(i)+(onyx?.42-1.11*Math.max(0,1-(cy-yy)/6.5)**2:Math.min(.44,.12*(cy-yy)-.35)))}
  lug.geometry.computeVertexNormals()
  // Una curvatura suave evita el quiebre diagonal de las dos caras planas de las asas.
  const normals=lug.geometry.attributes.normal
  for(let j=0;j<normals.count;j++){
   const nz=normals.getZ(j),yy=Math.abs(pos.getY(j))
   if(Math.abs(nz)>.935){
    const y=b*(.07+.21*Math.max(0,1-(cy-yy)/5)),x=a*(Math.abs(pos.getX(j))-(10.17+w/2))*.085
    const length=Math.hypot(x,y,1)*Math.sign(nz)
    normals.setXYZ(j,x/length,y/length,1/length)
   }
  }
 }
 disk(key,pol,r+.18,0,0,1.44,2.04).rotation.y=PI/2
 const cz=r+1.8
 disk(key,satin,cz,0,0,crownR,2.45,56).rotation.y=PI/2
 for(let i=0;i<36;i++){let a=i*tau/36;let p=pill(key,pol,cz,crownR*sin(a),crownR*cos(a),2,.23,.24,.075);p.rotation.x=-a}
 disk(key,pol,cz+1.26,0,0,crownR*.87,.22).rotation.y=PI/2
 disk(key,dark,cz+1.39,0,0,crownR*.56,.06).rotation.y=PI/2
 disk(key,satin,cz+1.44,0,0,crownR*.45,.05).rotation.y=PI/2
 if(m.k==='double'){const aux=key.clone();aux.rotation.z=PI/6;key.rotation.z=-PI/6;shell.add(aux)}
 disk(key,satin,r-3.95,0,0,.43,8.35).rotation.y=PI/2
 if(['dive','gmt'].includes(m.k))for(let a of [-1,1])pill(shell,satin,r-.23,a*3.97,0,3.63,1.85,5,.6,-a*.22)
 const top=m.th/2-.58
 const outer=(m.k==='cushion'?circle(r-.4):outline(rad(m,.47,true)))
 const bh=top-3.49
 if(onyx||glacier){
  const points=arr=>arr.map(([x,y])=>new T.Vector2(x,y))
  // Perfiles de revolución continuos para el bisel de vestir y el chaflán de titanio.
  const section=onyx?[[fr,3.5],[r-.26,3.5],[r-.19,3.65],[r-.23,3.79],[r-.36,3.82],[r-.42,3.98],[r-.59,4.19],[r-.85,4.36],[fr+.26,top],[fr,top],[fr,3.5]]:
    [[fr,3.5],[r-.28,3.5],[r-.28,top-.48],[r-.75,top-.02],[fr,top-.02],[fr,3.5]]
  mesh(bez,new T.LatheGeometry(points(section),192).rotateX(PI/2),pol)
  if(glacier){
   const brushed=surface(c=>{
    c.fillStyle='#979ba1';c.fillRect(-24,-24,48,48)
    for(let i=0;i<120;i++){
     c.lineWidth=.017;c.strokeStyle=i%3===0?'#ffffff48':'#252d3632'
     c.beginPath();c.arc(0,0,fr+i*.019,0,tau);c.stroke()
    }
   })
   const satinRing=circle(r-.75);satinRing.holes.push(circle(fr+.16))
   flat(bez,steel(0xffffff,.43,.88,{map:brushed}),satinRing,top)
  }
 }else ring(bez,pol,outer,outline(lim),bh,3.5+bh*.5,.13)
 if(['wire','coin'].includes(m.k))for(let i=0;i<112;i++){let t=i*tau/112;pill(bez,pol,(r-.67)*sin(t),(r-.67)*cos(t),top-.34,.28,.91,.92,.11,-t)}
 if(m.f==='B'&&m.k!=='sport'){
  const map=surface(c=>{
   c.fillStyle=({dive:'#141416',gmt:'#152944',double:'#0b3530',oct:'#201f22',cushion:'#0b3735'})[m.k];c.fillRect(-25,-25,50,50)
   const gmt=m.k==='gmt'
   if(gmt){c.fillStyle='#c4cbd2';c.fillRect(-25,0,50,25)}
   c.font='bold 1.25px Arial'
   let n=gmt?48:60
   for(let i=0;i<n;i++){c.save();c.rotate(i*tau/n);c.fillStyle=gmt&&i>12&&i<36?'#142434':'#ede9dc'
    if(i===0&&!gmt){c.beginPath();c.moveTo(-.65,-18.48);c.lineTo(0,-17);c.lineTo(.65,-18.48);c.fill()}
    else if(i%(gmt?4:10)===0)c.fillText(gmt?(i/2||24):i,0,-17.82)
    else c.fillRect(-.055,-18.4,.11,i%5===0?1:.45);c.restore()
   }
  },1024)
  let band=m.k==='oct'?outline(rad(m,1,true)):circle(r-1);band.holes.push(circle(fr+.22))
  flat(bez,steel(0xffffff,.34,.27,{map}),band,top+.02)
 }
 const face=outline(lim),holes=[]
 if(m.id==='9015'){
  const {x,width:w,height:h}=calendar9015
  face.holes.push(aperture(x,w,h))
  ring(front,mark,aperture(x,w+.42,h+.42),aperture(x,w,h),.17,2.98,.033)
  ring(front,pol,aperture(x,w+.18,h+.18),aperture(x,w+.05,h+.05),.034,3.07,.009)
 }
 if(m.id==='90S5')holes.push([1.575,-6.399,4.6])
 if(m.id==='82S5')holes.push([-3.461,-5.912,5])
 if(m.id==='8N24')holes.push([0,0,12.25])
 for(const [x,y,a] of holes){face.holes.push(circle(a,x,y));ring(front,mark,a+.22,a,.15,2.97,.03,x,y)}
 extr(front,dark,face,.34,2.74,.018)
 const dial=dialMap(m,fr,lim)
 const dialSurface=onyx?new T.MeshPhysicalMaterial({map:dial,roughness:.16,metalness:.09,clearcoat:.5,clearcoatRoughness:.14,envMapIntensity:.29}):steel(0xffffff,.54,.16,{map:dial})
 flat(front,dialSurface,face,2.92)
 if(m.id==='8N24'){
  pill(front,dark,0,7.15,3,10,5.02,.23,.12)
  let mt=surface(c=>{c.fillStyle='#161b1f';c.fillRect(-24,-24,48,48);horse(c,m.ink,7.5)})
  const pl=new T.PlaneGeometry(9.8,4.92),uv=pl.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,.5+(uv.getX(i)-.5)*9.8/48,.5+((uv.getY(i)-.5)*4.92+7.15)/48)
  mesh(front,pl,steel(0xffffff,.39,.12,{map:mt}),0,7.15,3.13)
 }
 for(let j=0;j<12;j++){
  if(j===3&&dated(m.id))continue
  if(m.ix==='Arábigos'||m.ix==='Piloto'&&j!==0||(m.ix==='Romanos'||m.ix==='Mixtos')&&j%3===0)continue
  const a=j*tau/12,rs=lim(a)-(onyx?2.76:glacier?2.55:2.35)
  if(onyx){
   const cut=group(front,'Cuña',sin(a)*rs,cos(a)*rs,3.07);cut.rotation.z=-a
   for(const u of (j===0?[-.39,.39]:[0])){
    const w=j===0?.254:.431
    const wedge=new T.Shape().moveTo(u-.086,-1.41).lineTo(u+.086,-1.41).lineTo(u+w,1.41).lineTo(u-w,1.41).closePath()
    extr(cut,mark,wedge,.232,0,.028)
    const facet=new T.Shape().moveTo(u,-1.41).lineTo(u-.086,-1.41).lineTo(u-w,1.41).lineTo(u,1.41).closePath()
    flat(cut,steel(0xc67e56,.23,.72),facet,.121)
   }
   batch(cut);continue
  }
  if(m.ix==='Puntos'&&j){disk(front,pol,sin(a)*rs,cos(a)*rs,3.06,.82,.22,32);disk(front,lume,sin(a)*rs,cos(a)*rs,3.19,.64,.04,32);continue}
  if((m.ix==='Piloto'||m.ix==='Puntos')&&j===0){let t=new T.Shape().setFromPoints([new T.Vector2(-1.05,rs+1),new T.Vector2(1.05,rs+1),new T.Vector2(0,rs-1.5)]);extr(front,lume,t,.2,3.07,.02);continue}
  const thick=m.ix==='Bloques'
  for(let u of (j===0?[-.42,.42]:[0])){
   const x=sin(a)*rs+cos(a)*u,y=cos(a)*rs-sin(a)*u,w=j===0?.54:glacier?.84:thick?1.2:.66
   if(glacier)pill(front,pol,x,y,3.075,w+.18,2.97,.29,.052,-a)
   pill(front,mark,x,y,3.09,w,2.82,.32,.076,-a)
   if(thick&&!glacier)pill(front,lume,x,y,3.26,w*.63,2.3,.042,.02,-a)
  }
 }
 const handLen=min(fr,m.sy/2-rr)
 const hand0=pointer(ptr,hands,handLen*.63,onyx?1.11:glacier?1.36:1.61,m.h,3.7,m.f==='D'||m.f==='B'?lume:null)
 const hand1=pointer(ptr,hands,handLen*.92,onyx?.82:glacier?1.04:1.15,m.h==='Flecha'?'Espada':m.h,4.035,m.f==='D'||m.f==='B'?lume:null)
 const hand2=group(ptr,'Segundero',0,0,4.29)
 const red=steel(0xb92919,.34,.34),short=m.id==='82S5'
 if(short)hand2.position.set(3.748,-4.621,3.39)
 const sl=short?2.75:handLen*.95
 const needle=glacier?steel(0x0c4980,.26,.53):hands
 pill(hand2,(m.i===8||m.i===1)?red:needle,0,sl*.39,0,short?.092:onyx?.095:.125,sl*1.22,.083)
 if(glacier)pill(hand2,steel(0x920e2a,.26,.32),0,sl-1,0,.163,2,.11,.026)
 pill(hand2,needle,0,-sl*.156,0,short?.22:onyx?.26:.37,sl*.135,.116)
 disk(hand2,needle,0,0,.05,short?.22:.52,.17,40)
 disk(ptr,hands,0,0,3.64,.8,1.15,56)
 const other=m.id==='9075'?pointer(ptr,red,handLen*.96,1.25,'Flecha',3.445,lume):null
 if(other)other.rotation.z=PI*.82
 if(short)disk(ptr,mark,0,0,4.26,.41,.14)
 const glassmat=new T.MeshPhysicalMaterial({color:0xd8eef5,roughness:.18,metalness:.22,clearcoat:.7,opacity:.047,transparent:true,depthWrite:false})
 const crystal=extr(glass,glassmat,outline(a=>lim(a)-.14),.44,max(4.98,top+.08),.127)
 const radius=onyx?15.78:glacier?17.2:min(r-1.6,m.sy/2-1.45)
 const backz=onyx||glacier?crystal.position.z+.22+(glacier?.135:.021)-m.th:-m.th/2+.56
 bs.rotation.y=PI
 let isView=['Visto','Semivisto'].includes(m.back),semi=m.back==='Semivisto'
 let opening=glacier?12.5:semi?8.65:isView?12.34:0,offset=0
 if(onyx||glacier)ring(bs,onyx?pol:satin,r-.34,radius+.17,.48,3.59,.135)
 if(['barrel','tech','cushion'].includes(m.k)){ring(bs,pol,outline(rad(m,1.6,true)),outline(rad(m,2.6,true)),.91,3.945,.16)}else ring(bs,pol,radius+.38,radius-1.25,.95,3.97,.18)
 ring(bs,dark,radius+.14,radius-.54,.19,3.53,.035)
 const shaped=['barrel','tech','cushion'].includes(m.k),rim=rad(m,2.07,true)
 const rear=glacier?notchedBack(radius-.2):shaped?outline(rim):circle(radius-.2)
 if(isView){rear.holes.push(circle(opening,offset,0));ring(bs,pol,opening+.38,opening,.27,-backz,.041,offset);disk(bs,glassmat,offset,0,-backz-.24,opening,.34)}
 extr(bs,satin,rear,-backz-3.48,(-backz+3.48)/2,.09)
 let backmap=surface(c=>{c.fillStyle='#c3c3c3';c.fillRect(-24,-24,48,48)
 for(let i=0;i<630;i++){c.strokeStyle=i%3===0?'#34302b1f':'#fffbeb28';c.lineWidth=.014;c.beginPath();c.arc(0,0,18*i/630,0,tau);c.stroke()}
 const rr=glacier?14.73:onyx?13.7:isView?radius-1.94:radius-3.05
 arc(c,'DEIMOS',rr,-.45,.45,'#242020',onyx||glacier?1.24:1.48)
 if(glacier)arc(c,m.ref+' · 9015 · TITANIUM',rr,PI+.88,PI-.88,'#252527',.91)
 else arc(c,m.ref,rr,PI+.26,PI-.26,'#37322c',1.04)
 if(!onyx&&!glacier){
  arc(c,m.box.includes('Titanio')?'TITANIUM':'316L',rr,PI*.5-.22,PI*.5+.22,'#37322c',.72)
  arc(c,m.l?'MIYOTA '+m.id:'AUTOMATIC',rr,-PI*.5-.29,-PI*.5+.29,'#37322c',.72)
 }
 if(m.back==='Ciego'){stamp(c,0,.18,onyx?9.53:(radius-4.6)*1.36,0,onyx?'#696969':'#494747')}
 
 },1536)
 flat(bs,steel(glacier?0xd8dcde:0xe9e8e8,onyx?.21:.34,.74,{map:backmap}),rear,-backz+.012)
 if(m.cierre==='rosca'&&!glacier)for(let i=0;i<6;i++){let a=(i+.5)*tau/6;pill(bs,dark,sin(a)*(radius-.74),cos(a)*(radius-.74),-backz+.03,1.51,.86,.05,.023,-a)}
 if(m.cierre==='tornillos')for(let i=0;i<4;i++){let a=(i+.5)*tau/4,rs=shaped?rim(a)-1.55:radius-1.69,x=sin(a)*rs,y=cos(a)*rs;disk(bs,dark,x,y,-backz+.01,.9,.03);disk(bs,pol,x,y,-backz+.03,.76,.05);pill(bs,dark,x,y,-backz+.06,.14,1.33,.02,.005,1.35*i)}
 if(onyx)pill(bs,dark,(radius-.21)*.5,-(radius-.21)*cos(PI/6),-backz+.007,2.1,.15,.028,.01,PI/6)
 else if(m.cierre==='presión')pill(bs,dark,0,-radius+.16,-backz+.007,2.75,.28,.028,.01)
 if(m.back==='Medallón'){
 const coinR=9.2
 const map=surface(c=>{c.fillStyle='#a87b41';c.fillRect(-24,-24,48,48);stamp(c,0,0,16.45,0,'#ffdb94')},2048)
 disk(bs,shine,0,0,-backz+.2,coinR,.45)
 flat(bs,steel(0xffffff,.42,.69,{map,bumpMap:map,bumpScale:.19}),circle(coinR-.19),-backz+.445)
 ring(bs,shine,coinR+.09,coinR-.25,.23,-backz+.42)
 }
 for(const g of [shell,bez,key,ctrl,front,bs])batch(g)
 let layers=[glass,bez,ptr,front,shell,key,ctrl,mv,bs,strap]
 let t=[29,21,14.1,7.4,0,0,-6.4,-16.8,-31,0]
 const first=strap.children.map(g=>Math.sign(new T.Box3().setFromObject(g).getCenter(new T.Vector3()).y))
 function update(time,e,mode){
 let secs=10*3600+9*60+(onyx||glacier?34:32)+time
 hand0.rotation.z=-secs*tau/43200;hand1.rotation.z=-secs*tau/3600;let steps=['9039','9015','9075','90S5'].includes(m.id)?8:6;hand2.rotation.z=-Math.floor(secs*steps)/steps*tau/60
 engine.update(time,e);glassmat.opacity=.05+.2*e
 layers.forEach((g,i)=>{g.visible=mode==='motor'?g===mv:mode==='entero'||mode==='pulso'||g!==strap||mode!=='despiece';g.position.z=t[i]*e})
 key.position.x=8*e*cos(key.rotation.z);key.position.y=8*e*sin(key.rotation.z)
 strap.children.forEach((g,i)=>g.position.y=first[i]*(mode==='pulso'?12:0))
 }
 function swapBand(id){
  const old=strap
  strap=makeBand(id); layers[9]=strap
  root.remove(old);root.add(strap)
  return old
 }
 return {root,update,layers,swapBand,engine}
}
