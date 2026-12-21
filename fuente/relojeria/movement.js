import * as T from 'three';

// Una misma cota orientativa sitúa los números y el centro de su ventana.
export const calendar9015 = {x:10.2, width:2.58, height:1.88};

// Esquema de un automático, en milímetros. Ejes de las aberturas en coordenadas de esfera.
// Las posiciones del rodaje y las velocidades de demostración no son planos del fabricante.
export function makeMovement(id) {
  const skeleton = id === '8N24', fast = String(id).startsWith('9');
  const [bx,by] = id === '90S5' ? [1.575,-6.399] : [-3.461,-5.912];
  const rBalance = fast ? 4.05 : 4.38, d = Math.hypot(bx,by);
  const PI = Math.PI, tau = PI*2, cos=Math.cos, sin=Math.sin;
  function set(parent,x=0,y=0,z=0){
    const g=new T.Group(); g.position.set(x,y,z);
    if(parent) parent.add(g);
    return g;
  }
  const group=set(), layout=set(group), face=set(layout), core=set(layout), rotor=set(group);
  group.name='Automático '+id;
  layout.rotation.z=Math.atan2(bx,-by);
  face.name='Platina y puentes del lado de la esfera';
  core.name='Rodaje y órgano regulador';
  rotor.name='Masa oscilante';
  const metal=(color,roughness=.29,metalness=.76)=>new T.MeshStandardMaterial({color,metalness,roughness});
  const steel=metal(0xcecaca,.32), white=metal(0xf4f0e7,.19,.83), grey=metal(0x73747a,.4),
        graphite=metal(0x363c43,.35), occlusion=metal(0x14151a,.52,.32),
        gold=metal(0xe9b665,.29), honey=metal(0x996331,.33), bright=metal(0xffdc92,.2),
        navy=metal(0x174787,.26,.58), ruby=metal(0xc00b50,.18,.33), garnet=metal(0x6c0429,.23,.41);
  const frame=skeleton?graphite:steel, mass=fast?steel:gold;
  // Satinado fino para las platinas, el rotor y los puentes.
  const n=512, raw=new Uint8Array(n*n*4);
  let seq=7919;
  const rnd=()=>((seq=Math.imul(seq,16807)>>>0)%65536)/65536;
  for(let j=0;j<n;j++){
    const light=170+40*rnd()+21*Math.cos(j*.11);
    for(let i=0;i<n;i++){
      const k=(i+j*n)*4;
      raw[k]=raw[k+1]=raw[k+2]=light-12+20*rnd();raw[k+3]=255;
    }
  }
  const grain=new T.DataTexture(raw,n,n,T.RGBAFormat);
  grain.wrapS=grain.wrapT=T.RepeatWrapping;
  grain.magFilter=T.LinearFilter; grain.minFilter=T.LinearMipMapLinearFilter;
  grain.generateMipmaps=true; grain.anisotropy=4;grain.needsUpdate=true;
  for(const m of [gold,steel,grey]){m.map=grain;m.bumpMap=grain;m.bumpScale=.018}
  function add(g,geo,m,x,y,z,a=0){
    const o=new T.Mesh(geo,m); o.position.set(x,y,z); o.rotation.z=a; g.add(o);
    return o;
  }
  const disk=(g,m,x,y,z,r,h,n=36)=>add(g,new T.CylinderGeometry(r,r,h,n).rotateX(PI/2),m,x,y,z);
  function plate(g,m,x,y,z,s,h,b=0,n=14){
    let p=new T.ExtrudeGeometry(s,{depth:h-2*b,steps:1,curveSegments:n,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:1});
    return add(g,p.translate(0,0,-h/2+b),m,x,y,z);
  }
  function circle(r,x=0,y=0){return new T.Shape().absarc(x,y,r,0,tau,false)}
  function cut(s,r,x=0,y=0){s.holes.push(new T.Path().absarc(x,y,r,0,tau,true));return s}
  const ring=(g,m,x,y,z,r,i,h,b=0,n=20)=>plate(g,m,x,y,z,cut(circle(r),i),h,b,n);
  function sector(i,r,a,b,q=0){
    const s=new T.Shape().absarc(0,0,r,a,b,false);
    s.absarc(0,0,i,b-q,a+q,true);s.closePath();return s;
  }
  function bar(g,m,x,y,z,w,h,th,a=0){
    return add(g,new T.BoxGeometry(w,h,th),m,x,y,z,a);
  }
  function spindle(g,x,y,z1,z2,r=.25){
    disk(g,grey,x,y,(z1+z2)/2,r,z2-z1,18);
  }
  // Tornillos con alojamiento biselado y ranura, rubíes en chatón de latón.
  function screw(g,x,y,z,sign=-1,r=.45,m=navy){
    disk(g,occlusion,x,y,z+sign*.012,r*1.21,.055,22);
    disk(g,white,x,y,z+sign*.056,r*1.09,.05,22);
    disk(g,m,x,y,z+sign*.092,r,.055,22);
    bar(g,occlusion,x,y,z+sign*.124,r*1.64,r*.32,.019,x*3+y*1.3);
  }
  function jewel(g,x,y,z,sign=-1,r=.53){
    disk(g,honey,x,y,z+sign*.02,r*1.42,.055,32);
    disk(g,bright,x,y,z+sign*.06,r*1.25,.052,32);
    disk(g,garnet,x,y,z+sign*.093,r,.03,22);
    add(g,new T.SphereGeometry(r*.8,16,6).scale(1,1,.22),ruby,x,y,z+sign*.1);
    disk(g,white,x,y,z+sign*.175,r*.28,.035,12);
  }
  function arm(g,m,x1,y1,x2,y2,z,r,s,h=.4){
    const a=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1);
    const shape=new T.Shape().absarc(0,0,r,PI*.5,PI*1.5,false);
    shape.absarc(l,0,s,-PI*.5,PI*.5,false);shape.closePath();
    plate(g,m,x1,y1,z,shape,h,.045,10).rotation.z=a;
  }
  // Platina étagée. El volante queda centrado en la abertura de la esfera.
  ring(core,grey,0,0,.39,12.91,11.54,1.75,.06,56);
  ring(core,white,0,0,-.52,12.87,12.61,.09,.022,54);
  ring(core,graphite,0,0,-.52,12.55,11.96,.1,.018,54);
  ring(core,steel,0,0,-.7,11.96,11.57,.49,.047,54);
  const base=circle(12.8);
  if(skeleton) cut(base,11.29);
  else if(id==='82S5'||id==='90S5') cut(base,fast?4.69:5.06,0,-d);
  plate(face,frame,0,0,1.58,base,.64,.075,56);
  ring(face,white,0,0,1.92,12.68,12.46,.1,.02,50);
  if(id==='9015'){
    // El disco queda bajo el dial y pertenece al movimiento al separar las piezas.
    // Corregir el giro de la platina deja el 18 centrado a las tres.
    const date=set(face,0,0,2.185);
    date.name='Disco de fecha del 9015';
    date.rotation.z=-layout.rotation.z;
    const outer=11.61,inner=8.8,span=26,n=1024;
    const c=document.createElement('canvas');
    c.width=c.height=n;
    const pen=c.getContext('2d');
    pen.translate(n/2,n/2);pen.scale(n/span,n/span);
    pen.fillStyle='#12161a';pen.font='600 1.72px Arial';
    pen.textAlign='center';pen.textBaseline='middle';
    for(let i=0;i<31;i++){
      pen.save();pen.rotate(tau*i/31);
      pen.fillText(String((i+17)%31+1),calendar9015.x,.066);
      pen.restore();
    }
    ring(date,white,0,0,-.095,outer,inner,.18,.012,72);
    const geo=new T.ShapeGeometry(cut(circle(outer),inner),72);
    const {uv,position:p}=geo.attributes;
    for(let i=0;i<uv.count;i++)uv.setXY(i,.5+p.getX(i)/span,.5+p.getY(i)/span);
    // Fondo blanco opaco para que el disco conserve la lectura al cambiar la iluminación.
    pen.globalCompositeOperation='destination-over';pen.fillStyle='#ffffff';
    pen.fillRect(-span/2,-span/2,span,span);
    const map=new T.CanvasTexture(c);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    add(date,geo,new T.MeshStandardMaterial({map,roughness:.74,metalness:.02}),0,0,0);
  }
  if(skeleton){
    ring(face,bright,0,0,1.94,11.58,11.35,.1,.02,54);
    for(const [x,y,X,Y,r,R] of [
      [-10.12,5.3,-4.9,4.5,1.42,1.03],[-4.9,4.5,0,0,1.03,1.26],[0,0,4.88,1.1,1.26,.95],
      [4.88,1.1,10.55,4,.95,1.5], [4.88,1.1,6.54,-2.59,.95,.7],
      [6.54,-2.59,6,-5.52,.7,.75],[6,-5.52,8.6,-7.6,.75,1.19],
      [-4.9,4.5,-2.35,11.28,.93,1.37],[0,0,-10.9,-3.9,.95,1.31]
    ]) arm(face,grey,x,y,X,Y,1.53,r,R,.48);
    for(const [x,y] of [[-4.9,4.5],[4.88,1.1],[6.54,-2.59],[6,-5.52]]) jewel(face,x,y,1.78,1,.44);
  }
  for(const a of [0,1.1,2.7,4.23,5.25]) screw(face,11.99*cos(a),11.99*sin(a),1.9,1,id==='9015'?.28:.4);
  disk(face,grey,0,0,1.89,1.21,.3);
  disk(face,gold,0,0,2.11,.92,.23);
  disk(face,steel,0,0,2.34,.48,.32,26);
  disk(core,graphite,0,0,.01,1.03,2.67);

  // Dientes de punta plana, ruedas caladas y cubos independientes.
  const wheels=[];
  function toothed(r,n,drop,slant=0){
    let s=new T.Shape();
    for(let j=0;j<n;j++){
      for(const [dr,offset] of [[-drop,0],[0,.23+slant],[0,.55+slant],[-drop,.79]]){
        const a=(j+offset)*tau/n;
        const X=(r+dr)*cos(a),Y=(r+dr)*sin(a);
        if(!j&&!offset)s.moveTo(X,Y);else s.lineTo(X,Y);
      }
    }
    s.closePath();return s;
  }
  function wheel(x,y,z,r,n,arms,speed,m=gold,esc=false){
    const w=set(core,x,y,z),s=toothed(r,n,esc ? .315 : .18,esc ? .2 : 0);
    for(let j=0;j<arms;j++){
      const a=tau*j/arms;
      const hole=new T.Path().absarc(0,0,r-.39,a+.065,a+tau/arms-.065,false);
      hole.absarc(0,0,r*.245,a+tau/arms-.172,a+.172,true);
      hole.closePath();s.holes.push(hole);
    }
    plate(w,m,0,0,0,s,.19,0,18);
    ring(w,bright,0,0,-.099,r-.219,r-.28,.025,0,24);
    disk(w,honey,0,0,.014,r*.256,.33,22);
    plate(w,white,0,0,-.265,toothed(r*.229,11,.12),.24);
    spindle(core,x,y,-.96,1.32,.158);
    wheels.push({w,speed,esc});
    return w;
  }
  const drum=wheel(-4.9,4.5,.23,4.45,72,0,.033,steel);
  disk(drum,honey,0,0,.428,4.15,.43,64);
  disk(drum,gold,0,0,.689,4.18,.11,64);
  disk(drum,grey,0,0,-.024,4.02,.411,64);
  disk(drum,steel,0,0,-.239,3.79,.04,60);
  for(const r of [3.53,3.4,1.71,1.56])ring(drum,white,0,0,-.259,r,r-.053,.026,0,34);
  screw(drum,0,0,-.394,-1,.68);
  wheel(0,0,.23,2.46,39,6,-.061);
  wheel(4.88,1.1,.23,2.69,42,5,.0575);
  wheel(6.54,-2.59,.23,1.565,24,5,-.101);
  wheel(6,-5.52,.23,1.56,15,4,0,bright,true);
  wheel(1.87,6.05,.23,2.66,42,5,.0575);
  wheel(-7.98,-1.21,.23,2.24,36,5,-.066);
  // Puentes fresados en el reverso.
  const arch=new T.Shape().moveTo(-10.81,3.86)
    .bezierCurveTo(-10.83,6.5,-5.58,11.73,-.56,11.66)
    .quadraticCurveTo(2.62,11.8,2.81,10.72)
    .lineTo(2.74,6.02).quadraticCurveTo(2.57,4.68,1.11,5.39)
    .bezierCurveTo(-1.92,6.82,-3.16,9.49,-6.86,8.02)
    .bezierCurveTo(-9.83,6.85,-8.25,4.1,-9.64,3.65)
    .quadraticCurveTo(-10.34,3.37,-10.81,3.86);
  plate(core,frame,0,0,-.92,arch,.6,.08);
  for(const [x,y,X,Y,r,R] of [
    [10.54,4.33,4.88,1.1,1.45,.93],[4.88,1.1,6.54,-2.59,.93,.74],
    [6.54,-2.59,6,-5.52,.74,.77],[6,-5.52,8.95,-7.39,.77,1.19],
    [-11.49,-.63,-7.98,-1.21,1.2,1.04],[0,0,4.88,1.1,1.92,.83],
    [-4.9,4.5,-3.26,9.16,1.07,1.4]
  ]) arm(core,frame,x,y,X,Y,-.951,r,R,.5);
  for(const [x,y] of [[4.88,1.1],[6.54,-2.59],[6,-5.52],[1.87,6.05],[-7.98,-1.21]])jewel(core,x,y,-1.222,-1,.415);
  for(const [x,y] of [[.95,10.24],[-5.72,8.97],[-10,5.26],[8.74,-7.17],[-10.66,-.71],[10.41,4.1],[-4.9,4.5]])screw(core,x,y,-1.222,-1,.49);
  // Volante, raqueta y espiral. La oscilación del espiral se amplifica para la demostración.
  const balance=set(core,0,-d,.021),R=rBalance;
  ring(balance,gold,0,0,0,R,R-.452,.52,.045,54);
  for(const sign of [-1,1])ring(balance,bright,0,0,sign*.274,R-.04,R-.138,.053,0,42);
  const dots=[];
  for(let i=0;i<3;i++){
    const a=tau*i/3;
    bar(balance,gold,cos(a)*R*.47,sin(a)*R*.47,0,R*.945,.396,.238,a);
  }
  for(let i=0;i<12;i++){
    const a=tau*i/12;
    dots.push(circle(.105,(R-.245)*cos(a),(R-.245)*sin(a)));
  }
  for(const sign of [-1,1])plate(balance,white,0,0,sign*.289,dots,.06,0,6);
  disk(balance,bright,0,0,0,.79,.511);
  spindle(core,0,-d,-1.35,1.23,.195);
  class Spring extends T.Curve {
    getPoint(t,p=new T.Vector3()){
      let a=t*tau*7.5,r=.54+t*(R-1.26);return p.set(cos(a)*r,sin(a)*r,0);
    }
  }
  const coil=add(core,new T.TubeGeometry(new Spring(),293,.068,5,false),navy,0,-d,.54);
  const lever=set(core,4.48,-5.78,-.347);
  bar(lever,steel,-1.93,-.28,0,4.31,.262,.176,.144);
  for(const up of [-1,1]){
    bar(lever,steel,.34,up*.665,.055,1.57,.285,.259,up*1.064);
    bar(lever,ruby,.773,up*1.165,.179,.39,.25,.385,up*.3);
  }
  spindle(core,4.48,-5.78,-1.21,.45,.15);
  arm(core,grey,7.65,-8.56,4.48,-5.78,-.93,1.22,.5,.46);
  jewel(core,4.48,-5.78,-1.16,-1,.3);
  // Puentes y contrapivotes a ambos lados del volante.
  arm(core,frame,-6.32,-9.76,0,-d,-.947,1.3,.982,.54);
  arm(core,steel,0,-d,-2.11,-8.33,-1.243,.712,.289,.13);
  screw(core,-6.23,-9.82,-1.224,-1,.56);
  jewel(core,0,-d,-1.312,-1,.626);
  arm(core,steel,0,-11.69,0,-d,1.009,1.21,.84,.294);
  jewel(core,0,-d,1.17,1,.473);
  screw(core,0,-11.61,1.17,1,.469);
  // En el 9015, abanico macizo con el contrapeso en el arco exterior.
  if(id==='9015'){
    const fan=new T.Shape().absarc(0,0,12.54,.035,PI-.035,false);
    fan.bezierCurveTo(-8.52,1.1,-5.03,1.59,-1.51,-.5)
      .lineTo(1.51,-.5).bezierCurveTo(5.03,1.59,8.52,1.1,12.54*cos(.035),12.54*sin(.035)).closePath();
    plate(rotor,steel,0,0,-1.984,fan,.48,.052,80);
    plate(rotor,metal(0xacafb5,.39),0,0,-2.241,sector(10.02,12.51,.057,PI-.057),.121,.037,72);
    plate(rotor,white,0,0,-2.315,sector(12.32,12.41,.07,PI-.07),.032,.011,64);
    disk(rotor,grey,0,0,-1.995,2.05,.54,64);
    disk(rotor,graphite,0,0,-2.236,1.95,.15,64);
    disk(rotor,steel,0,0,-2.341,1.82,.155,64);
    for(let j=0;j<3;j++){
      const a=PI/2+j*tau/3
      screw(rotor,1.04*cos(a),1.04*sin(a),-2.419,-1,.308,steel)
    }
  }else{
  // Masa oscilante calada. Los extremos del contrapeso siguen la curva del aro.
  plate(rotor,mass,0,0,-1.988,sector(8.84,12.56,.029,PI-.029,.023),.624,.073,56);
  for(const [ir,ro,mat] of [[12.18,12.32,white],[11.93,11.99,grey],[9.48,9.54,grey],[9.19,9.33,white]])
    plate(rotor,mat,0,0,-2.314,sector(ir,ro,.055,PI-.055),.043,.012,48);
  const struts=[];
  for(const [a,b] of [[.036,.266],[1.257,1.885],[PI-.266,PI-.036]]){
    struts.push(sector(1.36,9.01,a,b,-.213));
  }
  plate(rotor,mass,0,0,-1.984,struts,.389,.041,24);
  disk(rotor,grey,0,0,-1.899,2.252,.54,58);
  ring(rotor,white,0,0,-2.193,2.198,1.71,.193,.039,34);
  disk(rotor,occlusion,0,0,-2.203,1.71,.093);
  for(let i=0;i<11;i++){
    const a=i*tau/11;
    add(rotor,new T.SphereGeometry(.227,11,6).scale(1,1,.68),steel,1.395*cos(a),1.395*sin(a),-2.291);
  }
  disk(rotor,mass,0,0,-2.271,1.095,.246);
  screw(rotor,0,0,-2.362,-1,.71,navy);
  }
  // Se agrupa la geometría estática de cada subconjunto por metal para reducir llamadas a la GPU.
  function batch(g){
    const bins=new Map();
    for(const o of [...g.children]){
      if(!o.isMesh || o===coil)continue;
      o.updateMatrix();
      let geo=o.geometry;
      if(geo.index){geo=geo.toNonIndexed();o.geometry.dispose()}
      geo.applyMatrix4(o.matrix);
      if(!bins.has(o.material))bins.set(o.material,[]);
      bins.get(o.material).push(geo);g.remove(o);
    }
    for(const [m,arr] of bins){
      const geo=new T.BufferGeometry();
      for(const key of ['position','normal']){
        const attr=new Float32Array(arr.reduce((n,x)=>n+x.attributes[key].array.length,0));
        let off=0;
        for(const x of arr){ const v=x.attributes[key].array;attr.set(v,off);off+=v.length }
        geo.setAttribute(key,new T.BufferAttribute(attr,3));
      }
      if(m.map){
        const points=geo.attributes.position,uv=new Float32Array(points.count*2);
        for(let k=0;k<points.count;k++){
          const x=points.getX(k),y=points.getY(k);
          uv[k*2]=x/18;uv[k*2+1]=(x*.32+y)/17;
        }
        geo.setAttribute('uv',new T.BufferAttribute(uv,2));
      }
      add(g,geo,m,0,0,0);
      for(const x of arr)x.dispose();
    }
  }
  [face,core,rotor,balance,lever,...wheels.map(o=>o.w)].forEach(batch);
  const hz=fast?4:3;
  function update(t=0,explode=0) {
    const phase=t*hz*tau,amp=sin(phase);
    rotor.position.z=-6*explode;
    face.position.z=4*explode;
    rotor.rotation.z=.09+.66*sin(t*.69)+.19*sin(t*1.47);
    balance.rotation.z=3.63*amp;
    coil.scale.setScalar(1+.048*amp);
    lever.rotation.z=.087*Math.tanh(6*amp);
    const step=t*2*hz;
    for(const {w,speed,esc} of wheels){
      w.rotation.z=esc?(Math.floor(step)+Math.min(1,(step%1)*5))*PI/15:speed*t;
    }
  }
  update();
  return {group,update,rotor,balance,drum,core};
}

