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
  photo: "assets/images/lucia-chasis.jpg",
  photoFocus: "58% 15%",
  photoCaption: "27.07.2021 · Archivo privado",
  dedication: "La mejor compañera de viaje que he podido conocer. Te quiero muchísimo, mi vida."
};

export const rouletteCategoriesData = {
  casa: {
    gear: "1ª",
    label: "1ª · EN CASA",
    items: [
      { title: "Cena cocinando juntos", note: "Tú dime dónde y cuándo quieres, que yo cocino." },
      { title: "Maratón de pelis con manta", note: "Tenemos una serie pendiente... (The Office), pero puedes elegir la que quieras." },
      { title: "Escuchar música juntos", note: "Si me das un masaje te dejo poner la canción que quieras." },
      { title: "Postre improvisado en cocina", note: "Tortitas, cookies o lo que salga sin mirar el reloj." },
      { title: "Noche de Discord y risas", note: "Como cuando aguantabas hasta las 3 a.m. conmigo." },
      { title: "Unas partiditas al Valorant", note: "¿En serio le vas a volver a dar a la ruleta?" }
    ]
  },
  fuera: {
    gear: "2ª",
    label: "2ª · FUERA",
    items: [
      { title: "Cena en el cine", note: "Peli buena y contrabando profesional de comida en la mochila." },
      { title: "Ruta nocturna en coche", note: "Tu Recap a todo volumen, dar vueltas sin sentido y acabar en algún sitio alejado..." },
      { title: "Probar un sitio nuevo para cenar", note: "Si la comida es mala al menos nos echamos unas risas criticándolo." },
      { title: "Paseo con cámara en mano", note: "Para renovar las fotos del archivo (y que no salgas huyendo)." },
      { title: "Merendola y café sin prisa", note: "Un buen sitio dulce para arreglar el mundo un rato." },
      { title: "Escapada improvisada", note: "Vamos a algún sitio cercano." }
    ]
  },
  juegos: {
    gear: "3ª",
    label: "3ª · PARTIDA",
    items: [
      { title: "Apex Legends", note: "¿Conseguirás la reliquia hoy?" },
      { title: "Valorant", note: "Corazón a mil viéndote jugar." },
      { title: "Overwatch", note: "A ver cuánto tardas en quejarte de alguien." },
      { title: "League of Legends", note: "Prometo no quejarme... (o cerramos si entra sueño)." },
      { title: "Servidor de Minecraft", note: "Hay que terminar la ciudad de Naboo." },
      { title: "R.E.P.O.", note: "Seguro que nos echamos unas risas y algún susto de los tuyos." },
      { title: "Probamos algún juego chorra", note: "Seguro que nos echamos unas risas." },
      { title: "Stardew Valley", note: "Tranquilidad, se nos van a ir las horas volando (y seguro que te entra sueño en nada...)." }
    ]
  },
  cena: {
    gear: "4ª",
    label: "4ª · CENA",
    items: [
      { title: "Pizza o italiano", note: "¿Tenemos un problema con la pizza? Confirmado." },
      { title: "Sushi y gyozas", note: "Bandeja variada para compartir todo al centro." },
      { title: "Hamburguesas smash", note: "Con patatas bien crujientes y queso." },
      { title: "Durum", note: "Durum de carne, de pollo, relleno de patatas y salsaaa..." },
      { title: "Patatas fritas llenas de queso", note: "Para nada te gusta eso." },
      { title: "Tapeo variado", note: "Ir pidiendo platos para probar de todo." }
    ]
  }
};

export const paddockPassesData = [
  {
    id: "PASS-01",
    title: "Te invito a cenar y un Yoyogurt o helado",
    desc: "Lo que quieras, mi amor."
  },
  {
    id: "PASS-02",
    title: "Cena de pizza casera (3ª edición)",
    desc: "La hacemos entre los dos; la última nos quedó muy bien."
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
    title: "Eliges el concierto al que quieras ir y yo te acompaño sin rechistar",
    desc: "Organizamos nuestro próximo concierto, al que tú quieras ir... bueno, con «organizamos» me refiero a que organizas tú."
  },
  {
    id: "PASS-06",
    title: "Voy a visitarte a Valencia lo más pronto que pueda",
    desc: "Estoy deseando darte un abrazo enorme y verte las veces que hagan falta."
  }
];
