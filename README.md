# Allegra Bolivia · Web

Web oficial de **Allegra Bolivia**, productora de eventos de Latin House en Santa Cruz de la Sierra.
Está hecha con HTML, CSS y JavaScript, sin frameworks ni backend: se publica tal cual.

## Estructura

```
index.html              → la página (todas las secciones)
css/styles.css          → estilos (colores y tipografías arriba del todo, en :root)
js/main.js              → menú, animaciones, calendario de eventos y galería
data/events.js          → ⭐ LOS EVENTOS (el único archivo que tocas para el calendario)
assets/
  img/logo/             → logo (wordmark blanco PNG transparente, monograma "AL", favicon)
  img/events/           → flyers de los eventos (vertical 4:5, ej. 1080x1350)
  img/gallery/<evento>/ → fotos de cada evento: 01.jpg, 02.jpg… + miniaturas en /thumb
  img/site/             → fotos de las secciones (nosotros, visión, misión, portada)
  img/instagram/        → las 6 fotos de la cuadrícula "Síguenos en Instagram"
  img/og-image.jpg      → imagen que aparece al compartir el link (1200x630)
  video/                → vídeo de portada (hero.mp4 y hero-mobile.mp4) y aftermovie
```

## Verla en local

Abre una terminal en esta carpeta y ejecuta:

```bash
python3 -m http.server 5173
```

Después entra en http://localhost:5173. También puedes hacer doble clic en `index.html`, aunque el mapa y Spotify funcionan mejor con el servidor.

## Añadir o editar eventos

1. Abre `data/events.js`.
2. Copia un bloque `{ ... },` existente y cambia los datos:
   ```js
   {
     id: "2027-03-autumn-season",          // único, sin espacios
     nombre: "Autumn Season",
     colaboracion: "Allegra x Swissôtel",  // opcional
     fecha: "2027-03-20",                  // AAAA-MM-DD
     hora: "22:00", horaFin: "04:00",      // opcional
     lugar: "Swissôtel",
     lineup: ["DJ Invitado", "Becé"],
     flyer: "assets/img/events/2027-03-autumn-season.jpg",
     estado: "disponible"                  // disponible | ultimas | sold-out | realizado
   },
   ```
3. Guarda el flyer en `assets/img/events/` con el mismo nombre que pusiste en `flyer`.
4. **No hace falta moverlo de sección.** La web compara la fecha con hoy y lo muestra sola en *Próximos* o en *Anteriores*. El día del evento sigue en "Próximos" hasta las 06:00 del día siguiente.
5. El botón **"Comprar entradas / Reservar mesa"** abre WhatsApp con un mensaje que ya incluye el nombre y la fecha del evento.
6. Si las entradas se venden por internet (Ventik u otra), añade al evento `entradas: "https://..."`. Entonces:
   - el evento muestra **"Comprar entradas"** (va al link) y **"Reservar mesa"** (va a WhatsApp);
   - los botones de entradas del menú y de la portada llevan directo a ese link mientras el evento sea el próximo;
   - cuando el evento pasa, vuelven solos a WhatsApp.

El flyer puede ser vertical de post (4:5) o de historia (9:16): siempre se ve completo, sin recortes.

Para un **DJ invitado** con ficha propia (foto, bio, cifras y links), añade al evento el campo `artistas`. Mira el ejemplo de Conrado en el evento Summer Season de `data/events.js`. La foto va en `assets/img/artists/`.

Si añades `placeholder: true` a un evento, aparece con la etiqueta "Ejemplo".

### Añadir la galería de fotos de un evento pasado

1. Crea la carpeta `assets/img/gallery/<id-del-evento>/` y dentro otra llamada `thumb/`.
2. Pon las fotos numeradas `01.jpg`, `02.jpg`… (recomendado: 1600 px de lado largo) y una copia pequeña de cada una en `thumb/` (unos 600 px).
3. En el evento añade: `galeria: { carpeta: "assets/img/gallery/<id-del-evento>", fotos: 12 }`.

## Cambiar fotos, logo o vídeo

- **Logo:** reemplaza `assets/img/logo/allegra-wordmark.png` (blanco, fondo transparente).
- **Vídeo de portada:** reemplaza `assets/video/hero.mp4` (horizontal) y `hero-mobile.mp4` (vertical). Mantenlos cortos (15–25 s), sin audio y por debajo de unos 5 MB.
- **Fotos de secciones:** reemplaza los archivos de `assets/img/site/` con el mismo nombre.
- **Número de WhatsApp:** está en `index.html` (enlaces `wa.me/...`) y en `js/main.js` (`WHATSAPP_NUMBER`).
- Si cambias el CSS o JS y el navegador sigue mostrando lo viejo, sube el número `?v=1` → `?v=2` en `index.html`.

## Publicar gratis

### Opción 1 · Netlify Drop (la más fácil, 2 minutos)
1. Entra en https://app.netlify.com/drop
2. Arrastra **toda esta carpeta** a la página.
3. Te da un link `https://algo.netlify.app`. Crea una cuenta gratis para conservarlo y cambiarle el nombre.
4. Para actualizar la web, vuelve a arrastrar la carpeta en *Deploys*.

### Opción 2 · Vercel
1. Sube la carpeta a un repositorio de GitHub.
2. En https://vercel.com → *Add New Project* → importa el repositorio → *Deploy* (no hace falta configurar nada).

### Opción 3 · GitHub Pages
1. Sube la carpeta a un repositorio de GitHub.
2. *Settings → Pages → Branch: main / (root) → Save*.
3. Queda en `https://tu-usuario.github.io/nombre-repo/`.

### Después de publicar
- En `index.html` si cambias de dominio, reemplaza `https://allegra-web.netlify.app/` por el nuevo (etiquetas `canonical`, `og:url`, `og:image` y el bloque JSON-LD). Así la vista previa con foto funciona al compartir el link por WhatsApp o Instagram.
- Puedes conectar un dominio propio (ej. `allegrabolivia.com`) desde Netlify o Vercel.
