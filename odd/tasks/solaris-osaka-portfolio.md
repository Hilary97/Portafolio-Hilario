# Portafolio — rediseño Terminal Solaris

Rediseño visual completo del portafolio con la paleta Solaris Osaka, implementando la dirección elegida `design/portafolio-solaris-osaka/01-terminal-solaris.html`.

## Specs

- **S1** — «Vamos a cambiar el diseno completamente del portafolio, vamos a agregar la paleta de colores del tema solaris-osaka muestrame disenos»
- **S2** — «En esta parte ya no estarian las capturas de pantalla?? y mis certificaods en imagen??»
- **S3** — «Podemos agregar mi imagen aqui MiFoto.png que esta en public?»
- **S4** — «Quita este» (se refiere a la caption `MiFoto.png` bajo el retrato)
- **S5** — «Me gusta haz commit y push en master»
- **S6** — «Si arranca»

## Tasks

- T1 · S1 · route: inline · tokens Solaris Osaka en `src/index.css`, Background, Header y barra de estado
- T2 · S1, S3, S4 · route: inline · Hero con retrato `MiFoto.png` sin caption y Terminal con pestañas
- T3 · S2 · route: inline · Proyectos como listado `ls` con capturas y placeholders
- T4 · S1, S2 · route: inline · Certificados con imágenes, stack, sobre-mí, contacto y footer
- T5 · S1 · route: inline · re-sync de `design/system.md` y `design/system.html`

## Log

- L1: «Vamos a cambiar el diseno completamente del portafolio, vamos a agregar la paleta de colores del tema solaris-osaka muestrame disenos»
- L2: Comentario `z661f9t5` — «En esta parte ya no estarian las capturas de pantalla?? y mis certificaods en imagen??» → se agregaron capturas y certificados al artboard `design/portafolio-solaris-osaka/01-terminal-solaris.html`.
- L3: Comentario `gb44vydk` — «Podemos agregar mi imagen aqui MiFoto.png que esta en public?» → retrato enmarcado en el hero del artboard.
- L4: Comentario `b633nluy` — «Quita este» → se eliminó la caption `MiFoto.png` del retrato.
- L5: «Me gusta haz commit y push en master» → dirección `01-terminal-solaris.html` elegida; commit `0b5151e` en master.
- L6: «Si arranca» → autorizada la implementación del rediseño en `src/`.
- L7: Implementación de la dirección `01-terminal-solaris.html` en `src/` sobre la rama `feat/solaris-osaka-portfolio`. Commits de evidencia: `eead2c7` (T1 tokens y shell), `10d52b2` (T2 hero y terminal), `c0482f6` (T3 proyectos con capturas), `9f17cdb` (T4 certificados, stack, sobre-mí y contacto), T5 re-sync de `design/system.md` y `design/system.html`.
- L8: Verificación: `npm run lint` sin errores, `npm run build` OK, `vite preview` responde 200 en `/`, `/MiFoto.png`, `/IMGLandingPage.png`, `/shots/pizzeria.jpg`, `/shots/cambio.jpg`.
- L9: «Muy bien Ahora agrega el proyecto a mi portafolio con una captura de pantalla.» → proyecto Notas en `src/Proyectos.jsx` (tag `ios · swiftui`, `img: /shots/notas.jpg` con `contain`, stack SwiftUI/Swift 6/Swift Testing/iOS, `url` github.com/Hilary97/notas-ios). Captura real del iPhone de la biblioteca de letras vía `xcrun devicectl device capture screenshot` (1320×2868), reducida a `public/shots/notas.jpg` (460×1000 JPEG, misma proporción que `cambio.jpg`). `src/Terminal.jsx` y el artboard `design/portafolio-solaris-osaka/01-terminal-solaris.html` pasan a 11 proyectos y suman la línea de Notas. Verificación: `npm run lint` sin errores, `npm run build` OK, DOM renderizado de `vite preview` contiene `src="/shots/notas.jpg"`.
- L10: «la captura que agregaste del proyecto notas agregale el icono de la app» → `public/shots/notas.jpg` pasa a una portada 1200×750 (16:10, convención del resto de las capturas): icono de la app (`Notas/Assets.xcassets/AppIcon.appiconset/AppIcon-1024.png`, 300 px, esquinas redondeadas, halo del acento) con el nombre «Notas» y el bajada «letras · modo evento» a la izquierda, y la captura real del iPhone (690 px de alto, marco redondeado) a la derecha; fondo con el gris azulado del tema. La entrada pierde `contain: true` y el `alt` nombra icono y captura. Verificación: `npm run lint` y `npm run build` OK; el DOM servido por `vite preview` pide `/shots/notas.jpg`.
- L11: «ala camptira del repo cambio agregale su icono tambien como lo hciste con el proyecto de notas» → `public/shots/cambio.jpg` pasa a portada 1200×750 con el icono de Cambio (300 px, halo verde tomado del propio icono), nombre «Cambio» y bajada «calculadora de cambio» a la izquierda, y la captura original del iPhone a la derecha; la entrada pierde `contain: true` y el `alt` nombra icono y captura. Verificación: `npm run lint` y `npm run build` OK; el DOM de `vite preview` pide las 8 capturas de `/shots/`.
