# DEIMOS

[Ver la colección interactiva](https://yosoysamuelacuna.com/deimos/)

Esta presentación previa reúne 15 relojes automáticos, 10 pares de lentes, 10 bolsos y 10 carteras. Las 45 fichas disponen de una dirección propia. Cada una incluye variantes, opciones de compra de dos o tres piezas, complementos, vista tridimensional, detalles de construcción y preguntas frecuentes.

[Luxury](https://yosoysamuelacuna.com/deimos/relojes/luxury/) agrupa los cinco modelos de gama alta. [Esenciales](https://yosoysamuelacuna.com/deimos/relojes/esenciales/) reúne los otros diez. El menú, la portada, el buscador y las sugerencias distinguen las dos colecciones. Las direcciones individuales se conservan.

La portada sigue a Ónix desde la esfera hasta el mecanismo y continúa con el universo ecuestre de la colección. Los movimientos de cámara responden al desplazamiento de la página.

## Vistas de producto

Los bolsos se dividen en cinco modelos de diario y cinco de viaje. Cada versión de bolsos, carteras y lentes tiene una vista frontal y otra posterior en `media/estudio/`. Se muestran imágenes de concepto generadas con IA. Para ver el despiece se debe activar «Explorar en 3D». El visor es una aproximación interactiva.

Las dos colecciones presentan los 15 relojes en tres cuartos. Cada ficha ofrece seis configuraciones de correa. Los frentes originales y los reversos están en `media/relojes/`. Las vistas en ángulo y las 75 variantes adicionales se encuentran en `media/sesion/`. Son imágenes de concepto generadas con IA y algunos detalles pueden variar. La vista frontal y el detalle de la correa cambian con la selección. El ángulo y el reverso conservan la configuración de origen.

## Promociones de prueba

La bolsa aplica un 20 % a dos piezas y un 30 % desde tres. Admite mezclar categorías y repetir modelos. Las nueve opciones de correa adicional se cobran aparte y quedan fuera del cálculo. Las fichas proponen combinaciones editables. La lógica compartida está en `promociones.js`.

## Uso

Abre `index.html` en un navegador moderno. Para conservar la bolsa y los favoritos entre páginas, usa la versión HTTPS o un servidor estático local. En la raíz del repositorio puedes ejecutar `python3 -m http.server 8000` y abrir [la versión local](http://localhost:8000/). WebGL 2 permite manipular los modelos. Las fotografías permanecen disponibles si el navegador no lo admite.

## Catálogo y publicación

- `fuente/datos.json` contiene los datos de diseño, las opciones y los precios de referencia en pesos colombianos. El SKU identifica cada pieza. El parámetro de URL `variante` conserva la elección al compartir una ficha.
- `fuente/crear.cjs` genera las páginas y `catalogo.js`. Ejecuta `node fuente/crear.cjs` después de modificar los textos o los precios. Las imágenes se distribuyen ya preparadas.
- `fuente/relojeria` y `fuente/objetos` contienen el código Three.js del despiece y de los visores. Para compilar todas las páginas, los visores y la secuencia de portada de `fuente/cine`, ejecuta `npm ci` y después `npm run build` dentro de `fuente`, con Node 20 o posterior.
- `node fuente/verificar.cjs` comprueba las promociones y revisa las rutas, los SKU, las variantes y los archivos necesarios.
- GitHub Pages sirve la raíz de `main`. El sitio funciona dentro del subdirectorio `/deimos/`.

## Alcance de esta presentación

Los modelos y las dimensiones son ilustrativos. Los precios, calibres, materiales, ajustes de las correas y propiedades técnicas están pendientes de validación. La bolsa guarda y comparte una selección. No procesa pedidos ni pagos. Los favoritos, las reseñas y las fotos adjuntas se guardan únicamente en el navegador. Con el modo de presentación activado se muestran 45 reseñas ficticias, una por referencia, y cinco escenas de entrega creadas con IA por familia, siempre identificadas como ejemplos. Este modo se activa con el botón en el pie de página o con `?presentacion=1` y se desactiva con el mismo botón o con `?presentacion=0`. Se conserva durante la sesión de esa pestaña. Las vistas de calibre muestran el movimiento aislado, aparte del reverso de cada modelo.

En la migración a Shopify se deben conservar los identificadores por referencia y variante, validar precios, inventario y condiciones de venta, y conectar la bolsa y las reseñas a servicios reales.

## Créditos

Imágenes de concepto de DEIMOS y escenas editoriales creadas con asistencia de IA. La textura de [Marte de Solar System Scope](https://www.solarsystemscope.com/textures/) se usa bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), con proyección esférica, iluminación y tratamiento cromático propios. [NASA Science](https://science.nasa.gov/mars/moons/deimos/) documenta la órbita de Deimos. El código de los visores incluye [Three.js](https://threejs.org/) con [licencia MIT](fuente/THREE-LICENSE.txt).
