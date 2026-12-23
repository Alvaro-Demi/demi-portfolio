/** Una fotografía con lo que necesita NgOptimizedImage para reservar su espacio. */
export interface Photo {
  /** Id de la foto (nombre del original en images-src/); el loader construye las URLs. */
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  /** Punto de interés para el recorte (`object-position`), p. ej. '50% 30%'. */
  readonly focus?: string;
  /** Encuadre específico para pantallas estrechas, cuando el general no funciona. */
  readonly mobile?: MobileCrop;
}

/** Fotograma de una secuencia animada: una foto y cómo encaja en el marco. */
export interface SequenceFrame extends Photo {
  /**
   * 'cover' llena el marco y recorta según `focus`; 'contain' la muestra entera sobre negro.
   * Sin indicarlo se decide sola: si su proporción se parece a la del marco, 'cover'.
   */
  readonly fit?: 'cover' | 'contain';
}

export interface MobileCrop {
  /** Proporción del recorte en móvil (`aspect-ratio`), p. ej. '4 / 5'. Sin ella se respeta la original. */
  readonly aspectRatio?: string;
  /** Punto de interés en móvil (`object-position`). */
  readonly focus: string;
}

export type WorkType = 'photo' | 'video';

export interface WorkEntry {
  readonly id: string;
  /** Artista o proyecto. */
  readonly artist: string;
  /** Título de la obra (p. ej. el del videoclip). `null` si la pieza no tiene título propio. */
  readonly title: string | null;
  /** Contexto de la foto: 'Directo', 'Retrato', 'Videoclip'… */
  readonly context: string;
  readonly type: WorkType;
  /** `null` mientras no se confirme. */
  readonly year: number | null;
  /** Solo para `type: 'video'`. `null` mientras no exista el enlace. */
  readonly youtubeUrl: string | null;
  /** La portada. En la cinta de videoclips se ve entera: conserva su proporción. */
  readonly photo: Photo;
  /**
   * Visualizaciones en YouTube. No se escribe en home.data.ts: la Home la añade desde
   * youtube-views.ts (lo genera `npm run views`). Sin dato, no se muestra.
   */
  readonly views?: number;
}

/** Reel de Instagram (sección Social Media): vídeo vertical propio y enlace a la publicación. */
export interface SocialReel {
  readonly id: string;
  /** Título del reel. */
  readonly title: string;
  /** 'Reel', 'Velada', 'Directo'… */
  readonly context: string;
  /** `null` mientras no se confirme. */
  readonly year: number | null;
  /**
   * Id del vídeo: el original es videos-src/{video}.mp4 y `npm run videos` publica
   * public/videos/{video}.mp4 (con sonido) y public/videos/{video}-loop.mp4 (bucle mudo).
   */
  readonly video: string;
  /** Segundo del reel del que sale el póster. */
  readonly highlight: number;
  /**
   * Tramos de las tarjetas: segundo en que empieza cada uno (duran 15 s). Las copias del reel
   * en la rueda los van alternando, así dos tarjetas del mismo reel no enseñan lo mismo.
   * De 1 a 3 tramos.
   */
  readonly loops: readonly number[];
  /** Póster: un fotograma del reel que `npm run videos` deja en images-src/{video}.jpg. */
  readonly photo: Photo;
  /** Publicación en Instagram. */
  readonly instagramUrl: string;
}

/** Retrato de una sesión de fotos (sección 03). */
export interface Portrait {
  readonly id: string;
  /** Artista retratado. */
  readonly artist: string;
  /** 'Sesión de fotos', 'Editorial'… */
  readonly context: string;
  /** `null` mientras no se confirme. */
  readonly year: number | null;
  readonly photo: Photo;
}

/** Texto de presentación de una sección: una frase destacada y una lista de etiquetas. */
export interface SectionIntro {
  readonly paragraphs: string[];
  readonly tags: readonly string[];
}

/** Composición panorámica de un directo: en escritorio se recorre en horizontal con el scroll. */
export interface PhotoStory {
  /** También es el ancla de la sección (#conciertos): si lo cambias, cambia el menú. */
  readonly id: string;
  readonly artist: string;
  /** Etiqueta de la sección, junto al número: 'Conciertos', 'Velada de boxeo'… */
  readonly category: string;

  /** 'Live', 'Gira'… */
  readonly context: string;
  /** `null` mientras no se confirme. */
  readonly place: string | null;
  readonly year: number | null;
  readonly photo: Photo;
}
