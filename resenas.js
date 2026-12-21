;(() => {
  'use strict'
  const mounted = new WeakMap()
  const scenes = {
    esenciales: 'Un hombre se prueba un reloj junto al estuche de DEIMOS.',
    luxury: 'Una mujer abre el estuche de un reloj DEIMOS.',
    lentes: 'Un hombre se prueba unos lentes de sol.',
    bolsos: 'Una pareja examina un bolso de viaje recién desembalado.',
    carteras: 'Un hombre observa una cartera junto a su caja abierta.'
  }
  const hints = {
    relojes: '¿Qué detalle del reloj te llamó la atención?',
    lentes: '¿Cómo se sienten los lentes al llevarlos puestos?',
    bolsos: '¿Qué destacarías al usar el bolso?',
    carteras: '¿Qué te pareció el acabado de la cartera?'
  }
  const icon = (shape, cls='') => '<svg class="dmrv-icon '+cls+'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+shape+'</svg>'
  const star = icon('<path d="m12 2.2 3 6.35 7.04.9-5.14 4.9 1.3 7.05-6.2-3.47-6.2 3.47 1.3-7.05-5.14-4.9L9 8.55Z"/>','dmrv-star')
  const camera = icon('<path d="M3.8 6.5h3.4L9.1 4h5.8l1.9 2.5h3.4c1 0 1.8.8 1.8 1.8v10c0 .95-.8 1.7-1.8 1.7H3.8c-1 0-1.8-.75-1.8-1.7v-10c0-1 .8-1.8 1.8-1.8Z"/><circle cx="12" cy="13" r="4"/>')
  const arrow = icon('<path d="M2 12h19m-6-6 6 6-6 6"/>')
  const close = icon('<path d="m6 6 12 12M6 18 18 6"/>')
  const allowed = /^image\/(jpeg|png|webp)$/i
  const isPhoto = value => typeof value === 'string' && value.length <= 145000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(value)
  const dateFormat = new Intl.DateTimeFormat('es-CO', { day:'numeric', month:'long', year:'numeric' })
  const ratings = [1,2,3,4,5]
  const limit = 700
  let seq = 0

  // Solo se persiste una copia pequeña en JPEG. La foto original nunca se almacena.
  async function thumbnail(file) {
    if (!allowed.test(file.type)) throw Error('Elige una foto JPG, PNG o WebP.')
    const objectURL = URL.createObjectURL(file)
    const image = new Image()
    try {
      image.src = objectURL
      await image.decode()
      const w = image.naturalWidth, h = image.naturalHeight
      if (!w || !h) throw Error()
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d', { alpha:false })
      for (const [side,quality] of [[920,.84],[780,.76],[640,.72],[512,.65],[360,.56]]) {
        const ratio = Math.min(1, side/Math.max(w,h))
        canvas.width = Math.max(1, Math.round(w*ratio))
        canvas.height = Math.max(1, Math.round(h*ratio))
        ctx.fillStyle = '#faf8f4'
        ctx.fillRect(0,0,canvas.width,canvas.height)
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(image,0,0,canvas.width,canvas.height)
        const encoded = canvas.toDataURL('image/jpeg',quality)
        if (isPhoto(encoded)) return encoded
      }
      throw Error()
    } catch {
      throw Error('No pudimos preparar la foto. Prueba con otro archivo.')
    } finally {
      URL.revokeObjectURL(objectURL)
    }
  }

  window.deimosResenas = function deimosResenas(root, m) {
    if (!root || !m?.sku) return () => {}
    mounted.get(root)?.()
    const token = 'dmrv-'+ ++seq
    const key = 'deimos.resena.v1.'+m.sku
    const type = m.categoria || 'relojes'
    const choice = type === 'relojes' ? String(m.linea || '').toLowerCase() : type
    const scene = Object.prototype.hasOwnProperty.call(scenes,choice) ? choice : 'esenciales'
    const box = document.createElement('div')
    box.className = 'dmrv'
    box.innerHTML = `
      <figure class="dmrv-figure">
        <img class="dmrv-scene" alt="" width="1152" height="864" loading="lazy" decoding="async">
        <figcaption>Entrega recreada con IA</figcaption>
      </figure>
      <div class="dmrv-column">
        <p class="dmrv-kicker">Reseñas <span aria-hidden="true">/</span> <span data-name></span></p>
        <h2 class="dmrv-heading" id="${token}-heading" tabindex="-1">Tu experiencia</h2>
        <form class="dmrv-form" autocomplete="off" novalidate aria-labelledby="${token}-heading" aria-describedby="${token}-notice">
          <fieldset class="dmrv-rating">
            <legend class="dmrv-sr">Tu puntuación, de una a cinco estrellas</legend>
            <div class="dmrv-score">
              <div class="dmrv-stars">
                ${ratings.map(n=>`<label class="dmrv-choice"><input type="radio" name="stars" value="${n}" required aria-label="${n} ${n===1?'estrella':'estrellas'}">${star}</label>`).join('')}
              </div>
              <span class="dmrv-scale" aria-hidden="true">Elige tu puntuación</span>
            </div>
          </fieldset>
          <label for="${token}-body" class="dmrv-sr">Tu reseña</label>
          <textarea id="${token}-body" class="dmrv-body" rows="3" maxlength="${limit}" spellcheck="false" required></textarea>
          <div class="dmrv-add">
            <input class="dmrv-input" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Seleccionar una foto" hidden>
            <button type="button" class="dmrv-choose">${camera}<span>Añadir foto</span><small>(opcional)</small></button>
            <span class="dmrv-count" aria-hidden="true"></span>
          </div>
          <div class="dmrv-preview" hidden>
            <img alt="Foto que acompañará tu reseña">
            <button class="dmrv-remove" type="button">${close} Quitar foto</button>
          </div>
          <div class="dmrv-actions">
            <button class="dmrv-main" type="submit"><span>Guardar reseña</span>${arrow}</button>
            <button class="dmrv-link" type="button" data-cancel hidden>Cancelar</button>
          </div>
        </form>
        <div class="dmrv-saved" hidden>
          <div class="dmrv-score"><span class="dmrv-fixed" role="img">${star.repeat(5)}</span><time></time></div>
          <p class="dmrv-comment"></p>
          <button type="button" class="dmrv-image" hidden aria-expanded="false" aria-label="Ampliar foto"><img alt="Foto de tu reseña"></button>
          <div class="dmrv-actions" data-editbar>
            <button type="button" class="dmrv-link" data-edit>Editar reseña</button>
            <button type="button" class="dmrv-link" data-delete>Borrar</button>
          </div>
          <div class="dmrv-confirm" hidden>
            <p>¿Quieres borrar esta reseña del navegador?</p>
            <div class="dmrv-actions">
              <button type="button" class="dmrv-link" data-keep>Cancelar</button>
              <button type="button" class="dmrv-link" data-confirm>Sí, borrar</button>
            </div>
          </div>
        </div>
        <p class="dmrv-status" role="status" aria-live="polite"></p>
        <p class="dmrv-alert" role="alert"></p>
        <p class="dmrv-privacy" id="${token}-notice">Tu reseña y tu foto se guardan solo en este navegador. No se envían ni se publican.</p>
      </div>`
    const $ = s=>box.querySelector(s)
    const picture=$('.dmrv-scene')
    picture.alt=scenes[scene]
    picture.src='media/escenas/entrega-'+scene+'.jpg'
    $('[data-name]').textContent=m.nombre || m.sku
    root.append(box)
    const heading=$('.dmrv-heading'), form=$('form'), body=$('textarea'), saved=$('.dmrv-saved')
    const input=$('.dmrv-input'), preview=$('.dmrv-preview'), choose=$('.dmrv-choose')
    const send=$('.dmrv-main'), enlarge=$('.dmrv-image')
    const radio=[...form.querySelectorAll('input[type="radio"]')]
    const abort=new AbortController(),on=(elem,ev,fn)=>elem.addEventListener(ev,fn,{signal:abort.signal})
    const btn=(selector,fn)=>on($(selector),'click',fn)
    const warn=msg=>{$('.dmrv-alert').textContent=msg}
    const status=msg=>{$('.dmrv-status').textContent=msg}
    let record=null,version=0,photo='',working=false

    function read() {
      try {
        const row=JSON.parse(localStorage.getItem(key))
        if (row && ratings.includes(row.rating) && typeof row.text==='string' && row.text.trim() && row.text.length<=limit && Number.isFinite(new Date(row.date).getTime())) {
          record={rating:row.rating,text:row.text,date:row.date,photo:isPhoto(row.photo)?row.photo:''}
        }
      } catch {warn('No se pueden leer las reseñas en este navegador. Revisa los permisos de almacenamiento.')}
    }
    const rating=()=>Number(radio.find(n=>n.checked)?.value||0)
    function stars(n) {
      radio.forEach(r=>r.parentElement.classList.toggle('dmrv-on',+r.value<=n))
      $('.dmrv-scale').textContent=n?n+' de 5':'Elige tu puntuación'
    }
    function count() {$('.dmrv-count').textContent=body.value.length+' / '+limit}
    function busy(flag) {
      working=flag
      send.disabled=flag
      choose.disabled=flag
      form.setAttribute('aria-busy',String(flag))
    }
    function setPhoto(data) {
      photo=data||''
      const img=$('.dmrv-preview img')
      preview.hidden=!photo
      if(photo)img.src=photo
      else img.removeAttribute('src')
      $('.dmrv-choose span').textContent=photo?'Cambiar foto':'Añadir foto'
      $('.dmrv-choose small').hidden=!!photo
      input.value=''
    }
    function openEditor() {
      version++
      busy(false)
      form.hidden=false;saved.hidden=true
      heading.textContent=record?'Editar reseña':'Tu experiencia'
      $('[data-cancel]').hidden=!record
      $('.dmrv-main span').textContent=record?'Guardar cambios':'Guardar reseña'
      for(const r of radio){r.checked=record?.rating===+r.value;r.removeAttribute('aria-invalid')}
      stars(rating())
      body.removeAttribute('aria-invalid')
      body.placeholder=hints[type]||'¿Qué detalle te llamó la atención?'
      body.value=record?.text||''
      count();setPhoto(record?.photo)
    }
    function expanded(flag) {
      enlarge.setAttribute('aria-expanded',String(flag))
      enlarge.setAttribute('aria-label',flag?'Reducir foto':'Ampliar foto')
    }
    function confirm(flag) {
      $('[data-editbar]').hidden=flag
      $('.dmrv-confirm').hidden=!flag
    }
    function display() {
      version++
      busy(false)
      saved.hidden=false;form.hidden=true
      form.reset();body.value='';setPhoto('')
      heading.textContent='Tu reseña'
      $('.dmrv-comment').textContent=record.text
      const when=$('time'),date=new Date(record.date)
      when.dateTime=date.toISOString();when.textContent=dateFormat.format(date)
      $('.dmrv-fixed').setAttribute('aria-label',record.rating+' de 5 estrellas')
      ;[...$('.dmrv-fixed').children].forEach((s,i)=>s.classList.toggle('dmrv-on',i<record.rating))
      expanded(false)
      confirm(false)
      enlarge.hidden=!record.photo
      if(record.photo)$('.dmrv-image img').src=record.photo
      else $('.dmrv-image img').removeAttribute('src')
    }
    for(const r of radio) {
      on(r,'change',()=>{stars(rating());warn('');status('');radio.forEach(b=>b.removeAttribute('aria-invalid'))})
      on(r.parentElement,'pointerenter',e=>{if(e.pointerType==='mouse')stars(+r.value)})
    }
    on($('.dmrv-stars'),'pointerleave',()=>stars(rating()))
    on(body,'input',()=>{count();warn('');status('');body.removeAttribute('aria-invalid')})
    on(choose,'click',()=>input.click())
    on(input,'change',async ()=>{
      const file=input.files[0]
      if(!file)return
      const current=++version
      busy(true);warn('');status('Preparando la foto…')
      try {
        const encoded=await thumbnail(file)
        if(current===version)setPhoto(encoded)
      } catch (e) {
        if(current===version)warn(e.message)
      } finally {
        if(current===version){busy(false);input.value='';status('')}
      }
    })
    btn('.dmrv-remove',()=>{
      version++;busy(false);setPhoto('');status('');warn('');choose.focus()
    })
    on(form,'submit',e=>{
      e.preventDefault()
      if(working)return
      warn('');status('')
      if(!rating()){
        warn('Elige de una a cinco estrellas.')
        radio.forEach(b=>b.setAttribute('aria-invalid','true'))
        radio[0].focus();return
      }
      const message=body.value.trim()
      if(!message){warn('Escribe tu reseña para guardarla.');body.setAttribute('aria-invalid','true');body.focus();return}
      const entry={text:message,rating:rating(),photo,date:new Date().toISOString()}
      try {localStorage.setItem(key,JSON.stringify(entry))}
      catch(e){
        warn(e.name==='QuotaExceededError'?'No hay espacio para guardar la reseña. Prueba sin foto o libera espacio en el navegador.':'No se pudo guardar la reseña. Revisa los permisos de almacenamiento del navegador.')
        return
      }
      record=entry;display();heading.focus()
      status('Reseña guardada.')
    })
    btn('[data-edit]',()=>{warn('');status('');openEditor();body.focus()})
    btn('[data-cancel]',()=>{warn('');status('');display();$('[data-edit]').focus()})
    btn('[data-delete]',()=>{warn('');status('');confirm(true);$('[data-keep]').focus()})
    btn('[data-keep]',()=>{confirm(false);$('[data-delete]').focus()})
    btn('[data-confirm]',()=>{
      try{localStorage.removeItem(key)}
      catch{warn('El navegador no permitió borrar la reseña.');return}
      record=null
      $('.dmrv-comment').textContent=''
      $('.dmrv-image img').removeAttribute('src')
      warn('');openEditor();heading.focus();status('Reseña borrada.')
    })
    on(enlarge,'click',()=>expanded(enlarge.getAttribute('aria-expanded')!=='true'))
    read()
    if(record)display()
    else openEditor()
    function destroy(){if(abort.signal.aborted)return;version++;abort.abort();box.remove();mounted.delete(root)}
    mounted.set(root,destroy)
    return destroy
  }
})()
