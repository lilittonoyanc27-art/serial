import React, { useMemo, useState } from 'react';
import { Play, BookMarked } from 'lucide-react';
import { GRAMMAR_RULES } from './curriculum';
import { EPISODES } from './episodes';
import type { EpisodeId, GrammarCategory, SubtitleCue } from './types';
import { formatTimecode } from './subtitleParser';
import { Translatable } from './Translatable';

interface GrammarSectionProps {
  onJumpToVideo: (ep: EpisodeId, time: number) => void;
  customSubtitles: Record<EpisodeId, { fileName: string; cues: SubtitleCue[] } | null>;
}

export const GrammarSection: React.FC<GrammarSectionProps> = ({
  onJumpToVideo,
  customSubtitles,
}) => {
  const [selectedId, setSelectedId] = useState<GrammarCategory>('Voseo argentino');
  const [episodeFilter, setEpisodeFilter] = useState<'all' | EpisodeId>('all');

  const activeRule = useMemo(
    () => GRAMMAR_RULES.find((r) => r.id === selectedId) ?? GRAMMAR_RULES[0],
    [selectedId]
  );

  // Automatically extract matching cues from both episodes' active subtitle tracks
  const autoDetectedExamples = useMemo(() => {
    const eps: EpisodeId[] = episodeFilter === 'all' ? [23, 24] : [episodeFilter];
    const results: Array<{ ep: EpisodeId; cue: SubtitleCue }> = [];
    for (const ep of eps) {
      const cues = customSubtitles[ep]?.cues ?? EPISODES[ep].defaultSubtitles;
      for (const cue of cues) {
        if (cue.grammarTags.includes(activeRule.id)) {
          results.push({ ep, cue });
        }
      }
    }
    return results.slice(0, 12);
  }, [activeRule.id, episodeFilter, customSubtitles]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D9B46B]/20 pb-5">
        <div>
          <p className="text-xs text-[#D9B46B] mb-1">
            Gramática contextual · 12 estructuras clave · Nivel A2–B2
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#FFF9F0]">
            <Translatable
              es="Gramática viva de Muñeca Brava"
              arm="«Քաջ տիկնիկ» սերիալի կենդանի քերականությունը"
              showHintIcon
            />
          </h2>
          <p className="text-sm text-[#EAD8C5] mt-1">
            <Translatable
              es="Haz clic en cualquier explicación o ejemplo en español para abrir su traducción al armenio oriental."
              arm="Սեղմիր ցանկացած իսպաներեն բացատրության կամ օրինակի վրա՝ արևելահայերեն թարգմանությունը տեսնելու համար։"
            />
          </p>
        </div>

        <div className="flex items-center p-1 bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg">
          {(['all', 23, 24] as const).map((ep) => (
            <button
              key={String(ep)}
              onClick={() => setEpisodeFilter(ep)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                episodeFilter === ep
                  ? 'bg-[#8C1D38] text-[#FFF9F0]'
                  : 'text-[#EAD8C5] hover:text-[#FFF9F0]'
              }`}
            >
              {ep === 'all' ? 'Capítulos 23 y 24' : `Capítulo ${ep}`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation of all 12 Grammar Categories */}
        <div className="lg:col-span-4 bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg divide-y divide-[#D9B46B]/12">
          {GRAMMAR_RULES.map((rule, index) => {
            const active = rule.id === activeRule.id;
            return (
              <button
                key={rule.id}
                onClick={() => setSelectedId(rule.id)}
                className={`w-full text-left px-4 py-3.5 transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                  active ? 'bg-[#8C1D38]/40 text-[#FFF9F0]' : 'text-[#EAD8C5] hover:bg-[#24141A]'
                }`}
              >
                <span className="text-sm font-medium truncate">
                  {String(index + 1).padStart(2, '0')}. {rule.titleEs}
                </span>
                <span className="text-xs font-mono tabular-nums text-[#D9B46B] shrink-0">
                  {rule.level}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Detailed Rule Panel + Automatically Detected Series Examples */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-[#4B1424] border border-[#D9B46B]/25 rounded-lg p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#D9B46B]/15 pb-4">
              <div>
                <p className="text-xs text-[#D9B46B] mb-1">
                  Nivel {activeRule.level} · Estructura gramatical
                </p>
                <h3 className="text-2xl font-semibold text-[#FFF9F0]">
                  <Translatable es={activeRule.titleEs} arm={activeRule.titleArm} showHintIcon />
                </h3>
              </div>
              <span className="font-armenian text-sm text-[#F5D78E]">{activeRule.titleArm}</span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-[#D9B46B] mb-1">Uso y sentido</p>
                <p className="text-[15px] leading-relaxed text-[#FFF9F0]">
                  <Translatable es={activeRule.explanationEs} arm={activeRule.explanationArm} />
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#3A0E1B] border border-[#D9B46B]/15">
                <p className="text-xs text-[#D9B46B] mb-1">Formación y claves</p>
                <p className="font-mono text-sm text-[#F0E1CF]">
                  <Translatable es={activeRule.formulaEs} arm={activeRule.formulaArm} />
                </p>
              </div>
            </div>

            {/* Curated Highlight Examples */}
            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-semibold text-[#F5D78E] flex items-center gap-2">
                <BookMarked className="w-4 h-4" />
                <Translatable es="Ejemplos clave de la serie" arm="Սերիալի առանցքային օրինակները" />
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeRule.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-lg bg-[#330C18] border border-[#D9B46B]/15 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs text-[#DFC8B0]">
                      <span>
                        Capítulo {ex.episode} · {ex.speaker}
                      </span>
                      <button
                        onClick={() => onJumpToVideo(ex.episode, ex.time)}
                        className="inline-flex items-center gap-1 text-[#D9B46B] hover:text-[#FFF9F0] cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span className="font-mono tabular-nums">{formatTimecode(ex.time)}</span>
                      </button>
                    </div>
                    <p className="text-[15px] text-[#FFF9F0] leading-relaxed">
                      <Translatable es={ex.es} arm={ex.arm} />
                    </p>
                    <p className="text-xs text-[#D9B46B]">
                      Foco gramatical: <strong className="font-semibold">{ex.highlight}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Auto-detected dialogue occurrences across the subtitles */}
          <div className="bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-base font-semibold text-[#FFF9F0]">
                <Translatable
                  es={`Detectado automáticamente en los diálogos (${autoDetectedExamples.length})`}
                  arm={`Ավտոմատ հայտնաբերված է երկխոսություններում (${autoDetectedExamples.length})`}
                />
              </h4>
              <span className="text-xs text-[#DFC8B0]">Clic en frase para traducir</span>
            </div>

            {autoDetectedExamples.length === 0 ? (
              <p className="text-sm text-[#DFC8B0]">
                No se detectaron líneas con esta categoría en el filtro actual.
              </p>
            ) : (
              <div className="divide-y divide-[#D9B46B]/12">
                {autoDetectedExamples.map(({ ep, cue }) => (
                  <div key={`${ep}-${cue.id}`} className="py-3 flex items-start justify-between gap-4">
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs text-[#D9B46B]">
                        Capítulo {ep} · {cue.speaker} ·{' '}
                        <span className="font-mono tabular-nums">{formatTimecode(cue.start)}</span>
                      </p>
                      <p className="text-sm text-[#FFF9F0] leading-relaxed">
                        <Translatable
                          es={cue.es}
                          arm={cue.arm || 'Traduce esta línea en Subtítulos interactivos.'}
                        />
                      </p>
                    </div>
                    <button
                      onClick={() => onJumpToVideo(ep, cue.start)}
                      className="px-3 py-1.5 text-xs text-[#F5D78E] bg-[#5E1A2E] hover:bg-[#73223A] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Ver escena
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
