import type { EpisodeId, GrammarCategory, SubtitleCue } from './types';

const DB_NAME = 'muneca_brava_subtitles_v1';
const STORE_NAME = 'episode_tracks';

export function formatTimecode(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function parseTimeToSeconds(raw: string): number {
  const cleaned = raw.trim().replace(',', '.').replace(/[\[\]()]/g, '');
  const parts = cleaned.split(':').map((p) => Number(p));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return parts[0] || 0;
}

/**
 * Cleans obvious automatic speech recognition (ASR) artifacts without altering meaning.
 * Preserves and standardizes inaudible fragments as [inaudible].
 */
export function cleanAsrSpanish(input: string): {
  text: string;
  asrFixed: boolean;
  hasInaudible: boolean;
} {
  let text = input.replace(/\s+/g, ' ').trim();
  const original = text;

  // Standardize inaudible markers
  text = text.replace(/\[(música|musica|risas|aplausos|ininteligible|inaudible|\?\?\?)\]/gi, (m, g1) => {
    const low = String(g1).toLowerCase();
    if (low === 'ininteligible' || low === 'inaudible' || low === '???') return '[inaudible]';
    return `[${low}]`;
  });

  // Fix common Spanish ASR spacing & punctuation quirks
  text = text
    .replace(/\s+([.,!?;:])/g, '$1')
    .replace(/([¿¡])\s+/g, '$1')
    .replace(/\ba ver\b/gi, (m) => (m[0] === 'A' ? 'A ver' : 'a ver'))
    .replace(/\bpor favor\b/gi, (m) => (m[0] === 'P' ? 'Por favor' : 'por favor'))
    .replace(/\bmilagro\b/gi, 'Milagros')
    .replace(/\bivo\b/g, 'Ivo')
    .replace(/\bdi carlo\b/gi, 'Di Carlo')
    .replace(/\bfederico\b/g, 'Federico')
    .replace(/\bbernardo\b/g, 'Bernardo')
    .replace(/\bang[eé]lica\b/gi, 'Angélica')
    .replace(/\bvictoria\b/g, 'Victoria')
    .replace(/\bandrea\b/g, 'Andrea');

  if (text.length > 0 && /^[a-záéíóúñ]/.test(text)) {
    text = text.charAt(0).toUpperCase() + text.slice(1);
  }

  const hasInaudible = /\[inaudible\]/i.test(text);
  return {
    text,
    asrFixed: text !== original,
    hasInaudible,
  };
}

/**
 * Automatically detects grammar categories present in a Spanish dialogue line.
 */
export function detectGrammarTags(text: string): GrammarCategory[] {
  const t = text.toLowerCase();
  const tags = new Set<GrammarCategory>();

  // Voseo argentino
  if (
    /\b(vos|tenés|querés|podés|sos|sabés|decime|mirá|vení|escuchame|dejame|haceme|contame|pensás|estás|andá|tomá|pará|callate|sentate|olvidate|bancás)\b/i.test(
      t
    )
  ) {
    tags.add('Voseo argentino');
  }

  // Pretérito Perfecto
  if (/\b(he|has|ha|hemos|han)\s+[a-záéíóúñ]+(ado|ido|to|so|cho)\b/i.test(t)) {
    tags.add('Pretérito Perfecto');
  }

  // Pluscuamperfecto
  if (/\b(había|habías|habíamos|habían)\s+[a-záéíóúñ]+(ado|ido|to|so|cho)\b/i.test(t)) {
    tags.add('Pluscuamperfecto');
  }

  // Perífrasis verbales
  if (
    /\b(voy a|vas a|va a|vamos a|van a|tengo que|tenés que|tiene que|hay que|acabo de|dejar de|volver a|seguir|estoy|estás|está)\s+[a-záéíóúñ]+(ar|er|ir|ando|iendo)\b/i.test(
      t
    )
  ) {
    tags.add('Perífrasis verbales');
  }

  // Condicional
  if (/\b[a-záéíóúñ]+(ría|rías|ríamos|rían)\b/i.test(t)) {
    tags.add('Condicional');
  }

  // Futuro simple
  if (/\b(seré|será|haré|hará|tendré|tendrá|vendrá|diré|sabrá|podré|podrá|volveré|verás|[a-záéíóúñ]+(aré|arás|ará|eré|erás|erá|iré|irás|irá))\b/i.test(t)) {
    tags.add('Futuro simple');
  }

  // Pretérito Imperfecto
  if (/\b(era|eras|éramos|eran|iba|ibas|iban|veía|sabía|tenía|quería|podía|estaba|hacía|decía|[a-záéíóúñ]+(aba|abas|ábamos|aban|ía|ías|íamos|ían))\b/i.test(t)) {
    tags.add('Pretérito Imperfecto');
  }

  // Pretérito Indefinido
  if (/\b(fui|fue|fuiste|hice|hizo|dije|dijo|tuve|tuvo|pude|pudo|vine|vino|vi|vio|di|dio|pasó|dejó|hablé|miró|salió|llegó|entró|prometí)\b/i.test(t)) {
    tags.add('Pretérito Indefinido');
  }

  // Subjuntivo
  if (
    /\b(ojalá|quiero que|espero que|no creo que|para que|antes de que|cuando sea|cuando vengas|no digas|no hagas|no te vayas|no me mientas|sepas|tengas|seas|puedas|vayas|vengas|haya|fuera|tuviera|pudiera)\b/i.test(
      t
    )
  ) {
    tags.add('Subjuntivo');
  }

  // Imperativo
  if (/\b(decime|mirá|vení|escuchá|escuchame|dejame|andá|callate|esperá|dime|mira|ven|escucha|espera|hazme|contame|pará|basta|toma|tomá)\b/i.test(t)) {
    tags.add('Imperativo');
  }

  // Pronombres
  if (/\b(me|te|se|nos|le|les|lo|la|los|las|conmigo|contigo)\b/i.test(t)) {
    tags.add('Pronombres');
  }

  // Presente de Indicativo (fallback or explicit)
  if (
    tags.size === 0 ||
    /\b(soy|sos|es|estoy|estás|está|tengo|tenés|tiene|quiero|querés|quiere|puedo|podés|puede|sé|sabés|sabe|creo|pienso|siento|amo|odio)\b/i.test(t)
  ) {
    tags.add('Presente de Indicativo');
  }

  return Array.from(tags);
}

/**
 * Parses .timed.txt, .srt, or .vtt files into full SubtitleCue arrays from start to finish.
 */
export function parseTimedSubtitleFile(rawContent: string, episodeId: EpisodeId): SubtitleCue[] {
  const normalized = rawContent.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!normalized) return [];

  const cues: SubtitleCue[] = [];

  // 1. Check if SRT / VTT format (contains "-->")
  if (normalized.includes('-->')) {
    const blocks = normalized.replace(/^WEBVTT.*?\n\n/s, '').split(/\n\s*\n/);
    let idx = 0;
    for (const block of blocks) {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      const arrowIndex = lines.findIndex((l) => l.includes('-->'));
      if (arrowIndex === -1) continue;
      const [startRaw, endRaw] = lines[arrowIndex].split('-->').map((s) => s.trim().split(' ')[0]);
      const start = parseTimeToSeconds(startRaw);
      const end = Math.max(start + 1.5, parseTimeToSeconds(endRaw));
      const body = lines.slice(arrowIndex + 1).join(' ').replace(/<[^>]+>/g, '').trim();
      if (!body) continue;

      let speaker = 'Diálogo';
      let spoken = body;
      const speakerMatch = body.match(/^([A-ZÁÉÍÓÚÑ][a-záéíóúñ\s]{1,22}):\s*(.+)$/);
      if (speakerMatch) {
        speaker = speakerMatch[1].trim();
        spoken = speakerMatch[2].trim();
      }
      const cleaned = cleanAsrSpanish(spoken);
      cues.push({
        id: `ep${episodeId}-imp-${idx++}`,
        start,
        end,
        speaker,
        es: cleaned.text,
        arm: '',
        grammarTags: detectGrammarTags(cleaned.text),
        asrFixed: cleaned.asrFixed,
        hasInaudible: cleaned.hasInaudible,
      });
    }
    return cues;
  }

  // 2. .timed.txt formats:
  // Supports:
  //   [00:20] Texto...
  //   00:20 - 00:24 | Texto...
  //   00:00:20\tTexto...
  //   [00:20.50 -> 00:24.10] Texto...
  //   00:20\nTexto en la siguiente línea
  const rawLines = normalized.split('\n');
  const timeStartRegex =
    /^\s*(?:\[|\()?(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d{1,3})?)(?:\s*(?:-->|->|-|–)\s*(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d{1,3})?))?(?:\]|\))?[\s|\t\-–:]*(.*)$/;

  let idx = 0;
  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i].trim();
    if (!line) continue;
    const m = line.match(timeStartRegex);
    if (m) {
      const start = parseTimeToSeconds(m[1]);
      let end = m[2] ? parseTimeToSeconds(m[2]) : start + 4;
      let remainder = (m[3] || '').trim();

      // If timestamp is on its own line, take next non-timestamp line(s)
      if (!remainder && i + 1 < rawLines.length) {
        const nextLine = rawLines[i + 1].trim();
        if (nextLine && !timeStartRegex.test(nextLine)) {
          remainder = nextLine;
          i++;
        }
      }
      if (!remainder) continue;

      let speaker = 'Diálogo';
      let spoken = remainder;
      const speakerMatch = remainder.match(/^([A-ZÁÉÍÓÚÑ][a-záéíóúñ\s]{1,22}):\s*(.+)$/);
      if (speakerMatch) {
        speaker = speakerMatch[1].trim();
        spoken = speakerMatch[2].trim();
      }

      const cleaned = cleanAsrSpanish(spoken);
      cues.push({
        id: `ep${episodeId}-imp-${idx++}`,
        start,
        end,
        speaker,
        es: cleaned.text,
        arm: '',
        grammarTags: detectGrammarTags(cleaned.text),
        asrFixed: cleaned.asrFixed,
        hasInaudible: cleaned.hasInaudible,
      });
    } else if (cues.length > 0) {
      // Continuation line of previous cue
      const prev = cues[cues.length - 1];
      const merged = cleanAsrSpanish(`${prev.es} ${line}`);
      prev.es = merged.text;
      prev.grammarTags = detectGrammarTags(merged.text);
      prev.asrFixed = prev.asrFixed || merged.asrFixed;
      prev.hasInaudible = prev.hasInaudible || merged.hasInaudible;
    }
  }

  // Refine end times using next cue's start when explicit end wasn't present
  for (let i = 0; i < cues.length - 1; i++) {
    const nextStart = cues[i + 1].start;
    if (nextStart > cues[i].start && (cues[i].end > nextStart || cues[i].end - cues[i].start === 4)) {
      cues[i].end = Math.max(cues[i].start + 1.2, Math.min(nextStart, cues[i].start + 10));
    }
  }

  return cues;
}

// IndexedDB helpers for storing full imported .timed.txt files
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveImportedSubtitles(
  episodeId: EpisodeId,
  fileName: string,
  cues: SubtitleCue[]
): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put({ fileName, cues, updatedAt: Date.now() }, `ep_${episodeId}`);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadImportedSubtitles(
  episodeId: EpisodeId
): Promise<{ fileName: string; cues: SubtitleCue[]; updatedAt: number } | null> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(`ep_${episodeId}`);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function clearImportedSubtitles(episodeId: EpisodeId): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(`ep_${episodeId}`);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
