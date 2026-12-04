/* ============================================================================
   GUÍA RÁPIDA — CÓMO AÑADIR ARTISTAS Y CANCIONES (js/data/music.js)
   ============================================================================
   Todo el catálogo musical vive aquí, separado por artista o cinta editorial.
   El reproductor y la vista de Catálogo consumen "musicEntries" directamente.

   1) AÑADIR CANCIONES A UN ARTISTA QUE YA EXISTE:
      Ve al array "tracks" de ese artista y añade una línea corta:
        "Nombre de la canción | recap/artista/nombre-archivo.m4a"
      o con álbum personalizado:
        "Nombre de la canción | recap/artista/nombre-archivo.m4a | Nombre del Álbum"
      (Si el artista tiene `audioDir: "recap/artista/"`, solo pones `nombre-archivo.m4a`).
      Si quieres una cita o nota personal distinta solo en esa canción, usa un objeto:
        { name: "Nombre", file: "archivo.m4a", album: "Álbum", quote: "“Cita”", note: "Texto..." }

   2) CAMBIAR UNA CARÁTULA PROVISIONAL (.svg) POR UNA FOTO REAL:
      Guarda la foto en `assets/images/artists/<artista>.jpg` y actualiza su campo `image`.
   ============================================================================ */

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
  /* --------------------------------------------------------------------------
     FICHAS ORIGINALES AMPLIADAS CON EL RECAP
     -------------------------------------------------------------------------- */
  {
    id: "the-weeknd",
    name: "The Weeknd",
    subtitle: "AFTER HOURS · CONCIERTO Y RECAP",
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
      "Starboy | TheWeekndStarboy.mp3 | The Weeknd · Daft Punk",
      "Baptized In Fear | recap/the-weeknd/baptized-in-fear.m4a | Hurry Up Tomorrow",
      "Call Out My Name | recap/the-weeknd/call-out-my-name.m4a | My Dear Melancholy",
      "Cry For Me | recap/the-weeknd/cry-for-me.m4a | Hurry Up Tomorrow",
      "Sacrifice | recap/the-weeknd/sacrifice.m4a | Dawn FM",
      "Stargirl Interlude (ft. Lana Del Rey) | recap/the-weeknd/stargirl-interlude.m4a | Starboy",
      "Pray For Me (ft. Kendrick Lamar) | recap/the-weeknd/pray-for-me.m4a | Black Panther",
      "RATHER LIE (con Playboi Carti) | recap/the-weeknd/rather-lie.m4a | MUSIC",
      "Moth To A Flame (con Swedish House Mafia) | recap/the-weeknd/moth-to-a-flame.m4a | Paradise Again"
    ]
  },
  {
    id: "nf",
    name: "NF",
    subtitle: "THE SEARCH · PERCEPTION · HOPE · CLOUDS",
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
      { name: "HOPE", file: "nf-hope.mp3", album: "HOPE · 05:02", quote: "“Mirando hacia delante.”" },
      "CLOUDS | recap/nf/clouds.m4a | CLOUDS",
      "FEAR | recap/nf/fear.m4a | NF",
      "JUST LIKE YOU | recap/nf/just-like-you.m4a | CLOUDS",
      "Leave Me Alone | recap/nf/leave-me-alone.m4a | The Search",
      "LOST (ft. Hopsin) | recap/nf/lost.m4a | CLOUDS",
      "MOTTO | recap/nf/motto.m4a | HOPE",
      "PAID MY DUES | recap/nf/paid-my-dues.m4a | CLOUDS"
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
      "BORN AGAIN | BORNAGAIN.mp3 | LISA",
      "Lifestyle | recap/lisa/lifestyle.m4a | Alter Ego",
      "Bad Angel (Anyma & LISA) | recap/lisa/bad-angel.m4a | Anyma · LISA",
      "LILI's FILM [The Movie] | recap/lisa/lilis-film.m4a | LISA"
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
      "MORE | kda-more.mp3 | K/DA",
      "FIRESTARTER | recap/kda/firestarter.m4a | K/DA",
      "VILLAIN (ft. Madison Beer & Kim Petras) | recap/kda/villain.m4a | ALL OUT"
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
      },
      "TO PERDÍO | recap/los-diozes/to-perdio.m4a | Los Diozes"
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
      "Training Season | TrainingSeason.mp3 | Radical Optimism",
      "Houdini | recap/dua-lipa/houdini.m4a | Radical Optimism"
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
      "Like Jennie | JENNIElikeJENNIE.mp3 | Ruby",
      "One Of The Girls | JENNIEOneOfTheGirls.mp3 | The Weeknd, JENNIE & Lily Rose Depp",
      "Less than a Lover | Less than a Lover.mp3 | JENNIE",
      "Mantra | recap/jennie/mantra.m4a | Ruby",
      "Dracula (JENNIE Remix) | recap/jennie/dracula-jennie-remix.m4a | Tame Impala & JENNIE"
    ]
  },

  /* --------------------------------------------------------------------------
     ARTISTAS NUEVOS DEL RECAP
     -------------------------------------------------------------------------- */
  {
    id: "imagine-dragons",
    name: "Imagine Dragons",
    subtitle: "RECAP · BANDA SONORA",
    title: "IMAGINE DRAGONS",
    desc: "Temas del Recap de Lucía junto a Enemy, que también suena en nuestras partidas de LoL.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/imagine-dragons.webp",
    focus: "50% 22%",
    audioDir: "recap/imagine-dragons/",
    tracks: [
      "Gods Don't Pray | gods-dont-pray.m4a | LOOM",
      "Sharks | sharks.m4a | Mercury",
      "Take Me To The Beach (ft. Ado) | take-me-to-the-beach.m4a | LOOM",
      "Wake Up | wake-up.m4a | LOOM",
      "Eyes Closed (ft. J Balvin) | eyes-closed.m4a | LOOM",
      {
        name: "Enemy (ft. JID)",
        src: "assets/audio/ImagineDragonsEnemy.mp3",
        album: "Arcane · League of Legends"
      }
    ]
  },
  {
    id: "meduza",
    name: "MEDUZA",
    subtitle: "RECAP · HOUSE & ELECTRÓNICA",
    title: "MEDUZA",
    desc: "Selección de electrónica del Recap de Lucía.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/meduza.jpg",
    focus: "50% 35%",
    audioDir: "recap/meduza/",
    tracks: [
      "Paradise (ft. Dermot Kennedy) | paradise.m4a | MEDUZA",
      "Tell It To My Heart (ft. Hozier) | tell-it-to-my-heart.m4a | MEDUZA",
      "Lose Control (con Becky Hill & Goodboys) | lose-control.m4a | MEDUZA",
      "Bad Memories (con James Carter) | bad-memories.m4a | MEDUZA"
    ]
  },
  {
    id: "topic",
    name: "Topic",
    subtitle: "RECAP · DANCE & ELECTRÓNICA",
    title: "TOPIC",
    desc: "Selección de Topic y colaboraciones del Recap de Lucía.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/topic.jpg",
    focus: "50% 45%",
    audioDir: "recap/topic/",
    tracks: [
      "Breaking Me (con A7S) | breaking-me.m4a | Topic & A7S",
      "Why Do You Lie To Me (con A7S & Lil Baby) | why-do-you-lie-to-me.m4a | Topic & A7S",
      "Your Love (9PM) (con ATB & A7S) | your-love-9pm.m4a | ATB, Topic & A7S",
      "My Heart Goes (La Di Da) (con Becky Hill) | my-heart-goes.m4a | Becky Hill & Topic"
    ]
  },
  {
    id: "britney-spears",
    name: "Britney Spears",
    subtitle: "RECAP · POP ICÓNICO",
    title: "BRITNEY SPEARS",
    desc: "Clásicos pop infalibles del Recap de Lucía.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/britney-spears.webp",
    focus: "50% 22%",
    audioDir: "recap/britney-spears/",
    tracks: [
      "...Baby One More Time | baby-one-more-time.m4a | ...Baby One More Time",
      "Gimme More | gimme-more.m4a | Blackout",
      "Toxic | toxic.m4a | In the Zone"
    ]
  },
  {
    id: "charlie-puth",
    name: "Charlie Puth",
    subtitle: "RECAP · POP",
    title: "CHARLIE PUTH",
    desc: "Selección de Charlie Puth del Recap de Lucía.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/charlie-puth.jpg",
    focus: "50% 20%",
    audioDir: "recap/charlie-puth/",
    tracks: [
      "Attention | attention.m4a | Voicenotes",
      "Done For Me (ft. Kehlani) | done-for-me.m4a | Voicenotes",
      "How Long | how-long.m4a | Voicenotes"
    ]
  },
  {
    id: "tate-mcrae",
    name: "Tate McRae",
    subtitle: "RECAP · POP",
    title: "TATE MCRAE",
    desc: "Selección de Tate McRae del Recap de Lucía.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/tate-mcrae.webp",
    focus: "50% 22%",
    audioDir: "recap/tate-mcrae/",
    tracks: [
      "Housewife | housewife.m4a | Tate McRae",
      "Just Keep Watching | just-keep-watching.m4a | F1 The Album",
      "Sports Car | sports-car.m4a | So Close To What"
    ]
  },
  {
    id: "kpop-demon-hunters",
    name: "KPop Demon Hunters",
    subtitle: "RECAP · BANDA SONORA",
    title: "KPOP DEMON HUNTERS",
    desc: "Temas de la banda sonora presentes en el Recap de Lucía.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/kpop-demon-hunters.jpg",
    focus: "50% 42%",
    audioDir: "recap/kpop-demon-hunters/",
    tracks: [
      "Takedown (ft. Jeongyeon, Jihyo & Chaeyoung de TWICE) | takedown.m4a | KPop Demon Hunters",
      "How It's Done | how-its-done.m4a | KPop Demon Hunters",
      "Your Idol | your-idol.m4a | KPop Demon Hunters"
    ]
  },
  {
    id: "blackpink",
    name: "BLACKPINK",
    subtitle: "RECAP · K-POP",
    title: "BLACKPINK",
    desc: "Selección de BLACKPINK del Recap de Lucía.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/blackpink.webp",
    focus: "50% 25%",
    audioDir: "recap/blackpink/",
    tracks: [
      "GO | go.m4a | BLACKPINK",
      "Typa Girl | typa-girl.m4a | BORN PINK"
    ]
  },
  {
    id: "metro-boomin",
    name: "Metro Boomin",
    subtitle: "RECAP · HIP-HOP & TRAP",
    title: "METRO BOOMIN",
    desc: "Selección de Metro Boomin del Recap de Lucía.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/metro-boomin.jpg",
    focus: "50% 25%",
    audioDir: "recap/metro-boomin/",
    tracks: [
      "Too Many Nights (con Future & Don Toliver) | too-many-nights.m4a | HEROES & VILLAINS",
      "Trance (con Travis Scott & Young Thug) | trance.m4a | HEROES & VILLAINS"
    ]
  },
  {
    id: "teddy-swims",
    name: "Teddy Swims",
    subtitle: "RECAP · SOUL & POP",
    title: "TEDDY SWIMS",
    desc: "Selección de Teddy Swims del Recap de Lucía.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/teddy-swims.webp",
    cover: "assets/images/artists/teddy-swims-icon.jpg",
    focus: "50% 22%",
    audioDir: "recap/teddy-swims/",
    tracks: [
      "Mr. Know It All | mr-know-it-all.m4a | Teddy Swims",
      "The Door (CYRIL Remix) | the-door-cyril-remix.m4a | Teddy Swims · CYRIL"
    ]
  },
  {
    id: "zara-larsson",
    name: "Zara Larsson",
    subtitle: "RECAP · POP",
    title: "ZARA LARSSON",
    desc: "Selección de Zara Larsson del Recap de Lucía.",
    tag: "RECAP · BANDA SONORA",
    mediaType: "cover",
    image: "assets/images/artists/zara-larsson.webp",
    focus: "56% 24%",
    audioDir: "recap/zara-larsson/",
    tracks: [
      "Blue Moon | blue-moon.m4a | Zara Larsson",
      "Stateside (PinkPantheress & Zara Larsson) | stateside.m4a | PinkPantheress & Zara Larsson"
    ]
  },

  /* --------------------------------------------------------------------------
     5 CINTAS EDITORIALES (TEMAS SUELTOS DEL RECAP)
     -------------------------------------------------------------------------- */
  {
    id: "clasica",
    name: "Clásica & Orquesta",
    subtitle: "CINTA 01 · CLÁSICA DEL RECAP",
    title: "CLÁSICA & ORQUESTA",
    desc: "Cinco piezas clásicas de tu Recap reunidas en una sola cinta.",
    tag: "CINTA · RECAP",
    mediaType: "cover",
    image: "assets/images/artists/clasica.svg",
    focus: "50% 50%",
    audioDir: "recap/clasica/",
    tracks: [
      "Winter (Four Seasons, 1st mvt) | vivaldi-winter.m4a | Antonio Vivaldi",
      "Swan Lake · Finale | swan-lake-finale.m4a | Piotr Ilich Chaikovski",
      "Danse Macabre | danse-macabre.m4a | Camille Saint-Saëns",
      "Masquerade Suite · Waltz | masquerade-waltz.m4a | Aram Khachaturian",
      "Carmen Suite Ballet · II. Dance | carmen-suite-dance.m4a | Georges Bizet"
    ]
  },
  {
    id: "kpop-mix",
    name: "K-Pop Mix",
    subtitle: "CINTA 02 · K-POP DEL RECAP",
    title: "K-POP MIX",
    desc: "Temas sueltos de K-Pop y pop coreano del Recap de Lucía.",
    tag: "CINTA · RECAP",
    mediaType: "cover",
    image: "assets/images/artists/kpop-mix.svg",
    focus: "50% 50%",
    audioDir: "recap/kpop-mix/",
    tracks: [
      "Gabriela | katseye-gabriela.m4a | KATSEYE",
      "HIP | mamamoo-hip.m4a | MAMAMOO",
      "KILLING ME (죽겠다) | ikon-killing-me.m4a | iKON",
      "Death of Me | evan-death-of-me.m4a | EVAN (에반)"
    ]
  },
  {
    id: "clasicos-rock",
    name: "Clásicos & Rock",
    subtitle: "CINTA 03 · CLÁSICOS Y ROCK",
    title: "CLÁSICOS & ROCK",
    desc: "Cinco clásicos atemporales y guitarras que no fallan en el Recap.",
    tag: "CINTA · RECAP",
    mediaType: "cover",
    image: "assets/images/artists/clasicos-rock.svg",
    focus: "50% 50%",
    audioDir: "recap/clasicos-rock/",
    tracks: [
      "Billie Jean | billie-jean.m4a | Michael Jackson",
      "I'm Still Standing | im-still-standing.m4a | Elton John",
      "I Was Made For Lovin' You | i-was-made-for-lovin-you.m4a | KISS",
      "Do I Wanna Know? | do-i-wanna-know.m4a | Arctic Monkeys",
      "Heathens | heathens.m4a | twenty one pilots"
    ]
  },
  {
    id: "pop-recap",
    name: "Pop & R&B del Recap",
    subtitle: "CINTA 04 · POP & R&B",
    title: "POP & R&B RECAP",
    desc: "Diez temas variados de pop, soul y R&B sacados del Recap de Lucía.",
    tag: "CINTA · RECAP",
    mediaType: "cover",
    image: "assets/images/artists/pop-recap.svg",
    focus: "50% 50%",
    audioDir: "recap/pop-recap/",
    tracks: [
      "Espresso | espresso.m4a | Sabrina Carpenter",
      "RUNWAY | runway.m4a | Lady Gaga & Doechii",
      "Click Clack Symphony (ft. Hans Zimmer) | click-clack-symphony.m4a | RAYE",
      "Can't Hold Us (ft. Ray Dalton) | cant-hold-us.m4a | Macklemore & Ryan Lewis",
      "Diamonds | diamonds.m4a | Sam Smith",
      "Cake By The Ocean | cake-by-the-ocean.m4a | DNCE",
      "Myself | myself.m4a | Bazzi",
      "Bad | bad.m4a | Christopher",
      "Ain't In LA | aint-in-la.m4a | ADÉLA",
      "Love Me | love-me.m4a | JMSN"
    ]
  },
  {
    id: "club-nocturno",
    name: "Electrónica & Nocturnas",
    subtitle: "CINTA 05 · CARRETERA DE NOCHE",
    title: "ELECTRÓNICA & NOCHE",
    desc: "Beats nocturnos, electrónica y ritmos para conducir con la radio puesta.",
    tag: "CINTA · RECAP",
    mediaType: "cover",
    image: "assets/images/artists/club-nocturno.svg",
    focus: "50% 50%",
    audioDir: "recap/club-nocturno/",
    tracks: [
      "The Motto | the-motto.m4a | Tiësto & Ava Max",
      "Lose My Mind (ft. Doja Cat) | lose-my-mind.m4a | Don Toliver · F1 The Movie",
      "Get It Together (ft. Black Coffee & Jorja Smith) | get-it-together.m4a | Drake",
      "New Religion | new-religion.m4a | Bebe Rexha & Faithless",
      "Everything Black (ft. Mike Taylor) | everything-black.m4a | Unlike Pluto",
      "4u (Renzyx Remix) | 4u-renzyx-remix.m4a | blackbear",
      "STORM (starring Yung Lean) | storm.m4a | GENER8ION"
    ]
  }
];

export const musicEntries = rawMusicArtists.map(normalizeMusicArtist);
