# LicitaLens · Chile

Panel offline para que una pyme compare frecuencia, monto y concentración de compras por categoría, región y organismo. Trabaja con historia agregada. No busca licitaciones ni determina elegibilidad.

## Demo reproducible

Abre index.html con doble clic en un navegador moderno. En macOS puedes ejecutar desde la carpeta del proyecto

    open index.html

1. Verifica las 433 órdenes sintéticas por $365.080.000 CLP de 2025.
2. Selecciona Informática y Biobío. Quedan 47 órdenes por $59.690.000. Centro Delta compró en 10 meses y Escuela Delta en 9.
3. Elige Centro Faro para ver una combinación vacía. Pulsa Limpiar para recuperar la vista anual.

## Cómo leer los resultados

Cada fila de demo() en motor.js representa una orden de una categoría, en pesos chilenos. Un mes activo tiene al menos una orden. La cuota del mayor organismo divide su gasto por el total filtrado. Cada ranking distribuye el mismo total entre sus filas.

K-means unidimensional separa los 12 montos mensuales en dos grupos, partiendo del mínimo y el máximo. Incluye ceros y omite la clasificación si todos son iguales. El grupo superior es relativo a los filtros. Incluso diferencias pequeñas pueden producir dos grupos y los extremos pueden dominar el resultado.

## Fuentes y límites

Simulación determinista propia al 31 de diciembre de 2025, tres regiones, tres categorías y seis organismos ficticios. El generador duplica los montos en marzo y diciembre. Los patrones son artificiales y no permiten estimar demanda real, estacionalidad ni adjudicaciones futuras.

[ChileCompra](https://www.chilecompra.cl/datos-abiertos/) y [descargas](https://datos-abiertos.chilecompra.cl/descargas) son referencias para una futura validación. No hay importador, datos oficiales, credenciales ni datos personales. Antes de integrar datos reales habría que verificar permisos, estados, moneda y duplicación de órdenes con múltiples líneas.

## Pruebas y licencias

    node --test test.js
    sh browser.sh

La primera usa Node.js 22 (node:test y node:assert). La segunda requiere Google Chrome en /Applications de macOS y usa un perfil temporal. Carga index.html#test, comprueba filtros, estado vacío y reinicio y muestra PASS si todo funciona.

Código y simulación originales bajo MIT (LICENSE). Sin paquetes ni recursos externos incluidos. Se usan las API estándar del navegador. Herramientas opcionales de prueba no redistribuidas: [Node.js, MIT y avisos de terceros](https://github.com/nodejs/node/blob/main/LICENSE) y [Google Chrome, términos de Google](https://www.google.com/chrome/terms/).
