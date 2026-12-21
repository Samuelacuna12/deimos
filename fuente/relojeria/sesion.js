import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {makeWatch} from './watch'
import {makeStrap} from './strap'
const {sin,cos,PI,max,min,hypot,abs,sqrt}=Math,TAU=PI*2
const canvas=w=>{let c=document.createElement('canvas');c.width=c.height=w;return c}
const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}),sc=new T.Scene(),cam=new T.OrthographicCamera(-40,40,40,-40,.1,1000)
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.86;r.outputColorSpace=T.SRGBColorSpace
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r)
for(let [x,y,z,a,w,h,c,tilt] of [[-2.4,0,2.2,-.63,1.25,7.5,12,.18],[1.86,.45,2.3,.32,2.1,7,.00001,0],[2.97,.6,1.9,.81,.47,7,13,0],[-.29,.1,2.8,-.13,.62,7,.005,0],[.98,.1,2.8,.24,.31,7,7,.3],[-1.4,.12,-2.6,-.73,1.5,7,6,0],[2.1,0,-.8,-1.54,.88,6,0,-.1],[2.2,1.2,.41,-1.42,6,.6,9,.19],[2.5,.3,.16,-1.52,6,.56,.004,.1],[2.36,-1.8,.39,-1.55,6,1.2,.009,-.14]]){
 let flag=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color().setScalar(c),side:T.DoubleSide}))
 flag.position.set(x,y,z);flag.rotation.y=a;flag.rotation.z=tilt;env.add(flag)
}
sc.environment=pm.fromScene(env,.008).texture;sc.environmentIntensity=.5;env.dispose();pm.dispose()
for(let [x,y,z,i,c] of [[-2,4.1,2.8,1.44,0xfff4e9],[.8,.2,1,.73,0xf4f9fe],[.31,2,-.7,1.6,0xfff3eb],[-1,-.61,1,.42,0xf3e8df],[1,-1,-1.5,.92,0xf1f8ff]]){
 let light=new T.DirectionalLight(c,i);light.position.set(x,y,z);sc.add(light)
}
const mesh=(p,g,m)=>{let o=new T.Mesh(g,m);p.add(o);return o}
const steel=(shade=0xd5d4d2,rough=.2,metal=.94,o={})=>new T.MeshStandardMaterial({color:shade,roughness:rough,metalness:metal,...o})
const ring=(p,r,h,t,mat)=>{let o=mesh(p,new T.TorusGeometry(r,t,12,224),mat);o.position.z=h;return o}
const radii=[388,396,389,410,382,379,378,357,384,382,394,386,384,377,377]
function barrelExtent(x,y){x=abs(x);y=abs(y);return min(2/(x+sqrt(x*x+1.423*y*y)),2/(y+sqrt(y*y+.372*x*x)))}
// Proyección de la esfera fotográfica calibrada sobre la curvatura del cristal.
function mountDial(root,model,im,center){
 const {i,mm,k,th,sy}=model,R=mm*.5,t=th*.5-.5,barrel=k==='barrel',pix=radii[i],steps=256
 const tex=new T.Texture(im);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=12;tex.needsUpdate=true
 const dial=new T.MeshBasicMaterial({map:tex,toneMapped:false})
 const [width,X,Y]=center,uv=[],indices=[],points=[]
 let film=barrel?.975:.986
 function coords(r,a){
   let x=cos(a),y=sin(a)
   if(barrel){let s=barrelExtent(x,y);x*=s;y*=s}
   let vx=x*R*r*film,vy=y*sy*.5*r*film,z=t+.32*(1-r*r)
   let px=pix*x*r,py=pix*y*r
   if(barrel){px=349*x*r;py=378*y*r}
   points.push(vx,vy,z);uv.push((X+px)/width,1-(Y-py)/width)
 }
 for(let j=0;j<=16;j++)for(let a=0;a<=steps;a++){
   coords(j/16,a*TAU/steps)
   if(j&&a){let q=j*(steps+1)+a,b=q-steps-1;indices.push(q-1,q,b,q-1,b,b-1)}
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals()
 mesh(root,geo,dial)
 if(!barrel){
   const ti=model.box.includes('Titanio'),chrome=steel(ti?0xbebfc1:0xe2e2e1,ti?.28:.158)
   let p=[[R-1,3.35],[R-.49,3.36],[R-.18,3.55],[R-.082,3.87],[R-.09,t-.67],[R-.14,t-.35],[R-.28,t-.098],[R-.38,t-.006],[R-.75,t-.026],[R-1,3.34]].map(a=>new T.Vector2(...a))
   mesh(root,new T.LatheGeometry(p,256).rotateX(PI*.5),chrome)
   ring(root,R-.29,3.48,.15,steel(0x262529,.3))
   ring(root,R-.16,t-.37,.095,chrome)
   if(k==='dive'||k==='gmt'||k==='wire'||k==='coin'){
      let n=k==='dive'?66:k==='gmt'?92:136
      const cog=new T.InstancedMesh(new T.BoxGeometry(.28,k==='dive'?.98:.27,t-4),steel(0xd0d0cc,.21),n)
      for(let i=0;i<n;i++){let a=i*TAU/n,m=new T.Matrix4().makeRotationZ(a);m.setPosition((R-.05)*cos(a),(R-.05)*sin(a),(t+3.47)*.5);cog.setMatrixAt(i,m)}
      root.add(cog)
   }
 }
}
// El primer arco de cada mitad del pulso se curva hacia el fondo del reloj.
function fold(g,m){
 const metal=m.s.length===1,R=metal?17:16.85,pin=m.len*.5-1.8
 const v=new T.Vector3()
 g.children.forEach((gr,index)=>{
   const sign=index?-1:1
   if(!gr.isGroup)return;gr.traverse(o=>{
     if(!o.isMesh)return
     let {position:p,normal:n,uv}=o.geometry.attributes,colors=[],mat=o.material,dist=[]
     if(metal){mat.roughness*=.91;mat.color.lerp(new T.Color('#d9dde1'),.18)}
     else if(mat.bumpMap){
       mat.color.multiplyScalar(.595);mat.roughness-=.021;mat.bumpScale*=1.63
       if(['grano','textil'].includes(m.s)){mat.map=mat.bumpMap;mat.color.multiplyScalar(1.46)}
     }
     for(let i=0;i<p.count;i++){
       let x=p.getX(i),y=sign*p.getY(i)-pin,z=p.getZ(i)
       dist.push(y);const init=metal?2.26:1.7,s=max(y-init,0),a=min(s/R,Math.PI),u=y-s
       let t=min(1,max(0,y/2.36)),w=x/9.85
       v.fromBufferAttribute(n,i);v.y*=sign
       let val=.38+.62*min(1,max(0,y/4.82))
       if(metal){
         const k=m.s==='A'?4.9:m.s==='B'?6.05:6.65
         v.x+=x*.034*v.z
         v.y+=v.z*.067*sin(2*PI*(y-3.1)/k)
         z+=.06*cos((y-3.1)/k*TAU)
       }else{
         if(v.z>.15){v.x+=(w*.27+w**3*.28)*v.z;v.y+=.032*cos(y*.81+x*.04)*v.z}
         z+=.76*(1-w*w)*t
       }
       val*=1-.33*Math.min(1,a/1.5)**2
       colors.push(val,val,val)
       v.normalize();n.setXYZ(i,v.x,sign*(v.y*cos(a)+v.z*sin(a)),v.z*cos(a)-v.y*sin(a))
       let yy=pin+u+(R+z)*sin(a),zz=(R+z)*cos(a)-R
       if(s>PI*R){yy-=s-PI*R;zz-=(s-PI*R)*.28}
       p.setXYZ(i,x,sign*yy,zz)
     }
     const kept=[]
     for(let j=0;j<p.count;j+=3){
             if(dist[j]<39&&dist[j+1]<39&&dist[j+2]<39)kept.push(j,j+1,j+2)
     }
     o.geometry.setIndex(kept)
     mat.vertexColors=true;o.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));o.geometry.computeBoundingSphere()
   })
 })
}
// Estrías radiales y sello de la corona a escala milimétrica.
function mainCrown(root,m){
 let size=m.k==='onyx'?2.39:m.k==='pilot'?4.17:m.k==='dive'||m.k==='gmt'?3.06:m.k==='lens'?2.05:2.65
 let len=m.k==='pilot'?5.24:m.k==='onyx'?2.38:3.31
 const offset=m.mm*.5-.22,angles=m.k==='double'?[-PI/6,PI/6]:[0],chrome=steel(0xd2d2d1,.173),shadow=steel(0x343637,.34),sat=steel(0x9c9d9d,.32)
 for(let a of angles){
    let head=new T.Group();root.add(head);head.rotation.z=a
    const disk=(rad,x,depth,mat)=>{let o=mesh(head,new T.CylinderGeometry(rad,rad,depth,88).rotateZ(-PI/2),mat);o.position.x=offset+x;return o}
    disk(size*.66,.23,1.88,chrome);disk(size*.81,.65,.18,shadow)
    let p=[],uv=[],ix=[],flutes=m.k==='pilot'?24:m.k==='dive'?16:26,N=flutes*10
    for(let j=0;j<=28;j++)for(let k=0;k<=N;k++){
       let s=j/28,t=k*TAU/N
       let notch=(.5+.5*cos(flutes*t))**.6
       let profile=m.k==='pilot'?(.36+.64*sin(s*PI)**.59):(.915+.085*min(1,5.9*s,5.9-5.9*s))
       let R=size*profile*(.914+.086*notch)
       p.push(offset+.66+s*len,cos(t)*R,sin(t)*R);uv.push(s,k/N)
       if(j&&k){let h=j*(N+1)+k,b=h-N-1;ix.push(h-1,b,h,b-1,b,h-1)}
    }
    let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals()
    mesh(head,geo,chrome)
    let endR=size*(m.k==='pilot'?.42:.86)
    disk(endR,.68+len,.13,chrome)
    disk(endR*.8,.747+len,.069,shadow)
    disk(endR*.769,.779+len,.078,sat)
    let mark=canvas(320),ctx=mark.getContext('2d')
    ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='218px Cochin, Georgia, serif';ctx.fillText('D',161,174)
    let stamp=new T.CanvasTexture(mark)
    let plate=mesh(head,new T.PlaneGeometry(endR*1.47,endR*1.47),new T.MeshStandardMaterial({color:0x27282b,map:stamp,transparent:true,alphaTest:.57,metalness:.64,roughness:.3}))
    plate.rotation.y=PI/2;plate.position.x=offset+.836+len
    let cap=mesh(head,new T.TorusGeometry(endR*.886,.14,12,96).rotateY(PI*.5),chrome);cap.position.x=offset+.666+len
 }
}
window.shoot=async (m,src,center,width,alphaOnly=false)=>{
 let im=new Image();im.src=src;await im.decode()
 const {root,layers,update}=makeWatch(m,m.s,true)
 update(0,0,'entero');[0,2,3,5,7].forEach(i=>layers[i].visible=false)
 layers[1].visible=false
 if(m.k==='double')for(const item of layers[4].children)if(item.isGroup)item.visible=false
 let strap=layers[9]
 if(m.s.length===1&&m.s!=='D'){
   strap.visible=false;strap=makeStrap(m.s,m.len*.5-1.8,m.mm*.5);root.add(strap)
 } else if(m.s.length!==1){
   const piece=new T.MeshStandardMaterial({color:({liso:0x3f1621,textil:0x14323d,caucho:0x141414,grano:0x301a13,negro:0x191719})[m.s],roughness:.85})
   for(let n of [-1,1]){
     let fill=mesh(strap,new T.BoxGeometry(19.5,7.71,1.76),piece)
     fill.position.set(0,n*(m.len/2-4.61),-2.18)
   }
 }
 fold(strap,m);mountDial(root,m,im,center);mainCrown(root,m);clad(root,m,layers);sc.add(root)
 let alpha
 const shoot=(side)=>{
    let size=width*(width===1200?1.3:1.46)|0
    if(r.domElement.width!==size)r.setSize(size,size,false)
    let span=side?(m.k==='double'?34.1:30.52):(m.len+37)*1.078
    cam.left=cam.bottom=-span*.5;cam.top=cam.right=span*.5;cam.position.z=340;cam.updateProjectionMatrix()
    strap.visible=!side
    if(side){
       root.rotation.set(.066,-1.044,.56,'ZXY');root.position.set(-3.51,m.k==='double'?-1.92:-1.35,0)
    }else{root.rotation.set(0,0,0);root.position.set(-.36,0,0)}
    r.render(sc,cam)
    if(!side){
       let cut=canvas(750),q=cut.getContext('2d')
       q.imageSmoothingQuality='high';q.drawImage(r.domElement,0,0,750,750)
       alpha=cut.toDataURL('image/webp',.974)
       if(alphaOnly)return alpha
    }
    let output=canvas(width),ctx=output.getContext('2d')
    ctx.fillStyle=side?'#efefef':'#fff';ctx.fillRect(0,0,width,width)
    ctx.imageSmoothingQuality='high'
    if(!side){
       for(let [offX,offY,blur,alpha] of [[.016,.018,.037,.21],[.004,.006,.012,.16]]){
         ctx.save();ctx.shadowColor='rgba(20,18,15,'+alpha+')';ctx.shadowOffsetX=offX*width;ctx.shadowOffsetY=offY*width;ctx.shadowBlur=blur*width;ctx.drawImage(r.domElement,0,0,width,width);ctx.restore()
       }
    }
    ctx.drawImage(r.domElement,0,0,width,width)
    return output.toDataURL('image/webp',.963)
 }
 let result=alphaOnly?{alfa:shoot(false)}:{frente:shoot(false),lado:shoot(true),alfa:alpha}
 sc.remove(root)
 let all=new Set();root.traverse(o=>{if(o.isMesh){all.add(o.geometry);all.add(o.material);if(o.material.map)all.add(o.material.map);if(o.material.bumpMap)all.add(o.material.bumpMap)}})
 all.forEach(o=>o.dispose());return result
}
// Perfil de la carrura con chaflanes especulares y satinado longitudinal.
function clad(root,m,layers){
 const radius=m.mm/2,barrel=m.k==='barrel',ti=m.box.includes('Titanio'),t=m.th/2-.5
 const tex=canvas(1024),c=tex.getContext('2d');let seed=445,rand=()=>((seed=Math.imul(seed,16807)>>>0)%65536)/65536
 c.fillStyle='#d6d5d4';c.fillRect(0,0,1024,1024)
 for(let i=0;i<5600;i++){c.fillStyle=rand()<.4?'#ffffff3f':'#00000013';c.fillRect(rand()*1160-280,rand()*1024,rand()*520,.56+rand()*.94)}
 const tx=new T.CanvasTexture(tex);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(6,.858);tx.anisotropy=8
 let brushed=steel(ti?0x96999b:0xc2c1c0,ti?.38:.272,.94,{map:tx,bumpMap:tx,bumpScale:.014})
 let polished=steel(ti?0xbdbfc1:0xe9e8e7,.152),dark=steel(0x202020,.358)
 function tube(rows,mat){
   let p=[],uv=[],idx=[],n=320
   for(let k=0;k<rows.length;k++)for(let i=0;i<=n;i++){
      let a=i*TAU/n,x=cos(a),y=sin(a),q=k*(n+1)+i,d=rows[k][1]
      let f=barrel?barrelExtent(x,y):1
      p.push(f*x*(radius+d),f*y*(m.sy*.5+d),rows[k][0]);uv.push(i/n,(rows[k][0]+3.61)/7.2)
      if(i&&k){let l=q-n-1;idx.push(l-1,l,q,l-1,q,q-1)}
   }
   let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
   const norm=geo.attributes.normal
   for(let k=0;k<rows.length;k++){
      const l=k*(n+1),vr=new T.Vector3().fromBufferAttribute(norm,l),vl=new T.Vector3().fromBufferAttribute(norm,l+n)
      vr.add(vl).normalize()
      norm.setXYZ(l,vr.x,vr.y,vr.z);norm.setXYZ(l+n,vr.x,vr.y,vr.z)
   }
   mesh(root,geo,mat)
 }
 tube([[-3.53,-.311],[-3.34,-.13],[-3.14,-.007],[-3.02,.031]],polished)
 tube([[-3.05,.019],[-2.98,.025],[-2.8,.048],[-1.42,.085],[.32,.111],[1.21,.085],[2.89,.031],[3.03,.009]],brushed)
 tube([[3,.012],[3.08,.018],[3.21,-.01],[3.31,-.065],[3.42,-.23]],polished)
 tube([[3.39,-.24],[3.42,-.25],[3.55,-.23]],dark)
 if(barrel){
    tube([[3.49,-.28],[3.64,-.052],[t-.48,-.05],[t-.22,-.12],[t-.032,-.35],[t,-.53],[t,-.68]],polished)
    layers[4].children.forEach(child=>{
      if(!child.isMesh)return
      const pos=child.geometry.attributes.position,keep=[]
      for(let j=0;j<pos.count;j+=3){
         if([0,1,2].every(k=>abs(pos.getZ(j+k))<3&&abs(pos.getY(j+k))>10&&abs(pos.getX(j+k))>=9.76)) keep.push(j,j+1,j+2)
      }
      child.geometry.setIndex(keep)
    })
 }
}
