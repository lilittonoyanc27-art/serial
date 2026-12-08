import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  KeyRound,
  Lock,
  Unlock,
  Send,
  Mic,
  MicOff,
  Loader2,
  PhoneCall,
  Sparkles,
  Flame,
} from 'lucide-react';
import type { PasapalabraItem, QuizQuestion } from './gamesCoreData';
import {
  MILLONARIO_PRIZES,
  type EscapeRoomStage,
  type RapidTranslationItem,
  type RoleplayScenario,
} from './gamesAdvancedData';
import type { EpisodeId } from './types';
import { Translatable } from './Translatable';
import { GameSummaryCard, OptionButtonWithArm } from './QuizAndDialogueGames';

function normalizeSpanish(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zñ]/g, '');
}

/**
 * Game 7: Pasapalabra — Full 27-letter Spanish Rosco (A–Z including Ñ)
 */
export const PasapalabraGame: React.FC<{
  items: PasapalabraItem[];
  onFinish: (score: number, maxScore: number) => void;
}> = ({ items, onFinish }) => {
  type LetterStatus = 'pending' | 'passed' | 'correct' | 'wrong';

  const [statuses, setStatuses] = useState<LetterStatus[]>(() => items.map(() => 'pending'));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(210);
  const [feedback, setFeedback] = useState<{ ok: boolean; answer: string; clueArm: string } | null>(
    null
  );
  const [finished, setFinished] = useState(false);

  const correctCount = statuses.filter((s) => s === 'correct').length;
  const resolvedCount = statuses.filter((s) => s === 'correct' || s === 'wrong').length;

  useEffect(() => {
    if (finished) return;
    const t = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          onFinish(correctCount, items.length);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, correctCount]);

  const advanceToNextUnresolved = (nextStatuses: LetterStatus[], fromIdx: number) => {
    for (let step = 1; step <= items.length; step++) {
      const candidate = (fromIdx + step) % items.length;
      if (nextStatuses[candidate] === 'pending' || nextStatuses[candidate] === 'passed') {
        setCurrentIndex(candidate);
        return;
      }
    }
    const finalScore = nextStatuses.filter((s) => s === 'correct').length;
    setFinished(true);
    onFinish(finalScore, items.length);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (finished || !input.trim()) return;
    const item = items[currentIndex];
    const ok = normalizeSpanish(input) === normalizeSpanish(item.answer);
    const nextStatuses = [...statuses];
    nextStatuses[currentIndex] = ok ? 'correct' : 'wrong';
    setStatuses(nextStatuses);
    setFeedback({ ok, answer: item.answer, clueArm: item.clueArm });
    setInput('');
    if (ok) {
      advanceToNextUnresolved(nextStatuses, currentIndex);
    }
  };

  const handlePass = () => {
    if (finished) return;
    const nextStatuses = [...statuses];
    if (nextStatuses[currentIndex] === 'pending') {
      nextStatuses[currentIndex] = 'passed';
    }
    setStatuses(nextStatuses);
    setFeedback(null);
    setInput('');
    advanceToNextUnresolved(nextStatuses, currentIndex);
  };

  const restart = () => {
    setStatuses(items.map(() => 'pending'));
    setCurrentIndex(0);
    setInput('');
    setTimeLeft(210);
    setFeedback(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <GameSummaryCard
        score={correctCount}
        maxScore={items.length}
        extraNote={`Completaste ${resolvedCount} de las 27 letras del rosco español.`}
        onRestart={restart}
      />
    );
  }

  const active = items[currentIndex];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular-nums text-[#D9B46B]">
        <span>
          Aciertos: {correctCount} / 27 · Resueltas: {resolvedCount} / 27
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#F5D78E]">
          <Clock className="w-3.5 h-3.5" />
          <span>{timeLeft}s</span>
        </span>
      </div>

      {/* 27-Letter Rosco Board */}
      <div className="flex flex-wrap justify-center gap-1.5 p-4 rounded-xl bg-[#330C18] border border-[#D9B46B]/25">
        {items.map((it, i) => {
          const st = statuses[i];
          const isCurrent = i === currentIndex;
          const colorCls =
            st === 'correct'
              ? 'bg-emerald-700 text-white border-emerald-400'
              : st === 'wrong'
              ? 'bg-rose-800 text-rose-100 border-rose-400'
              : st === 'passed'
              ? 'bg-amber-700/70 text-amber-100 border-amber-400'
              : 'bg-[#4B1424] text-[#F0E1CF] border-[#D9B46B]/25';
          return (
            <button
              key={it.letter}
              type="button"
              onClick={() => {
                if (st === 'pending' || st === 'passed') {
                  setCurrentIndex(i);
                  setFeedback(null);
                }
              }}
              className={`w-9 h-9 rounded-full border font-mono text-xs font-semibold flex items-center justify-center transition-transform cursor-pointer ${colorCls} ${
                isCurrent ? 'ring-2 ring-[#F5D78E] scale-110' : ''
              }`}
              title={`Letra ${it.letter}`}
            >
              {it.letter}
            </button>
          );
        })}
      </div>

      {/* Active Letter Clue */}
      <div className="p-6 rounded-lg bg-[#330C18] border border-[#D9B46B]/25 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#8C1D38] border border-[#D9B46B] flex items-center justify-center font-editorial text-2xl font-bold text-[#FFF9F0] shrink-0">
            {active.letter}
          </div>
          <div>
            <p className="text-xs text-[#D9B46B]">
              {active.startsWith ? `Empieza por la letra ${active.letter}` : `Contiene la letra ${active.letter}`}
            </p>
            <p className="text-base sm:text-lg text-[#FFF9F0] mt-0.5">
              <Translatable es={active.clueEs} arm={active.clueArm} showHintIcon />
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2 pt-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu respuesta en español..."
            className="flex-1 min-w-[200px] px-4 py-2.5 text-sm bg-[#4B1424] border border-[#D9B46B]/30 rounded-lg text-[#FFF9F0] placeholder:text-[#CBB097] focus:outline-none focus:border-[#D9B46B]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg cursor-pointer"
          >
            Responder
          </button>
          <button
            type="button"
            onClick={handlePass}
            className="px-4 py-2.5 bg-[#5E1A2E] hover:bg-[#73223A] text-[#F5D78E] text-sm font-medium rounded-lg cursor-pointer"
          >
            Pasapalabra
          </button>
        </form>

        {feedback && !feedback.ok && (
          <div className="p-4 rounded-lg bg-rose-950/40 border border-rose-500/40 space-y-2">
            <p className="text-sm text-rose-200 font-medium">
              Respuesta correcta: <strong className="text-[#FFF9F0]">{feedback.answer}</strong>
            </p>
            <p className="font-armenian text-xs text-[#F5D78E]">{feedback.clueArm}</p>
            <button
              type="button"
              onClick={() => {
                setFeedback(null);
                advanceToNextUnresolved(statuses, currentIndex);
              }}
              className="px-4 py-1.5 text-xs bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] rounded-md cursor-pointer"
            >
              Continuar con el rosco
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Game 10: ¿Quién quiere ser millonario? — 15 escalating questions + 3 lifelines
 */
export const MillonarioGame: React.FC<{
  questions: QuizQuestion[];
  onFinish: (score: number, maxScore: number) => void;
}> = ({ questions, onFinish }) => {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [done, setDone] = useState(false);

  // 3 Lifelines
  const [used5050, setUsed5050] = useState(false);
  const [usedBernardo, setUsedBernardo] = useState(false);
  const [usedCholito, setUsedCholito] = useState(false);
  const [hiddenIndices, setHiddenIndices] = useState<number[]>([]);
  const [lifelineHint, setLifelineHint] = useState<string | null>(null);

  const q = questions[step];

  const handle5050 = () => {
    if (used5050 || selected !== null) return;
    const wrong = q.options.map((_, i) => i).filter((i) => i !== q.correctIndex);
    setHiddenIndices(wrong.slice(0, 2));
    setUsed5050(true);
  };

  const handleBernardo = () => {
    if (usedBernardo || selected !== null) return;
    setUsedBernardo(true);
    setLifelineHint(`Pista de Bernardo: «${q.explanationEs.slice(0, 72)}...»`);
  };

  const handleCholito = () => {
    if (usedCholito || selected !== null) return;
    setUsedCholito(true);
    setLifelineHint(
      `Llamada a Milagros: «¡Che, estoy casi segura de que es la opción ${String.fromCharCode(
        65 + q.correctIndex
      )}!»`
    );
  };

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correctIndex) {
      setCorrectTotal((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      setDone(true);
      onFinish(correctTotal, questions.length);
    } else {
      setStep((s) => s + 1);
      setSelected(null);
      setHiddenIndices([]);
      setLifelineHint(null);
    }
  };

  const restart = () => {
    setStep(0);
    setSelected(null);
    setCorrectTotal(0);
    setDone(false);
    setUsed5050(false);
    setUsedBernardo(false);
    setUsedCholito(false);
    setHiddenIndices([]);
    setLifelineHint(null);
  };

  if (done) {
    return (
      <GameSummaryCard
        score={correctTotal}
        maxScore={questions.length}
        extraNote={`Premio alcanzado: ${
          correctTotal > 0 ? MILLONARIO_PRIZES[Math.min(correctTotal - 1, 14)] : '$0'
        }`}
        onRestart={restart}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono tabular-nums text-[#F5D78E]">
            Pregunta {step + 1} / 15 · Premio actual: {MILLONARIO_PRIZES[step]}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={used5050 || selected !== null}
              onClick={handle5050}
              className="px-3 py-1.5 text-xs font-mono bg-[#5E1A2E] hover:bg-[#73223A] disabled:opacity-40 text-[#F5D78E] border border-[#D9B46B]/25 rounded-lg cursor-pointer"
            >
              50:50
            </button>
            <button
              type="button"
              disabled={usedBernardo || selected !== null}
              onClick={handleBernardo}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs bg-[#5E1A2E] hover:bg-[#73223A] disabled:opacity-40 text-[#F5D78E] border border-[#D9B46B]/25 rounded-lg cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bernardo</span>
            </button>
            <button
              type="button"
              disabled={usedCholito || selected !== null}
              onClick={handleCholito}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs bg-[#5E1A2E] hover:bg-[#73223A] disabled:opacity-40 text-[#F5D78E] border border-[#D9B46B]/25 rounded-lg cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Llamar a Mili</span>
            </button>
          </div>
        </div>

        <div className="p-6 rounded-lg bg-[#330C18] border border-[#D9B46B]/30 space-y-3">
          <h4 className="text-lg sm:text-xl font-semibold text-[#FFF9F0]">
            <Translatable es={q.promptEs} arm={q.promptArm} showHintIcon />
          </h4>
          {lifelineHint && <p className="text-sm text-[#F5D78E] italic pt-1">{lifelineHint}</p>}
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
              hiddenByFifty={hiddenIndices.includes(i)}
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
                  <span className="text-emerald-300">
                    ¡Correcto! Aseguras {MILLONARIO_PRIZES[step]}
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span className="text-rose-300">
                    Respuesta correcta: {q.options[q.correctIndex].es} (puedes seguir aprendiendo)
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-[#F0E1CF]">
              <Translatable es={q.explanationEs} arm={q.explanationArm} showHintIcon />
            </p>
            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg cursor-pointer"
            >
              {step + 1 >= questions.length ? 'Ver premio final' : 'Siguiente pregunta'}
            </button>
          </div>
        )}
      </div>

      {/* Escalera de 15 premios */}
      <div className="lg:col-span-4 bg-[#330C18] border border-[#D9B46B]/20 rounded-lg p-4">
        <p className="text-xs text-[#D9B46B] mb-2">Escalera de premios</p>
        <div className="space-y-1">
          {[...MILLONARIO_PRIZES].reverse().map((prize, revIdx) => {
            const levelIndex = MILLONARIO_PRIZES.length - 1 - revIdx;
            const active = levelIndex === step;
            const passed = levelIndex < step;
            return (
              <div
                key={prize}
                className={`flex items-center justify-between px-3 py-1 rounded text-xs font-mono tabular-nums ${
                  active
                    ? 'bg-[#8C1D38] text-[#FFF9F0] font-semibold'
                    : passed
                    ? 'text-emerald-300/80'
                    : 'text-[#CBB097]'
                }`}
              >
                <span>{String(levelIndex + 1).padStart(2, '0')}</span>
                <span>{prize}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * Game 11: Traducción rápida — Timed speed sprint
 */
export const TraduccionRapidaGame: React.FC<{
  items: RapidTranslationItem[];
  onFinish: (score: number, maxScore: number) => void;
}> = ({ items, onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(12);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [done, setDone] = useState(false);

  const item = items[idx];

  const shuffledOptions = React.useMemo(() => {
    return [...item.optionsArm].sort((a, b) => a.localeCompare(b));
  }, [item]);

  useEffect(() => {
    if (done || selected !== null) return;
    const t = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setSelected('__timeout__');
          setStreak(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [done, selected, idx]);

  const handleChoose = (armOption: string) => {
    if (selected !== null) return;
    setSelected(armOption);
    if (armOption === item.correctArm) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= items.length) {
      setDone(true);
      onFinish(score, items.length);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
      setTimeLeft(12);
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
          setTimeLeft(12);
          setScore(0);
          setStreak(0);
          setDone(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#D9B46B]">
        <span>
          Frase {idx + 1} / {items.length} · Aciertos: {score}
        </span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1 text-amber-300">
            <Flame className="w-3.5 h-3.5" />
            Racha: {streak}
          </span>
          <span className={timeLeft <= 4 ? 'text-rose-400 font-semibold' : 'text-[#F5D78E]'}>
            {timeLeft}s
          </span>
        </div>
      </div>

      {/* Smooth timer bar */}
      <div className="h-1.5 bg-[#5E1A2E] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#D9B46B] transition-all duration-500"
          style={{ width: `${(timeLeft / 12) * 100}%` }}
        />
      </div>

      <div className="p-6 rounded-lg bg-[#330C18] border border-[#D9B46B]/25 text-center space-y-2">
        <p className="text-xs text-[#D9B46B]">Elige la traducción correcta al armenio oriental</p>
        <h4 className="text-2xl font-semibold text-[#FFF9F0]">{item.sourceEs}</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {shuffledOptions.map((opt) => {
          const isCorrect = opt === item.correctArm;
          const isChosen = opt === selected;
          let cls = 'bg-[#330C18] border-[#D9B46B]/20 hover:border-[#D9B46B]/60 text-[#FFF9F0]';
          if (selected !== null) {
            if (isCorrect) cls = 'bg-emerald-950/60 border-emerald-500/60 text-emerald-100';
            else if (isChosen) cls = 'bg-rose-950/60 border-rose-500/60 text-rose-100';
            else cls = 'bg-[#3A0E1B] border-[#D9B46B]/10 text-[#CBB097]';
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={selected !== null}
              onClick={() => handleChoose(opt)}
              className={`p-4 rounded-lg border text-left font-armenian text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="p-5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/30 space-y-3">
          <p
            className={`text-sm font-semibold ${
              selected === item.correctArm ? 'text-emerald-300' : 'text-rose-300'
            }`}
          >
            {selected === item.correctArm
              ? '¡Excelente velocidad!'
              : `Traducción correcta: ${item.correctArm}`}
          </p>
          <p className="text-sm text-[#F0E1CF]">
            <Translatable es={item.explanationEs} arm={item.explanationArm} showHintIcon />
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="px-5 py-2 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg cursor-pointer"
          >
            {idx + 1 >= items.length ? 'Ver resultado final' : 'Siguiente frase'}
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * Game 14: Juego de roles — Live conversation with Muñeca Brava characters via /api/roleplay + voice
 */
export const JuegoRolesGame: React.FC<{
  episode: EpisodeId;
  scenarios: RoleplayScenario[];
  onFinish: (score: number, maxScore: number) => void;
}> = ({ episode, scenarios, onFinish }) => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const scenario = scenarios[scenarioIdx];

  interface ChatTurn {
    id: string;
    role: 'character' | 'user';
    es: string;
    arm?: string;
    tipEs?: string;
    tipArm?: string;
  }

  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      id: 'open-0',
      role: 'character',
      es: scenario.openingEs,
      arm: scenario.openingArm,
    },
  ]);
  const [input, setInput] = useState('');
  const [suggested, setSuggested] = useState<string[]>(scenario.starters);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [turnsCompleted, setTurnsCompleted] = useState(0);

  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    setMessages([
      {
        id: `open-${scenario.id}`,
        role: 'character',
        es: scenario.openingEs,
        arm: scenario.openingArm,
      },
    ]);
    setSuggested(scenario.starters);
    setError(null);
    setTurnsCompleted(0);
  }, [scenario]);

  const sendMessage = async (textToSend?: string) => {
    const text = (textToSend ?? input).trim();
    if (!text || loading) return;

    const userMsg: ChatTurn = { id: `u-${Date.now()}`, role: 'user', es: text };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/roleplay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          character: scenario.character,
          episode,
          scenario: scenario.settingEs,
          history: nextHistory.map((m) => ({ role: m.role, text: m.es })),
          userMessage: text,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Error de respuesta del personaje.');

      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          role: 'character',
          es: data.replyEs,
          arm: data.replyArm,
          tipEs: data.tipEs,
          tipArm: data.tipArm,
        },
      ]);
      if (Array.isArray(data.suggestedReplies) && data.suggestedReplies.length > 0) {
        setSuggested(data.suggestedReplies);
      }
      const nextTurns = turnsCompleted + 1;
      setTurnsCompleted(nextTurns);
      if (nextTurns === 3) {
        onFinish(3, 3);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo conectar con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  const toggleVoice = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      setError('Tu navegador no admite reconocimiento de voz en español.');
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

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
      if (transcript) setInput(transcript);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  return (
    <div className="space-y-5">
      {/* Character Selector */}
      <div className="flex flex-wrap items-center gap-2">
        {scenarios.map((sc, i) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => setScenarioIdx(i)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              i === scenarioIdx
                ? 'bg-[#8C1D38] border-[#D9B46B]/60 text-[#FFF9F0]'
                : 'bg-[#330C18] border-[#D9B46B]/20 text-[#EAD8C5] hover:text-[#FFF9F0]'
            }`}
          >
            {sc.character} · {sc.roleEs}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-lg bg-[#330C18] border border-[#D9B46B]/20 text-sm text-[#EAD8C5]">
        <Translatable es={scenario.settingEs} arm={scenario.settingArm} showHintIcon />
      </div>

      {/* Conversation Thread */}
      <div className="space-y-3 max-h-[380px] overflow-y-auto p-4 rounded-lg bg-[#3A0E1B] border border-[#D9B46B]/20">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`p-4 rounded-lg max-w-[88%] space-y-2 ${
              m.role === 'user'
                ? 'ml-auto bg-[#8C1D38]/55 border border-[#D9B46B]/30 text-[#FFF9F0]'
                : 'bg-[#4B1424] border border-[#D9B46B]/20 text-[#FFF9F0]'
            }`}
          >
            <p className="text-xs text-[#D9B46B]">
              {m.role === 'user' ? 'Tú' : scenario.character}
            </p>
            <p className="text-[15px] leading-relaxed">
              {m.arm ? <Translatable es={m.es} arm={m.arm} showHintIcon /> : m.es}
            </p>
            {m.tipEs && (
              <p className="pt-2 border-t border-[#D9B46B]/15 text-xs text-[#EAD8C5]">
                Consejo: <Translatable es={m.tipEs} arm={m.tipArm ?? ''} />
              </p>
            )}
          </div>
        ))}
        {loading && (
          <div className="inline-flex items-center gap-2 text-xs text-[#F5D78E] px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>{scenario.character} está escribiendo...</span>
          </div>
        )}
      </div>

      {/* Quick Starter Chips (Functional Buttons) */}
      <div className="flex flex-wrap gap-2">
        {suggested.map((s, i) => (
          <button
            key={i}
            type="button"
            disabled={loading}
            onClick={() => sendMessage(s)}
            className="px-3 py-1.5 text-xs bg-[#5E1A2E] hover:bg-[#73223A] text-[#F5D78E] border border-[#D9B46B]/25 rounded-lg transition-colors cursor-pointer"
          >
            «{s}»
          </button>
        ))}
      </div>

      {error && <p className="text-xs text-rose-300">{error}</p>}

      {/* Input + Voice */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex items-center gap-2"
      >
        <button
          type="button"
          onClick={toggleVoice}
          className={`p-3 rounded-lg border transition-colors cursor-pointer ${
            listening
              ? 'bg-rose-800 border-rose-400 text-white'
              : 'bg-[#330C18] border-[#D9B46B]/25 text-[#D9B46B] hover:text-[#FFF9F0]'
          }`}
          title="Hablar en español con el micrófono"
        >
          {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Escríbele o háblale en español a ${scenario.character}...`}
          className="flex-1 px-4 py-2.5 text-sm bg-[#330C18] border border-[#D9B46B]/25 rounded-lg text-[#FFF9F0] placeholder:text-[#CBB097] focus:outline-none focus:border-[#D9B46B]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#8C1D38] hover:bg-[#A82646] disabled:opacity-45 text-[#FFF9F0] text-sm font-medium rounded-lg cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>Enviar</span>
        </button>
      </form>

      <p className="text-xs text-[#D6BCA3]">
        Intercambios completados en esta escena: {turnsCompleted} (completa 3 turnos para ganar 3 estrellas)
      </p>
    </div>
  );
};

/**
 * Game 15: Escape Room: La Mansión Di Carlo — 5 rooms with gilded keys
 */
export const EscapeRoomGame: React.FC<{
  rooms: EscapeRoomStage[];
  onFinish: (score: number, maxScore: number) => void;
}> = ({ rooms, onFinish }) => {
  const [roomIdx, setRoomIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [hadMistakeHere, setHadMistakeHere] = useState(false);
  const [escaped, setEscaped] = useState(false);

  const room = rooms[roomIdx];

  const handleSelect = (i: number) => {
    if (selected === room.correctIndex) return;
    setSelected(i);
    if (i === room.correctIndex) {
      if (!hadMistakeHere) setFirstTryCorrect((c) => c + 1);
    } else {
      setHadMistakeHere(true);
    }
  };

  const handleNextRoom = () => {
    if (roomIdx + 1 >= rooms.length) {
      setEscaped(true);
      onFinish(Math.max(1, firstTryCorrect), rooms.length);
    } else {
      setRoomIdx((r) => r + 1);
      setSelected(null);
      setHadMistakeHere(false);
    }
  };

  if (escaped) {
    return (
      <GameSummaryCard
        score={Math.max(1, firstTryCorrect)}
        maxScore={rooms.length}
        extraNote="Abriste las 5 puertas de la Mansión Di Carlo."
        onRestart={() => {
          setRoomIdx(0);
          setSelected(null);
          setFirstTryCorrect(0);
          setHadMistakeHere(false);
          setEscaped(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* 5-Room Mansion Progress Map */}
      <div className="grid grid-cols-5 gap-2">
        {rooms.map((r, i) => {
          const unlocked = i < roomIdx || (i === roomIdx && selected === room.correctIndex);
          const current = i === roomIdx;
          return (
            <div
              key={r.id}
              className={`p-2.5 rounded-lg border text-center space-y-1 ${
                unlocked
                  ? 'bg-emerald-950/45 border-emerald-500/50 text-emerald-200'
                  : current
                  ? 'bg-[#8C1D38]/40 border-[#D9B46B] text-[#FFF9F0]'
                  : 'bg-[#330C18] border-[#D9B46B]/15 text-[#7F6D5F]'
              }`}
            >
              {unlocked ? (
                <Unlock className="w-4 h-4 mx-auto text-emerald-300" />
              ) : (
                <Lock className="w-4 h-4 mx-auto" />
              )}
              <p className="text-[11px] font-mono tabular-nums">Sala {i + 1}</p>
            </div>
          );
        })}
      </div>

      {/* Room Narrative & Riddle */}
      <div className="p-6 rounded-lg bg-[#330C18] border border-[#D9B46B]/30 space-y-4">
        <div className="flex items-center gap-2 text-[#F5D78E]">
          <KeyRound className="w-4 h-4" />
          <h4 className="text-xl font-semibold text-[#FFF9F0]">
            <Translatable es={room.roomNameEs} arm={room.roomNameArm} showHintIcon />
          </h4>
        </div>
        <p className="text-sm text-[#EAD8C5] leading-relaxed">
          <Translatable es={room.storyEs} arm={room.storyArm} />
        </p>
        <div className="p-4 rounded-lg bg-[#4B1424] border border-[#D9B46B]/20 text-base font-medium text-[#FFF9F0]">
          <Translatable es={room.puzzleEs} arm={room.puzzleArm} showHintIcon />
        </div>
      </div>

      <div className="space-y-3">
        {room.options.map((opt, i) => (
          <OptionButtonWithArm
            key={`${room.id}-${i}`}
            option={opt}
            index={i}
            selected={selected}
            correctIndex={room.correctIndex}
            disabled={selected === room.correctIndex}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {selected !== null && (
        <div className="p-5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/30 space-y-3">
          {selected === room.correctIndex ? (
            <>
              <p className="text-sm font-semibold text-emerald-300">
                ¡Cerradura desbloqueada! Código: <span className="font-mono">{room.unlockCode}</span>
              </p>
              <p className="text-sm text-[#F0E1CF]">
                <Translatable es={room.explanationEs} arm={room.explanationArm} showHintIcon />
              </p>
              <button
                type="button"
                onClick={handleNextRoom}
                className="px-5 py-2 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg cursor-pointer"
              >
                {roomIdx + 1 >= rooms.length ? 'Salir de la Mansión' : 'Entrar a la siguiente sala'}
              </button>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-rose-300">
                La cerradura sigue cerrada. La clave correcta es: «{room.options[room.correctIndex].es}»
              </p>
              <p className="text-sm text-[#F0E1CF]">
                <Translatable es={room.explanationEs} arm={room.explanationArm} showHintIcon />
              </p>
              <button
                type="button"
                onClick={handleNextRoom}
                className="px-5 py-2 bg-[#5E1A2E] hover:bg-[#8C1D38] text-[#FFF9F0] text-sm font-medium rounded-lg cursor-pointer"
              >
                {roomIdx + 1 >= rooms.length ? 'Completar Escape Room' : 'Continuar a la siguiente sala'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};
