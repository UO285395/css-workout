# CSS Workout

Editor visual para ajustar los espaciados y tamaños de un prototipo arrastrando con el ratón, sin escribir CSS. Al terminar, copias el CSS generado y lo pegas en el prototipo.

Pensado para gente que entiende qué es un margen o un relleno pero no escribe CSS a diario.

## Cómo se usa

1. Carga el script en el prototipo (ver abajo). Aparece un panel abajo a la derecha.
2. Haz clic en cualquier elemento para seleccionarlo. «↑ Padre» sube al contenedor.
3. Elige una pestaña:
   - **Espaciado:** arrastra las zonas naranjas (margen) y verdes (relleno) de cada lado.
   - **Tamaño:** arrastra los tiradores azules del borde derecho, inferior o la esquina.
   - **Texto:** tamaño de letra, grosor, fuente, interlineado, espacio entre letras, color del texto y del fondo, alineación, cursiva, subrayado y mayúsculas. Si el elemento mide lo mismo que su texto (un botón, un enlace, un logo), alinear mueve el elemento entero dentro de su contenedor.
   - **Alineación:** coloca los elementos de dentro uno debajo de otro, en fila o en columna; repártelos y alinéalos en horizontal y vertical, y ajusta la separación entre ellos. Si el contenedor del elemento lo coloca en fila, columna o cuadrícula, también puedes cambiar su **orden** (primero, antes, después, último) sin tocar el HTML. En una **cuadrícula** eliges el número de columnas, la separación entre columnas y filas (también arrastrando los huecos morados) y cuántas columnas ocupa cada hijo.

   - **Bordes:** tipo de línea, grosor y color del borde; radio de las esquinas (todas a la vez o cada una) y una sombra que se ajusta libremente (desplazamiento, difuminado, tamaño, opacidad, color, dentro o fuera). El grosor y el radio se pegan a los que ya usa la página, y sus sombras aparecen como muestras para reutilizarlas. Dar grosor o color a un elemento sin borde le añade una línea continua en el mismo paso de deshacer.

   Los valores numéricos se pueden escribir o ajustar arrastrando a izquierda o derecha sobre su nombre.
   **Hover**, junto a «↑ Padre», edita cómo se ve el elemento al pasar el ratón por encima: lo muestra en ese estado mientras ajustas y el CSS sale como `:hover`.
   **🗑** (o la tecla `Supr`) elimina el elemento de la vista para ver cómo queda la página sin él. Solo se oculta mientras editas: no sale en el CSS copiado. Se deshace con `Ctrl+Z` o quitándolo de la lista de cambios.
4. Elige si el cambio se aplica a **todos los elementos con esa clase** o **solo a ese**.
5. Pulsa **Copiar CSS** y pégalo al final de la hoja de estilos del prototipo.

Atajos: `Alt` arrastra sin imán; con un elemento seleccionado, `Alt` sobre otro mide la distancia hasta él (o hasta los bordes de su contenedor y de la ventana) · `Shift` va de 8 en 8 px · `Esc` suelta la selección · flechas: `↑` contenedor, `↓` primer hijo, `←` `→` hermanos · `Supr` elimina el elemento de la vista · `Ctrl+Z` / `Ctrl+Shift+Z` deshacer y rehacer.

Un clic sin arrastrar sobre las zonas de color o los tiradores selecciona lo que hay debajo, así que con un contenedor seleccionado puedes elegir directamente a sus hijos. En la lista de cambios, pulsar un cambio selecciona el elemento al que afecta.

«Usar página» desactiva la selección para poder navegar el prototipo con normalidad.

### Móvil y tableta

Los botones **Escritorio · Tableta 768 · Móvil 375** del panel eligen para qué tamaño de pantalla ajustas. Funciona como Webflow:

- **Escritorio** edita la página en la ventana real, y los cambios valen para todos los tamaños.
- **Tableta** y **Móvil** muestran la página a 768 o 375 px dentro de un marco, y editas ahí. Los cambios se guardan dentro de su `@media` (`max-width: 1023px` y `max-width: 767px`) y valen para ese tamaño y los menores.

El elemento seleccionado se mantiene al cambiar de tamaño. En la lista de cambios, los de tableta y móvil llevan su etiqueta, y el CSS copiado los agrupa en sus `@media` después de las reglas generales.

«Antes», junto a Copiar CSS, muestra la página original sin tus cambios y oculta el panel, para enseñar la diferencia. «Volver a mis cambios» o `Esc` los vuelve a mostrar; no se pierde nada.

### El imán

Como los prototipos no siempre tienen una escala de espaciado fija, al arrastrar el valor se «pega» a los espaciados que ya usa la página (márgenes, rellenos y gaps de todos sus elementos) cuando pasa a menos de 3 px. Así no aparecen valores sueltos como 17 px. El aviso «ya usado en la página» indica cuándo ha ocurrido.

### Colores

- **Cuentagotas:** el botón con la pipeta, junto a cada color (texto, fondo, borde, sombra), toma el color de cualquier punto de la pantalla, incluso fuera del navegador, lo aplica al elemento y copia su código. Sin nada seleccionado, «Tomar un color» solo copia el código. Funciona en Chrome y Edge, los navegadores que tienen cuentagotas.
- **Colores de la página:** sin nada seleccionado, el panel muestra los colores escritos en las hojas de estilo del prototipo. Cambiar uno lo cambia en todas las reglas que lo usan, variables incluidas, en un solo paso de deshacer, y sale en el CSS copiado.

### Variables CSS

Si el prototipo define variables (`--espacio-m: 16px`, `--azul: #2563eb`), el editor las aprovecha:

- Sus longitudes también hacen de imán. Si el arrastre cae justo en el valor de una variable, el CSS usa `var(--espacio-m)` en lugar de los píxeles, y la etiqueta lo indica.
- Junto a los colores de la pestaña Texto aparecen muestras con las variables de color. Pulsar una aplica `var(--azul)`.

### Colores de la página

Junto a cada color (texto, fondo, borde) aparecen como muestras los colores que ya usa la página, de más a menos usado. Las muestras redondas son variables de color y las cuadradas, colores sueltos; si un color ya tiene variable, solo aparece la variable.

Solo se leen las hojas de estilo del mismo dominio; las de otro dominio no se pueden leer desde la página.

### Qué CSS se genera

```css
/* CSS Workout: 2 cambios */
.card {
  padding-top: 24px; /* antes: 16px */
}

#hero {
  width: 640px; /* antes: 600px */
}
```

Mientras editas, los cambios se aplican con `!important` en una hoja de estilos aparte para verse por encima del CSS del prototipo. El CSS copiado no lleva `!important`: si al pegarlo no se aplica, es que otra regla del prototipo es más específica.

Los cambios se guardan en el navegador por cada URL, así que sobreviven a recargas.

## Cargar el script en un prototipo

La versión publicada vive en GitHub Pages: <https://uo285395.github.io/css-workout/>. Allí está el botón para arrastrar a la barra de marcadores y una demo.

- **Como marcador:** arrastra el botón de la portada a la barra de marcadores y púlsalo en cualquier prototipo. Pulsarlo otra vez cierra el editor.
- **Dentro del prototipo:** añade al HTML

  ```html
  <script src="https://uo285395.github.io/css-workout/css-workout.js"></script>
  ```

Cada push a `main` vuelve a publicar la web (`.github/workflows/pages.yml`, que usa `scripts/build-site.mjs`).

## Desarrollo

```bash
npm run dev          # abre demo/index.html con el editor cargado desde src/
npm test             # pruebas unitarias (Vitest)
npm run test:e2e     # pruebas en navegador (Playwright) sobre la demo
```

| Archivo | Qué hace |
| --- | --- |
| `src/editor.ts` | Selección, capa de tiradores, arrastre y panel |
| `src/box.ts` | Medidas de la caja (margen, relleno, borde) de un elemento |
| `src/snapping.ts` | Imán a los espaciados de la página |
| `src/styleprops.ts` | Propiedades de texto y alineación: etiquetas, lectura de valores, fuentes y tamaños de la página |
| `src/changes.ts` | Cambios, deshacer/rehacer y generación del CSS |
| `src/selector.ts` | Selectores por clase o únicos para un elemento |
| `src/borders.ts` | Sombras (lectura y CSS) y grosores, radios y sombras que ya usa la página |
| `src/palette.ts` | Colores de las hojas de estilo y dónde se usan, para cambiarlos en toda la página |
| `src/styles.ts` | Estilos del panel (dentro de un Shadow DOM) |

## Límites conocidos

- Los valores numéricos se generan en píxeles.
- En contenedores con cuadrícula (`grid`) solo se ajusta la separación.
- Los cambios no se aplican dentro de iframes ni de Shadow DOM del prototipo.
- En elementos en línea (`display: inline`, como un `span` o un enlace suelto) el ancho, el alto y los márgenes verticales no tienen efecto. Al cambiarlos, el editor añade `display: inline-block` en el mismo paso de deshacer y lo incluye en el CSS copiado.
