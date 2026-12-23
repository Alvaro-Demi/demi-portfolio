/*
 * Visualizaciones de los videoclips en YouTube.
 *
 *   VIDEOCLIPS (src/app/data/home.data.ts)  →  src/app/data/youtube-views.ts
 *
 * Lee el número de visualizaciones de cada `youtubeUrl` y lo guarda en youtube-views.ts, que
 * la web muestra bajo cada portada. Se ejecuta solo antes de cada build (`prebuild`): en
 * Netlify, cada publicación las actualiza. También a mano: npm run views
 *
 * Con la variable de entorno YOUTUBE_API_KEY usa la API oficial de YouTube (más estable);
 * sin ella, lee la página pública del vídeo. Si un vídeo falla, conserva su número anterior:
 * este script nunca rompe el build.
 */
import { writeFile } from 'node:fs/promises';
import { VIDEOCLIPS } from '../src/app/data/home.data.ts';
import { parseYoutubeUrl } from '../src/app/shared/youtube.ts';

const OUT_FILE = 'src/app/data/youtube-views.ts';
const TIMEOUT = 10_000;

let previous = {};
try {
  ({ YOUTUBE_VIEWS: previous } = await import('../src/app/data/youtube-views.ts'));
} catch {
  // Primera vez: aún no existe.
}

const ids = [...new Set(VIDEOCLIPS.map((entry) => parseYoutubeUrl(entry.youtubeUrl)?.id).filter(Boolean))];

/** API oficial: todas de una vez. */
async function fromApi(key) {
  const url = new URL('https://www.googleapis.com/youtube/v3/videos');
  url.search = new URLSearchParams({ part: 'statistics', id: ids.join(','), key }).toString();
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
  if (!response.ok) throw new Error(`API de YouTube: ${response.status}`);
  const { items = [] } = await response.json();
  return new Map(items.map((item) => [item.id, Number(item.statistics?.viewCount)]));
}

/** Página pública del vídeo: el número va en el JSON que incluye (videoDetails.viewCount). */
async function fromPage(id) {
  const response = await fetch(`https://www.youtube.com/watch?v=${id}&hl=es`, {
    signal: AbortSignal.timeout(TIMEOUT),
    headers: {
      'Accept-Language': 'es-ES,es;q=0.9',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36',
      // Sin esto, desde Europa YouTube responde con la página de consentimiento de cookies.
      Cookie: 'CONSENT=YES+1; SOCS=CAI',
    },
  });
  if (!response.ok) throw new Error(`${response.status}`);
  const match = /"videoDetails":\{"videoId":"([\w-]{11})".*?"viewCount":"(\d+)"/s.exec(await response.text());
  if (!match || match[1] !== id) throw new Error('no aparece el número');
  return Number(match[2]);
}

const views = {};
const report = [];
const key = process.env.YOUTUBE_API_KEY;
let api = null;
if (key && ids.length) {
  try {
    api = await fromApi(key);
  } catch (error) {
    console.warn(`${error.message}. Se leen las páginas de los vídeos.`);
  }
}

for (const id of ids) {
  let count = api?.get(id);
  let note = '';
  if (!Number.isFinite(count)) {
    try {
      count = await fromPage(id);
    } catch (error) {
      count = previous[id];
      note = `falló (${error.message}): ${count === undefined ? 'sin dato' : 'se mantiene el anterior'}`;
    }
  }
  if (Number.isFinite(count)) views[id] = count;
  report.push({ id, visualizaciones: count ?? '—', aviso: note });
}

const lines = Object.entries(views).map(([id, count]) => `  '${id}': ${count},`);
await writeFile(
  OUT_FILE,
  `// Generado por \`npm run views\` (scripts/views.mjs): no lo edites a mano.
/** Visualizaciones de cada videoclip en YouTube, por id del vídeo. */
export const YOUTUBE_VIEWS: Readonly<Record<string, number>> = {
${lines.join('\n')}
};
`,
);

console.log(`Visualizaciones guardadas en ${OUT_FILE}:`);
console.table(report);
