import React, { useMemo, useRef, useState } from 'react';
import { Mic, MicOff, Send, Play, CheckCircle2, Loader2, Volume2 } from 'lucide-react';
import { CONVERSATION_SCENES } from './curriculum';
import type { EpisodeId } from './types';
import { formatTimecode } from './subtitleParser';
import { Translatable } from './Translatable';

interface ConversationSectionProps {
  episodeId: EpisodeId;
  onEpisodeChange: (ep: EpisodeId) => void;
  answeredIds: string[];
  onMarkAnswered: (questionId: string) => void;
  onJumpToVideo: (ep: EpisodeId, time: number) => void;
}

interface FeedbackResult {
  feedbackEs: string;
  feedbackArm: string;
  improvedEs: string;
  improvedArm: string;
  score: number;
}

export const ConversationSection: React.FC<ConversationSectionProps> = ({
  episodeId,
  onEpisodeChange,
  answeredIds,
  onMarkAnswered,
  onJumpToVideo,
}) => {
  const scenes = useMemo(
    () => CONVERSATION_SCENES.filter((s) => s.episode === episodeId),
    [episodeId]
  );

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedbacks, setFeedbacks] = useState<Record<string, FeedbackResult>>({});
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [recordingId, setRecordingId] = useState<string | null>(null);
  const [errorById, setErrorById] = useState<Record<string, string>>({});

  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const supportsSpeech =
    typeof window !== 'undefined' &&
    Boolean(
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition
    );

  const speakPrompt = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-AR';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  };

  const toggleVoice = (qId: string) => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      setErrorById((prev) => ({
        ...prev,
        [qId]: 'Este navegador no soporta dictado por voz en español. Puedes escribir tu respuesta.',
      }));
      return;
    }

    if (recordingId === qId) {
      recognitionRef.current?.stop();
      setRecordingId(null);
      return;
    }

    recognitionRef.current?.stop();
    const rec = new SpeechRec() as {
      lang: string;
      interimResults: boolean;
      onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      onerror: () => void;
      onend: () => void;
      start: () => void;
      stop: () => void;
    };
    rec.lang = 'es-AR';
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = e.results[0]?.[0]?.transcript;
      if (transcript) {
        setAnswers((prev) => ({
          ...prev,
          [qId]: prev[qId] ? `${prev[qId]} ${transcript}` : transcript,
        }));
      }
    };
    rec.onerror = () => setRecordingId(null);
    rec.onend = () => setRecordingId(null);
    recognitionRef.current = rec;
    setRecordingId(qId);
    setErrorById((prev) => ({ ...prev, [qId]: '' }));
    rec.start();
  };

  const handleSubmit = async (qId: string, questionEs: string) => {
    const text = (answers[qId] ?? '').trim();
    if (!text || loadingId) return;

    setLoadingId(qId);
    setErrorById((prev) => ({ ...prev, [qId]: '' }));
    try {
      const res = await fetch('/api/conversation-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: questionEs, answer: text, episode: episodeId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Error al evaluar la respuesta.');
      setFeedbacks((prev) => ({ ...prev, [qId]: data }));
      onMarkAnswered(qId);
    } catch (err) {
      setErrorById((prev) => ({
        ...prev,
        [qId]: err instanceof Error ? err.message : 'Error de conexión.',
      }));
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D9B46B]/20 pb-5">
        <div>
          <p className="text-xs text-[#D9B46B] mb-1">
            Expresión oral y debate · {supportsSpeech ? 'Micrófono español disponible' : 'Modo escrito activo'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#FFF9F0]">
            <Translatable
              es={`Conversación — Capítulo ${episodeId}`}
              arm={`Խոսակցական պրակտիկա — Գլուխ ${episodeId}`}
              showHintIcon
            />
          </h2>
          <p className="text-sm text-[#EAD8C5] mt-1">
            <Translatable
              es="Responde en voz alta con el micrófono o por escrito y recibe devolución en español y armenio."
              arm="Պատասխանիր բարձրաձայն խոսափողով կամ գրավոր և ստացիր արձագանք իսպաներեն ու հայերեն։"
            />
          </p>
        </div>

        <div className="flex items-center p-1 bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg">
          {([23, 24] as EpisodeId[]).map((ep) => (
            <button
              key={ep}
              type="button"
              onClick={() => onEpisodeChange(ep)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                episodeId === ep
                  ? 'bg-[#8C1D38] text-[#FFF9F0]'
                  : 'text-[#EAD8C5] hover:text-[#FFF9F0]'
              }`}
            >
              Capítulo {ep}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {scenes.map((scene) => (
          <section
            key={scene.id}
            className="bg-[#4B1424] border border-[#D9B46B]/25 rounded-xl p-6 space-y-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D9B46B]/15 pb-4">
              <div className="space-y-1.5 max-w-3xl">
                <p className="text-xs font-mono tabular-nums text-[#D9B46B]">
                  Capítulo {scene.episode} · {formatTimecode(scene.time)}
                </p>
                <h3 className="text-xl font-semibold text-[#FFF9F0]">
                  <Translatable es={scene.sceneTitleEs} arm={scene.sceneTitleArm} showHintIcon />
                </h3>
                <p className="text-sm text-[#EAD8C5] leading-relaxed">
                  <Translatable es={scene.contextEs} arm={scene.contextArm} />
                </p>
              </div>

              <button
                type="button"
                onClick={() => onJumpToVideo(scene.episode, scene.time)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F5D78E] bg-[#5E1A2E] hover:bg-[#73223A] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Ver escena</span>
              </button>
            </div>

            <div className="space-y-5">
              {scene.questions.map((q) => {
                const isDone = answeredIds.includes(q.id);
                const fb = feedbacks[q.id];
                const isRec = recordingId === q.id;
                const isLoad = loadingId === q.id;

                return (
                  <div
                    key={q.id}
                    className="p-5 rounded-lg bg-[#330C18] border border-[#D9B46B]/15 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <h4 className="text-base font-semibold text-[#FFF9F0] flex items-center gap-2">
                          {isDone && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          <Translatable es={q.es} arm={q.arm} showHintIcon />
                        </h4>
                        <p className="text-xs text-[#D6BCA3]">
                          Inicio sugerido:{' '}
                          <Translatable es={`«${q.starterEs}»`} arm={`«${q.starterArm}»`} />
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => speakPrompt(q.es)}
                        className="p-2 text-[#D9B46B] hover:text-[#FFF9F0] bg-[#4B1424] rounded-lg cursor-pointer shrink-0"
                        title="Escuchar pregunta"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <textarea
                      rows={2}
                      value={answers[q.id] ?? ''}
                      onChange={(e) =>
                        setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Habla usando el micrófono o escribe tu opinión en español..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg text-[#FFF9F0] placeholder:text-[#CBB097] focus:outline-none focus:border-[#D9B46B]"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleVoice(q.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                            isRec
                              ? 'bg-rose-800 border-rose-400 text-white'
                              : 'bg-[#4B1424] border-[#D9B46B]/25 text-[#F5D78E] hover:text-[#FFF9F0]'
                          }`}
                        >
                          {isRec ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                          <span>{isRec ? 'Detener grabación' : 'Responder con voz'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: prev[q.id] || q.starterEs.replace(/\.\.\.$/, ' '),
                            }))
                          }
                          className="px-3 py-2 text-xs text-[#EAD8C5] hover:text-[#FFF9F0] bg-[#4B1424] rounded-lg cursor-pointer"
                        >
                          Usar inicio
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={isLoad || !(answers[q.id] ?? '').trim()}
                        onClick={() => handleSubmit(q.id, q.es)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#8C1D38] hover:bg-[#A82646] disabled:opacity-45 text-[#FFF9F0] text-xs font-medium rounded-lg transition-colors cursor-pointer"
                      >
                        {isLoad ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Send className="w-3.5 h-3.5" />
                        )}
                        <span>{isLoad ? 'Evaluando...' : 'Evaluar respuesta'}</span>
                      </button>
                    </div>

                    {errorById[q.id] && (
                      <p className="text-xs text-rose-300">{errorById[q.id]}</p>
                    )}

                    {fb && (
                      <div className="mt-2 p-4 rounded-lg bg-[#4B1424] border border-[#D9B46B]/30 space-y-2.5">
                        <div className="flex items-center justify-between text-xs text-[#F5D78E]">
                          <span>Evaluación del tutor</span>
                          <span className="font-mono tabular-nums">
                            {'★'.repeat(Math.max(1, Math.min(5, fb.score)))}
                            {'☆'.repeat(Math.max(0, 5 - fb.score))}
                          </span>
                        </div>
                        <p className="text-sm text-[#FFF9F0]">
                          <Translatable es={fb.feedbackEs} arm={fb.feedbackArm} showHintIcon />
                        </p>
                        <div className="pt-2 border-t border-[#D9B46B]/15 text-sm">
                          <p className="text-xs text-[#D9B46B] mb-0.5">Versión natural sugerida</p>
                          <p className="italic text-[#F0E1CF]">
                            <Translatable es={fb.improvedEs} arm={fb.improvedArm} />
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
