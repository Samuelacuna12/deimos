# Visor DEIMOS

## Compilación

Con Node.js 18 o posterior, abre una terminal en esta carpeta y ejecuta

```sh
npm install
npm run build
```

La carpeta `dist/` contendrá `mecanismo.js` y `mecanismo.css`. Puedes indicar otro destino con `npm run build -- ./destino`. Three.js y las geometrías de los 15 modelos se incluyen en el archivo JavaScript. No se necesitan CDN ni servidor local.

## Integración

Carga ambos archivos en la página. La sección de despiece necesita un contenedor a todo el ancho sin ancestros que capturen el desplazamiento. Define la altura o la relación de aspecto del visor pequeño.

```html
<link rel="stylesheet" href="mecanismo.css">
<div id="pulso" style="aspect-ratio:1"></div>
<div id="mecanismo"></div>
<script src="mecanismo.js"></script>
<script>
  const reloj = { sku: "DM-C13" }
  const pulso = document.getElementById("pulso")
  const escena = document.getElementById("mecanismo")
  const quitarPulso = window.deimosPulso(pulso, reloj, "negro")
  const quitarEscena = window.deimosMecanismo(escena, reloj)

  function cambiarCorrea(id) {
    for (const root of [pulso, escena]) {
      root.dispatchEvent(new CustomEvent("deimos:correa", { detail: id }))
    }
  }
</script>
```

Los identificadores de correa se encuentran en `correas.json`. Los brazaletes A, B, C y D corresponden a la familia de cada referencia. Al retirar los visores de la página, llama a `quitarPulso()` y `quitarEscena()` para liberar recursos.

Si falta WebGL 2, los visores usan las fotografías de `media/relojes/<SKU>-frente.webp` y `media/relojes/<SKU>-reverso.webp`, relativas a la base del documento. También puedes proporcionar `imagenes.frente.src` e `imagenes.reverso.src` en el objeto del reloj. Las fotografías se distribuyen por separado.

La geometría y la animación ilustran el funcionamiento de los relojes. Las cotas de fabricación requieren validación.
