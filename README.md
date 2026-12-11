# Destino Abierto

**Sitio publicado: [https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-8/](https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-8/)**

Destino Abierto compara dos países lado a lado. Cuando uno escoge a dónde irse de intercambio o de viaje termina con varias pestañas abiertas y copiando datos a mano en una hoja, y ahí es fácil equivocarse. Aquí se escogen dos países y se ven con los mismos datos y en el mismo orden; las filas donde son distintos quedan marcadas.

![Portada de Destino Abierto](docs/evidencias/capturas/inicio-escritorio.png)

## Integrantes

| Nombre | Usuario de GitHub | Qué hizo |
|---|---|---|
| Steven Gomez | Sgomez633 | Estructura del proyecto, catálogo interactivo (búsqueda, filtros, paginación), favoritos en las tarjetas |
| Juan Pablo Godoy | Godoy1008 | Formulario de contacto, página 404, página de Favoritos, botón Guardar del detalle, documentación, README y publicación |

Grupo 541A · Programación IV — Frontend · UNIAJC · 2026

## Pantallas

| Ruta | Qué hace |
|---|---|
| `/` | Inicio: qué es el sitio, tres destinos para empezar y cómo funciona |
| `/catalogo` | Todos los países con búsqueda, filtros por región, idioma y moneda, conteo y paginación |
| `/catalogo/COL` | Detalle de un país (una página por país con `getStaticPaths`) y botón Guardar |
| `/detalle?a=COL&b=JPN` | Comparación lado a lado de dos países |
| `/favoritos` | Los países guardados en este navegador |
| `/contacto` | Formulario validado con JavaScript |
| `/acerca-de` | El problema, las decisiones y los créditos de la API |
| `/estados` | Referencia de los cuatro estados: cargando, con datos, vacío y error |
| cualquier otra | Página 404 propia con un enlace al catálogo |

## La API

Los datos salen de [REST Countries](https://restcountries.com) (versión 5). Se piden en `src/services/api.js` **al construir el sitio**, no en el navegador, así la clave nunca llega al visitante. La función `adaptarPais()` convierte cada país de la API a la forma del proyecto.

| Campo en la página | Campo de la API | Cómo se obtiene |
|---|---|---|
| Código (va en la dirección) | `codes.alpha_3` | Directo |
| Nombre | `names.translations.spa.common` | Directo; si no viene, `names.common` |
| Bandera | `flag.url_svg` | Directo; si no viene, imagen "Bandera no disponible" |
| Capital | `capitals[].name` | Directo; si no tiene, "Dato no disponible" |
| Región | `region` | Traducida: Americas → América… |
| Población | `population` | Con puntos de miles y "aprox." |
| Idiomas | `languages[].bcp47` | Traducidos con `Intl.DisplayNames` |
| Moneda | `currencies[]` | "peso colombiano (COP, $)" |
| Husos horarios | `timezones` | Directo |
| Diferencia con Colombia y lugares | No vienen en la API | `src/data/Paises_lugares_y_diferencia_horaria.json`, hecho por nosotros |

**Si la API no responde**, falta la clave o la dirección está mal, el build no se rompe: sale `[api] No se pudo leer REST Countries (...). Uso los datos de prueba.` y el sitio se arma con los 6 países de `src/data/datos-de-prueba.js`.

La clave va en un archivo `.env` (no se sube a GitHub):

```
RESTCOUNTRIES_KEY=su-clave
```

## JavaScript en el navegador

- **Catálogo:** búsqueda por nombre, capital o idioma sin importar tildes ni mayúsculas; filtros por región, idioma y moneda que se combinan con la búsqueda; conteo de resultados; estado "sin resultados" con salida; paginación de 12 en 12.
- **Favoritos:** el corazón de cada tarjeta y el botón Guardar del detalle guardan el código del país en `localStorage` (`src/scripts/favoritos.js`). La página Favoritos muestra lo guardado y avisa si está vacía.
- **Comparación:** lee `?a=` y `?b=` de la dirección y cambia los dos países sin volver a llamar a la API.
- **Contacto:** valida cada campo, escribe el error debajo, marca `aria-invalid` y lleva el foco al primer campo con error.

Patrón usado: un **estado** y una función `mostrar()` que dibuja a partir de ese estado. Las tarjetas ya vienen en el HTML; JavaScript solo decide cuáles se ven.

## Cómo correrlo

```
git clone https://github.com/Frontend-programacion-IV-UNIAJC/frontend-programacion-iv-crear-repo-group-8.git
cd frontend-programacion-iv-crear-repo-group-8
npm install
npm run dev
```

Abrir http://localhost:4321/frontend-programacion-iv-crear-repo-group-8/

## Cómo se publica

El sitio se construye en el computador y la carpeta `dist/` se sube a la rama **gh-pages** con el paquete `gh-pages`. Siempre desde `main` actualizado:

```
git switch main
git pull
npm install
npm run deploy
```

- `astro.config.mjs` tiene `site` y `base: "/frontend-programacion-iv-crear-repo-group-8/"` (el nombre del repositorio). Por eso todos los enlaces usan `${base}`.
- `public/.nojekyll` evita que GitHub Pages ignore la carpeta `_astro` (sin él, el sitio sale sin estilos). `--dotfiles` hace que ese archivo se suba.
- En GitHub, Settings → Pages: Deploy from a branch, rama `gh-pages`, carpeta `/ (root)`.
- Si sale "Filename too long": `$env:CACHE_DIR = "$env:TEMP\ghp"; npm run deploy`

## Estructura

```
├── docs/                  briefing, acta, wireframe, mockup, prototipo, guía de interfaz y evidencias
├── public/                .nojekyll, favicon e imágenes
└── src/
    ├── components/
    │   ├── catalogo/      Card, CardGrid, BarraDeBusqueda, Filtros, Paginacion, Comparador
    │   ├── layout/        Header, Footer
    │   └── ui/            Boton, Etiqueta, Estado, Esqueleto
    ├── data/              datos de prueba y JSON de diferencia horaria y lugares
    ├── layouts/           Layout.astro
    ├── lib/               reglas de la comparación y datos extra
    ├── pages/             index, catalogo, catalogo/[id], detalle, favoritos, contacto, acerca-de, estados, 404
    ├── scripts/           favoritos.js
    ├── services/          api.js
    └── styles/            variables.css y global.css
```

## Accesibilidad

- `lang="es"`, un solo `h1` por página y títulos en orden (con `h2` solo para lectores donde no se ve).
- Enlace "Saltar al contenido" y foco visible en todo.
- Todo funciona con teclado: buscador, filtros, corazones, páginas y formulario.
- Imágenes con `alt`; las decorativas con `aria-hidden`.
- Formulario: cada campo con `label`; errores con `aria-describedby` y `aria-invalid`; el mensaje de éxito con `role="status"`.
- Botones de guardar y filtros con `aria-pressed`; conteo con `role="status"`.
- Contraste revisado con Lighthouse (se oscurecieron el naranja de los botones y el gris de los rótulos).

## Rendimiento

Lighthouse en modo móvil sobre la página publicada. Los informes están en `docs/evidencias/lighthouse/`.

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|---|
| Inicio | 100 | 100 | 100 | 100 |
| Catálogo | 100 | 100 | 100 | 100 |
| Detalle (Colombia) | 99 | 100 | 100 | 100 |
| Comparación | 100 | 100 | 100 | 100 |
| Favoritos | 100 | 100 | 100 | 100 |
| Contacto | 100 | 100 | 100 | 100 |
| Acerca de | 100 | 100 | 100 | 100 |
| 404 | — | — | — | — |

La 404 no tiene nota: Lighthouse no analiza páginas que responden con código 404.

Qué se hizo: sitio estático (sin servidor), imágenes con `width` y `height`, las tres primeras tarjetas cargan de inmediato y las demás con `loading="lazy"`, el estado vacío de Favoritos visible desde el principio para que la página no salte.

## Decisiones de diseño

- Comparar dos países en una sola pantalla, sin saltar entre páginas: es el problema del briefing.
- Los mismos datos en el mismo orden en el detalle y en la comparación.
- Las filas distintas se marcan con ≠ y la palabra "Distinto", no solo con color.
- Un dato que no existe dice "Dato no disponible"; lo estimado (población, diferencia horaria) dice "aprox.".
- Paginación con "Página X de Y" en vez de 17 botones, para que quepa en 320 px.
- Filtro de región con botones (son pocas) e idioma y moneda con listas (son más de 100).

## Documentación

Ver [docs/](docs/README.md): briefing, acta de cierre, wireframes, mockups, [prototipo](docs/05-prototipo/README.md), guía de interfaz y evidencias.

## Créditos

- Datos de los países: [REST Countries](https://restcountries.com), versión 5.
- Banderas: servidas por REST Countries.
- Diferencia horaria con Colombia y lugares imperdibles: preparados por el equipo.
- Hecho con [Astro](https://astro.build) y CSS propio.
