/* =====================================================================
   ALLEGRA BOLIVIA · CALENDARIO DE EVENTOS
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para añadir o editar
   eventos. La web los ordena y los separa sola en "Próximos" y
   "Anteriores" según la fecha de hoy.

   Campos de cada evento:
   - id          → identificador único, sin espacios (ej: "2026-07-aniversario")
   - nombre      → nombre del evento
   - colaboracion→ (opcional) ej: "Allegra x Punto Ciego"
   - fecha       → "AAAA-MM-DD"  (ej: "2026-07-25")
   - hora        → (opcional) "22:00"
   - horaFin     → (opcional) "04:00"
   - lugar       → nombre del lugar
   - ciudad      → (opcional) por defecto "Santa Cruz de la Sierra"
   - lineup      → lista de DJs: ["DJ 1", "DJ 2"]
   - flyer       → ruta de la imagen (formato vertical 4:5 recomendado)
   - estado      → "disponible" | "ultimas" | "sold-out" | "realizado"
                   (en eventos pasados: "sold-out" muestra Sold out,
                    cualquier otro muestra Realizado)
   - descripcion → (opcional) texto corto
   - galeria     → (opcional) { carpeta: "assets/img/gallery/mi-evento", fotos: 12 }
                   Las fotos deben llamarse 01.jpg, 02.jpg… y tener
                   una miniatura con el mismo nombre en /thumb.
   - mesas       → (opcional) { opciones: [{ tipo: "Lounge", precio: 1500 }], nota: "Todo en consumo" }
                   Precios en bolivianos. Cada mesa tiene su botón de reserva por WhatsApp.
   - artistas    → (opcional) DJs invitados con ficha propia. Cada uno:
                   { nombre, origen, rol, foto, bio: ["párrafo", …],
                     destacados: [{ valor: "+11M", texto: "streams" }],
                     escenarios: ["Pacha", …], spotify, instagram }
                   En la tarjeta aparece el botón "Conoce a <nombre>".
   - placeholder → true si es un evento de EJEMPLO (muestra la etiqueta
                   "Ejemplo"). Bórralo o ponlo en false con datos reales.
   ===================================================================== */

window.ALLEGRA_EVENTS = [

  /* ---------- PRÓXIMOS ---------- */
  {
    id: "2027-01-summer-season",
    nombre: "Summer Season",
    colaboracion: "Allegra Bolivia",
    fecha: "2027-01-02",
    hora: "22:00",
    horaFin: "04:00",
    lugar: "Fexpocruz",
    lineup: ["Conrado (Argentina)", "RNST", "Becé"],
    flyer: "assets/img/events/2027-01-summer-season.jpg?v=3",
    entradas: "https://allegra.ventik.com/Allegra-Summer-Season-02-01-2027",   // link de venta de entradas (Ventik)
    estado: "disponible",
    /* Mesas: precio en bolivianos (Bs). "nota" se muestra debajo de la lista */
    mesas: {
      opciones: [
        { tipo: "Lounge", precio: 1500 },
        { tipo: "Backstage", precio: 3500 }
      ],
      nota: "Todo en consumo"
    },
    descripcion: "Arrancamos 2027 con la Summer Season en Fexpocruz. Desde Argentina llega Conrado, uno de los DJs electrónicos más escuchados del país.",
    /* Artista invitado: aparece en la tarjeta con el botón "Conoce a …" */
    artistas: [
      {
        nombre: "Conrado",
        origen: "Argentina",
        rol: "DJ & Producer",
        foto: "assets/img/artists/conrado.jpg",
        bio: [
          "Conrado es un DJ y productor argentino con un sonido de club que conecta en dos frentes: salas llenas y grandes números en streaming. Su catálogo supera los 11 millones de reproducciones, tiene más de 350.000 oyentes mensuales en Spotify y ha llegado al Top 50 Viral de Spotify Argentina.",
          "Ha tocado en The Bow y Crobar (Garden) en Buenos Aires, y en Europa en Pacha Barcelona, Istar, Los Amantes y en Tantra y Baloo, en Ibiza. Su sello son los ritmos propulsivos, las construcciones dramáticas y los hooks pensados para que la pista no pare hasta que se prendan las luces."
        ],
        destacados: [
          { valor: "+11M", texto: "streams totales" },
          { valor: "+350K", texto: "oyentes mensuales en Spotify" },
          { valor: "Top 50", texto: "Viral Spotify Argentina" }
        ],
        escenarios: ["Pacha Barcelona", "Tantra Ibiza", "Baloo Ibiza", "Los Amantes", "Istar", "Crobar Buenos Aires", "The Bow"],
        spotify: "https://open.spotify.com/artist/5SRZIc21bFdo3fRxOaoF9e",
        instagram: "https://www.instagram.com/conrado.of/"
      }
    ]
  },

  /* ---------- ANTERIORES (reales, sacados de Instagram) ---------- */
  {
    id: "2026-07-aniversario",
    nombre: "Aniversario · When Red Meets Black",
    colaboracion: "Allegra x Punto Ciego",
    fecha: "2026-07-25",
    hora: "22:00",
    horaFin: "04:00",
    lugar: "BG Center",
    lineup: ["Tico (Guatemala)", "Juanpi (México)", "Becé (Bolivia)"],
    flyer: "assets/img/events/2026-07-aniversario.jpg",
    estado: "sold-out",
    descripcion: "Nuestro aniversario. Tico y Juanpi, que han tocado en Miami, Madrid, Cancún, Cartagena y más, por primera vez en Santa Cruz.",
    galeria: { carpeta: "assets/img/gallery/2026-07-aniversario", fotos: 20 }
  },
  {
    id: "2026-06-winter-season",
    nombre: "Winter Season",
    colaboracion: "Allegra Bolivia",
    fecha: "2026-06-27",
    hora: "22:00",
    lugar: "BG Center",
    lineup: ["RNST", "Becé"],
    flyer: "assets/img/events/2026-06-winter-season.jpg",
    estado: "realizado",
    descripcion: "La temporada de invierno de Allegra en BG Center.",
    galeria: { carpeta: "assets/img/gallery/2026-06-winter-season", fotos: 10 }
  },
  {
    id: "2026-04-spring-season",
    nombre: "Spring Season",
    colaboracion: "Allegra x Swissôtel",
    fecha: "2026-04-25",
    hora: "22:00",
    horaFin: "04:00",
    lugar: "Swissôtel Santa Cruz de la Sierra",
    lineup: ["Becé", "Rodg", "Velarde"],
    flyer: "assets/img/events/2026-04-spring-season.jpg",
    estado: "sold-out",
    descripcion: "We begin again. Una noche de Latin House en el Swissôtel, con aforo limitado.",
    galeria: { carpeta: "assets/img/gallery/2026-04-spring-season", fotos: 23 }
  },
  {
    id: "2026-01-when-red-meets-black",
    nombre: "When Red Meets Black",
    colaboracion: "Punto Ciego x Allegra",
    fecha: "2026-01-03",
    hora: "22:00",
    lugar: "Punto Ciego",
    lineup: ["RNST", "Becé"],
    flyer: "assets/img/events/2026-01-when-red-meets-black.jpg",
    estado: "realizado",
    descripcion: "La primera colaboración entre Punto Ciego y Allegra.",
    galeria: { carpeta: "assets/img/gallery/2026-01-when-red-meets-black", fotos: 10 }
  }
];
