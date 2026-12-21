# DEIMOS

[Ver la colección interactiva](https://yosoysamuelacuna.com/deimos/)

Esta presentación previa reúne 15 relojes automáticos, 10 pares de lentes, 10 bolsos y 10 carteras. Las 45 fichas disponen de una dirección propia. Cada una incluye variantes, conjuntos de tres o cuatro piezas, vista tridimensional, detalles de construcción y preguntas frecuentes.

## Uso

Abre `index.html` en un navegador moderno. Para conservar la bolsa y los favoritos entre páginas, usa la versión HTTPS o un servidor estático local. En la raíz del repositorio puedes ejecutar `python3 -m http.server 8000` y abrir [la versión local](http://localhost:8000/). WebGL 2 permite manipular los modelos. Las fotografías permanecen disponibles si el navegador no lo admite.

## Catálogo y publicación

- `fuente/datos.json` contiene los datos de diseño, las opciones y los precios de referencia en pesos colombianos. El SKU identifica cada pieza. El parámetro de URL `variante` conserva la elección al compartir una ficha.
- `fuente/crear.cjs` genera las páginas y `catalogo.js`. Ejecuta `node fuente/crear.cjs` después de modificar los textos o los precios. Las imágenes se distribuyen ya preparadas.
- `fuente/relojeria` y `fuente/objetos` contienen el código Three.js del despiece y de los visores. Para compilar todas las páginas y los dos visores, ejecuta `npm ci` y después `npm run build` dentro de `fuente`, con Node 20 o posterior.
- `node fuente/verificar.cjs` revisa las rutas, los SKU, las variantes y los archivos necesarios.
- GitHub Pages sirve la raíz de `main`. El sitio funciona dentro del subdirectorio `/deimos/`.

## Alcance de esta presentación

Los modelos y las dimensiones son ilustrativos. Los precios, calibres, materiales, ajustes de las correas y propiedades técnicas están pendientes de validación. La bolsa guarda y comparte una selección. No procesa pedidos ni pagos. Los favoritos, las reseñas y las fotos adjuntas se guardan únicamente en el navegador. Las imágenes de entrega son escenas generadas con IA, identificadas en cada ficha.

En la migración a Shopify se deben conservar los identificadores por referencia y variante, validar precios, inventario y condiciones de venta, y conectar la bolsa y las reseñas a servicios reales.

## Créditos

Imágenes de concepto de DEIMOS y escenas editoriales creadas con asistencia de IA. La textura de [Marte de Solar System Scope](https://www.solarsystemscope.com/textures/) se usa bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), con proyección esférica, iluminación y tratamiento cromático propios. [NASA Science](https://science.nasa.gov/mars/moons/deimos/) documenta la órbita de Deimos. El código de los visores incluye [Three.js](https://threejs.org/) con [licencia MIT](fuente/THREE-LICENSE.txt).
