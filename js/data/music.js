/* ============================================================================
   GUÍA RÁPIDA — CÓMO AÑADIR ARTISTAS Y CANCIONES (js/data/music.js)
   ============================================================================
   Todo el catálogo musical vive aquí, separado por artista.
   El reproductor y la vista de Catálogo consumen "musicEntries" directamente.

   1) AÑADIR CANCIONES A UN ARTISTA QUE YA EXISTE:
      Ve al array "tracks" de ese artista y añade una línea corta:
        "Nombre de la canción | nombre-archivo.m4a"
      o con álbum personalizado:
        "Nombre de la canción | nombre-archivo.m4a | Nombre del Álbum"
      (Si el artista tiene `audioDir: "recap/the-weeknd/"`, solo pones el nombre del archivo;
       si no, escribe el archivo dentro de `assets/audio/`, p. ej. `recap/the-weeknd/archivo.m4a`).
      Si quieres una cita o nota personal distinta solo en esa canción, usa un objeto:
        { name: "Nombre", file: "archivo.m4a", album: "Álbum", quote: "“Cita”", note: "Texto..." }

   2) AÑADIR UN ARTISTA NUEVO:
      Copia una ficha corta dentro de "rawMusicArtists":
      {
        id: "nombre-artista",                   // Sin espacios ni tildes (coincide con subcarpeta)
        name: "NOMBRE DEL ARTISTA",             // Titular grande y nombre en lista lateral
        subtitle: "RECAP · BANDA SONORA",       // Línea pequeña encima del título
        desc: "Por qué nos recuerda a nosotros...",
        quote: "“Frase o broma vuestra”",
        image: "assets/images/artists/nombre-artista.jpg",
        focus: "50% 25%",
        audioDir: "recap/nombre-artista/",
        tracks: [
          "Canción 1 | cancion-1.m4a",
          "Canción 2 | cancion-2.m4a | Álbum"
        ]
      }

   3) FLUJO AUTOMÁTICO CON YOUTUBE RECAP:
      1. Mete las descargas por carpetas en `assets/audio/_raw/<Artista>/`.
      2. Ejecuta `npm run audio:import` en la terminal.
      3. Se comprimen a `.m4a` ligero en `assets/audio/recap/<artista>/` y se genera
         `assets/audio/_recap-snippet.js` listo para copiar y pegar aquí.
   ============================================================================ */

/**
 * URL base desde donde se cargan los audios relativos.
 * En GitHub Pages funciona directo con "assets/audio/".
 * Si algún día mueves los audios a un hosting externo (Cloudflare R2 / CDN),
 * solo cambia esta constante por la URL pública terminada en "/".
 */
export const AUDIO_BASE_URL = "assets/audio/";

function resolveAudioSrc(fileOrSrc, audioDir = "") {
  const value = String(fileOrSrc || "").trim();
  if (!value) return "";
  if (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("/") ||
    value.startsWith("assets/")
  ) {
    return value;
  }
  const cleanDir = audioDir
    ? audioDir.replace(/^\/+/, "").replace(/\/?$/, "/")
    : "";
  return `${AUDIO_BASE_URL}${cleanDir}${value.replace(/^\/+/, "")}`;
}

function normalizeTrack(rawTrack, artist) {
  const fallbackAlbum = artist.defaultAlbum || artist.name;

  if (typeof rawTrack === "string") {
    const parts = rawTrack.split("|").map((p) => p.trim());
    const name = parts[0] || "Pista sin título";
    const file = parts[1] || "";
    const album = parts[2] || fallbackAlbum;

    return {
      name,
      album,
      src: resolveAudioSrc(file, artist.audioDir),
      ...(artist.defaultQuote ? { quote: artist.defaultQuote } : {}),
      ...(artist.defaultNote ? { note: artist.defaultNote } : {})
    };
  }

  const quote = rawTrack.quote ?? artist.defaultQuote;
  const note = rawTrack.note ?? artist.defaultNote;

  return {
    name: rawTrack.name,
    album: rawTrack.album || fallbackAlbum,
    src: resolveAudioSrc(rawTrack.src || rawTrack.file, artist.audioDir),
    ...(rawTrack.cover ? { cover: rawTrack.cover } : {}),
    ...(quote ? { quote } : {}),
    ...(note ? { note } : {})
  };
}

function normalizeMusicArtist(raw) {
  return {
    id: raw.id,
    label: raw.label || raw.name,
    subtitle: raw.subtitle || "RECAP · BANDA SONORA",
    title: raw.title || raw.name.toUpperCase(),
    desc: raw.desc || "",
    quote: raw.quote || raw.defaultQuote || "",
    tag: raw.tag || "BANDA SONORA",
    mediaType: raw.mediaType || "cover",
    image: raw.image,
    focus: raw.focus || "50% 25%",
    ...(raw.gallery ? { gallery: raw.gallery } : {}),
    player: {
      cover: raw.cover || raw.image,
      tracks: (raw.tracks || []).map((t) => normalizeTrack(t, raw))
    }
  };
}

export const rawMusicArtists = [
  {
    id: "the-weeknd",
    name: "The Weeknd",
    subtitle: "AFTER HOURS · CONCIERTO Y RECUERDO",
    title: "THE WEEKND",
    desc: "Nuestro primer concierto juntos y una de esas noches que se quedan grabadas para siempre, cantando cada tema a tu lado.",
    quote: "“Una noche inolvidable; muchísimas gracias por haberlo preparado todo.”",
    defaultQuote: "“Una noche inolvidable; muchísimas gracias por haberlo preparado todo.”",
    defaultNote: "Fue nuestro primer concierto juntos. Lo único malo es que hemos dejado el listón altísimo para los siguientes.",
    mediaType: "cover",
    image: "assets/images/theweeknd-estatua.jpg",
    cover: "assets/images/iconoTheWeeknd.png",
    focus: "48% 35%",
    gallery: [
      {
        src: "assets/images/concierto-1.jpg",
        focus: "52% 20%",
        note: "Con mi niña en el Palacio Real",
        subnote: "Madrid · Foto de móvil"
      },
      {
        src: "assets/images/concierto-2.jpg",
        focus: "62% 25%",
        note: "Nuestro primer concierto juntos",
        subnote: "Preconcierto"
      },
      {
        src: "assets/images/concierto-3.jpg",
        focus: "50% 58%",
        note: "Una noche inolvidable",
        subnote: "Postconcierto :)"
      }
    ],
    tracks: [
      "São Paulo | TheWeeknd-SãoPaulo.mp3 | Hurry Up Tomorrow",
      "After Hours | TheWeekndAfterHours.mp3 | After Hours",
      "Timeless | TheWeekndPlayboiCartiTimeless.mp3 | The Weeknd · Playboi Carti",
      "Starboy | TheWeekndStarboy.mp3 | The Weeknd · Daft Punk"
    ]
  },
  {
    id: "nf",
    name: "NF",
    subtitle: "THE SEARCH · PERCEPTION · HOPE",
    title: "NF",
    desc: "Todavía recuerdo que fue el primer artista que te enseñé, en aquellas noches de Discord hasta las 3 a.m. mientras estudiaba para un examen de biología del que no tenía ni idea. Para mí es súper importante: entre los dos me ayudasteis a superar mi peor etapa de estudiante.",
    quote: "“Noches escuchándola.”",
    defaultNote: "Todavía recuerdo que fue el primer artista que te enseñé, en aquellas noches de Discord hasta las 3 a.m. mientras estudiaba para un examen de biología del que no tenía ni idea. Para mí es súper importante: entre los dos me ayudasteis a superar mi peor etapa de estudiante.",
    mediaType: "cutout",
    image: "assets/images/nf-cutout.png",
    cover: "assets/images/iconoNF.jpg",
    focus: "50% 100%",
    tracks: [
      { name: "When I Grow Up", file: "nf-when-i-grow-up.m4a", album: "The Search · 02:14", quote: "“Noches escuchándola.”" },
      { name: "Let You Down", file: "nf-let-you-down.mp3", album: "Perception · 03:32", quote: "“De las que se quedan en bucle.”" },
      { name: "HOPE", file: "nf-hope.mp3", album: "HOPE · 05:02", quote: "“Mirando hacia delante.”" }
    ]
  },
  {
    id: "lisa",
    name: "LISA",
    subtitle: "SOLISTA · BANDA SONORA",
    title: "LISA",
    desc: "Enseñándome cada canción, tan ilusionada como siempre.",
    quote: "“Cariño, ¿quieres otro álbum?”",
    defaultQuote: "“Cariño, ¿quieres otro álbum?”",
    defaultNote: "¿Qué? ¿Cómo que soy retrasado? ¿Que esa no es Lisa? ¿Sí, no? Yo la busqué en Google y me salió esa.",
    mediaType: "cutout",
    image: "assets/images/lisa-cutout.png",
    cover: "assets/images/iconoLisa.jpg",
    focus: "50% 100%",
    tracks: [
      "SaWaDiKa | SaWaDiKa.mp3 | LISA",
      "BORN AGAIN | BORNAGAIN.mp3 | LISA"
    ]
  },
  {
    id: "kda",
    name: "K/DA",
    subtitle: "LEAGUE OF LEGENDS · POP/STARS",
    title: "K/DA",
    desc: "Bua, qué guapa está la música del LoL, ¿no? Luego el juego es una mierda.",
    quote: "“Bua, qué guapa está la música del LoL, ¿no? Luego el juego es una mierda.”",
    defaultQuote: "“Llévame contigo, Evelynn.”",
    defaultNote: "Bua, qué guapa está la música del LoL, ¿no? Luego el juego es una mierda.",
    mediaType: "cutout",
    image: "assets/images/kda-cutout.png",
    cover: "assets/images/iconoKDA.jpg",
    focus: "50% 100%",
    tracks: [
      "POP/STARS | kda-popstars.mp3 | K/DA",
      "MORE | kda-more.mp3 | K/DA"
    ]
  },
  {
    id: "los-diozes",
    name: "LOS DIOZES",
    subtitle: "ILLOJUAN & SPOK · TEMAZOS",
    title: "LOS DIOZES",
    desc: "¿Qué pasa, guarrindonga? Que tienes más peligro que un mono con escopeta… pero vaya pedazo de te-Mambo.",
    quote: "“Steisy, está to' crazy.”",
    defaultQuote: "“Steisy, está to' crazy.”",
    tag: "A mi parienta le ha comido el pussy amazing",
    mediaType: "cutout",
    image: "assets/images/illojuan-orslok-cutout.png",
    cover: "assets/images/iconoLosDiozes.jpg",
    focus: "50% 50%",
    tracks: [
      {
        name: "La Piolín",
        file: "LA PIOLÍN.mp3",
        album: "Los Diozes",
        note: "—Primo, ¿te acuerdas de la tetona de la feria que tenía novio? —Sí. —Me ha dicho esta tarde de quedar; tráeme las llaves de la Piolín ya, corre que estoy cachondo perdido."
      },
      {
        name: "Mardoza",
        file: "MARDOSA.mp3",
        album: "Los Diozes",
        note: "¿Qué pasa, guarrindonga? Que tienes más peligro que un mono con escopeta… pero vaya pedazo de te-Mambo."
      },
      {
        name: "Tú kiere",
        file: "TUKIERE.mp3",
        album: "Los Diozes",
        note: "Si me abre su corazón, yo me siento un vagabundo en el Zara Home."
      }
    ]
  },
  {
    id: "dua-lipa",
    name: "Dua Lipa",
    subtitle: "ELLA NO PREGUNTA POR COPYRIGHT · PERO ESTÁ BIEN BUENA",
    title: "DUA LIPA",
    desc: "Sé lo importante que es para ti, y me alegra muchísimo ver lo feliz que te hace.",
    quote: "“Levitating en bucle.”",
    defaultQuote: "“¡Que su música no es copiada!”",
    defaultNote: "¿Cuántas veces me habrás mandado a la mierda por criticarla?",
    mediaType: "cutout",
    image: "assets/images/dualipa-cutout.png",
    cover: "assets/images/dualipa-cutout.png",
    focus: "50% 100%",
    tracks: [
      "Levitating | LevitatingFeaturingDaBaby.mp3 | Future Nostalgia",
      "Training Season | TrainingSeason.mp3 | Dua Lipa"
    ]
  },
  {
    id: "jennie",
    name: "Jennie",
    subtitle: "SOLISTA · BANDA SONORA",
    title: "JENNIE",
    desc: "Cada canción nueva que saca me la enseñas enseguida, y me encanta ver lo feliz que te hace.",
    quote: "“Cada tema nuevo me lo enseñas.”",
    defaultQuote: "“No me conozco muchas más.”",
    defaultNote: "Cada canción nueva me la enseñas con toda la ilusión, y me alegra muchísimo que te haga tan feliz.",
    mediaType: "cutout",
    image: "assets/images/JENNIE-cutout.png",
    cover: "assets/images/iconoJennie.jpg",
    focus: "50% 100%",
    tracks: [
      "Like Jennie | JENNIElikeJENNIE.mp3 | JENNIE",
      "One Of The Girls | JENNIEOneOfTheGirls.mp3 | The Weeknd, JENNIE & Lily Rose Depp",
      "Less than a Lover | Less than a Lover.mp3 | JENNIE"
    ]
  }
];

export const musicEntries = rawMusicArtists.map(normalizeMusicArtist);
