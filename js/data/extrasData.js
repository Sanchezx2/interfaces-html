export const gamesToTryData = [
  {
    badge: "MUNDO ABIERTO · FANTASÍA",
    title: "The Elder Scrolls V: Skyrim",
    desc: "Perdernos por montañas nevadas, auroras boreales y misiones secundarias que salen solas mientras suena su banda sonora.",
    img: "assets/images/Skyrim.jpeg",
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
    badge: "MUNDO ABIERTO · FUTURISTA",
    title: "Cyberpunk 2077",
    desc: "Me encantaría recorrer Night City contigo, con su música de fondo y sus luces de neón. Una historia que nos atrapa.",
    img: "assets/images/Cyberpunk2077.jpg",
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
    badge: "RTS · FUTURISTA",
    title: "Starcraft II",
    desc: "Mejor RTS de la historia, me encantaría enseñarte a jugarlo :)",
    img: "assets/images/StarcraftII.png",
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
    badge: "SHOOTER · FUTURISTA",
    title: "Titanfall 2",
    desc: "Una de las mejores campañas shooter de la historia, con parkour, titanes y una historia que te atrapa desde el primer minuto.",
    img: "assets/images/Titanfall2.jpg",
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
    badge: "CIENCIA FICCIÓN · FUTURISTA",
    title: "STAR WARS: BATTLEFRONT II",
    desc: "Me encantó jugarlo contigo y tengo ganas de jugar al 3º",
    img: "assets/images/STARWARSBattlefrontII.jpeg",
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
    badge: "CIENCIA FICCIÓN · POSTAPOCALÍPTICO",
    title: "Fallout 4",
    desc: "Otro juegazo de Bethesda, me marcó también mucho de niño y creo que te gustaría.",
    img: "assets/images/Fallout4.jpg",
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
];

export const printedPhotosData = [
  {
    src: "assets/images/concierto-1.jpg",
    note: "Con mi niña en el palacio real",
    subnote: "Foto de móvil · Impresa",
    tag: "conciertos",
    rot: "-2.5deg"
  },
  {
    src: "assets/images/concierto-2.jpg",
    note: "Nuestro primer concierto juntos",
    subnote: "Preconcierto",
    tag: "conciertos",
    rot: "2deg"
  },
  {
    src: "assets/images/concierto-3.jpg",
    note: "Una noche inolvidable",
    subnote: "Postconcierto :)",
    tag: "conciertos",
    rot: "-3deg"
  },
  {
    src: "assets/images/Españita.jpg",
    note: "Vamoooo Españaaaaaa!!!!",
    subnote: "ohhhh Ferraaan",
    tag: "nosotros",
    rot: "2deg"
  },
  {
    src: "assets/images/pizza.jpeg",
    note: "Me encantó hacer la pizza contigo.",
    subnote: "Te amo.",
    tag: "comida",
    rot: "4deg"
  },
  {
    src: "assets/images/FotoJuntos.jpeg",
    note: "Tengo a la mujer más bonita del mundo.",
    subnote: "Te amo pequeña",
    tag: "nosotros",
    rot: "-2deg"
  },
  {
    src: "assets/images/Cadiz.jpeg",
    note: "2ª pizza juntos, ¿tenemos un problema con la comida?",
    subnote: "Te amo gordita",
    tag: "comida",
    rot: "-2deg"
  },
  {
    src: "assets/images/Feria.jpeg",
    note: "Para que veas lo que hemos cambiado juntos",
    subnote: "Te amo más cada día",
    tag: "nosotros",
    rot: "-2deg"
  }
];

export const defaultBucketList = [
  {
    id: "nacer",
    title: "Nacer",
    subtitle: "Check marcado · Creo que es algo importante.",
    done: true
  },
  {
    id: "mujer-de-mi-vida",
    title: "Encontrar a la mujer de mi vida",
    subtitle: "Check marcado · Lo mejor de todo el recorrido.",
    done: true
  },
  {
    id: "ensenar-videojuegos",
    title: "Enseñar a mi novia todo lo que sé de videojuegos.",
    subtitle: "Muchísimas gracias por aguantarme, me hace mucha ilusión enseñarte cosas.",
    done: true
  },
  {
    id: "casarme-y-casa",
    title: "Casarme y tener una casa con la mujer de mi vida",
    subtitle: "Lo necesito ya.",
    done: false
  },
  {
    id: "inseminarla",
    title: "Inseminarla",
    subtitle: "No voy a dar explicaciones al respecto.",
    done: false
  },
  {
    id: "deportivo",
    title: "Comprar un deportivo",
    subtitle: "Ojalá llegue ese día.",
    done: false
  },
  {
    id: "morir-antes",
    title: "Morir antes que ella",
    subtitle: "No sé qué haría sin ti, te amo preciosa.",
    done: false
  }
];

export const roadbookStagesData = [
  {
    id: "caceres",
    stage: "01",
    kmTotal: "000",
    kmPartial: "000",
    name: "Cáceres",
    coords: "39°28'N · 06°22'W",
    tulip: "start",
    note: "[TU NOTA AQUÍ — Salida desde Cáceres]",
    img: "assets/images/FotoJuntos.jpeg"
  },
  {
    id: "madrid",
    stage: "02",
    kmTotal: "298",
    kmPartial: "298",
    name: "Madrid · Palacio Real & Concierto",
    coords: "40°25'N · 03°42'W",
    tulip: "junction",
    note: "[TU NOTA AQUÍ — Concierto y Palacio Real]",
    img: "assets/images/concierto-1.jpg"
  },
  {
    id: "cadiz",
    stage: "03",
    kmTotal: "DESVÍO",
    kmPartial: "SUR",
    name: "Cádiz",
    coords: "36°31'N · 06°17'W",
    tulip: "detour",
    note: "[TU NOTA AQUÍ — Escapada a Cádiz]",
    img: "assets/images/Cadiz.jpeg"
  },
  {
    id: "valencia",
    stage: "04",
    kmTotal: "576",
    kmPartial: "278",
    name: "Valencia",
    coords: "39°28'N · 00°22'W",
    tulip: "finish",
    note: "[TU NOTA AQUÍ — Llegada a Valencia]",
    img: "assets/images/Feria.jpeg"
  }
];
