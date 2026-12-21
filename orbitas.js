;(() => {
  'use strict'
  const mounted = new WeakMap()
  const catalog = [
    {label:'Relojes', page:'relojes', scene:'onix', image:'Ónix sobre seda granate', a:614, b:263, angle:-21, point:257, lon:.702},
    {label:'Lentes', page:'lentes', scene:'tenis', image:'Lentes de sol junto a una cancha de tenis', a:392, b:146, angle:-21, point:325, lon:.645},
    {label:'Bolsos', page:'bolsos', scene:'viaje', image:'Bolso de viaje en el asiento de un descapotable', a:506, b:203, angle:-21, point:67, lon:.584},
    {label:'Carteras', page:'carteras', scene:'carteras', image:'Una cartera de cuero granate sobre madera', a:307, b:98, angle:-21, point:160, lon:.527}
  ]
  const PI=Math.PI
  const radians=x=>x*PI/180
  const cap=x=>Math.max(0,Math.min(1,x))
  const ease=t=>t*t*(3-2*t)
  const svg='http://www.w3.org/2000/svg'
  const path=(tag,attrs)=>{
    const el=document.createElementNS(svg,tag)
    for(const k in attrs)el.setAttribute(k,attrs[k])
    return el
  }
  function coord({a,b,angle},degrees){
    const t=radians(degrees), tilt=radians(angle)
    const x=a*Math.cos(t),y=b*Math.sin(t)
    return [500+x*Math.cos(tilt)-y*Math.sin(tilt),370+x*Math.sin(tilt)+y*Math.cos(tilt)]
  }
  // Una única carta de fondo, con estrellas de distintas magnitudes agrupadas en cuatro trazos.
  function stars(holder){
    let seed=56431
    const random=()=>((seed=Math.imul(seed,16807)>>>0)%65536)/65536
    for(const [count,r,opacity] of [[830,.76,.31],[330,1,.47],[76,1.38,.73],[15,2.12,.95]]){
      let d=''
      for(let i=0;i<count;i++){
        const x=Math.round(random()*1260-125),y=Math.round(random()*1040-150)
        d+='M'+x+' '+y+'h.01'
        if(r>2)d+='m0-1.4v2.8m-1.4-1.4h2.8'
      }
      holder.append(path('path',{d,fill:'none',stroke:'#f7ebd7','stroke-width':r,'stroke-linecap':'round',opacity}))
    }
  }
  function buffer(n){
    const c=document.createElement('canvas')
    c.width=c.height=n
    return c
  }
  // Sombra de una esfera iluminada desde arriba a la izquierda.
  // Se calcula una vez y se compone sobre la textura sin acceder a sus píxeles.
  function lighting(n){
    const c=buffer(n),ctx=c.getContext('2d'),field=ctx.createImageData(n,n)
    const pixels=field.data
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const X=(2*x+1)/n-1,Y=(2*y+1)/n-1,Z2=1-X*X-Y*Y
      if(Z2<=0)continue
      const z=Math.sqrt(Z2),incidence=-.81*X-.435*Y+.389*z
      const sun=cap((incidence+.085)*5.5)
      const diffuse=(.12+.88*Math.sqrt(Math.max(0,incidence)))*ease(sun)
      const rim=(1-z)**3
      const light=cap(.014+diffuse*(.76+.24*z))
      const mist=cap((.088+.69*rim)*sun)
      const night=(1-light)*(1-mist),alpha=Math.max(.001,mist+night),i=(x+n*y)*4
      pixels[i]=(night*5+mist*255)/alpha
      pixels[i+1]=(night*9+mist*194)/alpha
      pixels[i+2]=(night*15+mist*133)/alpha
      pixels[i+3]=255*alpha
    }
    ctx.putImageData(field,0,0)
    return c
  }
  // Proyección ortográfica por columnas y filas. Funciona incluso si file:// impide leer el mapa.
  function planet(canvas,texture){
    const n=Math.max(360,Math.min(896,Math.ceil((canvas.clientWidth||415)*Math.min(2,devicePixelRatio||1))))
    canvas.width=canvas.height=n
    const ctx=canvas.getContext('2d'), strip=buffer(n),map=strip.getContext('2d'),shade=lighting(n)
    if(!map||!ctx)throw Error('Canvas')
    const w=texture.naturalWidth,H=texture.naturalHeight
    const rows=[],columns=[]
    for(let i=0;i<n;i++){
      const start=Math.asin(2*i/n-1)/PI,end=Math.asin(2*(i+1)/n-1)/PI
      const span=Math.sqrt(1-((2*i+1)/n-1)**2)
      rows.push([(start+.5)*n,(end-start)*n,(1-span)*n*.5,span*n])
      columns.push([start*.5*w,(end-start)*.5*w])
    }
    function draw(lon){
      for(let x=0;x<n;x++){
        const [offset,width]=columns[x]
        map.drawImage(texture,lon*w+offset,0,width,H,x,0,1,n)
      }
      ctx.clearRect(0,0,n,n)
      for(let y=0;y<n;y++){
        const [sy,dh,left,dw]=rows[y]
        ctx.drawImage(strip,0,sy,n,dh,left,y,dw,1)
      }
      ctx.drawImage(shade,0,0)
    }
    return {draw,dispose(){canvas.width=strip.width=shade.width=1}}
  }

  window.deimosUniverso=function deimosUniverso(root) {
    if(!root)return ()=>{}
    mounted.get(root)?.()
    const section=document.createElement('div')
    section.className='dmo'
    section.innerHTML=`
      <div class="dmo-top">
        <img alt="" class="dmo-horses" src="identidad/simbolo-dos-caballos.svg" width="1080" height="529" loading="lazy">
        <h2>Universo <em>Deimos</em></h2>
      </div>
      <a class="dmo-scene">
        <div class="dmo-photos" aria-hidden="true"></div>
        <div class="dmo-title" aria-live="polite" aria-atomic="true">
          <div class="dmo-folio" aria-hidden="true"><span></span><i></i>04</div>
          <h3></h3>
          <span class="dmo-cta">Ver colección
            <svg aria-hidden="true" width="30" height="18" viewBox="0 0 30 18" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M0 9h28m-7-7 7 7-7 7"/></svg>
          </span>
        </div>
      </a>
      <div class="dmo-map">
        <svg class="dmo-sky" aria-hidden="true" viewBox="0 0 1000 740" preserveAspectRatio="none"></svg>
        <svg class="dmo-orbits dmo-behind" aria-hidden="true" viewBox="0 0 1000 740" preserveAspectRatio="none"></svg>
        <div class="dmo-mars" aria-hidden="true"><canvas></canvas></div>
        <svg class="dmo-orbits dmo-near" aria-hidden="true" viewBox="0 0 1000 740" preserveAspectRatio="none"></svg>
        <div class="dmo-points" role="group" aria-label="Elige una colección en las órbitas de Marte"></div>
      </div>`
    root.append(section)
    const $=q=>section.querySelector(q)
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    const canvas=$('canvas'),cta=$('.dmo-scene'),points=$('.dmo-points')
    section.append(cta)
    let active=0,inView=false,observer,renderer,raf=0,loading=false,alive=true
    let longitude=catalog[0].lon
    const texture=new Image()
    texture.decoding='async'
    function rotate(){
      if(!renderer||!alive)return
      cancelAnimationFrame(raf)
      const start=performance.now(),from=longitude,to=catalog[active].lon
      let prior=-1000
      function step(now){
        if(!alive||!inView)return
        const t=reduced.matches||from===to?1:cap((now-start)/1400)
        if(now-prior>58||t===1){
          prior=now
          longitude=from+(to-from)*ease(t)
          renderer.draw(longitude)
        }
        if(t<1)raf=requestAnimationFrame(step)
        else raf=0
      }
      step(start)
    }
    function visible(show){
      inView=show
      if(!alive||!show){cancelAnimationFrame(raf);return}
      if(renderer){rotate();return}
      if(loading)return
      loading=true
      texture.onload=()=>{
        if(!alive)return
        try{
          renderer=planet(canvas,texture)
          longitude=catalog[active].lon-(reduced.matches?0:.023)
          renderer.draw(longitude)
          if(inView)rotate()
          section.classList.add('dmo-loaded')
        }catch{section.classList.add('dmo-flat')}
      }
      texture.onerror=()=>section.classList.add('dmo-flat')
      texture.src='media/marte.jpg'
    }
    stars($('.dmo-sky'))
    const choices=catalog.map((c,i)=>{
      const [x,y]=coord(c,c.point)
      const button=document.createElement('button')
      button.type='button'
      button.className='dmo-choice '+(x<500?'dmo-left':'dmo-right')+' '+(y<370?'dmo-up':'dmo-down')
      button.style.setProperty('--dmo-x',x/10+'%')
      button.style.setProperty('--dmo-y',y/7.4+'%')
      button.innerHTML='<span class="dmo-dot" aria-hidden="true"></span><span class="dmo-name">'+c.label+'</span>'
      points.append(button)
      const attrs={transform:'rotate('+c.angle+' 500 370)',fill:'none','vector-effect':'non-scaling-stroke'}
      const arc='M'+(500+c.a)+' 370 A'+c.a+' '+c.b+' 0 0 1 '+(500-c.a)+' 370'
      const back=path('path',{...attrs,d:arc.replace('0 0 1','0 0 0')})
      const front=path('path',{...attrs,d:arc})
      $('.dmo-behind').append(back)
      $('.dmo-near').append(front)
      const pic=new Image()
      pic.alt=c.image
      pic.decoding='async'
      pic.loading='lazy'
      pic.className='dmo-photo dmo-'+c.page
      $('.dmo-photos').append(pic)
      button.onclick=()=>select(i)
      button.onkeydown=e=>{
        if(e.altKey||e.ctrlKey||e.metaKey)return
        const target={ArrowLeft:(i+3)%4,ArrowUp:(i+3)%4,ArrowRight:(i+1)%4,ArrowDown:(i+1)%4,Home:0,End:3}[e.key]
        if(typeof target!=='number')return
        e.preventDefault()
        choices[target].button.focus({preventScroll:true})
        select(target)
      }
      return {button,pic,back,front}
    })
    function select(i){
      active=i
      const choice=catalog[i]
      for(const [j,{button,pic,front,back}] of choices.entries()){
        const on=i===j
        button.setAttribute('aria-pressed',String(on))
        front.classList.toggle('dmo-current',on)
        back.classList.toggle('dmo-current',on)
        if(on&&!pic.getAttribute('src'))pic.src='media/escenas/'+choice.scene+'.jpg'
        pic.classList.toggle('dmo-current',on)
      }
      cta.setAttribute('href',choice.page+'/index.html')
      cta.setAttribute('aria-label','Ver colección de '+choice.label.toLowerCase())
      $('.dmo-title h3').textContent=choice.label
      $('.dmo-folio span').textContent='0'+(i+1)
      if(!reduced.matches&&$('.dmo-title').animate){
        $('.dmo-title').animate([{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0px)'}],{duration:450,easing:'ease-out'})
      }
      rotate()
    }
    select(0)
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(([entry])=>visible(entry.isIntersecting),{rootMargin:'40px 0px'})
      observer.observe(section)
    }else visible(true)
    function destroy(){
      if(!alive)return
      alive=false
      observer?.disconnect();cancelAnimationFrame(raf)
      texture.onload=texture.onerror=null
      renderer?.dispose();section.remove();mounted.delete(root)
    }
    mounted.set(root,destroy)
    return destroy
  }
})()
