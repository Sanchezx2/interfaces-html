/* ============================================================================
   GUÍA RÁPIDA — CÓMO AÑADIR JUEGOS O ARTISTAS (js/data/catalog.js)
   ============================================================================
   El Catálogo tiene 3 colecciones: "jugamos", "pendientes" y "musica".
   Puedes añadir tantas fichas como quieras dentro de cualquiera de ellas;
   el índice lateral hace scroll automáticamente sin romper el diseño.

   PLANTILLA PARA COPIAR Y PEGAR DENTRO DE "jugamos", "pendientes" o "musica":
   {
     id: "nombre-unico",                 // Sin espacios ni tildes
     label: "Nombre en la lista",        // Texto corto que sale en el índice izquierdo
     subtitle: "CATEGORÍA · DETALLE",    // Línea pequeña encima del título
     title: "NOMBRE ARTISTA O JUEGO",    // Titular grande (artista, grupo o juego)
     desc: "Tu descripción aquí...",     // Párrafo de texto principal
     quote: "“Tu cita o broma aquí”",    // Frase destacada arriba a la derecha
     tag: "ETIQUETA",                    // Etiqueta corta bajo la cita
     mediaType: "cover",                 // "cover" (foto a marco completo) o "cutout" (PNG transparente)
     image: "assets/images/tu-foto.jpg", // Ruta de la imagen
     focus: "50% 35%",                   // Encuadre focal (ej. "50% 20%" sube caras en cover; "50% 100%" apoya abajo)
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
      mediaType: "cutout",
      image: "assets/images/lifeline-cutout.png",
      focus: "50% 50%",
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
      mediaType: "cutout",
      image: "assets/images/clove-cutout.png",
      focus: "50% 100%",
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
      mediaType: "cutout",
      image: "assets/images/mercy-cutout.png",
      focus: "50% 50%",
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
      mediaType: "cutout",
      image: "assets/images/caitlyn-cutout.png",
      focus: "50% 50%",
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

  musica: [
    {
      id: "the-weeknd",
      label: "The Weeknd",
      subtitle: "AFTER HOURS · CONCIERTO Y RECUERDO",
      title: "THE WEEKND",
      desc: "Nuestro primer concierto juntos y una de esas noches que se quedan grabadas para siempre, cantando cada tema a tu lado.",
      quote: "“Una noche inolvidable; muchísimas gracias por haberlo preparado todo.”",
      tag: "BANDA SONORA",
      mediaType: "cover",
      image: "assets/images/theweeknd-estatua.jpg",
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
      player: {
        cover: "assets/images/iconoTheWeeknd.png",
        tracks: [
          {
            name: "São Paulo",
            album: "Hurry Up Tomorrow",
            src: "assets/audio/TheWeeknd-SãoPaulo.mp3",
            quote: "“Una noche inolvidable; muchísimas gracias por haberlo preparado todo.”",
            note: "Fue nuestro primer concierto juntos. Lo único malo es que hemos dejado el listón altísimo para los siguientes."
          },
          {
            name: "After Hours",
            album: "After Hours",
            src: "assets/audio/TheWeekndAfterHours.mp3",
            quote: "“Una noche inolvidable; muchísimas gracias por haberlo preparado todo.”",
            note: "Fue nuestro primer concierto juntos. Lo único malo es que hemos dejado el listón altísimo para los siguientes."
          },
          {
            name: "Timeless",
            album: "The Weeknd · Playboi Carti",
            src: "assets/audio/TheWeekndPlayboiCartiTimeless.mp3",
            quote: "“Una noche inolvidable; muchísimas gracias por haberlo preparado todo.”",
            note: "Fue nuestro primer concierto juntos. Lo único malo es que hemos dejado el listón altísimo para los siguientes."
          },
          {
            name: "Starboy",
            album: "The Weeknd · Daft Punk",
            src: "assets/audio/TheWeekndStarboy.mp3",
            quote: "“Una noche inolvidable; muchísimas gracias por haberlo preparado todo.”",
            note: "Fue nuestro primer concierto juntos. Lo único malo es que hemos dejado el listón altísimo para los siguientes."
          }
        ]
      }
    },
    {
      id: "nf",
      label: "NF",
      subtitle: "THE SEARCH · PERCEPTION · HOPE",
      title: "NF",
      desc: "Todavía recuerdo que fue el primer artista que te enseñé, en aquellas noches de Discord hasta las 3 a.m. mientras estudiaba para un examen de biología del que no tenía ni idea. Para mí es súper importante: entre los dos me ayudasteis a superar mi peor etapa de estudiante.",
      quote: "“Noches escuchándola.”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      image: "assets/images/nf-cutout.png",
      focus: "50% 100%",
      player: {
        cover: "assets/images/iconoNF.jpg",
        tracks: [
          {
            name: "When I Grow Up",
            album: "The Search · 02:14",
            src: "assets/audio/nf-when-i-grow-up.m4a",
            quote: "“Noches escuchándola.”",
            note: "Todavía recuerdo que fue el primer artista que te enseñé, en aquellas noches de Discord hasta las 3 a.m. mientras estudiaba para un examen de biología del que no tenía ni idea. Para mí es súper importante: entre los dos me ayudasteis a superar mi peor etapa de estudiante."
          },
          {
            name: "Let You Down",
            album: "Perception · 03:32",
            src: "assets/audio/nf-let-you-down.mp3",
            quote: "“De las que se quedan en bucle.”",
            note: "Todavía recuerdo que fue el primer artista que te enseñé, en aquellas noches de Discord hasta las 3 a.m. mientras estudiaba para un examen de biología del que no tenía ni idea. Para mí es súper importante: entre los dos me ayudasteis a superar mi peor etapa de estudiante."
          },
          {
            name: "HOPE",
            album: "HOPE · 05:02",
            src: "assets/audio/nf-hope.mp3",
            quote: "“Mirando hacia delante.”",
            note: "Todavía recuerdo que fue el primer artista que te enseñé, en aquellas noches de Discord hasta las 3 a.m. mientras estudiaba para un examen de biología del que no tenía ni idea. Para mí es súper importante: entre los dos me ayudasteis a superar mi peor etapa de estudiante."
          }
        ]
      }
    },
    {
      id: "lisa",
      label: "LISA",
      subtitle: "SOLISTA · BANDA SONORA",
      title: "LISA",
      desc: "Enseñándome cada canción, tan ilusionada como siempre.",
      quote: "“Cariño, ¿quieres otro álbum?”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      image: "assets/images/lisa-cutout.png",
      focus: "50% 100%",
      player: {
        cover: "assets/images/iconoLisa.jpg",
        tracks: [
          {
            name: "SaWaDiKa",
            album: "LISA",
            src: "assets/audio/SaWaDiKa.mp3",
            quote: "“Cariño, ¿quieres otro álbum?”",
            note: "¿Qué? ¿Cómo que soy retrasado? ¿Que esa no es Lisa? ¿Sí, no? Yo la busqué en Google y me salió esa."
          },
          {
            name: "BORN AGAIN",
            album: "LISA",
            src: "assets/audio/BORNAGAIN.mp3",
            quote: "“Cariño, ¿quieres otro álbum?”",
            note: "¿Qué? ¿Cómo que soy retrasado? ¿Que esa no es Lisa? ¿Sí, no? Yo la busqué en Google y me salió esa."
          }
        ]
      }
    },
    {
      id: "kda",
      label: "K/DA",
      subtitle: "LEAGUE OF LEGENDS · POP/STARS",
      title: "K/DA",
      desc: "Bua, qué guapa está la música del LoL, ¿no? Luego el juego es una mierda.",
      quote: "“Bua, qué guapa está la música del LoL, ¿no? Luego el juego es una mierda.”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      image: "assets/images/kda-cutout.png",
      focus: "50% 100%",
      player: {
        cover: "assets/images/iconoKDA.jpg",
        tracks: [
          {
            name: "POP/STARS",
            album: "K/DA",
            src: "assets/audio/kda-popstars.mp3",
            quote: "“Llévame contigo, Evelynn.”",
            note: "Bua, qué guapa está la música del LoL, ¿no? Luego el juego es una mierda."
          },
          {
            name: "MORE",
            album: "K/DA",
            src: "assets/audio/kda-more.mp3",
            quote: "“Llévame contigo, Evelynn.”",
            note: "Bua, qué guapa está la música del LoL, ¿no? Luego el juego es una mierda."
          }
        ]
      }
    },
    {
      id: "los-diozes",
      label: "LOS DIOZES",
      subtitle: "ILLOJUAN & SPOK · TEMAZOS",
      title: "LOS DIOZES",
      desc: "¿Qué pasa, guarrindonga? Que tienes más peligro que un mono con escopeta… pero vaya pedazo de te-Mambo.",
      quote: "“Steisy, está to' crazy.”",
      tag: "A mi parienta le ha comido el pussy amazing",
      mediaType: "cutout",
      image: "assets/images/illojuan-orslok-cutout.png",
      focus: "50% 50%",
      player: {
        cover: "assets/images/iconoLosDiozes.jpg",
        tracks: [
          {
            name: "La Piolín",
            album: "Los Diozes",
            src: "assets/audio/LA PIOLÍN.mp3",
            quote: "“Steisy, está to' crazy.”",
            note: "—Primo, ¿te acuerdas de la tetona de la feria que tenía novio? —Sí. —Me ha dicho esta tarde de quedar; tráeme las llaves de la Piolín ya, corre que estoy cachondo perdido."
          },
          {
            name: "Mardoza",
            album: "Los Diozes",
            src: "assets/audio/MARDOSA.mp3",
            quote: "“Steisy, está to' crazy.”",
            note: "¿Qué pasa, guarrindonga? Que tienes más peligro que un mono con escopeta… pero vaya pedazo de te-Mambo."
          },
          {
            name: "Tú kiere",
            album: "Los Diozes",
            src: "assets/audio/TUKIERE.mp3",
            quote: "“Steisy, está to' crazy.”",
            note: "Si me abre su corazón, yo me siento un vagabundo en el Zara Home."
          }
        ]
      }
    },
    {
      id: "dua-lipa",
      label: "Dua Lipa",
      subtitle: "ELLA NO PREGUNTA POR COPYRIGHT · PERO ESTÁ BIEN BUENA",
      title: "DUA LIPA",
      desc: "Sé lo importante que es para ti, y me alegra muchísimo ver lo feliz que te hace.",
      quote: "“Levitating en bucle.”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      image: "assets/images/dualipa-cutout.png",
      focus: "50% 100%",
      player: {
        cover: "assets/images/dualipa-cutout.png",
        tracks: [
          {
            name: "Levitating",
            album: "Future Nostalgia",
            src: "assets/audio/LevitatingFeaturingDaBaby.mp3",
            quote: "“¡Que su música no es copiada!”",
            note: "¿Cuántas veces me habrás mandado a la mierda por criticarla?"
          },
          {
            name: "Training Season",
            album: "Dua Lipa",
            src: "assets/audio/TrainingSeason.mp3",
            quote: "“¡Que su música no es copiada!”",
            note: "¿Cuántas veces me habrás mandado a la mierda por criticarla?"
          }
        ]
      }
    },
    {
      id: "jennie",
      label: "Jennie",
      subtitle: "SOLISTA · BANDA SONORA",
      title: "JENNIE",
      desc: "Cada canción nueva que saca me la enseñas enseguida, y me encanta ver lo feliz que te hace.",
      quote: "“Cada tema nuevo me lo enseñas.”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      image: "assets/images/JENNIE-cutout.png",
      focus: "50% 100%",
      player: {
        cover: "assets/images/iconoJennie.jpg",
        tracks: [
          {
            name: "Like Jennie",
            album: "JENNIE",
            src: "assets/audio/JENNIElikeJENNIE.mp3",
            quote: "“No me conozco muchas más.”",
            note: "Cada canción nueva me la enseñas con toda la ilusión, y me alegra muchísimo que te haga tan feliz."
          },
          {
            name: "One Of The Girls",
            album: "The Weeknd, JENNIE & Lily Rose Depp",
            src: "assets/audio/JENNIEOneOfTheGirls.mp3",
            quote: "“No me conozco muchas más.”",
            note: "Cada canción nueva me la enseñas con toda la ilusión, y me alegra muchísimo que te haga tan feliz."
          },
          {
            name: "Less than a Lover",
            album: "JENNIE",
            src: "assets/audio/Less than a Lover.mp3",
            quote: "“No me conozco muchas más.”",
            note: "Cada canción nueva me la enseñas con toda la ilusión, y me alegra muchísimo que te haga tan feliz."
          }
        ]
      }
    }
  ]
};
