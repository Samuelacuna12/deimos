import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Todas las cotas se dan en mm. La coordenada local y crece hacia la punta.
const pi = Math.PI, V = T.Vector3
const smooth = a => (a=Math.min(1,Math.max(0,a)), a*a*(3-2*a))
const mat = (color,roughness=.5,metalness=0,extra={}) => new T.MeshStandardMaterial({color,roughness,metalness,...extra})
const textureCache = new Map()
function grain(style) {
  if (textureCache.has(style)) return textureCache.get(style)
  if (typeof document === 'undefined' && typeof OffscreenCanvas==='undefined') return null
  const n = 512
  const canvas=typeof document==='undefined'?new OffscreenCanvas(n,n):document.createElement('canvas')
  canvas.width=canvas.height=n
  const ctx=canvas.getContext('2d'), img=ctx.createImageData(n,n)
  let seed=17
  function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
  const cells=15, sites=Array.from({length:cells*cells},()=>[.12+.76*rnd(),.12+.76*rnd()])
  for(let y=0;y<n;y++) for(let x=0;x<n;x++){
    let h=160+48*(rnd()-.5)
    if(style==='textil'){
      const u=x/16,v=y/12.8,s=Math.sin(pi*u),t=Math.sin(pi*v)
      h=98+98*(s*t>0?Math.abs(s):Math.abs(t))+20*Math.cos((s*t>0?u:v)*pi*8)+27*rnd()
    }else if(style==='grano'){
      const u=x*cells/n+.036*Math.sin(8*pi*y/n),v=y*cells/n+.09*Math.cos(14*pi*x/n)
      let a=10,b=10
      for(let j=Math.floor(v)-1;j<=Math.floor(v)+1;j++) for(let i=Math.floor(u)-1;i<=Math.floor(u)+1;i++){
        const [sx,sy]=sites[((j+cells)%cells)*cells+(i+cells)%cells]
        const r=(u-i-sx)**2+(v-j-sy)**2
        if(r<a) {b=a;a=r} else if(r<b)b=r
      }
      h+=32-70*Math.exp(-12*(b-a))-20*a
    }else if(style==='liso'){
      h+=13*Math.sin((x+y)*pi/32)*Math.cos((2*y-x)*pi/16)
    }else if(style==='rayado') h=155+60*Math.sin(x*71.2)+29*rnd()
    const k=(x+n*y)*4
    img.data[k]=img.data[k+1]=img.data[k+2]=h
    img.data[k+3]=255
  }
  ctx.putImageData(img,0,0)
  const tex=new T.CanvasTexture(canvas)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.anisotropy=4
  const tile=style==='textil'?11:style==='grano'?16:10
  tex.repeat.set(1/tile,1/tile)
  textureCache.set(style,tex)
  return tex
}
// Partir las tapas trianguladas antes de dar caída al cuero evita pliegues diagonales.
function sliceCaps(g) {
  const {position:p,normal:n,uv:v}=g.attributes, data=[]
  const pt=i=>[p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),v.getX(i),v.getY(i)]
  function half(poly,y,sign){
    const out=[]
    for(let i=0;i<poly.length;i++){
      const A=poly[i],B=poly[(i+1)%poly.length]
      if(sign*(A[1]-y)>=0)out.push(A)
      if((A[1]-y)*(B[1]-y)<0){
        const t=(y-A[1])/(B[1]-A[1])
        out.push(A.map((a,k)=>a+(B[k]-a)*t))
      }
    }
    return out
  }
  for(let i=0;i<p.count;i+=3){
    const tri=[pt(i),pt(i+1),pt(i+2)], yy=tri.map(a=>a[1])
    const first=Math.floor(Math.min(...yy)/3),last=Math.ceil(Math.max(...yy)/3)
    for(let j=first;j<Math.max(first+1,last);j++){
      const poly=half(half(tri,j*3,1),j*3+3,-1)
      for(let k=1;k+1<poly.length;k++)data.push(poly[0],poly[k],poly[k+1])
    }
  }
  const r=new T.BufferGeometry()
  for(const [name,off,size] of [['position',0,3],['normal',3,3],['uv',6,2]]){
    r.setAttribute(name,new T.Float32BufferAttribute(data.flatMap(a=>a.slice(off,off+size)),size))
  }
  return r
}

export function makeStrap(id,lugY=21.5,curveRadius=0) {
  const group=new T.Group()
  const isBracelet=['A','B','C','D'].includes(id), ti=id==='B'||id==='D'
  const black=id==='negro', leather=id==='liso'||id==='grano'||black, rubber=id==='caucho'
  const endWidth=leather||id==='A'||id==='C'?16:18
  const metal=mat(ti?0x989991:0xc8cbd0,id==='D'?.52:ti?.39:.30,.94,{bumpMap:grain('rayado'),bumpScale:.013})
  const shine=mat(ti?0xb9bcb8:0xe1e4e7,ti?.26:.17,.98)
  const dark=mat(ti?0x525451:0x73777e,.38,.87),slot=mat(0x212328,.42,.65)
  const colors={liso:0x682134,negro:0x151517,grano:0x633821,caucho:0x22272c,textil:0x154554}
  const front=isBracelet?null:mat(colors[id]||0x392420,rubber?.64:.51,0,{bumpMap:grain(black?'liso':id),bumpScale:rubber?.024:id==='textil'?.27:leather&&id==='grano'?.21:.085})
  const liner=leather?mat(black?0x171719:id==='liso'?0x490d16:0x37201a,.68,0,{bumpMap:grain('liso'),bumpScale:.07}):front
  const thread=mat(black?0x323234:id==='liso'?0x763141:id==='grano'?0x745649:0x40707a,.69)
  const piping=mat(black?0x08080a:id==='liso'?0x41121d:id==='grano'?0x3e2316:rubber?0x15191d:0x12323d,.5)
  for(const side of [1,-1]){
    const upper=side===1, parts=new Map()
    const length=isBracelet?(upper?94:97):(upper?84:108)
    const slope=y=>-16*1.38*Math.pow(Math.max(0,y-4)/(length-4),.38)/(length-4)
    const fall=y=>-16*Math.pow(Math.max(0,y-4)/(length-4),1.38)
    function add(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){
      if(g.index)g=g.toNonIndexed()
      if(rx)g.rotateX(rx)
      if(ry)g.rotateY(ry)
      if(rz)g.rotateZ(rz)
      g.translate(x,y,z)
      const {position:p,normal:n,uv}=g.attributes
      for(let j=0;j<p.count;j++){
        const X=p.getX(j),Y=p.getY(j),Z=p.getZ(j)
        uv.setXY(j,X+.12*Z,Y+.13*Z)
        p.setXYZ(j,side*X,side*(lugY+Y),Z+fall(Y))
        const a=n.getX(j), b=n.getY(j)-slope(Y)*n.getZ(j), c=n.getZ(j)
        const l=Math.hypot(a,b,c)||1
        n.setXYZ(j,side*a/l,side*b/l,c/l)
      }
      if(!parts.has(m))parts.set(m,[])
      parts.get(m).push(g)
    }
    const box=(x,y,z,w,h,t,r,m,s=1,rot=0)=>add(new RoundedBoxGeometry(w,h,t,s,r),m,x,y,z,0,0,rot)
    const rod=(x,y,z,r,l,m,axis='x',n=14)=>add(new T.CylinderGeometry(r,r,l,n),m,x,y,z,axis==='z'?pi/2:0,0,axis==='x'?pi/2:0)
    function line(pts,r,m,seg=10,sides=6){
      const c=new T.CatmullRomCurve3(pts.map(a=>new V(...a)))
      add(new T.TubeGeometry(c,seg,r,sides,false),m)
    }
    rod(0,0,0,.4,21.5,shine)
    rod(0,0,0,.75,19.93,metal)
    if(isBracelet){
      const classic=id==='A'||id==='C', pitch=id==='A'?4.9:id==='C'?4.55:id==='B'?6.05:6.65
      const count=id==='C'?17:id==='A'?16:id==='B'?13:12
      const segments={A:[.255,.16,.17,.16,.255],B:[.235,.53,.235],C:[.205,.114,.119,.124,.119,.114,.205],D:[.28,.44,.28]}[id]
      const start=3.1, stop=start+count*pitch
      const wAt=y=>19.9-(19.9-endWidth)*smooth(y/53)
      if(curveRadius>0){
        // La punta del terminal sigue el arco exterior entre las dos asas.
        const e=new T.Shape(), edge=9.71, rad=curveRadius+.27
        e.moveTo(-edge,2.79)
        for(let j=0;j<=44;j++){
          const x=(j/22-1)*edge
          e.lineTo(x,Math.sqrt(rad*rad-x*x)-lugY)
        }
        e.lineTo(edge,2.79).closePath()
        const end=new T.ExtrudeGeometry(e,{depth:3.03,bevelSize:.18,bevelThickness:.21,bevelSegments:3})
        add(end,metal,0,0,-1.515)
      }else box(0,.93,0,19.86,4.10,3.46,.55,metal,2)
      box(0,1.18,-1.69,7.4,1.66,.31,.13,dark)
      for(const s of [-1,1])box(s*2.5,1.17,-1.92,1.73,1.15,.56,.19,shine)
      for(let i=0;i<count;i++){
        const cy=start+(i+.5)*pitch
        const w=wAt(cy)
        let edge=-w/2
        for(let k=0;k<segments.length;k++){
          const dw=segments[k]*w,x=edge+dw/2
          edge+=dw
          const inner=k>0&&k<segments.length-1, offset=(k%2===1)
          const high=(id==='A'&&inner)||(id==='C'&&offset)
          const thick=inner?(classic?3.48:3.36):3.1
          const shift=offset?pitch*.45:0
          const shift0=i===0?0:shift,shift1=i===count-1?0:shift
          const y=cy+(shift0+shift1)*.5
          const h=pitch+shift1-shift0-.14
          const radius=id==='C'&&inner?.88:classic?.52:id==='D'?.46:.61
          const alloy=high?shine:metal
          const g=new RoundedBoxGeometry(dw-.08,h,thick,2,radius)
          const p=g.attributes.position
          for(let j=0;j<p.count;j++){
            const aa=p.getX(j),bb=p.getY(j),cc=p.getZ(j)
            p.setX(j,(x+aa)*wAt(y+bb)/w-x)
            p.setZ(j,cc-.19*((x+aa)/(w/2))**2)
          }
          add(g,alloy,x,y,0)
          if(id==='B'&&inner){
            for(const s of [-1,1])box(s*(dw/2-.53),y,1.68,.23,h-1.04,.08,.034,shine)
          }
        }
        rod(0,cy+pitch/2,-.26,.93,w-.66,dark)
        if(i>=count-5){
          for(const s of [-1,1]){
            rod(s*(w*.5-.043),cy,-.13,.63,.096,shine)
            add(new T.BoxGeometry(.109,.87,.135),slot,s*(w*.5-.039),cy,-.13,.63)
          }
        }
      }
      const len=length-stop
      if(classic){
        box(0,stop+len/2,0,endWidth-.07,len-.14,3.15,.63,metal,2)
        box(0,stop+len/2,1.51,4.84,len-.73,.35,.16,shine,2)
        for(const s of [-1,1]){
          box(s*(endWidth/2),stop+len*.62,-.21,1.33,4.7,1.63,.41,shine,2)
          box(s*4.4,stop+len*.53,-1.72,2.2,len-.78,1.24,.37,metal)
        }
        rod(0,length-.83,-2.18,.72,10.45,shine)
        box(0,length-6.96,-2.77,5.17,11.9,1.13,.44,metal)
      }else if(upper){
        box(0,stop+len/2,.12,endWidth+.79,len-.07,3.75,.72,metal,2)
        box(0,stop+len/2,1.92,13.65,len-1.47,.37,.17,metal,2)
        for(const s of [-1,1]){
          box(s*9.44,length-4.7,-.06,1.43,4.68,2.08,.48,shine,2)
          box(s*7.98,stop+len/2,-1.92,1.87,len-1.11,1.36,.41,dark)
        }
        for(let i=0;i<4;i++)box(0,stop+3+i*1.3,-1.81,10.5,.64,.46,.22,shine)
      }else{
        box(0,stop+2.4,0,endWidth,4.71,3.28,.54,metal,2)
        rod(0,stop+4.55,-.7,1.08,15.46,shine)
        for(const s of [-1,1])box(s*5.45,stop+len/2,-1.08,2.38,len-.6,1.32,.49,metal,2)
        box(0,length-1.65,-1,13.32,3.25,1.58,.54,shine,2)
        box(0,stop+len/2,-2.05,7.56,len-1.11,1.07,.39,metal)
      }
    }else{
      const end=upper?71.9:107.65, b=endWidth/2
      const w=y=>9.71-(9.71-b+.21)*smooth((y-3)/52)
      const tipY=end-10
      const top=leather?1.28:rubber?1.4:1.02, bottom=leather?-1.22:-top
      function band(){
        const shape = new T.Shape()
        shape.moveTo(-w(0)+.6,-.78)
        shape.quadraticCurveTo(-w(0),-.78,-w(0),.09)
        for(let y=2;y<(upper?end-1:tipY);y+=2)shape.lineTo(-w(y),y)
        if(upper){
          shape.lineTo(-w(end),end-.85)
          shape.quadraticCurveTo(-w(end),end,-w(end)+.9,end)
          shape.lineTo(-1.42,end)
          shape.lineTo(-1.42,end-2.72)
          shape.quadraticCurveTo(0,end-4.01,1.42,end-2.72)
          shape.lineTo(1.42,end)
          shape.lineTo(w(end)-.9,end)
          shape.quadraticCurveTo(w(end),end,w(end),end-.85)
        }else{
          shape.lineTo(-w(end),tipY)
          shape.bezierCurveTo(-w(end),end-6.18,-2.24,end,0,end)
          shape.bezierCurveTo(2.24,end,w(end),end-6.18,w(end),tipY)
          for(let i=0;i<8;i++){
            const hole=new T.Path()
            hole.absellipse(0,43+7*i,rubber?1.32:1.04,1.28,0,pi*2,false)
            shape.holes.push(hole)
          }
        }
        for(let y=upper?70:96;y>=0;y-=2)shape.lineTo(w(y),y)
        shape.quadraticCurveTo(w(0),-.78,w(0)-.6,-.78)
        shape.closePath()
        return shape
      }
      function layer(lo,hi,bev,m){
        const g=new T.ExtrudeGeometry(band(),{depth:hi-lo-2*bev,curveSegments:10,bevelSegments:2,bevelThickness:bev,bevelSize:bev,bevelEnabled:true})
        add(sliceCaps(g),m,0,0,lo+bev)
      }
      if(leather){layer(-.66,top,.22,front);layer(bottom,-.49,.155,liner)}
      else layer(bottom,top,.19,front)
      rod(0,0,0,1.51,19.81,front,'x',24)
      box(5.15,.37,-1.45,5.5,1.25,.19,.08,piping)
      rod(6.66,.31,-1.65,.46,.68,shine,'z')
      box(6.65,.31,-2.05,1.67,1.21,.43,.2,shine,2)
      for(const s of [-1,1]){
        const rail=Array.from({length:19},(_,k)=>{
          const y=2+k*((upper?68:tipY-2)/18)
          return [s*(w(y)-(rubber?1.22:.48)),y,top-.015]
        })
        if(!upper)rail.push([s*(b-1.45),end-6.8,top-.015],[s*3.2,end-2.89,top-.015],[0,end-.71,top-.015])
        line(rail,rubber?.24:.082,piping,41)
        if(!rubber){
          const stitch=Array.from({length:21},(_,k)=>{
            const y=3.5+k*((upper?63:tipY-3.5)/20)
            return [s*(w(y)-1.24),y,top]
          })
          if(!upper)stitch.push([s*(b-2.53),end-6.9,top],[s*2.71,end-4.17,top],[0,end-1.82,top])
          const c=new T.CatmullRomCurve3(stitch.map(q=>new V(...q)))
          const count=Math.round(c.getLength()/2.75)
          for(let i=0;i<count;i++){
            const a=c.getPointAt((i+.04)/count),e=c.getPointAt((i+.9)/count),mid=c.getPointAt((i+.47)/count)
            a.z-=.065;e.z-=.06;mid.z+=.052
            a.x-=.08;e.x+=.08
            add(new T.TubeGeometry(new T.CatmullRomCurve3([a,mid,e]),4,.117,6,false),thread)
            box(mid.x,mid.y,bottom, .18,2.17,.17,.075,thread,1,-.071)
          }
        }
        if(rubber){
          for(let k=0;k<13;k++)box(s*4.36,7+k*3.76,bottom,3.87,1.64,.27,.13,piping,1,s*.14)
        }
      }
      if(upper){
        for(const y of [48,61]){
          const ht=leather?4.62:5.48
          for(const s of [-1,1]){
            box(0,y,s*(top+.54),endWidth+1.95,ht,1.08,.38,front,2)
            box(s*(b+.43),y,0,1.13,ht,2*top+1.83,.42,front,2)
            box(0,y+s*(ht/2-.58),top+1.08,endWidth+.48,.16,.065,.029,piping)
          }
        }
        rod(0,end-.7,0,.81,endWidth+2.27,shine)
        for(const s of [-1,1]){
          box(s*(b+1.02),end+4.99,0,2.19,13.65,2.06,.75,metal,3,-s*.041)
          rod(s*(b+2.22),end-.7,0,.64,.27,shine)
        }
        box(0,end+11.03,.12,endWidth+3.52,3.18,2.42,.82,metal,3)
        box(0,end+11.96,1.27,endWidth+1.3,.51,.19,.079,shine,2)
        rod(0,end-.69,0,1.19,1.95,shine)
        line([[0,end-.69,.58],[0,end+3,.83],[0,end+7,.87],[0,end+10.4,1.91],[0,end+11.42,1.78]],.68,shine,18,12)
      }
    }
    const half=new T.Group()
    for(const [m,gs] of parts){
      const geometry=mergeGeometries(gs,false)
      geometry.computeBoundingSphere()
      const mesh=new T.Mesh(geometry,m)
      mesh.castShadow=mesh.receiveShadow=true
      half.add(mesh)
    }
    group.add(half)
  }
  return group
}
