/* ============================================================================
   GUÍA RÁPIDA — JUEGOS DEL CATÁLOGO (js/data/catalog.js)
   ============================================================================
   Aquí se editan las colecciones "jugamos" y "pendientes".
   NOTA: La colección "musica" (artistas y canciones del Recap) se edita en
   su archivo dedicado -> js/data/music.js para añadir artistas/pistas rápido.

   PLANTILLA PARA COPIAR Y PEGAR DENTRO DE "jugamos" o "pendientes":
   {
     id: "nombre-unico",                 // Sin espacios ni tildes
     label: "Nombre en la lista",        // Texto corto que sale en el índice izquierdo
     subtitle: "CATEGORÍA · DETALLE",    // Línea pequeña encima del título
     title: "NOMBRE DEL JUEGO",          // Titular grande de la ficha
     desc: "Tu descripción aquí...",     // Párrafo de texto principal
     quote: "“Tu cita o broma aquí”",    // Frase destacada arriba a la derecha
     tag: "ETIQUETA",                    // Etiqueta corta bajo la cita
     mediaType: "cover",                 // "cover" (foto a marco completo) o "cutout" (PNG transparente)
     image: "assets/images/tu-foto.jpg", // Ruta de la imagen
     focus: "50% 50%",                   // Encuadre focal (ej. "50% 20%" para caras)
     player: {
       cover: "assets/images/icono.jpg", // Carátula pequeña para la radio
       tracks: [
         {
           name: "Nombre de la canción",
           album: "Álbum o juego",
           src: "assets/audio/archivo.mp3",
           quote: "“Cita opcional al sonar esta pista”",
           note: "Texto opcional al sonar esta pista"
         }
       ]
     }
   }
   ============================================================================ */

import { musicEntries } from "./music.js";

export const CATALOG_CATEGORIES = [
  { id: "jugamos", label: "JUGAMOS" },
  { id: "pendientes", label: "POR PROBAR" },
  { id: "musica", label: "MÚSICA" }
];

export const catalogData = {
  jugamos: [
    {
      id: "apex-lifeline",
      label: "Apex · Lifeline",
      subtitle: "APEX LEGENDS · APOYO TÁCTICO",
      title: "APEX · LIFELINE",
      desc: "Echándome unas risas con mi support favorita.",
      quote: "“La curita del equipo.”",
      tag: "NUESTRAS PARTIDAS",
      mediaType: "panels",
      image: "assets/images/games/apex-1.jpg",
      focus: "62% 28%",
      panels: [
        { src: "assets/images/games/apex-1.jpg", focus: "62% 28%", alt: "Apex Legends · Ash" },
        { src: "assets/images/games/apex-2.jpg", focus: "50% 35%", alt: "Apex Legends · Lifeline y Octane" },
        { src: "assets/images/games/apex-3.jpg", focus: "70% 24%", alt: "Apex Legends · Storm Point" }
      ],
      player: {
        cover: "assets/images/iconoApex.jpg",
        tracks: [
          {
            name: "Apex Main Theme",
            album: "Apex Legends OST",
            src: "assets/audio/apex-theme.mp3",
            quote: "“La curita del equipo.”",
            note: "Echándome unas risas con mi support favorita."
          },
          {
            name: "Season 3",
            album: "NF - The Search",
            src: "assets/audio/Season3NFTheSearch.mp3",
            quote: "“La curita del equipo.”",
            note: "¿Qué voy a decir de este temazo? Gracias a esta temporada conocí a NF, me tiré escuchando sus canciones en bucle y luego acabé enseñándotelo."
          },
          {
            name: "Season 4",
            album: "Bishop Briggs - Jekyll & Hide",
            src: "assets/audio/Season4BishopBriggsJekyll&Hide.mp3",
            quote: "“La curita del equipo.”",
            note: "Tal vez no sea una canción muy conocida, pero me parece un temazo. La descubrí en una de las mejores temporadas de Apex; la salida de Revenant fue increíble."
          },
          {
            name: "Post Malone",
            album: "Post Malone - Something Real",
            src: "assets/audio/PostMaloneSomethingReal.mp3",
            quote: "“La curita del equipo.”",
            note: "Gracias a este evento conocí a Post Malone. Un artistazo."
          }
        ]
      }
    },
    {
      id: "valorant-clove",
      label: "Valorant · Clove",
      subtitle: "VALORANT · SIN MIEDO AL CLUTCH",
      title: "VALORANT · CLOVE",
      desc: "El corazón a mil viéndote jugar.",
      quote: "“Aún no he terminado.”",
      tag: "DÚO EN RANKED",
      mediaType: "panels",
      image: "assets/images/games/valorant-1.jpg",
      focus: "68% 28%",
      panels: [
        { src: "assets/images/games/valorant-1.jpg", focus: "68% 28%", alt: "Valorant · Neon" },
        { src: "assets/images/games/valorant-2.jpg", focus: "50% 18%", alt: "Valorant · Clove" },
        { src: "assets/images/games/valorant-3.jpg", focus: "48% 25%", alt: "Valorant · Vyse" }
      ],
      player: {
        cover: "assets/images/iconoValorant.jpg",
        tracks: [
          {
            name: "Die For You",
            album: "Champions 2021",
            src: "assets/audio/Die_For_You.mp3",
            quote: "“Casi me da un infarto viéndote jugar.”",
            note: "Pero tírate la ulti, que estamos en la última ronda."
          },
          {
            name: "Fire Again",
            album: "Champions 2022",
            src: "assets/audio/FireAgainChampions2022.mp3",
            quote: "“Aún no he terminado.”",
            note: "Pero tírate la ulti, que estamos en la última ronda."
          },
          {
            name: "If The Sun Burns Out Tonight",
            album: "Champions 2026",
            src: "assets/audio/IfTheSunBurnsOutTonightChampions2026.mp3",
            quote: "“Aún no he terminado.”",
            note: "Pero tírate la ulti, que estamos en la última ronda."
          },
          {
            name: "Ticking Away (ft. Grabbitz & bbno$)",
            album: "Champions 2023 Anthem",
            src: "assets/audio/recap/juegos/ticking-away.m4a",
            quote: "“Aún no he terminado.”",
            note: "Pero tírate la ulti, que estamos en la última ronda."
          }
        ]
      }
    },
    {
      id: "overwatch-mercy",
      label: "Overwatch · Mercy",
      subtitle: "OVERWATCH · SIEMPRE EN EL AIRE",
      title: "OVERWATCH · MERCY",
      desc: "Volando de punta a punta del mapa para que nadie caiga en mitad del combate.",
      quote: "“Los héroes nunca mueren.”",
      tag: "EQUIPO IMPARABLE",
      mediaType: "panels",
      image: "assets/images/games/overwatch-1.jpg",
      focus: "44% 24%",
      panels: [
        { src: "assets/images/games/overwatch-1.jpg", focus: "44% 24%", alt: "Overwatch · Mercy" },
        { src: "assets/images/games/overwatch-2.jpg", focus: "49% 32%", alt: "Overwatch · Reaper y Sombra" }
      ],
      player: {
        cover: "assets/images/iconoOverwatch.jpg",
        tracks: [
          {
            name: "Kiriko Main Theme Song",
            album: "Overwatch OST · Qué temazo el del menú",
            src: "assets/audio/overwatch-theme-Kiriko.mp3",
            quote: "“El tanque no me protege.”",
            note: "Disfrutando de cómo aprietas el clic de curar."
          }
        ]
      }
    },
    {
      id: "lol-caitlyn",
      label: "LoL · Caitlyn",
      subtitle: "LEAGUE OF LEGENDS · TIRO DE PRECISIÓN",
      title: "LOL · CAITLYN",
      desc: "Y me vuelven a matar, p*to.",
      quote: "“Y me vuelven a matar, p*to.”",
      tag: "ADC DIFF",
      mediaType: "panels",
      image: "assets/images/games/lol-1.jpg",
      focus: "30% 26%",
      panels: [
        { src: "assets/images/games/lol-1.jpg", focus: "30% 26%", alt: "League of Legends · Caitlyn" },
        { src: "assets/images/games/lol-2.jpg", focus: "50% 42%", alt: "League of Legends · Escuadrón" }
      ],
      player: {
        cover: "assets/images/iconoLOL.png",
        tracks: [
          {
            name: "True Damage GIANTS",
            album: "League of Legends OST",
            src: "assets/audio/TrueDamageGIANTS.mp3",
            quote: "“Y me vuelven a matar, p*to.”",
            note: "Escúchame, vaya p*ta mierda de juego. Ya no quiero jugar más, tengo sueño."
          },
          {
            name: "Enemy",
            album: "Imagine Dragons",
            src: "assets/audio/ImagineDragonsEnemy.mp3",
            quote: "“Y me vuelven a matar, p*to.”",
            note: "Escúchame, vaya p*ta mierda de juego. Ya no quiero jugar más, tengo sueño."
          },
          {
            name: "Legends Never Die",
            album: "League of Legends OST",
            src: "assets/audio/LegendsNeverDie.mp3",
            quote: "“Y me vuelven a matar, p*to.”",
            note: "Escúchame, vaya p*ta mierda de juego. Ya no quiero jugar más, tengo sueño."
          },
          {
            name: "GODS (ft. NewJeans)",
            album: "Worlds 2023 Anthem",
            src: "assets/audio/recap/juegos/gods-worlds-2023.m4a",
            quote: "“Y me vuelven a matar, p*to.”",
            note: "Escúchame, vaya p*ta mierda de juego. Ya no quiero jugar más, tengo sueño."
          },
          {
            name: "Phoenix (ft. Cailin Russo & Chrissy Costanza)",
            album: "Worlds 2019 Anthem",
            src: "assets/audio/recap/juegos/phoenix-worlds-2019.m4a",
            quote: "“Y me vuelven a matar, p*to.”",
            note: "Escúchame, vaya p*ta mierda de juego. Ya no quiero jugar más, tengo sueño."
          }
        ]
      }
    }
  ],

  pendientes: [
    {
      id: "skyrim",
      label: "Skyrim",
      subtitle: "THE ELDER SCROLLS V · FANTASÍA",
      title: "SKYRIM",
      desc: "Perdernos por montañas nevadas, auroras boreales y misiones secundarias que salen solas mientras suena su banda sonora.",
      quote: "“El mundo entero por explorar.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/Skyrim.jpeg",
      focus: "50% 50%",
      player: {
        cover: "assets/images/iconoSkyrim.jpg",
        tracks: [
          {
            name: "Dragonborn (Dovahkiin)",
            album: "Skyrim OST · Jeremy Soule",
            src: "assets/audio/SkyrimTheSongoftheDragonborn.mp3"
          },
          {
            name: "Secunda",
            album: "Skyrim OST · Noche en Tamriel",
            src: "assets/audio/Secunda.mp3"
          }
        ]
      }
    },
    {
      id: "cyberpunk-2077",
      label: "Cyberpunk 2077",
      subtitle: "MUNDO ABIERTO · FUTURISTA",
      title: "CYBERPUNK 2077",
      desc: "Me encantaría recorrer Night City contigo, con su música de fondo y sus luces de neón. Una historia que atrapa desde el principio.",
      quote: "“Night City nos espera.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/Cyberpunk2077.jpg",
      focus: "50% 50%",
      player: {
        cover: "assets/images/iconoCyberpunk.jpg",
        tracks: [
          {
            name: "I Really Want to Stay At Your House",
            album: "Cyberpunk: Edgerunners",
            src: "assets/audio/CyberpunkEdgerunnerIReallyWanttoStayAtYourHouse.mp3"
          }
        ]
      }
    },
    {
      id: "starcraft-ii",
      label: "StarCraft II",
      subtitle: "RTS · CIENCIA FICCIÓN",
      title: "STARCRAFT II",
      desc: "El mejor RTS de la historia. Me encantaría enseñarte a jugarlo :)",
      quote: "“Tutorial VIP de estrategia.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/StarcraftII.png",
      focus: "50% 50%",
      player: {
        cover: "assets/images/iconoStarcraftII.jpg",
        tracks: [
          {
            name: "StarCraft - Terran Theme 1",
            album: "Blizzard Entertainment · StarCraft II",
            src: "assets/audio/StarCraft-TerranTheme1.mp3"
          }
        ]
      }
    },
    {
      id: "titanfall-2",
      label: "Titanfall 2",
      subtitle: "SHOOTER · FUTURISTA",
      title: "TITANFALL 2",
      desc: "Una de las mejores campañas shooter de la historia: parkour, titanes y una historia que te atrapa desde el primer minuto.",
      quote: "“Protocolo 3: proteger al piloto.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/Titanfall2.jpg",
      focus: "50% 50%",
      player: {
        cover: "assets/images/iconoTitanfall2.webp",
        tracks: [
          {
            name: "Titanfall 2 - Soundtrack",
            album: "Electronic Arts · Titanfall 2",
            src: "assets/audio/Titanfall2Soundtrack.mp3"
          }
        ]
      }
    },
    {
      id: "battlefront-ii",
      label: "Battlefront II",
      subtitle: "STAR WARS · CIENCIA FICCIÓN",
      title: "BATTLEFRONT II",
      desc: "Me encantó jugarlo contigo y tengo muchísimas ganas de que saquen el 3.",
      quote: "“Que la Fuerza nos acompañe.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/STARWARSBattlefrontII.jpeg",
      focus: "50% 50%",
      player: {
        cover: "assets/images/iconoSTARWARSBattlefrontII.png",
        tracks: [
          {
            name: "STAR WARS: BATTLEFRONT II - Soundtrack",
            album: "Electronic Arts · STAR WARS: BATTLEFRONT II",
            src: "assets/audio/STARWARSREBELLIONANTHEM.mp3"
          }
        ]
      }
    },
    {
      id: "fallout-4",
      label: "Fallout 4",
      subtitle: "CIENCIA FICCIÓN · POSTAPOCALÍPTICO",
      title: "FALLOUT 4",
      desc: "Otro juegazo de Bethesda que me marcó muchísimo de pequeño y creo que te va a encantar.",
      quote: "“La guerra no cambia nunca.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/Fallout4.jpg",
      focus: "50% 50%",
      player: {
        cover: "assets/images/iconoFallout4.jpg",
        tracks: [
          {
            name: "Fallout 4 - Soundtrack",
            album: "Bethesda Softworks · Fallout 4",
            src: "assets/audio/FalloutIDon'tWantToSetTheWorldOnFire.mp3"
          }
        ]
      }
    }
  ],

  musica: musicEntries
};
