(function () {
  'use strict';

  const clave = 'deimos:bolsa:v1';
  const pesos = new Intl.NumberFormat('es-CO', {maximumFractionDigits: 0});
  const dinero = valor => '$' + pesos.format(valor) + ' COP';
  const compartir = typeof navigator.share === 'function';
  let lineas = [], persistente = true, panel;
  const iconos = {
    cerrar: 'M4 4l16 16M20 4L4 20',
    sumar: 'M4 12h16M12 4v16',
    restar: 'M4 12h16',
    elegir: 'M5 9l7 7 7-7',
    compartir: 'M12 16V2M7 7l5-5 5 5M4 10v11h16V10',
    copiar: 'M8 8h12v13H8zM4 16V3h12',
    descargar: 'M12 2v13M6 10l6 6 6-6M3 16v5h18v-5'
  };

  function crear(tag, clase, texto) {
    const nodo = document.createElement(tag);
    nodo.className = 'bolsa-' + clase;
    if (texto != null) nodo.textContent = texto;
    return nodo;
  }
  function icono(nombre) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'bolsa-icono');
    const trazo = document.createElementNS(ns, 'path');
    trazo.setAttribute('d', iconos[nombre]);
    svg.append(trazo);
    return svg;
  }
  function boton(clase, nombre, accion, simbolo, texto) {
    const nodo = crear('button', clase);
    nodo.type = 'button';
    nodo.setAttribute('aria-label', nombre);
    if (simbolo) nodo.append(icono(simbolo));
    if (texto) nodo.append(document.createTextNode(texto));
    nodo.addEventListener('click', accion);
    return nodo;
  }

  const catalogo = () => Array.isArray(window.catalogo) ? window.catalogo : [];
  const buscar = sku => catalogo().find(p => p.sku === sku);
  const variantes = p => Array.isArray(p.variantes) ? p.variantes : [];
  const variante = (p, id) => variantes(p).find(v => v.id === id) || variantes(p)[0];
  const unidades = () => lineas.reduce((n, l) => n + l.cantidad, 0);
  const importe = l => Number(buscar(l.sku).precioObjetivoCOP) * l.cantidad;
  const total = () => lineas.reduce((n, l) => n + importe(l), 0);
  const misma = (a, b) => a.sku === b.sku && a.variante === b.variante;

  // Conservar únicamente las referencias. El nombre, la foto y el importe proceden del catálogo actual.
  function agrupar(datos) {
    const resultado = [];
    let acumulado = 0;
    for (const dato of datos) {
      const p = buscar(dato?.sku);
      const n = dato?.cantidad ?? 1;
      if (!p || !Number.isSafeInteger(n) || n < 1) continue;
      const precio = Number(p.precioObjetivoCOP);
      if (precio < 0 || !Number.isSafeInteger(acumulado + precio * n)) continue;
      const linea = {sku: p.sku, variante: variante(p, dato.variante)?.id ?? '', cantidad: n};
      const previa = resultado.find(item => misma(item, linea));
      if (previa) previa.cantidad += n;
      else resultado.push(linea);
      acumulado += precio * n;
    }
    return resultado;
  }
  function leer() {
    if (!catalogo().length || !persistente) return;
    try {
      const datos = JSON.parse(localStorage.getItem(clave) || '[]');
      lineas = agrupar(Array.isArray(datos) ? datos : []);
    } catch (error) {
      if (error instanceof SyntaxError) lineas = [];
      else persistente = false;
    }
  }
  function contar() {
    const n = unidades();
    document.querySelectorAll('[data-count]').forEach(el => { el.textContent = n ? String(n) : ''; });
    document.querySelectorAll('[data-bolsa]').forEach(el => {
      el.setAttribute('aria-haspopup', 'dialog');
      el.setAttribute('aria-label', n ? 'Mi bolsa, ' + n + (n === 1 ? ' pieza' : ' piezas') : 'Mi bolsa');
    });
  }
  function guardar() {
    try { localStorage.setItem(clave, JSON.stringify(lineas)); }
    catch { persistente = false; }
    contar();
  }

  function resumen() {
    const texto = ['DEIMOS · Mi selección', ''];
    for (const linea of lineas) {
      const p = buscar(linea.sku), v = variante(p, linea.variante);
      texto.push([p.nombre, p.sku, v?.nombre].filter(Boolean).join(' · '),
        linea.cantidad + ' × ' + dinero(p.precioObjetivoCOP) + ' = ' + dinero(importe(linea)), '');
    }
    texto.push('Total estimado · ' + dinero(total()), '', 'Selección de referencia. Sin pedido ni cobro.');
    return texto.join('\n');
  }
  function descargar() {
    const archivo = new Blob(['\ufeff', resumen()], {type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(archivo);
    const enlace = crear('a', 'archivo');
    enlace.href = url;
    enlace.download = 'DEIMOS-seleccion.txt';
    panel.dialogo.append(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  async function enviar() {
    const texto = resumen();
    const {mensaje, copia} = panel;
    mensaje.textContent = '';
    copia.hidden = true;
    if (compartir) {
      try {
        await navigator.share({title:'DEIMOS · Mi selección',text:texto});
        return;
      } catch (e) { if (e.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(texto);
      mensaje.textContent = 'Resumen copiado.';
    } catch {
      copia.value = texto;
      copia.hidden = false;
      copia.focus();
      copia.select();
      let copiado = false;
      try { copiado = document.execCommand('copy'); } catch {}
      if (copiado) {
        copia.hidden = true;
        panel.enviar.focus();
      }
      mensaje.textContent = copiado ? 'Resumen copiado.' : 'Copia el texto seleccionado para compartirlo.';
    }
  }
  function construir() {
    const dialogo = crear('dialog', 'dialogo');
    dialogo.setAttribute('aria-labelledby', 'bolsa-titulo');
    const interior = crear('div', 'interior');
    const cabecera = crear('div', 'cabecera');
    const titulo = crear('h2', 'titulo', 'Mi bolsa');
    titulo.id = 'bolsa-titulo';
    const cerrar = boton('cerrar', 'Cerrar bolsa', () => dialogo.close(), 'cerrar', 'Cerrar');
    cerrar.autofocus = true;
    cabecera.append(titulo, cerrar);
    const lista = crear('div', 'lista');
    const pie = crear('div', 'pie');
    const balance = crear('div', 'balance');
    balance.setAttribute('role','status');
    balance.setAttribute('aria-atomic','true');
    const envio = boton('enviar', compartir ? 'Compartir resumen' : 'Copiar resumen', enviar,
      compartir ? 'compartir' : 'copiar', compartir ? 'Compartir resumen' : 'Copiar resumen');
    const guardarTexto = boton('descargar','Descargar selección en texto',descargar,'descargar','Descargar selección');
    const mensaje = crear('p','mensaje');
    mensaje.setAttribute('role','status');
    const copia = crear('textarea','copia');
    copia.readOnly = true;
    copia.hidden = true;
    copia.setAttribute('aria-label','Resumen de la selección');
    pie.append(balance, envio, guardarTexto, mensaje, copia,
      crear('p','nota','Compartir o descargar tu selección no genera pedidos ni cobros.'));
    const aviso = crear('p','aviso','El navegador solo conserva la selección en esta página.');
    interior.append(cabecera, lista, pie, aviso);
    dialogo.append(interior);
    document.body.append(dialogo);
    dialogo.addEventListener('click', e => {
      if (e.target === dialogo) dialogo.close();
    });
    return {dialogo, cerrar, lista, pie, balance, enviar:envio, mensaje, copia, aviso};
  }

  function actualizar(indice, control) {
    guardar();
    pintar();
    const fila = panel.lista.children[Math.min(indice, lineas.length - 1)];
    let destino = fila?.querySelector('.bolsa-' + control);
    if (destino?.disabled) destino = fila.querySelector('.bolsa-mas');
    (destino || panel.cerrar).focus({preventScroll:true});
    destino?.scrollIntoView({block:'nearest'});
  }
  function fila(linea, indice) {
    const p = buscar(linea.sku), v = variante(p, linea.variante);
    const articulo = crear('article', 'pieza');
    const enlace = crear(p.url ? 'a' : 'div', 'enlace');
    if (p.url) enlace.href = p.url + '?variante=' + encodeURIComponent(v.id);
    const imagen = crear('img','imagen');
    imagen.src = v?.src480 || v?.src || p.imagenes.frente.src480 || p.imagenes.frente.src;
    imagen.alt = '';
    imagen.width = imagen.height = 104;
    const datos = crear('div','datos');
    const nombre = crear('span','nombre',p.nombre);
    const sku = crear('span','sku',p.sku);
    datos.append(sku,nombre);
    enlace.append(imagen,datos);
    const subtotal = crear('span','subtotal', dinero(importe(linea)));
    const opciones = crear('div','opciones');
    if (variantes(p).length > 1) {
      const rotulo = crear('label','rotulo');
      const selector = crear('select','variante');
      selector.setAttribute('aria-label','Variante de ' + p.nombre);
      for (const item of variantes(p)) selector.add(new Option(item.nombre, item.id, false, item.id === v.id));
      selector.addEventListener('change', () => {
        linea.variante = selector.value;
        lineas = agrupar(lineas);
        actualizar(lineas.findIndex(l => misma(l, linea)), 'variante');
      });
      if (v.hex && /^#[a-f\d]{6}$/i.test(v.hex)) {
        const muestra = crear('span','muestra');
        muestra.style.backgroundColor = v.hex;
        rotulo.append(muestra);
      }
      rotulo.append(selector, icono('elegir'));
      opciones.append(rotulo);
    } else if (v?.nombre) opciones.append(crear('span','acabado',v.nombre));
    const controles = crear('div', 'controles');
    const contador = crear('div','contador');
    const articuloActual = [p.nombre, v?.nombre].filter(Boolean).join(', ');
    const menos = boton('menos', 'Restar una unidad de ' + articuloActual, () => {
      if (linea.cantidad > 1) { linea.cantidad--; actualizar(indice, 'menos'); }
    },'restar');
    menos.disabled = linea.cantidad === 1;
    const mas = boton('mas','Sumar una unidad de ' + articuloActual, () => {
      if (Number.isSafeInteger(total() + Number(p.precioObjetivoCOP))) {
        linea.cantidad++;
        actualizar(indice, 'mas');
      }
    },'sumar');
    const quitar = boton('quitar', 'Eliminar ' + articuloActual, () => {
      lineas.splice(indice,1);
      actualizar(indice, 'quitar');
    }, null, 'Eliminar');
    contador.append(menos,crear('span','cantidad',linea.cantidad),mas);
    controles.append(contador,quitar);
    articulo.append(enlace, subtotal, opciones, controles);
    return articulo;
  }
  function pintar() {
    const {lista, pie, balance, aviso, copia, mensaje} = panel;
    const n = unidades();
    mensaje.textContent = '';
    copia.hidden = true;
    aviso.hidden = persistente;
    pie.hidden = !n;
    if (!n) {
      const vacia = crear('div','vacia');
      vacia.append(crear('p','sin-piezas','Tu bolsa está vacía.'),
        boton('volver','Seguir explorando',() => panel.dialogo.close(),null,'Seguir explorando'));
      lista.replaceChildren(vacia);
      return;
    }
    lista.replaceChildren(...lineas.map(fila));
    balance.replaceChildren(crear('span','rotulo-total','Total estimado · ' + n + (n === 1 ? ' pieza' : ' piezas')),
      crear('span','total',dinero(total())));
  }

  window.deimosBolsa = function deimosBolsa(articulos = []) {
    leer();
    if (Array.isArray(articulos) && articulos.length) {
      const nuevas = articulos.map(a => typeof a === 'string' ? {sku:a} : {sku:a?.sku,variante:a?.variante});
      lineas = agrupar(nuevas.concat(lineas));
      guardar();
    } else contar();
    if (!panel) panel = construir();
    pintar();
    if (!panel.dialogo.open) panel.dialogo.showModal();
    panel.lista.scrollTop = 0;
    panel.lista.parentElement.scrollTop = 0;
  };
  function sincronizar() {
    leer();
    contar();
    if (panel?.dialogo.open) pintar();
  }
  document.addEventListener('click', e => {
    if (e.defaultPrevented || !e.target.closest('[data-bolsa]')) return;
    e.preventDefault();
    window.deimosBolsa();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sincronizar, {once:true});
  else sincronizar();
  window.addEventListener('storage', e => {
    if (e.key === clave || e.key === null) sincronizar();
  });
  window.addEventListener('pageshow', sincronizar);
})();
