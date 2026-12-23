import type { Photo, PhotoStory, Portrait, SectionIntro, SequenceFrame, SocialReel, WorkEntry } from '../models/photo';

/*
 * Contenido de la Home. `src` es el id de la foto, no una ruta.
 *
 * Para cambiar una fotografía:
 *   1. Copia la foto a images-src/ con su id (p. ej. images-src/hero.jpg).
 *   2. Ejecuta `npm run images` (lee este archivo: solo publica las fotos que se usan aquí).
 *   3. Copia aquí `width` y `height` de la tabla que imprime, y escribe el `alt`.
 *   4. Ajusta `focus` (y `mobile`) si el recorte corta lo importante.
 *
 * Orden de la Home: Hero → 01 Videoclips → 02 Social Media → 03 Conciertos → 04 Retrato
 * → 05 Velada de boxeo → 06 Backstage → 07 About → 08 Contact.
 */

export const HERO_PHOTO: Photo = {
  src: 'hero',
  alt: 'Concierto en blanco y negro: DEMI graba con un estabilizador mientras dos artistas se abrazan sobre el escenario frente al público',
  width: 6000,
  height: 4000,
  focus: '50% 45%',
  // En vertical se ve la mitad del ancho: se encuadra desde DEMI (izquierda) hasta los artistas.
  mobile: { focus: '26% 50%' },
};

/*
 * 01 — Videoclip. Primero tras el hero: el color cálido contrasta con el B/N del directo
 * y deja claro desde el principio que DEMI también trabaja alrededor del videoclip.
 * Las portadas van en una cinta 3D que se arrastra (video-ribbon), en este orden; la primera
 * empieza en el centro. Cada tarjeta enlaza a su `youtubeUrl` (sin URL, no enlaza).
 * Puedes añadir más: la cinta se adapta sola.
 *
 * Bajo cada portada se ven sus visualizaciones en YouTube: las saca `npm run views` (se
 * ejecuta solo antes de cada build) a partir de `youtubeUrl`. No hay que escribirlas aquí.
 *
 * Para añadir un videoclip:
 *   1. Copia un bloque de la lista y pégalo donde quieras que salga (el orden es el de la cinta).
 *   2. Cambia `id` (único, p. ej. 'nuevo-tema'), `title`, `year` y `youtubeUrl`
 *      (sin el `?si=…` que añade el botón «Compartir»).
 *   3. Portada:
 *      - La de YouTube: `src: 'youtube'`, `width: 1280`, `height: 720`.
 *      - Una propia: cópiala a images-src/ con un id (images-src/work-08.jpg) y `src: 'work-08'`.
 *      En los dos casos, un `alt` que describa lo que se ve.
 *   4. Ejecuta `npm run images` y comprueba en la tabla que `width` y `height` coinciden.
 *   5. Sube los cambios a git, también las fotos nuevas de public/images/photos/. Al publicar,
 *      Netlify saca solo sus visualizaciones (en local: `npm run views`).
 * Las portadas de YouTube se guardan en images-src/yt-{id}.jpg: si cambian la portada en
 * YouTube, borra ese archivo y vuelve a ejecutar `npm run images`.
 */
export const VIDEOCLIPS: readonly WorkEntry[] = [
  {
    id: 'mirame',
    artist: 'Al Safir',
    title: 'Mírame — Al Safir x Jime',
    context: 'Videoclip',
    type: 'video',
    year: 2026,
    youtubeUrl: 'https://www.youtube.com/watch?v=x-do0kjojXc&list=RDx-do0kjojXc&start_radio=1',
    photo: {
      src: 'work-01',
      alt: 'Tríptico del videoclip «Mírame»: una mujer, una pareja a contraluz al atardecer y un retrato del artista',
      width: 3546,
      height: 1566,
    },
  },
  {
    id: 'abuela',
    artist: 'Al Safir',
    title: 'Abuela — Al Safir x Omar Montes',
    context: 'Videoclip',
    type: 'video',
    year: 2026,
    youtubeUrl: 'https://www.youtube.com/watch?v=k1-Gh7qZDlc&list=RDk1-Gh7qZDlc&start_radio=1',
    photo: {
      src: 'work-05',
      alt: 'Tríptico de rodaje: un grupo posa en una nave, dos artistas junto a una mujer mayor sentada en un trono y una escena en un interior',
      width: 3546,
      height: 1566,
    },
  },
  {
    id: 'odiseo',
    artist: 'Al Safir',
    title: 'Odiseo — Al Safir',
    context: 'Videoclip',
    type: 'video',
    year: 2025,
    youtubeUrl: 'https://www.youtube.com/watch?v=8mCN0b5XTSw&list=RD8mCN0b5XTSw&start_radio=1',
    photo: {
      src: 'work-03',
      alt: 'Portada del videoclip «Odiseo»: título dorado sobre Atenas y dos retratos del artista',
      // Tamaño real del original (16:9): con otra proporción se recortaría el título.
      width: 1920,
      height: 1080,
    },
  },
  {
    id: 'pantera',
    artist: 'Al Safir',
    title: 'Pantera — Al Safir',
    context: 'Videoclip',
    type: 'video',
    year: 2023,
    youtubeUrl: 'https://www.youtube.com/watch?v=ger3d8UWZAI',
    photo: {
      src: 'youtube',
      alt: 'Portada del videoclip «Pantera»: título en verde sobre un campo dorado al atardecer, con el artista caminando de espaldas',
      width: 1280,
      height: 720,
    },
  },
  {
    id: 'ruina',
    artist: 'Al Safir',
    title: 'Ruina — Al Safir x Il Rope x Rozas',
    context: 'Videoclip',
    type: 'video',
    year: 2026,
    youtubeUrl: 'https://www.youtube.com/watch?v=P8wPf1CQXuI',
    photo: {
      src: 'youtube',
      alt: 'Fotograma del videoclip «Ruina»: un grupo de jóvenes en el reservado oscuro de una discoteca, con botellas sobre las mesas',
      width: 1280,
      height: 720,
    },
  },
  {
    id: 'solo',
    artist: 'Al Safir',
    title: 'Solo — Al Safir',
    context: 'Videoclip',
    type: 'video',
    year: 2026,
    youtubeUrl: 'https://www.youtube.com/watch?v=4kNs00ynWvo',
    photo: {
      src: 'youtube',
      alt: 'Fotograma del videoclip «Solo»: un boxeador sin camiseta, agachado y concentrado, en un gimnasio de muay thai',
      width: 1280,
      height: 720,
    },
  },
];

/*
 * 02 — Social Media. Reels de Instagram en una rueda en abanico (reel-wheel) que gira sola;
 * la del centro reproduce un bucle mudo y, al pulsarla, se abre en grande con sonido.
 *
 * Para cambiar o añadir un reel:
 *   1. Copia el vídeo a videos-src/ con un id (p. ej. videos-src/reel-04.mp4).
 *   2. Añádelo aquí: `video` → el id; `highlight` → el segundo para el póster;
 *      `loops` → dónde empiezan los tramos de 15 s de las tarjetas (de 1 a 3, sin repetirse);
 *      `photo.src` → el mismo id; `instagramUrl` → el enlace de la publicación (sin ?…).
 *   3. Ejecuta `npm run videos` (comprime y saca el póster) y luego `npm run images`.
 */
export const SOCIAL_REELS: readonly SocialReel[] = [
  {
    id: 'reel-velada',
    title: 'Velada de Boxeo',
    context: 'Reel',
    year: null,
    video: 'reel-01',
    highlight: 5,
    loops: [5, 16], // 31 s: dos mitades
    photo: {
      src: 'reel-01',
      alt: 'Un boxeador con equipación rosa camina hacia el ring en una velada, rodeado de su equipo',
      width: 1080,
      height: 1920,
    },
    instagramUrl: 'https://www.instagram.com/reel/DfaUMQMInqZ/',
  },
  {
    id: 'reel-directo',
    title: 'Concierto',
    context: 'Reel',
    year: null,
    video: 'reel-02',
    highlight: 15,
    loops: [15, 40, 65], // 90 s: tres tramos distintos
    photo: {
      src: 'reel-02',
      alt: 'El artista canta con camiseta blanca sobre el escenario, junto a una bailarina y frente a una pantalla gigante',
      width: 1080,
      height: 1920,
    },
    instagramUrl: 'https://www.instagram.com/reel/DZdIrTXoAtc/',
  },
  {
    id: 'reel-combate',
    title: 'Velada de Boxeo',
    context: 'Reel',
    year: null,
    video: 'reel-03',
    highlight: 15,
    loops: [15, 0], // 31 s: el ring primero y luego el vestuario
    photo: {
      src: 'reel-03',
      alt: 'Un boxeador tatuado con equipación rosa y guantes rojos en guardia sobre el ring, junto al árbitro',
      width: 1080,
      height: 1920,
    },
    instagramUrl: 'https://www.instagram.com/reel/DfXwNWeoqZ_/',
  },
];

/*
 * 03 y 05 — Live. Dos composiciones panorámicas, una por artista. Van separadas por
 * los retratos: dos secuencias seguidas en B/N con el mismo mecanismo cansarían.
 * Se ven siempre enteras, en una tira que se recorre en horizontal.
 */
export const PHOTO_STORIES: readonly PhotoStory[] = [
  {
    id: 'conciertos', // ancla: el menú enlaza a #conciertos
    artist: 'AL SAFIR EN DIRECTO',
    category: 'Conciertos',
    context: 'Live',
    place: null,
    year: null,
    photo: {
      src: 'composicion1',
      alt: 'Secuencia en blanco y negro de un concierto: el artista canta a contraluz, entre columnas de humo, a hombros de otro artista y rodeado de bailarinas',
      width: 6480,
      height: 1350,
    },
  },
  {
    id: 'boxeo', // ancla: el menú enlaza a #boxeo
    artist: 'COMBATE DE DOMÍNGUEZ SEVILLANO',
    category: 'Velada de boxeo',
    context: 'Boxeo',
    place: null,
    year: null,
    photo: {
      src: 'composicion3',
      alt: 'Velada de boxeo: varias imágenes de Domínguez Sevillano durante su combate',
      width: 21402,
      height: 4724,
    },
  },
];

/*
 * 04 — Retrato. Respiración en color entre los dos directos. Una foto grande y el resto en
 * una columna de miniaturas; cada pocos segundos la primera miniatura pasa a ser la grande
 * (portraits). Funciona con 3 o más; está pensada para 4.
 * Las fotos verticales encajan mejor (la grande es casi 3:4 y las miniaturas casi 5:6).
 */
export const PORTRAITS_INTRO: SectionIntro = {
  // Solo se ve en escritorio, bajo el título «Retrato»: rellena la columna junto a las fotos.
  paragraphs: [
    'Congelar tu mirada en el momento adecuado.',
    'Trascender sin perder la esencia.',
    'No retrato caras, retrato actitud.',
  ],
  tags: ['Marcas de ropa', 'Artistas', 'Modelos', 'Productos'],
};

export const PORTRAITS: readonly Portrait[] = [
  {
    id: 'portrait-eagle',
    artist: 'AL SAFIR',
    context: 'Sesión de fotos',
    year: 2026,
    photo: {
      src: 'work-04',
      alt: 'Retrato de un artista con sudadera negra y un águila dorada, sobre fondo verde oscuro',
      width: 2333,
      height: 3500,
    },
  },
  {
    id: 'portrait-gun',
    artist: 'AL SAFIR',
    context: 'Sesión de fotos',
    year: 2026,
    photo: {
      src: 'work-06',
      alt: 'Artista desenfocado apunta con una pistola a cámara, que enfoca el arma en primer plano',
      width: 2449,
      height: 3674,
    },
  },
  {
    id: 'portrait-otro',
    artist: 'AL SAFIR',
    context: 'Sesión de fotos',
    year: 2026,
    photo: {
      src: 'otro-retrato',
      alt: 'Retrato del artista mirando a cámara, con camiseta negra, una bufanda estampada al cuello y reloj dorado, sobre fondo oscuro',
      width: 2624,
      height: 3936,
    },
  },
  {
    id: 'portrait-chain',
    artist: 'AL SAFIR',
    context: 'Sesión de fotos',
    year: 2026,
    photo: {
      src: 'work-07',
      alt: 'Retrato del artista mirando a cámara, con camiseta negra y una cadena de oro con un colgante de águila, sobre fondo gris',
      width: 2216,
      height: 3936,
    },
  },
];

export const INTERLUDE_PHOTO: Photo = {
  src: 'interlude',
  alt: 'Vista aérea al atardecer de un templo griego sobre un cabo junto al mar',
  width: 4000,
  height: 2250,
  // El templo queda abajo a la derecha: así no se pierde en el recorte vertical del móvil.
  focus: '65% 70%',
};

/** Sin uso por ahora: el interludio es la secuencia de abajo. */
export const INTERLUDE_CAPTION = 'Cabo Sunión · Grecia';

/*
 * Interludio — «detrás de las cámaras»: rodajes, BTS, DEMI trabajando con la cámara y
 * preparación. Van montadas en una tira de película curvada que gira sin parar (film-strip).
 * Cada foto conserva su orientación; las muy panorámicas o muy verticales se recortan un poco.
 *
 * Para cambiar o añadir una foto:
 *   1. Copia la foto a images-src/ con un id (p. ej. images-src/bts-01.jpg).
 *   2. Ejecuta `npm run images`.
 *   3. En su línea: `src` → el id ('bts-01'); `width`/`height` → los de la tabla que imprime;
 *      `alt` → qué se ve en la foto. Opcional: `focus` si el recorte corta lo importante.
 * Para incluir la foto de Grecia, añade `INTERLUDE_PHOTO` como una posición más.
 * Puedes añadir, quitar o reordenar posiciones: la tira se adapta sola.
 */
export const INTERLUDE_SEQUENCE: readonly SequenceFrame[] = [
  // 01 · BTS1 · rodaje de videoclip (horizontal 3:2)
  {
    src: 'BTS1',
    alt: 'Rodaje de un videoclip en una nave: dos artistas sentados en tronos dorados mientras un operador los graba con un estabilizador',
    width: 6000,
    height: 4000,
  },
  // 02 · BTS2 · fotografía en un estadio (vertical 3:4)
  {
    src: 'BTS2',
    alt: 'Fotógrafo con chaleco de prensa disparando a pie de campo en un estadio de fútbol lleno de público',
    width: 3024,
    height: 4032,
  },
  // 03 · BTS3 · rodaje en la montaña (horizontal 4:3)
  {
    src: 'BTS3',
    alt: 'Rodaje al atardecer en lo alto de una montaña: un operador graba con un estabilizador sobre las rocas mientras dos personas miran el valle',
    width: 1600,
    height: 1200,
  },
  // 04 · BTS4 · DEMI con el dron (vertical 2:3). Es la misma foto que la del About.
  {
    src: 'BTS4',
    alt: 'DEMI de espaldas, con sudadera y gafas de sol en la cabeza, pilotando un dron en la calle',
    width: 4506,
    height: 6759,
  },
  // 05 · BTS5 · cámara de vídeo en una plaza de toros (horizontal 4:3)
  {
    src: 'BTS5',
    alt: 'Operador con una cámara de vídeo grabando desde la barrera en una plaza de toros iluminada de noche',
    width: 1600,
    height: 1200,
  },
  // 06 · BTS6 · control de realización en plató (horizontal 3:2)
  {
    src: 'BTS6',
    alt: 'Control de realización durante una grabación en plató: monitores, mesa de vídeo y un presentador al fondo',
    width: 6720,
    height: 4480,
  },
  // 07 · BTS7 · preparando el estabilizador en una nave (vertical 2:3)
  {
    src: 'BTS7',
    alt: 'Rodaje en una nave: un operador prepara la cámara en el estabilizador junto a otro miembro del equipo',
    width: 4000,
    height: 6000,
  },
  // 08 · BTS8 · sesión de producto en el monte (vertical 3:4)
  {
    src: 'BTS8',
    alt: 'Fotógrafo con sudadera gris fotografiando una sudadera blanca extendida sobre una roca en el monte',
    width: 3024,
    height: 4032,
  },
];



/*
 * 07 — About. Es la misma foto que la posición 04 de backstage (BTS4): usa su id para que se
 * publique y se descargue una sola vez. Para poner otra foto, cambia `src` por su id.
 */
export const ABOUT_PHOTO: Photo = {
  src: 'BTS4',
  alt: 'DEMI de espaldas, con sudadera y gafas de sol en la cabeza, pilotando un dron en la calle',
  width: 4506,
  height: 6759,
};

/** Servicios: se listan en el About y son las opciones de «Tipo de proyecto» del formulario. */
export const SERVICES: readonly string[] = [
  'Imagen corporativa',
  'Videoclips',
  'Rodajes',
  'Sesiones de fotos',
  'Dron',
  'Conciertos',
  'Eventos',
  'Social Media', 
  'Reels',
  
];

/**
 * Email de contacto: se muestra si el envío del formulario falla (con «Copiar» y «Abrir en mi
 * correo»). Es también el email de la cuenta de Formspree, al que llegan los mensajes.
 */
export const CONTACT_EMAIL = 'demi.info2027@gmail.com';

/**
 * Formspree: dirección a la que el formulario envía los mensajes (formulario «Web DEMI · Contacto»,
 * en formspree.io → pestaña Integration). Si se vacía, el formulario no envía y enseña el email.
 * Al publicar: activar «Restrict to domain» en Settings con el dominio definitivo.
 */
export const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/mzerykry';

/** Usuario de Instagram, sin la @. */
export const INSTAGRAM_HANDLE = 'alvaro.demi';
