# Guía de interfaz
 
Todos los valores salen de `src/styles/variables.css`. Ningún componente escribe un color, un tamaño o un espacio a mano: si hay que cambiar uno, se cambia la variable.
 
## Colores
 
| Variable | Valor | Uso |
|---|---|---|
| `--color-marca` | #e4572e | Símbolo de la marca, bordes y detalles. No se usa para texto pequeño (contraste 3,6:1) |
| `--color-marca-oscuro` | #b5452a | Botón principal, filtro activo, enlace "Saltar al contenido" (5,3:1 con blanco) |
| `--color-marca-suave` | #fceeea | Fondo de la página activa del menú y del botón Guardado |
| `--color-secundario` | #1b3a5c | Azul de apoyo |
| `--color-texto` | #191919 | Texto principal |
| `--color-texto-suave` | #666b73 | Textos de apoyo |
| `--color-texto-tenue` | #6b7079 | Rótulos pequeños (4,9:1 sobre blanco) |
| `--color-error` | #b52629 | Errores del formulario y estado de error |
| `--color-exito` | #1e6b3a | Mensaje de "Gracias" del formulario |
 
## Tipografía
 
- Títulos: `--fuente` (Iowan Old Style, Palatino, Georgia): una serif que da tono de guía de viaje.
- Texto: `--fuente-texto` (la del sistema: Segoe UI, Roboto…): se lee bien y no hay que descargar fuentes.
- Tamaños: de `--texto-xs` (0,75 rem) a `--texto-xxl` (2,75 rem). El cuerpo nunca baja de 16 px (`--texto-base`).
 
## Espacios y bordes
 
- Escala de espacios: `--esp-1` (4 px) a `--esp-7` (72 px). Siempre se usa la escala, nunca un número suelto.
- Bordes redondeados: `--radio-s` (8 px) botones y campos, `--radio-m` (14 px) tarjetas, `--radio-pildora` etiquetas y filtros.
- Ancho máximo de la página: `--ancho-maximo` (1180 px). Ancho de lectura: `--ancho-lectura` (68 caracteres).
 
## Componentes
 
| Componente | Dónde está | Para qué |
|---|---|---|
| Boton | src/components/ui | Botón o enlace con apariencia de botón: primario, secundario y fantasma. Mínimo 44 px de alto |
| Etiqueta | src/components/ui | Píldora de dato: población, idioma |
| Estado | src/components/ui | Vacío y error: ícono, título, mensaje y una salida |
| Esqueleto | src/components/ui | Estado cargando con la forma de la tarjeta |
| Card y CardGrid | src/components/catalogo | Tarjeta de un país y la rejilla |
| BarraDeBusqueda, Filtros, Paginacion | src/components/catalogo | Controles del catálogo |
| Comparador | src/components/catalogo | Formulario para elegir dos países |
 
## Reglas
 
- Cada pantalla con datos tiene cuatro estados: cargando, con datos, vacío y error (ver `/estados`).
- Lo que es diferente se marca con símbolo y texto (≠ Distinto), no solo con color.
- Todo control mide al menos 44 px: es lo que un dedo acierta.
- El foco siempre se ve (`:focus-visible` en `global.css`).
