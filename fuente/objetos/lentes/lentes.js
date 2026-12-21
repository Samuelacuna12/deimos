// Dimensiones de taller en centímetros. El eje +Z apunta al observador.
const fichas = [
  // ancho, alto, puente, espesor del aro, fondo, altura de bisagra, altura del puente, acabado, filtro
  [5.6,4.72,1.6,.112,.15,.55,.32,'metal',0x293b32],
  [4.8,4.25,2.1,.34,.43,.51,.49,'pasta',0x493329],
  [5.3,3.32,1.8,.39,.47,.60,.65,'pasta',0x283748],
  [4.6,4.60,2.2,.1,.15,.12,.34,'metal',0x2b3a35],
  [5.3,3.63,1.7,.32,.40,.60,.33,'pasta',0x432e38],
  [5.0,4.15,2.0,.127,.18,.32,.47,'metal',0x34414a],
  [5.4,4.84,1.8,.40,.47,.53,.54,'pasta',0x52382a],
  [5.1,4.14,1.9,.12,.17,.62,.41,'ceja',0x303934],
  [5.6,4.03,1.7,.123,.19,.46,.36,'metal',0x293a49],
  [5.1,3.03,2.0,.28,.41,.19,.30,'pasta',0x343126]
]

export function lentes(THREE,m,color) {
  const T=THREE, V=(...a)=>new T.Vector3(...a)
  const indice=Number(m.sku.slice(-2))-1
  const i=fichas[indice]?indice:0
  const [ancho,alto,puente,aro,prof,apoyo,union,tipo,humo]=fichas[i]
  const mat=(color,metalness=.1,roughness=.28,opt={})=>new T.MeshStandardMaterial({color,metalness,roughness,...opt})
  const raiz=new T.Group(), tono=color||m.colores[0].hex
  raiz.name=m.nombre
  const pasta=tipo==='pasta', ceja=tipo==='ceja'
  const metal=mat((pasta||ceja)?([1,4,6].includes(i)?0xd2b080:0xc0bcb3):tono,.81,.24)
  const resina=mat(tono,.055,.18)
  const marco=pasta?resina:metal, brazo=ceja?resina:marco
  const oro=mat(0xcab28b,.75,.3), hendidura=mat(0x33241c,.45,.42)
  const cuero=mat([0,1,3,6,8].includes(i)?0x573222:0x2b2020,0,.70)
  const puntada=mat(0xb08a63,.04,.6)
  const silicona=mat(0xe6dccc,.08,.35,{transparent:true,opacity:.71,depthWrite:false})
  const cristal=mat(0xffffff,.14,.135,{transparent:true,opacity:.56,side:T.DoubleSide,depthWrite:false,vertexColors:true,envMapIntensity:.55})
  const anchoR=ancho/2, altoR=alto/2, cx=(ancho+puente)/2
  const doblar=(x,y)=>-.013*x*x-.008*y*y
  function grupo(nombre,dx=0,dy=0,dz=0){
    const g=new T.Group()
    g.name=nombre
    g.userData.explode=[dx,dy,dz]
    raiz.add(g)
    return g
  }
  function pieza(g,geo,material,x=0,y=0,z=0){
    const obj=new T.Mesh(geo,material)
    obj.position.set(x,y,z)
    obj.castShadow=!material.transparent
    obj.receiveShadow=true
    g.add(obj)
    return obj
  }
  function tubo(g,p,radio,material,n=26) {
    const curva=new T.CatmullRomCurve3(p.map(v=>V(...v)))
    return pieza(g,new T.TubeGeometry(curva,n,radio,10,false),material)
  }
  function ovalo(g,material,x,y,z,sx,sy,sz) {
    const v=pieza(g,new T.SphereGeometry(1,20,12),material,x,y,z)
    v.scale.set(sx,sy,sz)
    return v
  }
  // Panel de acetato o metal con dos cantos redondeados.
  function panel(g,shape,material,d,radio,z=0,curvo=true) {
    const geo=new T.ExtrudeGeometry(shape,{depth:d-2*radio,bevelThickness:radio,bevelSize:radio,bevelSegments:3,curveSegments:12})
    const {position:pos,normal}=geo.attributes
    const n=V()
    for(let k=0;k<pos.count;k++){
      const x=pos.getX(k),y=pos.getY(k)
      pos.setZ(k,pos.getZ(k)-d/2+radio+z+(curvo?doblar(x,y):0))
      if(curvo){
        n.fromBufferAttribute(normal,k)
        n.set(n.x+.026*x*n.z,n.y+.016*y*n.z,n.z).normalize()
        normal.setXYZ(k,n.x,n.y,n.z)
      }
    }
    return pieza(g,geo,material)
  }
  function chapa(g,x,y,a,b,d,material,z=0){
    const f=new T.Shape(),r=Math.min(.08,b/3,a/4)
    f.moveTo(x-a/2+r,y+b/2)
    f.lineTo(x+a/2-r,y+b/2)
    f.quadraticCurveTo(x+a/2,y+b/2,x+a/2,y+b/2-r)
    f.lineTo(x+a/2,y-b/2+r)
    f.quadraticCurveTo(x+a/2,y-b/2,x+a/2-r,y-b/2)
    f.lineTo(x-a/2+r,y-b/2)
    f.quadraticCurveTo(x-a/2,y-b/2,x-a/2,y-b/2+r)
    f.lineTo(x-a/2,y+b/2-r)
    f.quadraticCurveTo(x-a/2,y+b/2,x-a/2+r,y+b/2)
    return panel(g,f,material,d,Math.min(.026,d/5),z)
  }
  // Perfiles del cristal derecho. El lado próximo a la nariz tiene x negativo.
  function silueta(){
    const s=new T.Path()
    s.moveTo(-1,0)
    if(i===0){
      s.bezierCurveTo(-1,.82,-.76,.98,-.02,.99)
      s.bezierCurveTo(.76,1.01,1,.84,1,.13)
      s.bezierCurveTo(1,-.62,.75,-1,.35,-1)
      s.bezierCurveTo(-.23,-1,-.93,-.35,-1,0)
    }else if(i===4){
      s.bezierCurveTo(-1,.65,-.43,.75,.28,.88)
      s.bezierCurveTo(.72,.96,.95,1.11,.995,.92)
      s.bezierCurveTo(1,.46,.85,-.55,.36,-.9)
      s.bezierCurveTo(-.15,-1.23,-.94,-.68,-1,0)
    }else if(i===5){
      const p=[[-1,.49],[-.61,1],[.58,1],[1,.47],[1,-.4],[.51,-1],[-.56,-1],[-1,-.46]]
      p.forEach(([x,y],j)=>{
        const a=p[(j+7)%8],b=p[(j+1)%8]
        s.lineTo(x+(a[0]-x)*.115,y+(a[1]-y)*.115)
        s.quadraticCurveTo(x,y,x+(b[0]-x)*.115,y+(b[1]-y)*.115)
      })
      s.lineTo(-1,0)
    }else{
      const n=[0,2.3,5.4,2,0,0,3.6,2.6,4.1,2][i]
      const signed=v=>Math.sign(v)*Math.pow(Math.abs(v),2/n)
      for(let j=1;j<=96;j++){
        const a=Math.PI-2*Math.PI*j/96
        let x=signed(Math.cos(a)),y=signed(Math.sin(a))
        if([1,2,6,7].includes(i)){
          x*=1+(y<0?.12:.04)*y
          if(i===1||i===7)y=y>0?1-(1-y)**1.4:y
        }
        if(i===9)y+=.086*x
        s.lineTo(x,y)
      }
    }
    const p=s.getSpacedPoints(108).slice(0,-1)
    const X=p.map(q=>q.x),Y=p.map(q=>q.y)
    return p.map(({x,y})=>new T.Vector2(puente/2+ancho*(x-Math.min(...X))/(Math.max(...X)-Math.min(...X)),alto*((y-Math.min(...Y))/(Math.max(...Y)-Math.min(...Y))-.5)))
  }
  const borde=silueta()
  function contorno(extra) {
    return borde.map(v=>{
      const x=(v.x-cx)/anchoR,y=v.y/altoR
      const d=typeof extra==='function'?extra(x,y):extra
      return new T.Vector2(v.x+d*x,v.y+d*y)
    })
  }
  function lateral(y,exterior){
    return borde.filter(v=>exterior?v.x>cx:v.x<cx).reduce((v,t)=>Math.abs(t.y-y)<Math.abs(v.y-y)?t:v).x
  }
  // Dos superficies curvas con canto sellado y gradación de humo.
  function vidrio() {
    const pos=[],rgb=[],ix=[],n=borde.length
    const tint=new T.Color(humo)
    const aros=10
    const paso=1+aros*n
    for(const lado of [1,-1]){
      const off=pos.length/3
      function punto(x,y,k){
        const z=doblar(x,y)+.115*(1-k*k)+lado*.052
        pos.push(x,y,z)
        const c=tint.clone().multiplyScalar(1.12-.76*y/altoR)
        rgb.push(c.r,c.g,c.b)
      }
      punto(cx,0,0)
      for(let t=1;t<=aros;t++){
        const k=t/aros
        borde.forEach(p=>punto(cx+(p.x-cx)*k,p.y*k,k))
        for(let j=0;j<n;j++){
          const a=off+1+n*(t-1)+j,b=off+1+n*(t-1)+(j+1)%n
          if(t===1) ix.push(...(lado===1?[off,b,a]:[off,a,b]))
          else ix.push(...(lado===1?[a-n,b,a,a-n,b-n,b]:[a-n,a,b,a-n,b,b-n]))
        }
      }
    }
    for(let j=0;j<n;j++){
      const a=paso-n+j,b=paso-n+(j+1)%n
      ix.push(a,b,b+paso,a,b+paso,a+paso)
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    geo.setIndex(ix)
    geo.computeVertexNormals()
    return geo
  }
  const cristalGeo=vidrio()
  const aumento=(x,y)=>aro*(1+([2,4].includes(i)?.39*Math.max(y,0):0)+(i===4?.27*Math.max(0,x):0))
  const forma=new T.Shape(contorno(aumento))
  forma.holes.push(new T.Path(contorno(-.032).reverse()))
  const yP=altoR*union, xP=lateral(yP,false)+.045
  const centro=grupo('Puente',0,1.6,.35)
  if(pasta){
    const s=new T.Shape(),b=i===2?.17:.38
    s.moveTo(-xP,yP+.16)
    s.bezierCurveTo(-xP*.5,yP+.16+b,xP*.5,yP+.16+b,xP,yP+.16)
    s.lineTo(xP-.09,yP-.5)
    s.bezierCurveTo(xP*.5,yP-.26+b,-xP*.5,yP-.26+b,-xP+.09,yP-.5)
    s.closePath()
    panel(centro,s,resina,prof-.025,.045)
  }else{
    const p=i===5?.13:.31
    tubo(centro,[[-xP,yP,0],[-xP*.45,yP+p,0],[0,yP+p*1.12,0],[xP*.45,yP+p,0],[xP,yP,0]],.082,metal)
    if(i===0||i===8){
      const y=altoR*.885,x=lateral(y,false)+.08
      chapa(centro,0,y,x*2,.105,.135,metal)
    }
  }
  for(const signo of [1,-1]){
    const lado=signo===1?'derecho':'izquierdo'
    const base=grupo('Aro '+lado,signo*.74,0,0)
    const lente=grupo('Cristal '+lado,signo*.8,-.1,2.45)
    const herrajes=grupo('Bisagra '+lado,signo*2,.25,-.5)
    const varilla=grupo('Varilla y terminal '+lado,signo*1.55,signo*.58,-3.25)
    for(const g of [base,lente,herrajes,varilla]) g.scale.x=signo
    panel(base,forma,marco,prof,pasta?.046:.018)
    pieza(lente,cristalGeo,cristal).renderOrder=2
    if(ceja){
      const superior=borde.filter(p=>p.y>altoR*.24)
      const interior=superior.map(p=>new T.Vector2(p.x,p.y-.034))
      const exterior=superior.map(p=>new T.Vector2(p.x+(.055+.32*(p.y/altoR))*(p.x-cx)/anchoR,p.y+.405*p.y/altoR))
      panel(base,new T.Shape([...exterior,...interior.reverse()]),resina,.36,.042,.028)
    }
    const y=altoR*apoyo,x=lateral(y,true),H=cx+anchoR+aro+.27
    const a=pasta||ceja?.45:.22
    const z=doblar(H,y),grosor=pasta?prof+.014:(ceja?.38:.19)
    chapa(base,(H+x)/2+.045,y,H-x+.09,a,grosor,brazo)
    for(const p of (pasta||ceja?[H-.015,H-.24]:[H-.04])){
      ovalo(base,metal,p,y,doblar(p,y)+grosor/2+.007,.058,.058,.027)
    }
    for(const y0 of [-.155,0,.155]){
      pieza(herrajes,new T.CylinderGeometry(.127,.127,.144,20),metal,H,y+y0,z-.25)
    }
    for(const dy of [-1,1]){
      pieza(herrajes,new T.CylinderGeometry(.094,.094,.028,20),oro,H,y+dy*.244,z-.25)
      pieza(herrajes,new T.BoxGeometry(.135,.006,.022),hendidura,H,y+dy*.259,z-.25).rotation.y=.47
    }
    if(!pasta){
      const nariz=grupo('Plaqueta '+lado,signo*.35,-1.45,-1.1)
      nariz.scale.x=signo
      const u=lateral(.04,false)-.045
      tubo(nariz,[[u,.05,-.03],[u-.22,.03,-.39],[u-.2,-.24,-.53],[u-.08,-.33,-.51]],.042,metal,15)
      const goma=ovalo(nariz,silicona,u-.07,-.46,-.58,.125,.536,.26)
      goma.rotation.z=.36
      ovalo(nariz,oro,u-.095,-.35,-.5,.095,.118,.13)
    }
    const plegada=z-(signo===1?.92:1.56)
    const t=pasta||ceja?.145:.081
    const final=-H+(i===9?1.38:.92)
    const trazo=[
      [H,y,z-.26],[H-.1,y,z-.52],[H-.62,y-.02,plegada+.13],
      [H-1.2,y-.05,plegada],[1.8,y-.16,plegada-.07],
      [final+3.42,y-.22,plegada-.05]
    ]
    tubo(varilla,trazo,t,brazo,42)
    const punta=[trazo.at(-1),[final+2.72,y-.28,plegada],[final+1.76,y-.6,plegada+.06],[final+.68,y-1.2,plegada+.1],[final,y-1.43,plegada+.13]]
    if(i===9) for(let j=1;j<punta.length;j++) punta[j][1]+=.55*j/(punta.length-1)
    const radio=t+.065
    tubo(varilla,punta,radio,cuero,26)
    ovalo(varilla,cuero,...punta.at(-1),radio,radio,radio)
    const virola=pieza(varilla,new T.CylinderGeometry(radio+.01,radio+.01,.18,20),metal,...punta[0])
    virola.rotation.z=1.57
    const guia=new T.CatmullRomCurve3(punta.map(p=>V(...p)))
    for(let j=1;j<13;j++){
      const pt=guia.getPointAt(j/14),u=guia.getTangentAt(j/14)
      const hilo=pieza(varilla,new T.CylinderGeometry(.012,.012,.143,5),puntada,pt.x,pt.y,pt.z-radio)
      hilo.quaternion.setFromUnitVectors(V(0,1,0),u)
    }
  }
  return raiz
}
