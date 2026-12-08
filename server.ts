import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.use(express.json({ limit: '4mb' }));

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY no está configurada en el servidor.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// 1. Word-level Spanish -> Eastern Armenian grammatical inspector
app.post('/api/word-analysis', async (req, res) => {
  try {
    const { word, sentence } = req.body as { word?: string; sentence?: string };
    if (!word || typeof word !== 'string') {
      res.status(400).json({ error: 'Falta la palabra a analizar.' });
      return;
    }
    const cleanWord = word.trim().slice(0, 60);
    const context = typeof sentence === 'string' ? sentence.trim().slice(0, 400) : '';

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Analiza la palabra española "${cleanWord}" dentro de esta frase de la telenovela argentina "Muñeca Brava": "${context}".
Devuelve un JSON con:
- word: la palabra exacta
- lemma: forma base o infinitivo en español
- armenian: traducción natural y precisa al armenio oriental (Արևելահայերեն) según el contexto
- meaningEs: explicación breve del significado en español (nivel A2-B2)
- meaningArm: explicación breve en armenio oriental
- grammarEs: categoría y forma gramatical exacta en español (ej. "Verbo · Presente de indicativo, 2.ª persona singular (voseo)")
- grammarArm: forma gramatical en armenio oriental
- rioplatenseNote: nota sobre voseo o modismo argentino si aplica, o cadena vacía ""`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            lemma: { type: Type.STRING },
            armenian: { type: Type.STRING },
            meaningEs: { type: Type.STRING },
            meaningArm: { type: Type.STRING },
            grammarEs: { type: Type.STRING },
            grammarArm: { type: Type.STRING },
            rioplatenseNote: { type: Type.STRING },
          },
          required: ['word', 'lemma', 'armenian', 'meaningEs', 'meaningArm', 'grammarEs', 'grammarArm', 'rioplatenseNote'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error al analizar la palabra.';
    res.status(500).json({ error: message });
  }
});

// 2. Batch subtitle translation (Spanish -> Eastern Armenian) + ASR cleanup for uploaded .timed.txt files
app.post('/api/translate-batch', async (req, res) => {
  try {
    const { lines } = req.body as { lines?: Array<{ id: string; text: string }> };
    if (!Array.isArray(lines) || lines.length === 0) {
      res.status(400).json({ error: 'Se requiere una lista de subtítulos.' });
      return;
    }
    const batch = lines.slice(0, 40);
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Eres lingüista de español rioplatense (Argentina) y traductor literario al armenio oriental (Արևելահայերեն).
Corrige únicamente errores obvios de reconocimiento automático de voz (ASR) en estas líneas de la serie argentina "Muñeca Brava" SIN cambiar el sentido ni inventar diálogos. Si un fragmento es ininteligible, marca [inaudible].
Traduce cada línea al armenio oriental natural y preciso.
Devuelve un arreglo JSON con id, cleanedEs, armenian, grammarTags (lista breve de etiquetas de esta lista: "Presente de Indicativo", "Pretérito Indefinido", "Pretérito Imperfecto", "Pretérito Perfecto", "Pluscuamperfecto", "Futuro simple", "Condicional", "Subjuntivo", "Imperativo", "Perífrasis verbales", "Pronombres", "Voseo argentino").

Líneas:
${JSON.stringify(batch)}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              cleanedEs: { type: Type.STRING },
              armenian: { type: Type.STRING },
              grammarTags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['id', 'cleanedEs', 'armenian', 'grammarTags'],
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '[]').trim());
    res.json({ translations: parsed });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error al traducir subtítulos.';
    res.status(500).json({ error: message });
  }
});

// 3. Interactive Roleplay with Muñeca Brava characters (Game 14: Juego de roles)
app.post('/api/roleplay', async (req, res) => {
  try {
    const { character, episode, scenario, history, userMessage } = req.body as {
      character?: string;
      episode?: number;
      scenario?: string;
      history?: Array<{ role: 'user' | 'character'; text: string }>;
      userMessage?: string;
    };

    if (!character || !userMessage) {
      res.status(400).json({ error: 'Faltan el personaje o el mensaje.' });
      return;
    }

    const ai = getAiClient();
    const historyText = (history ?? [])
      .slice(-8)
      .map((m) => `${m.role === 'user' ? 'Estudiante' : character}: ${m.text}`)
      .join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Escena actual (Capítulo ${episode ?? 23} de Muñeca Brava): ${scenario ?? 'En la Mansión Di Carlo'}.
Historial reciente:
${historyText}

Mensaje del estudiante: "${userMessage}"

Responde EN PERSONAJE como ${character} usando español argentino natural de la serie (voseo cuando corresponda al personaje, nivel A2-B2 comprensible, máximo 2-3 frases).
Devuelve JSON con:
- replyEs: respuesta del personaje en español
- replyArm: traducción precisa de esa respuesta al armenio oriental (Արևելահայերեն)
- tipEs: una breve sugerencia lingüística amable en español sobre el mensaje del estudiante (si está perfecto, felicítalo brevemente)
- tipArm: traducción al armenio oriental de la sugerencia
- suggestedReplies: arreglo de 2 opciones cortas en español para que el estudiante pueda continuar la conversación`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: `Interpretas a ${character} de la telenovela argentina Muñeca Brava (1998). Mantén su personalidad fiel a los capítulos 23 y 24, sin usar nunca idioma ruso.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            replyEs: { type: Type.STRING },
            replyArm: { type: Type.STRING },
            tipEs: { type: Type.STRING },
            tipArm: { type: Type.STRING },
            suggestedReplies: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['replyEs', 'replyArm', 'tipEs', 'tipArm', 'suggestedReplies'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error en el juego de roles.';
    res.status(500).json({ error: message });
  }
});

// 4. Oral / written conversation feedback for Conversación section
app.post('/api/conversation-feedback', async (req, res) => {
  try {
    const { question, answer, episode } = req.body as {
      question?: string;
      answer?: string;
      episode?: number;
    };
    if (!question || !answer) {
      res.status(400).json({ error: 'Faltan la pregunta o la respuesta.' });
      return;
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `El estudiante practica expresión oral en español (nivel A2–B2) sobre el Capítulo ${episode ?? 23} de Muñeca Brava.
Pregunta: "${question}"
Respuesta del estudiante: "${answer}"

Evalúa con calidez y claridad. Devuelve JSON con:
- feedbackEs: comentario breve y constructivo en español (2 frases)
- feedbackArm: traducción al armenio oriental (Արևելահայերեն)
- improvedEs: una versión aún más natural en español rioplatense o estándar
- improvedArm: traducción al armenio oriental de la versión mejorada
- score: puntuación de 1 a 5`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            feedbackEs: { type: Type.STRING },
            feedbackArm: { type: Type.STRING },
            improvedEs: { type: Type.STRING },
            improvedArm: { type: Type.STRING },
            score: { type: Type.INTEGER },
          },
          required: ['feedbackEs', 'feedbackArm', 'improvedEs', 'improvedArm', 'score'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error al evaluar la respuesta.';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Muñeca Brava Academia server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
