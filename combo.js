(function () {
  'use strict';

  const pesos = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
  const precio = valor => '$' + pesos.format(valor) + ' COP';
  const lineas = {
    sumar: 'M3 12h18M12 3v18',
    quitar: 'M5 5l14 14M19 5L5 19',
    flecha: 'M2 12h19M14 5l7 7-7 7'
  };
  let instancia = 0;

  function crear(tag, clase, texto) {
    const nodo = document.createElement(tag);
    nodo.className = 'combo-' + clase;
    if (texto !== undefined) nodo.textContent = texto;
    return nodo;
  }

  function icono(tipo) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'combo-icono');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', lineas[tipo]);
    svg.append(path);
    return svg;
  }

  function boton(clase, etiqueta, accion) {
    const b = crear('button', clase);
    b.type = 'button';
    b.setAttribute('aria-label', etiqueta);
    b.addEventListener('click', accion);
    return b;
  }

  function foto(producto) {
    const img = crear('img', 'foto');
    img.alt = ''; // El nombre contiguo identifica cada artículo.
    img.width = img.height = 480;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = producto.fotoSeleccion || producto.imagenes.frente.src480 || producto.imagenes.frente.src;
    return img;
  }

  function datos(producto) {
    const datos = crear('span', 'datos');
    datos.append(
      crear('span', 'nombre', producto.nombre),
      crear('span', 'importe', precio(producto.precioObjetivoCOP))
    );
    return datos;
  }

  // Dos sugerencias de la misma línea, con familias y acabados variados si los hay.
  function proponer(principal, opciones) {
    const piezas = [principal];
    const orden = opciones.slice();
    for (let i = 0; i < 2 && orden.length; i++) {
      function puntos(p) {
        let valor = principal.linea && p.linea === principal.linea ? 8 : 0;
        if (p.familia && !piezas.some(x => x.familia === p.familia)) valor += 4;
        if (p.correa?.id && !piezas.some(x => x.correa?.id === p.correa.id)) valor += 2;
        if (p.esfera?.color && !piezas.some(x => x.esfera?.color === p.esfera.color)) valor++;
        return valor;
      }
      orden.sort((a, b) => puntos(b) - puntos(a));
      piezas.push(orden.shift());
    }
    return piezas;
  }

  window.deimosCombo = function deimosCombo(root, m, lista, agregar) {
    if (!root) return;
    root.querySelector('dialog.combo-dialogo[open]')?.close();
    root.replaceChildren();
    root.classList.remove('combo-raiz');
    const opciones = Array.from(new Map(lista.filter(p => p.sku !== m.sku).map(p => [p.sku, p])).values());
    if (opciones.length < 2) return;
    const seleccion = proponer(m, opciones);
    const uid = 'combo-' + (++instancia);
    const maximo = Math.min(4, opciones.length + 1);

    root.classList.add('combo-raiz');
    const cabecera = crear('div', 'cabecera');
    const intro = crear('div', 'intro');
    const titulo = crear('h2', 'titulo', 'Arma tu conjunto');
    titulo.id = uid + '-titulo';
    root.setAttribute('aria-labelledby', titulo.id);
    intro.append(titulo, crear('p', 'bajada', 'Elige dos o tres piezas para acompañar tu selección.'));
    const anadir = boton('ampliar', 'Añadir una cuarta pieza', () => abrir(3));
    anadir.append(icono('sumar'), crear('span', 'enlace', 'Añadir una cuarta pieza'));
    cabecera.append(intro, anadir);

    const fila = crear('div', 'fila');
    const pie = crear('div', 'pie');
    const resumen = crear('div', 'resumen');
    resumen.setAttribute('role', 'status');
    resumen.setAttribute('aria-atomic', 'true');
    const comprar = boton('comprar', 'Agregar el conjunto al bolso', () => {
      const skus = seleccion.filter(Boolean).map(p => p.sku);
      if (skus.length >= 3 && skus.length <= 4 && new Set(skus).size === skus.length) agregar(skus);
    });
    comprar.append(document.createTextNode('Agregar al bolso'), icono('flecha'));
    pie.append(resumen, comprar);

    const dialogo = crear('dialog', 'dialogo');
    const interior = crear('div', 'interior');
    const cabDialogo = crear('div', 'cab-dialogo');
    const nombreDialogo = crear('h3', 'titulo-dialogo');
    nombreDialogo.id = uid + '-dialogo';
    dialogo.setAttribute('aria-labelledby', nombreDialogo.id);
    const salir = boton('cerrar', 'Cerrar selector', () => dialogo.close());
    salir.autofocus = true;
    salir.append(icono('quitar'));
    cabDialogo.append(nombreDialogo, salir);
    const listaDialogo = crear('div', 'opciones');
    interior.append(cabDialogo, listaDialogo);
    dialogo.append(interior);
    dialogo.addEventListener('click', evento => {
      if (evento.target === dialogo) dialogo.close();
    });
    root.append(cabecera, fila, pie, dialogo);
    function selector(clase, etiqueta, indice) {
      const b = boton(clase, etiqueta, () => abrir(indice));
      b.setAttribute('aria-haspopup', 'dialog');
      return b;
    }
    anadir.setAttribute('aria-haspopup', 'dialog');

    function abrir(indice) {
      if (indice < 1 || indice >= maximo || dialogo.open) return;
      const actual = seleccion[indice];
      nombreDialogo.textContent = actual ? 'Cambiar ' + actual.nombre : 'Elige una pieza';
      const ocupados = new Set(seleccion.filter(Boolean).map(p => p.sku));
      listaDialogo.replaceChildren();
      for (const p of opciones) {
        if (ocupados.has(p.sku)) continue;
        const b = boton('opcion', 'Elegir ' + p.nombre + ', ' + precio(p.precioObjetivoCOP), () => {
          seleccion[indice] = p;
          dialogo.close();
          pintar(indice);
        });
        b.append(foto(p), datos(p), icono('sumar'));
        listaDialogo.append(b);
      }
      dialogo.showModal();
      listaDialogo.scrollTop = 0;
    }

    function retirar(indice) {
      if (seleccion.length === 4) seleccion.splice(indice, 1);
      else seleccion[indice] = null;
      pintar(indice);
    }

    function pintar(foco) {
      const elegidas = seleccion.filter(Boolean);
      const cantidad = elegidas.length;
      anadir.hidden = cantidad !== 3 || maximo < 4;
      fila.dataset.columnas = seleccion.length;
      fila.replaceChildren();
      seleccion.forEach((p, indice) => {
        const espacio = crear('div', 'pieza');
        const hueco = crear('div', 'marco');
        let control;
        if (!p) {
          control = selector('vacio', 'Elegir la pieza ' + (indice + 1), indice);
          control.append(icono('sumar'), crear('span', 'enlace', 'Elegir pieza'));
          hueco.append(control);
          espacio.append(hueco);
        } else {
          const acciones = crear('div', 'acciones');
          if (!indice) {
            hueco.append(foto(p));
            acciones.append(crear('span', 'principal', 'Principal'));
          } else {
            const cambiar = 'Cambiar ' + p.nombre;
            const imagen = crear('label', 'ver');
            imagen.htmlFor = uid + '-cambio-' + indice;
            imagen.append(foto(p));
            hueco.append(imagen);
            control = selector('cambiar', cambiar, indice);
            control.id = imagen.htmlFor;
            control.append(crear('span', 'enlace', 'Cambiar'));
            const quitar = boton('quitar', 'Retirar ' + p.nombre + ' del conjunto', () => retirar(indice));
            quitar.append(icono('quitar'));
            acciones.append(control, quitar);
          }
          espacio.append(hueco, datos(p), acciones);
        }
        if (control) control.dataset.indice = indice;
        fila.append(espacio);
      });
      const total = elegidas.reduce((suma, p) => suma + Number(p.precioObjetivoCOP), 0);
      const indicacion = cantidad < 3
        ? (cantidad === 2 ? 'Elige una pieza más' : 'Elige dos piezas más')
        : 'Total de ' + cantidad + ' piezas';
      resumen.replaceChildren(crear('span', 'cantidad', indicacion), crear('span', 'total', precio(total)));
      comprar.disabled = cantidad < 3;
      if (foco) {
        const siguiente = fila.querySelector('[data-indice="' + foco + '"]') || anadir;
        siguiente.focus({preventScroll: true});
        siguiente.scrollIntoView({block: 'nearest'});
      }
    }
    pintar();
  };
})();
