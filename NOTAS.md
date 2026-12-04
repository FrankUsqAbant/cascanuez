# Cascanuez — demo de diseño (abanto.dev)

> Demo de diseño por abanto.dev · **no es el sitio oficial**. La franja fija de arriba y la del pie enlazan a https://frank-abanto.pages.dev/ (nunca a abanto.dev).
> Estado: **publicado** en https://frankusqabant.github.io/cascanuez/ · repo https://github.com/FrankUsqAbant/cascanuez. Frank aprobó publicar con «si dale porfavor», con el logo del negocio como está.

## Stack
- Vite 6 + React 19 + TypeScript + Tailwind 4. GSAP + ScrollTrigger + Lenis. Con `prefers-reduced-motion` no se inicia nada: sin Lenis ni revelados, la hoja y la barra aparecen sin deslizar, solo cambia el estado.
- Base de GitHub Pages: `/cascanuez/` (sobreescribible con `VITE_BASE`). `npm run dev` sirve en **:5177** en la raíz (`vite --port 5177 --strictPort`).
- `npm run build` → `dist/` + `404.html`. `npm run preview` → :4177 bajo `/cascanuez/`.
- Tokens en `src/tokens.css` (primitivos del Figma, modos `data-modo="crema" | "bosque"`, espacios, radios, sombras Hoja/Etiqueta, duraciones). Datos y carta en `src/data/negocio.ts`. Estado del Jardín (filtro, mezcla, tamaño, URL) en `src/lib/jardin.tsx`. Trama botánica (misma geometría SVG del Figma) en `src/lib/trama.ts`. Movimiento en `src/lib/motion.ts`.
- Fuentes autoalojadas en `public/fonts/`: Fraunces variable con eje `opsz` (normal e itálica) y Karla variable; licencias OFL incluidas. `font-optical-sizing: auto`, como el Figma.

## Fuente de diseño
Figma de Artemisa: https://www.figma.com/design/Fw8wJC9l7kNO81kSTNeJnz
- Escritorio 1440: 5:291 · Móvil 390: 7:27 · Notas 11:930 · Handoff 11:763 · Lógica 11:708.
- Prototipo «Jardín de infusiones»: M0 10:2494 → G1 10:2495 → G2 10:2708 → G3 10:2830 / G4 10:2831 → G5a 10:2886 / G5b 10:2936.
- Breakpoints: móvil < 768 (frame 7:27, barra fija) · 768–899 (estructura móvil a más ancho; Jardín en lista + hoja) · ≥ 900 Jardín con panel y rejilla · ≥ 1100 escritorio completo (5:291; contenido máx. 1312, centrado hasta 1920).

## Lógica (11:708) implementada
- 23 mezclas `{ n, nombre, ingredientes, familias[] }`, precio único: tetera chica S/ 14, grande S/ 22. Total = precio del tamaño, formato «S/ 14» (espacio fino tras S/).
- Filtros: chips de selección única «Todas» + 5 familias con cuenta (Con té 6 · Floral 12 · Frutal y cítrico 11 · Especiado 9 · Andino 10). `<button aria-pressed>`. Contador en `aria-live="polite"`. Móvil: fila deslizable y la familia activa pasa al 2.º lugar (la fila vuelve al inicio para que se vea). Escritorio: chips en wrap.
- Selección: escritorio marca la etiqueta «Elegida» y actualiza en sitio el panel «Tu tetera» (sticky si la ventana mide ≥ 860 px de alto; si no, estático para que no se corte). Por defecto el panel muestra Coca de Altar, como el frame 5:291.
- Móvil: la fila abre la hoja «Tetera servida» (`role="dialog"`, `aria-modal`, foco al nombre, foco atrapado). Cierra con ×, velo o Esc y devuelve el foco a la fila. «Servir mi tetera» → tarjeta «Tu tetera» (G5a/G5b) con nombre, ingredientes, tamaño, total y enlaces a Deliver Cajamarca y Rappi (`target=_blank`, `rel=noopener noreferrer`). «Elegir otra infusión» vuelve al Jardín.
- Selector de tetera = radiogroup de 2 opciones (chica por defecto), flechas del teclado cambian el tamaño.
- Pedido sin carrito ni WhatsApp: no hay WhatsApp de clientes confirmado. El flujo termina en Deliver/Rappi.
- Barra fija móvil: aparece al pasar el hero, se oculta con la hoja o la tarjeta abiertas. Fuera del Jardín «Elegir →» lleva al Jardín; dentro del Jardín «Pedir ↗» abre Deliver.
- Estado en la URL: `?familia=andino&te=coca-de-altar&tamano=grande`; se restaura al cargar. Sin JS: `<noscript>` con las 23 mezclas, precios, dirección y enlaces.
- Hover (escritorio): Botón, Filtro y Etiqueta (Reposo → Hover), 150 ms. Foco visible = anillo oliva.
- La carta: 12 pestañas (`role="tablist"`, flechas/Inicio/Fin). El Figma solo dibuja «Temporada»; las otras 11 hojas usan la misma maqueta con los precios de las 15 páginas de la carta de Deliver (INFO.md §4).

## Enlaces
- Deliver Cajamarca: https://www.delivercaj.com/cascanuez (URL exacta de la tienda, INFO.md).
- Rappi: https://www.rappi.com.pe/restaurantes/110341-cascanuez (URL exacta de la ficha, INFO.md).
- Facebook: https://www.facebook.com/cascanuezcajamarca · Cómo llegar: Google Maps con las coordenadas −7.15611, −78.51842.

## Datos (solo INFO.md, 3-dic-2026)
- Dirección publicada por el negocio: Jr. Amalia Puga 554 (SUNAT y Maps dicen 548): **número de puerta por confirmar**, indicado en la web.
- Horario **por confirmar** (las fuentes no coinciden). Teléfono 076 366089 mostrado con «Por confirmar con el local».
- Precios de la carta publicada en Deliver Cajamarca (sin fecha: vigencia por confirmar). Postres de vitrina mencionados en reseñas sin precio → **«Consultar»** (pie de pecanas, torta de piña, tres leches, tarta de coco, cheesecake de trufa).
- Calificaciones públicas reales (Tripadvisor 4,1 / 271, Google 3,9 / 183, Rappi 4,4 / 55) y 8.351 seguidores de Facebook, con aviso «consultadas para esta demo; cambian con el tiempo». No hay reseñas inventadas ni premios, ni la palabra «gratis».
- Familias de infusiones: **deducidas** de los ingredientes publicados; la web dice que son guía orientativa, no clasificación del local.
- Erratas de la carta corregidas como en el Figma: «mirenrama» → milenrama, «nis» → nibs (confirmar con el local).
- Pie: «Casa de Infusiones Servicios S.A.C. · RUC 20000000003» son **FICTICIOS**, marcados «datos de ejemplo». No se usa la razón social ni el RUC reales.

## Imágenes
- Solo material del kit de Artemisa: logo oficial (avatar de la página de Facebook del local, el mismo archivo que usa Deliver; 1650 px → `img/logo-oficial.webp` 1100 px) y marca de guion crema/oliva (PNG transparentes extraídos del logo → `img/marca-*.webp`). Favicon recortado del logo.
- El logo oficial del negocio se publica con el OK de Frank. El permiso del negocio sigue pendiente: si no lo da, hay que reemplazar el logo (comentado en `Hero.tsx`).
- No se usa ninguna foto de terceros: ni la foto de Tripadvisor (personas identificables) ni la portada de Rappi (parece de banco). La vitrina va sin fotos (arcos tipográficos), como el Figma.

## Diferencias con el Figma (comparativas en `../qa/comparativa-*.png`)
- Pie: el Figma dice «datos de relleno»; la web dice «datos de ejemplo» por la regla del brief.
- Móvil, La carta: en el Figma los nombres largos se salen de la hoja («S milanesa de lomo al queso S/ 20», «Spaghetti con ragú de verduras S/ 30»). En la web el nombre pasa a 2 líneas y el precio queda dentro.
- Móvil, tarjeta «Tu tetera» a 360 px: «Tetera grande» y «S/ 22» no caben en una línea a 64 px; la cifra baja a su propia línea (a 390 px queda en una línea como el Figma). En la hoja, la cifra usa clamp(52–64 px).
- M0: en el prototipo la barra fija se ve desde el inicio; en la web aparece al pasar el hero (regla de la lógica §8).
- Móvil, Jardín en la portada: se añadió el contador «23 infusiones» (está en G1/G2, no en 7:27) y el botón «Ver las 23 infusiones» despliega la lista completa (y «Ver menos»).
- Móvil, Visítanos: la nota del horario se omite como en 7:27; pie móvil con resumen en párrafo como en 7:27.
- Menú móvil (botón ≡): no está dibujado en el Figma; se resolvió con la paleta Bosque, lista numerada y botones Deliver/Rappi.
- Tablet 768–1099: no hay frame; se adaptó (hero en 2 columnas con datos en fila, rejilla de 3 columnas desde 900 px).
- Alturas de fila de carta y de las etiquetas difieren unos píxeles por el renderizado de fuentes del navegador.

## QA
- Las capturas, comparativas y el registro de QA se guardaron fuera de este repositorio (carpeta interna del equipo).

## Fotos referenciales (Pixabay, 3-dic-2026, OK de Frank)
- `te-hero.webp`: Pixabay https://pixabay.com/photos/tea-korea-herb-tea-tea-room-4044270/ (autor allybally4b, licencia Pixabay). Foto REFERENCIAL, no es del local.
- `postre-cheesecake.webp`: Pixabay https://pixabay.com/photos/cake-cheesecake-cinnamon-sticks-1869227/ (autor Pexels, licencia Pixabay). Foto REFERENCIAL, no es del local.
- `postre-crepe.webp`: Pixabay https://pixabay.com/photos/pancakes-crepe-pancake-s%C3%BCsspeise-2020863/ (autor RitaE, licencia Pixabay). Foto REFERENCIAL, no es del local.
- `postre-profiterol.webp`: Pixabay https://pixabay.com/photos/cake-pastry-profiteroles-chocolate-50931/ (autor Holgi, licencia Pixabay). Foto REFERENCIAL, no es del local.
Reemplazar por fotos del local cuando las entregue.

## Fotos REALES (3-dic-2026, OK de Frank)
Reemplazan a las de Pixabay (mismos nombres de archivo): hero = torta de chocolate con flores; arcos = torta rosa, torta de flores blancas, torta blanca. Fuente: Facebook oficial facebook.com/cascanuezcajamarca (fotos de la página, 1081-1248 px). Etiqueta en los arcos: «Tortas de la casa» (no son los postres nombrados).
