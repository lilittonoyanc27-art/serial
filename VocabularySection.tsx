import React, { useMemo, useState } from 'react';
import { Check, RotateCw, Volume2, Layers, List } from 'lucide-react';
import { VOCABULARY_ITEMS } from './curriculum';
import type { EpisodeId } from './types';
import { Translatable } from './Translatable';

interface VocabularySectionProps {
  masteredIds: string[];
  onToggleMastered: (vocabId: string) => void;
}

export const VocabularySection: React.FC<VocabularySectionProps> = ({
  masteredIds,
  onToggleMastered,
}) => {
  const [episodeFilter, setEpisodeFilter] = useState<'all' | EpisodeId>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | 'A2' | 'B1' | 'B2'>('all');
  const [mode, setMode] = useState<'list' | 'flashcards'>('list');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filtered = useMemo(() => {
    return VOCABULARY_ITEMS.filter((item) => {
      const okEp = episodeFilter === 'all' || item.episode === episodeFilter;
      const okLvl = levelFilter === 'all' || item.level === levelFilter;
      return okEp && okLvl;
    });
  }, [episodeFilter, levelFilter]);

  const speakWord = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-AR';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  };

  const currentCard = filtered[cardIndex % Math.max(1, filtered.length)];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D9B46B]/20 pb-5">
        <div>
          <p className="text-xs text-[#D9B46B] mb-1">
            Léxico de la Mansión · {masteredIds.length} / {VOCABULARY_ITEMS.length} dominadas
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#FFF9F0]">
            <Translatable
              es="Vocabulario esencial — Capítulos 23 y 24"
              arm="Հիմնական բառապաշար — Գլուխներ 23 և 24"
              showHintIcon
            />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center p-1 bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg">
            {(['all', 23, 24] as const).map((ep) => (
              <button
                key={String(ep)}
                onClick={() => {
                  setEpisodeFilter(ep);
                  setCardIndex(0);
                  setFlipped(false);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  episodeFilter === ep
                    ? 'bg-[#8C1D38] text-[#FFF9F0]'
                    : 'text-[#EAD8C5] hover:text-[#FFF9F0]'
                }`}
              >
                {ep === 'all' ? 'Todos' : `Cap. ${ep}`}
              </button>
            ))}
          </div>

          <div className="flex items-center p-1 bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg">
            {(['all', 'A2', 'B1', 'B2'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => {
                  setLevelFilter(lvl);
                  setCardIndex(0);
                  setFlipped(false);
                }}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-[#D9B46B] text-[#3A0E1B] font-semibold'
                    : 'text-[#EAD8C5] hover:text-[#FFF9F0]'
                }`}
              >
                {lvl === 'all' ? 'Nivel' : lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center p-1 bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg">
            <button
              onClick={() => setMode('list')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                mode === 'list' ? 'bg-[#6D1F36] text-[#FFF9F0]' : 'text-[#DFC8B0]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Lista</span>
            </button>
            <button
              onClick={() => setMode('flashcards')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                mode === 'flashcards' ? 'bg-[#6D1F36] text-[#FFF9F0]' : 'text-[#DFC8B0]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Tarjetas</span>
            </button>
          </div>
        </div>
      </div>

      {mode === 'flashcards' && currentCard ? (
        <div className="max-w-2xl mx-auto space-y-5">
          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[300px] bg-[#4B1424] border border-[#D9B46B]/35 rounded-xl p-8 flex flex-col justify-between cursor-pointer hover:border-[#D9B46B]/65 transition-colors"
          >
            <div className="flex items-center justify-between text-xs text-[#D9B46B]">
              <span>
                Capítulo {currentCard.episode} · {currentCard.category} · {currentCard.level}
              </span>
              <span className="font-mono tabular-nums">
                {(cardIndex % filtered.length) + 1} / {filtered.length}
              </span>
            </div>

            <div className="my-6 text-center space-y-3">
              {!flipped ? (
                <>
                  <h3 className="text-3xl sm:text-4xl font-semibold text-[#FFF9F0]">
                    {currentCard.word}
                  </h3>
                  <p className="text-sm text-[#DFC8B0]">
                    Haz clic en la tarjeta para ver la traducción al armenio y el ejemplo
                  </p>
                </>
              ) : (
                <>
                  <p className="font-armenian text-2xl sm:text-3xl font-semibold text-[#F5D78E]">
                    {currentCard.arm}
                  </p>
                  <p className="text-base italic text-[#FFF9F0] pt-2">«{currentCard.exampleEs}»</p>
                  <p className="font-armenian text-sm text-[#EAD8C5]">«{currentCard.exampleArm}»</p>
                </>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#D9B46B]/15">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakWord(currentCard.word);
                }}
                className="inline-flex items-center gap-1.5 text-xs text-[#D9B46B] hover:text-[#FFF9F0] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Escuchar</span>
              </button>
              <span className="inline-flex items-center gap-1 text-xs text-[#DFC8B0]">
                <RotateCw className="w-3.5 h-3.5" />
                <span>Girar tarjeta</span>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                setCardIndex((i) => (i - 1 + filtered.length) % filtered.length);
                setFlipped(false);
              }}
              className="px-4 py-2 text-sm bg-[#4B1424] hover:bg-[#5E1A2E] border border-[#D9B46B]/20 text-[#F0E1CF] rounded-lg cursor-pointer"
            >
              Anterior
            </button>

            <button
              onClick={() => onToggleMastered(currentCard.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                masteredIds.includes(currentCard.id)
                  ? 'bg-emerald-900/50 border border-emerald-500/40 text-emerald-200'
                  : 'bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0]'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>
                {masteredIds.includes(currentCard.id) ? 'Palabra dominada' : 'Marcar como dominada'}
              </span>
            </button>

            <button
              onClick={() => {
                setCardIndex((i) => (i + 1) % filtered.length);
                setFlipped(false);
              }}
              className="px-4 py-2 text-sm bg-[#4B1424] hover:bg-[#5E1A2E] border border-[#D9B46B]/20 text-[#F0E1CF] rounded-lg cursor-pointer"
            >
              Siguiente
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const mastered = masteredIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#DFC8B0] mb-1">
                      Capítulo {item.episode} · {item.category} · {item.level}
                    </p>
                    <h3 className="text-xl font-semibold text-[#FFF9F0]">
                      <Translatable es={item.word} arm={item.arm} showHintIcon />
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => speakWord(item.word)}
                      className="p-2 text-[#D9B46B] hover:text-[#FFF9F0] bg-[#3A0E1B] rounded-lg cursor-pointer"
                      title="Escuchar pronunciación"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onToggleMastered(item.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                        mastered
                          ? 'bg-emerald-900/45 text-emerald-200 border border-emerald-500/35'
                          : 'bg-[#5E1A2E] hover:bg-[#73223A] text-[#F0E1CF]'
                      }`}
                    >
                      {mastered ? 'Dominada' : 'Marcar'}
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#D9B46B]/12 text-sm text-[#EAD8C5]">
                  <Translatable es={`«${item.exampleEs}»`} arm={`«${item.exampleArm}»`} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
