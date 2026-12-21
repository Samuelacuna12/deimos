import * as T from 'three'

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
      const c=.012+.12*horizon+.3*smooth((.43-v)*4)
       + panel*smooth((v-.21)*6)*smooth((.79-v)*7)
       + 2.2*smooth((v-.74)*7)+.5*smooth((.18-v)*7)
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
  scene.environment=env.texture;scene.environmentIntensity=.78
  for(const [x,y,z,k,color] of [[-.88,.89,.97,1.12,0xfff1df],[.58,.64,-1,1.25,0xf7fbff],[.7,-.46,1,.42,0xe5f0ff],[-.68,-.7,-.95,.75,0xffebdb]]){
    const lamp=new T.DirectionalLight(color,k)
    lamp.position.set(x,y,z);scene.add(lamp)
  }
  scene.add(new T.HemisphereLight(0xfff5ec,0xbfbdb9,.19))
  return env
}

// Acabado satinado de la tapa. El grabado comparte proyección con el material del reloj.
export function acabado(watch) {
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
  watch.layers[7].traverse(o=>{
    if(o.material?.map&&o.material.bumpMap)o.material.bumpScale=.032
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
