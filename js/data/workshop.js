/* ============================================================================
   GUÍA RÁPIDA — CERTIFICADO DE CHASIS, RULETA Y VALES (js/data/workshop.js)
   ============================================================================
   1) "chassisCertificateData": edita aquí la dedicatoria o foto del Certificado
      que se abre al pulsar la placa de chasis arriba a la derecha.
   2) "rouletteCategoriesData": añade o modifica planes en cada marcha.
   3) "paddockPassesData": añade o edita los vales canjeables de un solo uso.
   ============================================================================ */

export const chassisCertificateData = {
  chassisNo: "270721-LUCIA",
  deliveryDate: "27.07.2021",
  baseA: "Cáceres · 39°28'N 06°22'W",
  baseB: "Valencia · 39°28'N 00°22'W",
  distance: "576 KM",
  photo: "assets/images/FotoJuntos.jpeg",
  photoFocus: "50% 28%",
  photoCaption: "27.07.2021 · Archivo original",
  dedication: "[TU TEXTO DE CHASIS AQUÍ — Edita este campo en js/data/workshop.js]"
};

export const rouletteCategoriesData = {
  casa: {
    gear: "1ª",
    label: "1ª · EN CASA",
    items: [
      { title: "Pizza casera 3ª edición", note: "Masa desde cero, ingredientes a tu gusto y cero discusiones." },
      { title: "Maratón de pelis con manta", note: "Tú mandas en el mando, yo preparo todo lo dulce." },
      { title: "Sesión DJ: NF, The Weeknd, LISA o Dua Lipa", note: "Una canción tú, una canción yo, sin juzgar gustos." },
      { title: "Postre improvisado en cocina", note: "Tortitas, cookies o lo que salga sin mirar el reloj." },
      { title: "Noche de Discord y risas", note: "Como cuando aguantabas hasta las 3 a.m. conmigo." },
      { title: "Repasar fotos antiguas", note: "Desde la feria hasta el Palacio Real y Cádiz." }
    ]
  },
  fuera: {
    gear: "2ª",
    label: "2ª · FUERA",
    items: [
      { title: "Cena en sitio nuevo", note: "Arreglarnos un poco y probar algo distinto." },
      { title: "Paseo al atardecer con fotos", note: "Sacar más fotogramas para ampliar el archivo." },
      { title: "Helado y mirador sin reloj", note: "Charlar tranquilos de todo y nada durante horas." },
      { title: "Cine con cubo gigante", note: "Estreno que nos apetezca + comentario después." },
      { title: "Escapada de carretera con nuestra playlist", note: "Poner la radio del coche y conducir sin prisa." },
      { title: "Tarde de tiendas y merienda", note: "Un buen café y paseo tranquilo juntos." }
    ]
  },
  juegos: {
    gear: "3ª",
    label: "3ª · PARTIDA",
    items: [
      { title: "Apex Legends · Dúo táctico", note: "Lifeline en acción levantando cada partida." },
      { title: "Valorant · Ranked con Clove", note: "Corazón a mil y a tirarse ulti en la última ronda." },
      { title: "Overwatch · Mercy Pocket", note: "Volando de punta a punta para que nadie caiga." },
      { title: "League of Legends · Caitlyn sin tilt", note: "Prometo no quejarme (o cerramos si entra sueño)." },
      { title: "Empezar Skyrim juntos", note: "Montañas nevadas con Secunda sonando de fondo." },
      { title: "Recorrer Night City en Cyberpunk 2077", note: "Luces de neón y una historia que engancha." },
      { title: "Clase VIP de StarCraft II", note: "Te enseño el mejor RTS de la historia paso a paso." },
      { title: "Campaña de Titanfall 2", note: "Parkour, titanes y ritmo desde el minuto uno." }
    ]
  },
  cena: {
    gear: "4ª",
    label: "4ª · CENA",
    items: [
      { title: "Pizza casera (siempre gana esta)", note: "¿Tenemos un problema con la pizza? Confirmado." },
      { title: "Sushi y gyozas", note: "Bandeja variada para compartir todo al centro." },
      { title: "Hamburguesas smash", note: "Con patatas bien crujientes y salsa extra." },
      { title: "Pasta cremosa casera", note: "Hecha entre los dos con música de fondo." },
      { title: "Tacos y nachos", note: "Con bien de guacamole y queso fundido." },
      { title: "Tapeo variado", note: "Ir pidiendo platos para probar de todo." }
    ]
  }
};

export const paddockPassesData = [
  {
    id: "PASS-01",
    title: "Noche de LoL sin quejarme ni una vez",
    desc: "Cero tilt con Caitlyn, cero decir que el juego es una mierda. Prometido por escrito."
  },
  {
    id: "PASS-02",
    title: "Cena de pizza casera (3ª edición)",
    desc: "Tú eliges todos los ingredientes y yo me encargo de la masa y el horno."
  },
  {
    id: "PASS-03",
    title: "Support toda la noche (Apex / OW)",
    desc: "Eliges juego y personaje: Lifeline, Mercy o Clove, yo te cubro las espaldas."
  },
  {
    id: "PASS-04",
    title: "Elegir peli o serie sin derecho a veto",
    desc: "Mandas tú en el mando y en lo que se cena delante de la tele."
  },
  {
    id: "PASS-05",
    title: "Masaje sin límite de tiempo",
    desc: "Canjeable cualquier día después de estudiar o de una semana larga."
  },
  {
    id: "PASS-06",
    title: "Un álbum o capricho sin preguntas",
    desc: "Sí, cariño, otro álbum si te hace ilusión enseñármelo."
  }
];
