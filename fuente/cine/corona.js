import * as T from 'three'
import paths from '../relojeria/paths.json'

// La cámara lateral se acerca a menos de cinco milímetros de campo.
// Al tornear el canto se mantienen continuos el bisel, las estrías y el acabado del centro.
export function corona(g) {
  for (const part of [...g.children]) {
    part.geometry?.dispose()
    g.remove(part)
  }
  const metal=(color,roughness=.19)=>new T.MeshStandardMaterial({color,metalness:.97,roughness})
  const polish=metal(0xbfc2c7,.121),satin=metal(0x97999b,.245),shadow=metal(0x101015,.38)
  const attach=(geo,m)=>g.add(new T.Mesh(geo,m))
  const profile=(m,curve,n=128)=>{
    const p=curve.map(([x,r])=>new T.Vector2(r,x))
    const geo=new T.LatheGeometry(p,n).rotateZ(-Math.PI/2)
    attach(geo,m)
  }
  profile(satin,[[10.87,0],[10.87,.41],[18.79,.41],[18.89,1.32],[18.98,1.4],[19.65,1.4],[19.68,.41],[19.68,0]],64)
  profile(shadow,[[19.08,1.4],[19.12,1.45],[19.22,1.45],[19.26,1.4]])
  profile(polish,[[19.36,1.38],[19.36,1.93],[19.39,2.04],[19.45,2.11],[19.6,2.17],[21.96,2.17],[22.02,2.13],[22.065,2.065],[22.11,2.05],[22.14,2.02],[22.155,1.916],[22.113,1.868],[22.073,1.858]])
  profile(shadow,[[22.08,1.88],[22.079,1.76]])
  // Cada diente tiene sus propios hombros redondeados. El fondo de las ranuras no es una textura.
  const strips=40, cross=12, count=strips*cross
  const rail=[[19.55,2.155,0],[19.566,2.203,.04],[19.605,2.251,.34],[19.685,2.274,.83],[19.758,2.282,1],[21.707,2.282,1],[21.786,2.274,.89],[21.885,2.251,.38],[21.938,2.209,.08],[21.953,2.155,0]]
  const teeth=[0,.002,.016,.068,.119,.135,.137,.135,.119,.068,.016,.002]
  const angle=[0,.142,.192,.254,.315,.397,.5,.603,.685,.746,.808,.858]
  const v=[],ix=[]
  rail.forEach(([x,r,h],k)=>{
    for(let j=0;j<count;j++){
      const a=2*Math.PI*(Math.floor(j/cross)+angle[j%cross])/strips
      const d=r+h*teeth[j%cross]
      v.push(x,d*Math.cos(a),d*Math.sin(a))
      if(k>0){
        const i=(k-1)*count+j,next=(k-1)*count+(j+1)%count
        ix.push(i,next,i+count,next,next+count,i+count)
      }
    }
  })
  const milled=new T.BufferGeometry()
  milled.setAttribute('position',new T.Float32BufferAttribute(v,3));milled.setIndex(ix);milled.computeVertexNormals()
  attach(milled,polish)
  profile(polish,[[22.069,1.68],[22.095,1.788],[22.12,1.825],[22.148,1.817],[22.17,1.788],[22.182,1.705],[22.13,1.69]])
  const face=document.createElement('canvas')
  const size=1024
  face.width=face.height=size
  const c=face.getContext('2d')
  c.fillStyle='#303034';c.fillRect(0,0,size,size)
  c.translate(512,512)
  for(let j=0;j<728;j++){
    c.beginPath();c.arc(0,0,j*.71,0,Math.PI*2)
    c.strokeStyle=j%5===0?'#080c1240':'#f8fafc0c';c.lineWidth=.52;c.stroke()
  }
  // Dos primeros contornos de la firma de la esfera, correspondientes a la D.
  c.scale(3.76,3.76);c.translate(430,0)
  const glyph=new Path2D(paths[1].split('M').slice(0,3).join('M'))
  c.fillStyle='#e8e6e3';c.fill(glyph,'evenodd')
  c.lineWidth=.32;c.strokeStyle='#fffcf8';c.stroke(glyph)
  const texture=new T.CanvasTexture(face)
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8
  const medallion=metal(0xacabad,.311)
  medallion.emissive.setHex(0x777779);medallion.emissiveMap=texture
  medallion.metalness=.89;medallion.envMapIntensity=1.17
  medallion.map=texture;medallion.bumpMap=texture;medallion.bumpScale=.025
  const stamp=new T.RingGeometry(.001,1.736,160,16)
  const pos=stamp.attributes.position
  for(let i=0;i<pos.count;i++)pos.setZ(i,22.165+.107*(1-(pos.getX(i)**2+pos.getY(i)**2)/3.014))
  stamp.computeVertexNormals()
  stamp.rotateZ(Math.PI/2).rotateY(Math.PI/2)
  attach(stamp,medallion)
}
