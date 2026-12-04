/* ============================================================================
   GUÍA RÁPIDA — CÓMO AÑADIR FOTOS A LA FOTOTECA (js/data/photos.js)
   ============================================================================
   Todas las copias se revelan como Polaroids SX-70 cuadradas (1:1 uniforme)
   y al hacer clic se abren completas en el visor sin recortar nada.

   PLANTILLA PARA AÑADIR UNA FOTO NUEVA A "photosData":
   {
     src: "assets/images/nombre-foto.jpg", // Archivo dentro de assets/images/
     note: "Frase escrita debajo",          // Pie principal (tipografía manuscrita)
     subnote: "Lugar o fecha",              // Línea pequeña inferior
     tag: "nosotros",                       // "conciertos", "comida" o "nosotros"
     focus: "50% 25%"                       // Ajusta el punto focal en la miniatura 1:1
   }
   ============================================================================ */

export const PHOTO_FILTERS = [
  { id: "todas", label: "TODO" },
  { id: "conciertos", label: "CONCIERTOS" },
  { id: "comida", label: "COMIDA" },
  { id: "nosotros", label: "NOSOTROS" }
];

export const photosData = [
  {
    src: "assets/images/concierto-1.jpg",
    note: "Con mi niña en el Palacio Real",
    subnote: "Madrid · Foto de móvil",
    tag: "conciertos",
    focus: "52% 20%"
  },
  {
    src: "assets/images/concierto-2.jpg",
    note: "Nuestro primer concierto juntos",
    subnote: "Preconcierto",
    tag: "conciertos",
    focus: "62% 25%"
  },
  {
    src: "assets/images/concierto-3.jpg",
    note: "Una noche inolvidable",
    subnote: "Postconcierto :)",
    tag: "conciertos",
    focus: "50% 58%"
  },
  {
    src: "assets/images/Españita.jpg",
    note: "Vamoooo Españaaaaaa!!!!",
    subnote: "ohhhh Ferraaan",
    tag: "nosotros",
    focus: "50% 50%"
  },
  {
    src: "assets/images/pizza.jpeg",
    note: "Me encantó hacer la pizza contigo.",
    subnote: "Te amo",
    tag: "comida",
    focus: "50% 82%"
  },
  {
    src: "assets/images/FotoJuntos.jpeg",
    note: "Tengo a la mujer más bonita del mundo.",
    subnote: "Te amo, pequeña",
    tag: "nosotros",
    focus: "50% 30%"
  },
  {
    src: "assets/images/Cadiz.jpeg",
    note: "2ª pizza juntos… ¿tenemos un problema con la comida?",
    subnote: "Te amo, gordita",
    tag: "comida",
    focus: "50% 28%"
  },
  {
    src: "assets/images/Feria.jpeg",
    note: "Para que veas todo lo que hemos cambiado juntos",
    subnote: "Te amo más cada día",
    tag: "nosotros",
    focus: "50% 8%"
  }
];
