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
     title: "TÍTULO PRINCIPAL",          // Titular grande de la ficha
     desc: "Tu descripción aquí...",     // Párrafo de texto principal
     quote: "“Tu cita o broma aquí”",    // Frase destacada arriba a la derecha
     tag: "ETIQUETA",                    // Etiqueta corta bajo la cita
     mediaType: "cover",                 // "cover" (imagen normal) o "cutout" (PNG sin fondo)
     image: "assets/images/tu-foto.jpg", // Ruta de la imagen
     focus: "50% 25%",                   // Encuadre si usas "cover" (ej. "50% 15%" para caras)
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
      subtitle: "APEX LEGENDS · APOYO",
      title: "APOYO TÁCTICO",
      desc: "Echándome unas risas con mi support favorito.",
      quote: "“La curita del equipo.”",
      tag: "NUESTRAS PARTIDAS",
      mediaType: "cutout",
      image: "assets/images/lifeline-cutout.png",
      focus: "50% 10%",
      player: {
        cover: "assets/images/iconoApex.jpg",
        tracks: [
          {
            name: "Apex Main Theme",
            album: "Apex Legends OST",
            src: "assets/audio/apex-theme.mp3",
            quote: "“La curita del equipo.”",
            note: "Echándome unas risas con mi support favorito."
          },
          {
            name: "Season 3",
            album: "NF - The Search",
            src: "assets/audio/Season3NFTheSearch.mp3",
            quote: "“La curita del equipo.”",
            note: "Qué voy a decir de este temazo, gracias a esta temporada conocí a NF, escuchándolas en bucle y que después te enseñé."
          },
          {
            name: "Season 4",
            album: "Bishop Briggs - Jekyll & Hide",
            src: "assets/audio/Season4BishopBriggsJekyll&Hide.mp3",
            quote: "“La curita del equipo.”",
            note: "Tal vez no sea una canción conocida, pero creo que es un temazo, la conocí en una de las mejores temporadas de Apex, la salida de Revenant fue increíble."
          },
          {
            name: "Post Malone",
            album: "Post Malone - Something Real",
            src: "assets/audio/PostMaloneSomethingReal.mp3",
            quote: "“La curita del equipo.”",
            note: "Gracias a este evento conocí a Post Malone, un artistazo."
          }
        ]
      }
    },
    {
      id: "valorant-clove",
      label: "Valorant · Clove",
      subtitle: "VALORANT · CONTROLADOR",
      title: "SIN MIEDO AL CLUTCH",
      desc: "El corazón a mil viéndote jugar.",
      quote: "“Aún no he terminado.”",
      tag: "DUO EN RANKED",
      mediaType: "cutout",
      image: "assets/images/clove-cutout.png",
      focus: "50% 12%",
      player: {
        cover: "assets/images/iconoValorant.jpg",
        tracks: [
          {
            name: "Die For You",
            album: "Champions 2021",
            src: "assets/audio/Die_For_You.mp3",
            quote: "“Casi me da un infarto viéndote jugar.”",
            note: "Pero tírate ulti que estamos en la última ronda"
          },
          {
            name: "Fire Again",
            album: "Champions 2022",
            src: "assets/audio/FireAgainChampions2022.mp3",
            quote: "“Aún no he terminado.”",
            note: "Pero tírate ulti que estamos en la última ronda"
          },
          {
            name: "If The Sun Burns Out Tonight",
            album: "Champions 2026",
            src: "assets/audio/IfTheSunBurnsOutTonightChampions2026.mp3",
            quote: "“Aún no he terminado.”",
            note: "Pero tírate ulti que estamos en la última ronda"
          }
        ]
      }
    },
    {
      id: "overwatch-mercy",
      label: "Overwatch · Mercy",
      subtitle: "OVERWATCH · APOYO",
      title: "SIEMPRE EN EL AIRE",
      desc: "Volando de punta a punta del mapa para que nadie caiga en mitad del combate.",
      quote: "“Los héroes nunca mueren.”",
      tag: "EQUIPO IMPARABLE",
      mediaType: "cutout",
      image: "assets/images/mercy-cutout.png",
      focus: "50% 10%",
      player: {
        cover: "assets/images/iconoOverwatch.jpg",
        tracks: [
          {
            name: "Kiriko Main Theme Song",
            album: "Qué pedazo de temazo el menú",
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
      subtitle: "LEAGUE OF LEGENDS · TIRADORA",
      title: "TIRO DE PRECISIÓN",
      desc: "Y me vuelven a matar, p*to",
      quote: "“Y me vuelven a matar, p*to”",
      tag: "ADC diff",
      mediaType: "cutout",
      image: "assets/images/caitlyn-cutout.png",
      focus: "50% 12%",
      player: {
        cover: "assets/images/iconoLOL.png",
        tracks: [
          {
            name: "True Damage GIANTS",
            album: "League of Legends OST",
            src: "assets/audio/TrueDamageGIANTS.mp3",
            quote: "“Y me vuelven a matar, p*to”",
            note: "Escúchame, vaya p*ta mierda de juego, ya no quiero jugar más, tengo sueño."
          },
          {
            name: "Enemy",
            album: "Imagine Dragons",
            src: "assets/audio/ImagineDragonsEnemy.mp3",
            quote: "“Y me vuelven a matar, p*to”",
            note: "Escúchame, vaya p*ta mierda de juego, ya no quiero jugar más, tengo sueño."
          },
          {
            name: "Legends Never Die",
            album: "League of Legends OST",
            src: "assets/audio/LegendsNeverDie.mp3",
            quote: "“Y me vuelven a matar, p*to”",
            note: "Escúchame, vaya p*ta mierda de juego, ya no quiero jugar más, tengo sueño."
          }
        ]
      }
    }
  ],

  pendientes: [
    {
      id: "skyrim",
      label: "Skyrim",
      subtitle: "MUNDO ABIERTO · FANTASÍA",
      title: "The Elder Scrolls V: Skyrim",
      desc: "Perdernos por montañas nevadas, auroras boreales y misiones secundarias que salen solas mientras suena su banda sonora.",
      quote: "“El mundo entero por explorar.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/Skyrim.jpeg",
      focus: "50% 30%",
      player: {
        cover: "assets/images/iconoSkyrim.jpg",
        tracks: [
          {
            name: "Dragonborn (Dovakin)",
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
      title: "Cyberpunk 2077",
      desc: "Me encantaría recorrer Night City contigo, con su música de fondo y sus luces de neón. Una historia que nos atrapa.",
      quote: "“Night City nos espera.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/Cyberpunk2077.jpg",
      focus: "50% 30%",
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
      subtitle: "RTS · FUTURISTA",
      title: "Starcraft II",
      desc: "Mejor RTS de la historia, me encantaría enseñarte a jugarlo :)",
      quote: "“Tutorial VIP de estrategia.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/StarcraftII.png",
      focus: "50% 30%",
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
      title: "Titanfall 2",
      desc: "Una de las mejores campañas shooter de la historia, con parkour, titanes y una historia que te atrapa desde el primer minuto.",
      quote: "“Protocolo 3: proteger al piloto.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/Titanfall2.jpg",
      focus: "50% 30%",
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
      subtitle: "CIENCIA FICCIÓN · FUTURISTA",
      title: "STAR WARS: BATTLEFRONT II",
      desc: "Me encantó jugarlo contigo y tengo ganas de jugar al 3º",
      quote: "“Que la fuerza nos acompañe.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/STARWARSBattlefrontII.jpeg",
      focus: "50% 30%",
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
      title: "Fallout 4",
      desc: "Otro juegazo de Bethesda, me marcó también mucho de niño y creo que te gustaría.",
      quote: "“La guerra no cambia nunca.”",
      tag: "AVENTURA PENDIENTE",
      mediaType: "cover",
      image: "assets/images/Fallout4.jpg",
      focus: "50% 30%",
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
      subtitle: "CONCIERTO · RECUERDO",
      title: "AFTER HOURS",
      desc: "Una de esas noches que se quedan grabadas para siempre, cantando cada tema juntos.",
      quote: "“Una noche inolvidable.”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      bgImg: "assets/images/theweeknd-estatua.jpg",
      image: "assets/images/theweeknd-cutout.png",
      focus: "50% 25%",
      gallery: [
        "assets/images/concierto-1.jpg",
        "assets/images/concierto-2.jpg",
        "assets/images/concierto-3.jpg"
      ],
      player: {
        cover: "assets/images/iconoTheWeeknd.png",
        tracks: [
          {
            name: "São Paulo",
            album: "Hurry Up Tomorrow",
            src: "assets/audio/TheWeeknd-SãoPaulo.mp3",
            quote: "“Una noche inolvidable, muchísimas gracias por haberlo preparado todo.”",
            note: "Ha sido nuestro primer concierto juntos, lo único malo, el listón lo hemos dejado muy alto para los siguientes."
          },
          {
            name: "After Hours",
            album: "After Hours",
            src: "assets/audio/TheWeekndAfterHours.mp3",
            quote: "“Una noche inolvidable, muchísimas gracias por haberlo preparado todo.”",
            note: "Ha sido nuestro primer concierto juntos, lo único malo, el listón lo hemos dejado muy alto para los siguientes."
          },
          {
            name: "Timeless",
            album: "The Weeknd · Playboi Carti",
            src: "assets/audio/TheWeekndPlayboiCartiTimeless.mp3",
            quote: "“Una noche inolvidable, muchísimas gracias por haberlo preparado todo.”",
            note: "Ha sido nuestro primer concierto juntos, lo único malo, el listón lo hemos dejado muy alto para los siguientes."
          },
          {
            name: "Starboy",
            album: "The Weeknd · Daft Punk",
            src: "assets/audio/TheWeekndStarboy.mp3",
            quote: "“Una noche inolvidable, muchísimas gracias por haberlo preparado todo.”",
            note: "Ha sido nuestro primer concierto juntos, lo único malo, el listón lo hemos dejado muy alto para los siguientes."
          }
        ]
      }
    },
    {
      id: "nf",
      label: "NF",
      subtitle: "CANCIONES · RECUERDO",
      title: "When I Grow Up",
      desc: "Todavía recuerdo que fue el primer artista que te enseñé, en nuestras noches de Discord hasta las 3 a.m. mientras estudiaba para un examen de biología del que no tenía ni idea; para mí este artista es súper importante, junto a ti, me ayudasteis a pasar mi peor etapa de estudiante.",
      quote: "“Noches escuchándola.”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      image: "assets/images/nf-cutout.png",
      focus: "50% 20%",
      player: {
        cover: "assets/images/iconoNF.jpg",
        tracks: [
          {
            name: "When I Grow Up",
            album: "The Search · 02:14",
            src: "assets/audio/nf-when-i-grow-up.m4a",
            quote: "“Noches escuchándola.”",
            note: "Todavía recuerdo que fue el primer artista que te enseñé, en nuestras noches de Discord hasta las 3 a.m. mientras estudiaba para un examen de biología del que no tenía ni idea; para mí este artista es súper importante, junto a ti, me ayudasteis a pasar mi peor etapa de estudiante."
          },
          {
            name: "Let You Down",
            album: "Perception · 03:32",
            src: "assets/audio/nf-let-you-down.mp3",
            quote: "“De las que se quedan en bucle.”",
            note: "Todavía recuerdo que fue el primer artista que te enseñé, en nuestras noches de Discord hasta las 3 a.m. mientras estudiaba para un examen de biología del que no tenía ni idea; para mí este artista es súper importante, junto a ti, me ayudasteis a pasar mi peor etapa de estudiante."
          },
          {
            name: "HOPE",
            album: "HOPE · 05:02",
            src: "assets/audio/nf-hope.mp3",
            quote: "“Mirando hacia delante.”",
            note: "Todavía recuerdo que fue el primer artista que te enseñé, en nuestras noches de Discord hasta las 3 a.m. mientras estudiaba para un examen de biología del que no tenía ni idea; para mí este artista es súper importante, junto a ti, me ayudasteis a pasar mi peor etapa de estudiante."
          }
        ]
      }
    },
    {
      id: "lisa",
      label: "LISA",
      subtitle: "CANCIONES · RECUERDO",
      title: "SaWaDiKa",
      desc: "Enseñándome cada canción, tan ilusionada como siempre",
      quote: "“cariño ¿quieres otro álbum?”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      image: "assets/images/lisa-cutout.png",
      focus: "50% 10%",
      player: {
        cover: "assets/images/iconoLisa.jpg",
        tracks: [
          {
            name: "SaWaDiKa",
            album: "LISA",
            src: "assets/audio/SaWaDiKa.mp3",
            quote: "“cariño ¿quieres otro álbum?”",
            note: "¿Qué?, ¿cómo que soy retrasado?, ¿que esa no es Lisa?, ¿sí no?, yo la busqué en Google y me salió esa."
          },
          {
            name: "BORN AGAIN",
            album: "LISA",
            src: "assets/audio/BORNAGAIN.mp3",
            quote: "“cariño ¿quieres otro álbum?”",
            note: "¿Qué?, ¿cómo que soy retrasado?, ¿que esa no es Lisa?, ¿sí no?, yo la busqué en Google y me salió esa."
          }
        ]
      }
    },
    {
      id: "kda",
      label: "K/DA",
      subtitle: "POP/STARS · BANDA SONORA",
      title: "MORE & POP/STARS",
      desc: "Bua qué guapa está la música del LoL ¿no?, luego el juego es una mierda.",
      quote: "“Bua qué guapa está la música del LoL ¿no?, luego el juego es una mierda.”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      image: "assets/images/kda-cutout.png",
      focus: "50% 10%",
      player: {
        cover: "assets/images/iconoKDA.jpg",
        tracks: [
          {
            name: "POP/STARS",
            album: "K/DA",
            src: "assets/audio/kda-popstars.mp3",
            quote: "“Llévame contigo Evelynn”",
            note: "Bua qué guapa está la música del LoL ¿no?, luego el juego es una mierda."
          },
          {
            name: "MORE",
            album: "K/DA",
            src: "assets/audio/kda-more.mp3",
            quote: "“Llévame contigo Evelynn”",
            note: "Bua qué guapa está la música del LoL ¿no?, luego el juego es una mierda."
          }
        ]
      }
    },
    {
      id: "los-diozes",
      label: "LOS DIOZES",
      subtitle: "TEMAZO · LOS DIOZES",
      title: "Mardoza",
      desc: "¿Qué pasa, guarrindonga? Que tienes más peligro que un mono con escopeta Pero vaya pedazo de te-Mambo",
      quote: "Steisy, está to' crazy",
      tag: "A mi parienta le ha comido el pussy amazing",
      mediaType: "cutout",
      image: "assets/images/illojuan-orslok-cutout.png",
      focus: "50% 10%",
      player: {
        cover: "assets/images/iconoLosDiozes.jpg",
        tracks: [
          {
            name: "La Piolín",
            album: "Los Diozes",
            src: "assets/audio/LA PIOLÍN.mp3",
            quote: "Steisy, está to' crazy",
            note: "-Primo, ¿te acuerdas de la tetona de la feria que tenía novio? -Sí -Me ha dicho esta tarde de quedar, tráeme las llaves de la Piolín ya, corre que estoy cachondo perdido"
          },
          {
            name: "Mardoza",
            album: "Los Diozes",
            src: "assets/audio/MARDOSA.mp3",
            quote: "Steisy, está to' crazy",
            note: "¿Qué pasa, guarrindonga? Que tienes más peligro que un mono con escopeta Pero vaya pedazo de te-Mambo"
          },
          {
            name: "Tú kiere",
            album: "Los Diozes",
            src: "assets/audio/TUKIERE.mp3",
            quote: "Steisy, está to' crazy",
            note: "Si me abre su corazón, yo me siento un vagabundo en el Zara Home."
          }
        ]
      }
    },
    {
      id: "dua-lipa",
      label: "Dua Lipa",
      subtitle: "Ella no pregunta por copyright · Pero está bien buena",
      title: "FUTURE NOSTALGIA",
      desc: "Importante para ti. Me alegra que te haga feliz.",
      quote: "“Levitating en bucle.”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      image: "assets/images/dualipa-cutout.png",
      focus: "50% 10%",
      player: {
        cover: "assets/images/dualipa-cutout.png",
        tracks: [
          {
            name: "Levitating",
            album: "Future Nostalgia",
            src: "assets/audio/LevitatingFeaturingDaBaby.mp3",
            quote: "“Que su música no es copiada”",
            note: "¿Cuántas veces me has mandado a la mierda por criticarla?"
          },
          {
            name: "Training Season",
            album: "Dua Lipa",
            src: "assets/audio/TrainingSeason.mp3",
            quote: "“Que su música no es copiada”",
            note: "¿Cuántas veces me has mandado a la mierda por criticarla?"
          }
        ]
      }
    },
    {
      id: "jennie",
      label: "Jennie",
      subtitle: "CANCIONES · TEMAZO",
      title: "LIKE JENNIE",
      desc: "Importante para ti. Me alegra que te haga feliz.",
      quote: "“Cada tema nuevo me lo enseñas.”",
      tag: "BANDA SONORA",
      mediaType: "cutout",
      image: "assets/images/JENNIE-cutout.png",
      focus: "50% 15%",
      player: {
        cover: "assets/images/iconoJennie.jpg",
        tracks: [
          {
            name: "Like Jennie",
            album: "JENNIE",
            src: "assets/audio/JENNIElikeJENNIE.mp3",
            quote: "“No me conozco muchas más”",
            note: "Cada canción nueva me la enseñas, y me alegra que te haga feliz."
          },
          {
            name: "One Of The Girls",
            album: "The Weeknd, JENNIE & Lily Rose Depp",
            src: "assets/audio/JENNIEOneOfTheGirls.mp3",
            quote: "“No me conozco muchas más”",
            note: "Cada canción nueva me la enseñas, y me alegra que te haga feliz."
          },
          {
            name: "Less than a Lover",
            album: "JENNIE",
            src: "assets/audio/Less than a Lover.mp3",
            quote: "“No me conozco muchas más”",
            note: "Cada canción nueva me la enseñas, y me alegra que te haga feliz."
          }
        ]
      }
    }
  ]
};
