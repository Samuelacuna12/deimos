import * as T from 'three'
import {corona} from './corona.js'

// Cajas de luz de bordes suaves, con banderas oscuras intercaladas para marcar los cantos.
export function estudio(renderer,scene) {
  const W=768,H=384,raw=new Float32Array(W*H*4)
  const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
  const panels=[
    [.060,.033,.011,3.8],[.175,.048,.012,1.7],[.219,.005,.002,6],
    [.281,.032,.011,2.5],[.346,.005,.003,4.1],[.415,.062,.018,.7],
    [.513,.023,.011,5],[.595,.017,.009,4.2],[.654,.029,.007,1.42],
    [.709,.008,.003,3.1],[.776,.026,.024,.82],[.822,.004,.003,3.6],
    [.877,.045,.015,3.9],[.949,.018,.006,1.9]]
  for(let x=0;x<W;x++){
    const u=(x+.5)/W
    let panel=0
    for(const [a,r,b,k] of panels)panel+=k*smooth((r-Math.abs(u-a))/b)
    for(let y=0;y<H;y++){
      const v=(y+.5)/H,i=(y*W+x)*4,horizon=1-Math.abs(v-.5)*1.9
      const c=.004+.022*horizon+.036*smooth((.43-v)*4)
       + panel**1.32*smooth((v-.21)*6)*smooth((.79-v)*7)*(.04+.96*smooth(Math.abs(v-.565)*16))
       + 3.4*smooth((v-.82)*13)+.13*smooth((.14-v)*7)
       + 4.6*smooth((.021-Math.abs(v-.306))*93)
      raw[i]=c*(1.046-.074*v)
      raw[i+1]=c
      raw[i+2]=c*(.924+.146*v)
      raw[i+3]=1
    }
  }
  const data=new T.DataTexture(raw,W,H,T.RGBAFormat,T.FloatType)
  data.mapping=T.EquirectangularReflectionMapping
  data.needsUpdate=true
  const pm=new T.PMREMGenerator(renderer)
  const env=pm.fromEquirectangular(data)
  pm.dispose();data.dispose()
  scene.environment=env.texture;scene.environmentIntensity=.59
  for(const [x,y,z,k,color] of [[-.88,.89,.97,1.26,0xfff1df],[.58,.64,-1,1.65,0xf7fbff],[.7,-.46,1,.19,0xe5f0ff],[-.68,-.7,-.95,.39,0xffebdb]]){
    const lamp=new T.DirectionalLight(color,k)
    lamp.position.set(x,y,z);scene.add(lamp)
  }
  scene.add(new T.HemisphereLight(0xfff5ec,0xbfbdb9,.06))
  return env
}

// Acabado satinado de la tapa. El grabado comparte proyección con el material del reloj.
export function acabado(watch) {
  corona(watch.layers[5])
  const caseMetals=new Set()
  for(const i of [1,4,6,8])watch.layers[i].traverse(o=>{
    const m=o.material
    if(!m||m.map||caseMetals.has(m))return
    caseMetals.add(m)
    if(m.color.getHex()===0xc4c6c7){m.color.setHex(0x777b82);m.metalness=.968;m.roughness=.238}
    if(m.color.getHex()===0xe8e8e9){m.color.setHex(0xb9bcc2);m.metalness=.983;m.roughness=.128}
  })
  for(const layer of [4,8])watch.layers[layer].traverse(o=>{
    if(!o.isMesh||o.material.map)return
    const {position:v,normal:n}=o.geometry.attributes
    for(let i=0;i<v.count;i++){
      const x=v.getX(i),y=v.getY(i),r=Math.hypot(x,y),z=n.getZ(i)
      if((Math.abs(v.getZ(i))>3||layer===8||r>18.72&&r<19.25)&&Math.abs(z)<.998&&x*n.getX(i)+y*n.getY(i)>1){
        const k=Math.sqrt(1-z*z)/r
        n.setXYZ(i,x*k,y*k,z)
      }
    }
  })
  const lid=watch.layers[8].children.find(o=>o.material?.map)
  if(lid){
    const source=lid.material.map
    const c=document.createElement('canvas')
    c.width=c.height=2048
    const pen=c.getContext('2d')
    pen.drawImage(source.image,0,0,c.width,c.height)
    pen.translate(1024,1024)
    for(let j=0;j<910;j++){
      pen.lineWidth=.44
      pen.strokeStyle=j%4===0?'#37271b16':'#fffcef38'
      pen.beginPath();pen.arc(0,0,j*.745,0,Math.PI*2);pen.stroke()
    }
    const surface=new T.CanvasTexture(c)
    surface.colorSpace=T.SRGBColorSpace;surface.anisotropy=8
    const prev=lid.geometry
    const convex=new T.RingGeometry(.0001,15.58,192,40)
    const {position,uv}=convex.attributes
    for(let i=0;i<position.count;i++){
      const x=position.getX(i),y=position.getY(i)
      uv.setXY(i,.5+x/48,.5+y/48)
      position.setZ(i,.53*(1-(x*x+y*y)/(15.58*15.58)))
    }
    convex.computeVertexNormals()
    lid.geometry=convex
    prev.dispose()
    lid.material.map=surface;lid.material.bumpMap=source;lid.material.bumpScale=.052
    lid.material.roughness=.32;lid.material.metalness=.82
  }
  watch.layers[3].traverse(o=>{
    if(o.material?.isMeshPhysicalMaterial&&o.material.map){o.material.clearcoat=.22;o.material.envMapIntensity=.19}
  })
  const tone=new Map([
    [0xcecaca,[0x43454a,.268,.94]],[0xf4f0e7,[0xaaaaab,.185,.95]],
    [0x73747a,[0x272930,.25,.89]],[0x363c43,[0x17171b,.365,.88]],
    [0x174787,[0x535359,.165,.95]],[0xe9b665,[0xd39a68,.277,.82]],
    [0xc00b50,[0xad0736,.15,.3]],[0x996331,[0x945a34,.29,.88]]
  ])
  const engineMetals=new Set()
  watch.layers[7].traverse(o=>{
    const m=o.material
    if(!m||engineMetals.has(m))return
    engineMetals.add(m)
    const spec=tone.get(m.color.getHex())
    if(spec){m.color.setHex(spec[0]);m.roughness=spec[1];m.metalness=spec[2]}
    if(m.map&&m.bumpMap)m.bumpScale=.033
  })
}

export function dispose(root){
  const refs=new Set()
  root.traverse(o=>{
    if(!o.isMesh)return
    refs.add(o.geometry)
    for(const mat of [].concat(o.material)){
      refs.add(mat)
      for(const t of Object.values(mat))if(t?.isTexture)refs.add(t)
    }
  })
  refs.forEach(r=>r.dispose())
}
