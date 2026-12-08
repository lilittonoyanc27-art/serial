import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Volume2,
  RotateCcw,
  Languages,
  Search,
  Sparkles,
  Trophy,
  Clock,
} from 'lucide-react';
import type {
  ChoiceItem,
  DetectiveCase,
  MemoryPair,
  QuizQuestion,
  WordOrderItem,
} from './gamesCoreData';
import type { LostDialogueItem } from './gamesAdvancedData';
import { Translatable } from './Translatable';

interface GameFinishProps {
  onFinish: (score: number, maxScore: number) => void;
}

function speakEs(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'es-AR';
  u.rate = 0.9;
  window.speechSynthesis.speak(u);
}

/**
 * Reusable Option Button where clicking the label selects the option,
 * while clicking the translate icon (or pressing Armenia toggle) reveals Eastern Armenian without submitting!
 */
export const OptionButtonWithArm: React.FC<{
  option: ChoiceItem;
  index: number;
  selected: number | null;
  correctIndex: number;
  disabled: boolean;
  hiddenByFifty?: boolean;
  onSelect: (idx: number) => void;
}> = ({ option, index, selected, correctIndex, disabled, hiddenByFifty, onSelect }) => {
  const [showArm, setShowArm] = useState(false);

  if (hiddenByFifty) {
    return (
      <div className="p-4 rounded-lg border border-[#D9B46B]/10 bg-[#3A0E1B]/50 text-xs text-[#6F5C4E] italic">
        Opción eliminada por 50:50
      </div>
    );
  }

  const isChosen = selected === index;
  const isCorrect = index === correctIndex;
  let stateClass =
    'bg-[#330C18] border-[#D9B46B]/20 hover:border-[#D9B46B]/60 text-[#FFF9F0]';
  if (selected !== null) {
    if (isCorrect) {
      stateClass = 'bg-emerald-950/60 border-emerald-500/60 text-emerald-100';
    } else if (isChosen) {
      stateClass = 'bg-rose-950/60 border-rose-500/60 text-rose-100';
    } else {
      stateClass = 'bg-[#3A0E1B] border-[#D9B46B]/10 text-[#D6BCA3]';
    }
  }

  return (
    <div
      className={`rounded-lg border transition-colors ${stateClass} flex items-stretch justify-between gap-2`}
    >
      <button
        type="button"
        disabled={disabled}
        onClick={() => onSelect(index)}
        className="flex-1 text-left p-4 cursor-pointer disabled:cursor-default space-y-1"
      >
        <div className="flex items-start gap-3">
          <span className="font-mono text-xs text-[#D9B46B] mt-0.5 shrink-0">
            {String.fromCharCode(65 + index)}.
          </span>
          <span className="text-sm sm:text-[15px] leading-snug">{option.es}</span>
        </div>
        {(showArm || selected !== null) && (
          <p className="pl-6 font-armenian text-xs text-[#F5D78E]">{option.arm}</p>
        )}
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setShowArm((v) => !v);
        }}
        title="Ver traducción al armenio"
        className="px-3 text-[#D9B46B]/80 hover:text-[#FFF9F0] border-l border-[#D9B46B]/15 cursor-pointer shrink-0 flex items-center"
      >
        <Languages className="w-4 h-4" />
      </button>
    </div>
  );
};

/**
 * Shared Quiz Runner for Games 1, 2, 3, 4, 8, and 12
 */
export const StandardQuizGame: React.FC<
  GameFinishProps & {
    questions: QuizQuestion[];
    isAudioMode?: boolean;
    onPlayVideoClip?: (start: number) => void;
  }
> = ({ questions, isAudioMode = false, onPlayVideoClip, onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[idx];

  const handleSelect = (optIndex: number) => {
    if (selected !== null) return;
    setSelected(optIndex);
    if (optIndex === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
      onFinish(score, questions.length);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <GameSummaryCard
        score={score}
        maxScore={questions.length}
        onRestart={handleRestart}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-xs text-[#D9B46B] font-mono tabular-nums">
        <span>
          Pregunta {idx + 1} / {questions.length}
        </span>
        <span>Aciertos: {score}</span>
      </div>

      <div className="bg-[#330C18] border border-[#D9B46B]/20 rounded-lg p-6 space-y-4">
        <h4 className="text-lg sm:text-xl font-semibold text-[#FFF9F0]">
          <Translatable es={q.promptEs} arm={q.promptArm} showHintIcon />
        </h4>

        {isAudioMode && q.quoteEs && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => speakEs(q.quoteEs!)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg transition-colors cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Escuchar réplica</span>
            </button>
            {typeof q.audioTime === 'number' && onPlayVideoClip && (
              <button
                type="button"
                onClick={() => onPlayVideoClip(q.audioTime!)}
                className="px-3.5 py-2 text-xs text-[#F5D78E] bg-[#5E1A2E] hover:bg-[#73223A] rounded-lg cursor-pointer"
              >
                Abrir escena en el video
              </button>
            )}
          </div>
        )}

        {q.quoteEs && q.quoteArm && (
          <div className="p-4 rounded-lg bg-[#4B1424] border border-[#D9B46B]/20 text-base italic text-[#FFF9F0]">
            <Translatable es={q.quoteEs} arm={q.quoteArm} />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map((opt, i) => (
          <OptionButtonWithArm
            key={`${q.id}-${i}`}
            option={opt}
            index={i}
            selected={selected}
            correctIndex={q.correctIndex}
            disabled={selected !== null}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {selected !== null && (
        <div className="p-5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/30 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            {selected === q.correctIndex ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300">¡Respuesta correcta!</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-400" />
                <span className="text-rose-300">
                  Respuesta correcta: {q.options[q.correctIndex].es}
                </span>
              </>
            )}
          </div>
          <p className="text-sm text-[#F0E1CF] leading-relaxed">
            <Translatable es={q.explanationEs} arm={q.explanationArm} showHintIcon />
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="px-5 py-2 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg transition-colors cursor-pointer"
          >
            {idx + 1 >= questions.length ? 'Ver resultado final' : 'Continuar'}
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * Game 5: Ordena las palabras
 */
export const OrdenaPalabrasGame: React.FC<GameFinishProps & { items: WordOrderItem[] }> = ({
  items,
  onFinish,
}) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [checked, setChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [done, setDone] = useState(false);

  const item = items[idx];

  const initialWords = useMemo(() => {
    const words = item.sentence.split(' ').map((w, i) => ({ id: `${item.id}-${i}`, text: w }));
    // Deterministic scramble that differs from original order
    return [...words].sort((a, b) => (a.text.toLowerCase() > b.text.toLowerCase() ? 1 : -1));
  }, [item]);

  const [pool, setPool] = useState(initialWords);
  const [built, setBuilt] = useState<Array<{ id: string; text: string }>>([]);

  useEffect(() => {
    setPool(initialWords);
    setBuilt([]);
    setChecked('idle');
  }, [initialWords]);

  const addWord = (w: { id: string; text: string }) => {
    if (checked !== 'idle') return;
    setPool((p) => p.filter((x) => x.id !== w.id));
    setBuilt((b) => [...b, w]);
  };

  const removeWord = (w: { id: string; text: string }) => {
    if (checked !== 'idle') return;
    setBuilt((b) => b.filter((x) => x.id !== w.id));
    setPool((p) => [...p, w]);
  };

  const handleCheck = () => {
    const assembled = built.map((b) => b.text).join(' ').trim();
    const ok = assembled.toLowerCase() === item.sentence.toLowerCase();
    setChecked(ok ? 'correct' : 'wrong');
    if (ok) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 >= items.length) {
      setDone(true);
      onFinish(score, items.length);
    } else {
      setIdx((i) => i + 1);
    }
  };

  if (done) {
    return (
      <GameSummaryCard
        score={score}
        maxScore={items.length}
        onRestart={() => {
          setIdx(0);
          setScore(0);
          setDone(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#D9B46B]">
        <span>
          Frase {idx + 1} / {items.length} · {item.speaker}
        </span>
        <span>Aciertos: {score}</span>
      </div>

      <div className="p-5 rounded-lg bg-[#330C18] border border-[#D9B46B]/20 space-y-2">
        <p className="text-xs text-[#D9B46B]">Pista gramatical</p>
        <p className="text-sm text-[#F0E1CF]">
          <Translatable es={item.hintEs} arm={item.hintArm} showHintIcon />
        </p>
        <p className="text-xs text-[#DFC8B0] pt-1">
          Traducción de referencia (clic para ver):{' '}
          <Translatable es="Mostrar traducción al armenio" arm={item.arm} />
        </p>
      </div>

      {/* Assembled Sentence Drop Area */}
      <div className="min-h-[82px] p-4 rounded-lg bg-[#4B1424] border border-[#D9B46B]/35 flex flex-wrap items-center gap-2">
        {built.length === 0 ? (
          <span className="text-sm text-[#CBB097]">
            Haz clic en las palabras de abajo en el orden correcto...
          </span>
        ) : (
          built.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => removeWord(w)}
              className="px-3.5 py-2 text-sm font-medium bg-[#8C1D38] text-[#FFF9F0] rounded-lg hover:bg-[#A82646] cursor-pointer"
            >
              {w.text}
            </button>
          ))
        )}
      </div>

      {/* Available Word Tiles */}
      <div className="flex flex-wrap gap-2">
        {pool.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => addWord(w)}
            className="px-3.5 py-2 text-sm bg-[#330C18] hover:bg-[#5E1A2E] border border-[#D9B46B]/25 text-[#FFF9F0] rounded-lg transition-colors cursor-pointer"
          >
            {w.text}
          </button>
        ))}
      </div>

      {checked === 'idle' ? (
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={pool.length > 0}
            onClick={handleCheck}
            className="px-5 py-2.5 bg-[#8C1D38] hover:bg-[#A82646] disabled:opacity-45 text-[#FFF9F0] text-sm font-medium rounded-lg cursor-pointer"
          >
            Comprobar orden
          </button>
          <button
            type="button"
            onClick={() => {
              setPool(initialWords);
              setBuilt([]);
            }}
            className="px-4 py-2.5 text-sm text-[#EAD8C5] bg-[#4B1424] hover:bg-[#5E1A2E] rounded-lg cursor-pointer"
          >
            Reiniciar palabras
          </button>
        </div>
      ) : (
        <div className="p-5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/30 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            {checked === 'correct' ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300">¡Orden perfecto!</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-400" />
                <span className="text-rose-300">Orden correcto: «{item.sentence}»</span>
              </>
            )}
          </div>
          <p className="font-armenian text-sm text-[#F5D78E]">{item.arm}</p>
          <button
            type="button"
            onClick={handleNext}
            className="px-5 py-2 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg cursor-pointer"
          >
            {idx + 1 >= items.length ? 'Ver resultado final' : 'Continuar'}
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * Game 6: Memory (Spanish <-> Eastern Armenian pairs)
 */
export const MemoryGame: React.FC<GameFinishProps & { pairs: MemoryPair[] }> = ({
  pairs,
  onFinish,
}) => {
  interface Card {
    uid: string;
    pairId: string;
    label: string;
    lang: 'es' | 'arm';
  }

  const createDeck = (): Card[] => {
    const raw: Card[] = [];
    pairs.forEach((p) => {
      raw.push({ uid: `${p.id}-es`, pairId: p.id, label: p.es, lang: 'es' });
      raw.push({ uid: `${p.id}-arm`, pairId: p.id, label: p.arm, lang: 'arm' });
    });
    for (let i = raw.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [raw[i], raw[j]] = [raw[j], raw[i]];
    }
    return raw;
  };

  const [cards, setCards] = useState<Card[]>(() => createDeck());
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [finished]);

  const handleFlip = (card: Card) => {
    if (finished) return;
    if (flippedIds.includes(card.uid) || matchedPairIds.includes(card.pairId)) return;
    if (flippedIds.length >= 2) return;

    const next = [...flippedIds, card.uid];
    setFlippedIds(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      const first = cards.find((c) => c.uid === next[0])!;
      const second = cards.find((c) => c.uid === next[1])!;
      if (first.pairId === second.pairId) {
        const nextMatched = [...matchedPairIds, first.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedIds([]);
        if (nextMatched.length === pairs.length) {
          setFinished(true);
          const efficiencyScore = Math.max(1, pairs.length - Math.max(0, moves - pairs.length - 4));
          onFinish(efficiencyScore, pairs.length);
        }
      } else {
        window.setTimeout(() => setFlippedIds([]), 750);
      }
    }
  };

  const restart = () => {
    setCards(createDeck());
    setFlippedIds([]);
    setMatchedPairIds([]);
    setMoves(0);
    setSeconds(0);
    setFinished(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular-nums text-[#D9B46B]">
        <span>
          Parejas: {matchedPairIds.length} / {pairs.length}
        </span>
        <div className="flex items-center gap-4">
          <span>Movimientos: {moves}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {seconds}s
          </span>
          <button
            type="button"
            onClick={restart}
            className="text-[#F0E1CF] hover:text-[#FFF9F0] underline cursor-pointer"
          >
            Reiniciar
          </button>
        </div>
      </div>

      {finished ? (
        <GameSummaryCard
          score={pairs.length}
          maxScore={pairs.length}
          extraNote={`Completado en ${moves} movimientos y ${seconds} segundos.`}
          onRestart={restart}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {cards.map((card) => {
            const isMatched = matchedPairIds.includes(card.pairId);
            const isOpen = isMatched || flippedIds.includes(card.uid);
            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleFlip(card)}
                className={`min-h-[96px] p-3 rounded-lg border text-center flex flex-col items-center justify-center transition-all cursor-pointer ${
                  isMatched
                    ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-100'
                    : isOpen
                    ? 'bg-[#5E1A2E] border-[#D9B46B] text-[#FFF9F0]'
                    : 'bg-[#330C18] border-[#D9B46B]/20 hover:border-[#D9B46B]/55 text-[#D9B46B]'
                }`}
              >
                {isOpen ? (
                  <>
                    <span className="text-[10px] text-[#D9B46B] mb-1">
                      {card.lang === 'es' ? 'Español' : 'Հայերեն'}
                    </span>
                    <span
                      className={`text-sm font-medium leading-snug ${
                        card.lang === 'arm' ? 'font-armenian text-[#F5D78E]' : ''
                      }`}
                    >
                      {card.label}
                    </span>
                  </>
                ) : (
                  <span className="font-editorial text-xl text-[#D9B46B]/60">MB</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

/**
 * Game 9: El detective
 */
export const DetectiveGame: React.FC<GameFinishProps & { cases: DetectiveCase[] }> = ({
  cases,
  onFinish,
}) => {
  const [idx, setIdx] = useState(0);
  const [revealedClues, setRevealedClues] = useState(1);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = cases[idx];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 >= cases.length) {
      setDone(true);
      onFinish(score, cases.length);
    } else {
      setIdx((i) => i + 1);
      setRevealedClues(1);
      setSelected(null);
    }
  };

  if (done) {
    return (
      <GameSummaryCard
        score={score}
        maxScore={cases.length}
        onRestart={() => {
          setIdx(0);
          setRevealedClues(1);
          setSelected(null);
          setScore(0);
          setDone(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#D9B46B]">
        <span>
          Expediente {idx + 1} / {cases.length}
        </span>
        <span>Casos resueltos: {score}</span>
      </div>

      <div className="p-6 rounded-lg bg-[#330C18] border border-[#D9B46B]/25 space-y-4">
        <div className="flex items-center gap-2 text-[#F5D78E]">
          <Search className="w-4 h-4" />
          <h4 className="text-xl font-semibold text-[#FFF9F0]">
            <Translatable es={current.titleEs} arm={current.titleArm} showHintIcon />
          </h4>
        </div>

        <div className="space-y-2.5">
          {current.clues.slice(0, revealedClues).map((clue, i) => (
            <div
              key={i}
              className="p-3.5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/15 text-sm text-[#F0E1CF]"
            >
              <Translatable es={clue.es} arm={clue.arm} />
            </div>
          ))}
        </div>

        {revealedClues < current.clues.length && selected === null && (
          <button
            type="button"
            onClick={() => setRevealedClues((c) => Math.min(current.clues.length, c + 1))}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#F5D78E] bg-[#5E1A2E] hover:bg-[#73223A] rounded-lg cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              Revelar siguiente pista ({revealedClues}/{current.clues.length})
            </span>
          </button>
        )}

        <p className="pt-2 text-base font-medium text-[#FFF9F0]">
          <Translatable es={current.questionEs} arm={current.questionArm} showHintIcon />
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <OptionButtonWithArm
            key={`${current.id}-${i}`}
            option={opt}
            index={i}
            selected={selected}
            correctIndex={current.correctIndex}
            disabled={selected !== null}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {selected !== null && (
        <div className="p-5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/30 space-y-3">
          <p
            className={`text-sm font-semibold ${
              selected === current.correctIndex ? 'text-emerald-300' : 'text-rose-300'
            }`}
          >
            {selected === current.correctIndex
              ? '¡Deducción brillante!'
              : `Solución correcta: ${current.options[current.correctIndex].es}`}
          </p>
          <p className="text-sm text-[#F0E1CF]">
            <Translatable es={current.solutionEs} arm={current.solutionArm} showHintIcon />
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="px-5 py-2 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg cursor-pointer"
          >
            {idx + 1 >= cases.length ? 'Ver resultado final' : 'Siguiente expediente'}
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * Game 13: El diálogo perdido
 */
export const DialogoPerdidoGame: React.FC<GameFinishProps & { items: LostDialogueItem[] }> = ({
  items,
  onFinish,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const item = items[idx];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === item.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 >= items.length) {
      setDone(true);
      onFinish(score, items.length);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  if (done) {
    return (
      <GameSummaryCard
        score={score}
        maxScore={items.length}
        onRestart={() => {
          setIdx(0);
          setSelected(null);
          setScore(0);
          setDone(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#D9B46B]">
        <span>
          Escena {idx + 1} / {items.length}
        </span>
        <span>Aciertos: {score}</span>
      </div>

      <div className="p-6 rounded-lg bg-[#330C18] border border-[#D9B46B]/25 space-y-4">
        <p className="text-xs text-[#D9B46B]">
          <Translatable es={item.sceneEs} arm={item.sceneArm} />
        </p>

        <div className="space-y-3">
          {item.turns.map((turn, i) => (
            <div
              key={i}
              className={`p-4 rounded-lg border ${
                turn.isBlank
                  ? 'bg-[#8C1D38]/25 border-[#D9B46B]/50 border-dashed'
                  : 'bg-[#4B1424] border-[#D9B46B]/15'
              }`}
            >
              <p className="text-xs font-semibold text-[#D9B46B] mb-1">{turn.speaker}</p>
              {turn.isBlank ? (
                selected !== null ? (
                  <p className="text-[15px] text-emerald-200">
                    <Translatable
                      es={item.options[item.correctIndex].es}
                      arm={item.options[item.correctIndex].arm}
                    />
                  </p>
                ) : (
                  <p className="text-sm italic text-[#F5D78E]">
                    [Elige abajo la réplica que completa este diálogo]
                  </p>
                )
              ) : (
                <p className="text-[15px] text-[#FFF9F0]">
                  <Translatable es={turn.es} arm={turn.arm} />
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {item.options.map((opt, i) => (
          <OptionButtonWithArm
            key={`${item.id}-${i}`}
            option={opt}
            index={i}
            selected={selected}
            correctIndex={item.correctIndex}
            disabled={selected !== null}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {selected !== null && (
        <div className="p-5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/30 space-y-3">
          <p
            className={`text-sm font-semibold ${
              selected === item.correctIndex ? 'text-emerald-300' : 'text-rose-300'
            }`}
          >
            {selected === item.correctIndex
              ? '¡Diálogo restaurado correctamente!'
              : 'Esa réplica no encajaba; revisa la línea restaurada arriba.'}
          </p>
          <p className="text-sm text-[#F0E1CF]">
            <Translatable es={item.explanationEs} arm={item.explanationArm} showHintIcon />
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="px-5 py-2 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg cursor-pointer"
          >
            {idx + 1 >= items.length ? 'Ver resultado final' : 'Siguiente diálogo'}
          </button>
        </div>
      )}
    </div>
  );
};

export const GameSummaryCard: React.FC<{
  score: number;
  maxScore: number;
  extraNote?: string;
  onRestart: () => void;
}> = ({ score, maxScore, extraNote, onRestart }) => {
  const ratio = maxScore > 0 ? score / maxScore : 0;
  const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : ratio > 0 ? 1 : 0;

  return (
    <div className="p-8 rounded-xl bg-[#330C18] border border-[#D9B46B]/35 text-center space-y-5">
      <Trophy className="w-10 h-10 text-[#F5D78E] mx-auto" />
      <div className="space-y-1">
        <h3 className="text-2xl font-semibold text-[#FFF9F0]">
          <Translatable es="¡Desafío completado!" arm="Մարտահրավերը ավարտված է։" />
        </h3>
        <p className="text-3xl font-mono tabular-nums text-[#F5D78E] pt-1">
          {score} / {maxScore}
        </p>
        <p className="text-2xl text-[#D9B46B] tracking-widest">
          {'★'.repeat(stars)}
          {'☆'.repeat(3 - stars)}
        </p>
        {extraNote && <p className="text-sm text-[#EAD8C5] pt-1">{extraNote}</p>}
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg transition-colors cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Jugar otra vez</span>
      </button>
    </div>
  );
};
