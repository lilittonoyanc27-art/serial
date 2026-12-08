import React, { useMemo, useState } from 'react';
import { ArrowRightLeft, CheckCircle2, Volume2 } from 'lucide-react';
import { ARGENTINE_SPANISH } from './curriculum';
import { Translatable } from './Translatable';

const TRANSFORM_DRILLS = [
  {
    spain: '¿Tú tienes tiempo para hablar conmigo?',
    argentina: '¿Vos tenés tiempo para hablar conmigo?',
    arm: 'Դու ժամանակ ունե՞ս ինձ հետ խոսելու։',
  },
  {
    spain: 'Dime la verdad, ¿quieres venir aquí?',
    argentina: 'Decime la verdad, ¿querés venir acá?',
    arm: 'Ասա՛ ինձ ճշմարտությունը, ուզո՞ւմ ես գալ այստեղ։',
  },
  {
    spain: 'Mira quién eres tú y puedes decidir.',
    argentina: 'Mirá quién sos vos y podés decidir.',
    arm: 'Նայի՛ր, թե ով ես դու և կարող ես որոշել։',
  },
  {
    spain: '¡No digas tonterías, no me tomes el pelo!',
    argentina: '¡No digas pavadas, no me cargues!',
    arm: 'Հիմարություններ մի՛ ասա, մի՛ ձեռք առ ինձ։',
  },
];

export const ArgentineSpanishSection: React.FC = () => {
  const [filter, setFilter] = useState<'todos' | 'voseo' | 'lexico' | 'modismo'>('todos');
  const [drillIndex, setDrillIndex] = useState(0);
  const [showDrillAnswer, setShowDrillAnswer] = useState(false);

  const items = useMemo(() => {
    if (filter === 'todos') return ARGENTINE_SPANISH;
    return ARGENTINE_SPANISH.filter((item) => item.type === filter);
  }, [filter]);

  const speakSpanish = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-AR';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  };

  const currentDrill = TRANSFORM_DRILLS[drillIndex];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D9B46B]/20 pb-5">
        <div>
          <p className="text-xs text-[#D9B46B] mb-1">
            Español rioplatense · Buenos Aires vs. España · 13 expresiones esenciales
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#FFF9F0]">
            <Translatable
              es="Español argentino en Muñeca Brava"
              arm="Արգենտինական իսպաներենը «Քաջ տիկնիկ» սերիալում"
              showHintIcon
            />
          </h2>
          <p className="text-sm text-[#EAD8C5] mt-1">
            <Translatable
              es="Descubre el voseo, los modismos porteños y sus diferencias con el español peninsular."
              arm="Բացահայտիր վոսեոն, Բուենոս Այրեսի դարձվածքները և դրանց տարբերությունները Իսպանիայի իսպաներենից։"
            />
          </p>
        </div>

        <div className="flex items-center p-1 bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg">
          {[
            { id: 'todos', label: 'Todos (13)' },
            { id: 'voseo', label: 'Voseo' },
            { id: 'lexico', label: 'Léxico' },
            { id: 'modismo', label: 'Modismos' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#8C1D38] text-[#FFF9F0]'
                  : 'text-[#EAD8C5] hover:text-[#FFF9F0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Spain -> Argentina Transformer */}
      <div className="bg-[#4B1424] border border-[#D9B46B]/30 rounded-lg p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#F5D78E]">
            <ArrowRightLeft className="w-4 h-4" />
            <h3 className="text-base font-semibold">
              <Translatable
                es="Laboratorio rápido: de España a Buenos Aires"
                arm="Արագ վարժանք․ Իսպանիայից դեպի Բուենոս Այրես"
              />
            </h3>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#DFC8B0]">
            {drillIndex + 1} / {TRANSFORM_DRILLS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-[#3A0E1B] border border-[#D9B46B]/15">
            <p className="text-xs text-[#DFC8B0] mb-1">Español de España</p>
            <p className="text-base text-[#FFF9F0]">
              <Translatable es={currentDrill.spain} arm={currentDrill.arm} />
            </p>
          </div>
          <div className="p-4 rounded-lg bg-[#3A0E1B] border border-[#D9B46B]/25">
            <p className="text-xs text-[#D9B46B] mb-1">Español argentino (Muñeca Brava)</p>
            {showDrillAnswer ? (
              <div className="space-y-1">
                <p className="text-base font-medium text-[#F5D78E] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{currentDrill.argentina}</span>
                </p>
                <p className="font-armenian text-xs text-[#D8C5A0]">{currentDrill.arm}</p>
              </div>
            ) : (
              <p className="text-sm text-[#CBB097] italic">
                Piensa cómo lo diría Milagros o Ivo y haz clic en «Mostrar versión argentina».
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowDrillAnswer((v) => !v)}
            className="px-4 py-2 text-xs font-medium bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] rounded-lg transition-colors cursor-pointer"
          >
            {showDrillAnswer ? 'Ocultar respuesta' : 'Mostrar versión argentina'}
          </button>
          {showDrillAnswer && (
            <button
              onClick={() => speakSpanish(currentDrill.argentina)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs text-[#F5D78E] bg-[#5E1A2E] hover:bg-[#73223A] rounded-lg transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Escuchar</span>
            </button>
          )}
          <button
            onClick={() => {
              setDrillIndex((prev) => (prev + 1) % TRANSFORM_DRILLS.length);
              setShowDrillAnswer(false);
            }}
            className="px-4 py-2 text-xs font-medium text-[#F0E1CF] bg-[#5E1A2E] hover:bg-[#73223A] rounded-lg transition-colors cursor-pointer"
          >
            Siguiente frase
          </button>
        </div>
      </div>

      {/* Cards for all 13 Argentine Spanish entries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((item) => (
          <article
            key={item.id}
            className="bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg p-5 space-y-4 hover:border-[#D9B46B]/45 transition-colors"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#D9B46B]/15 pb-3">
              <div>
                <p className="text-xs text-[#DFC8B0] mb-1">
                  Argentina · España · Capítulo {item.episode}
                </p>
                <h3 className="text-xl font-semibold text-[#FFF9F0]">
                  <span className="text-[#F5D78E]">{item.rioplatense}</span>
                  <span className="mx-2 text-[#6F5C4E]">/</span>
                  <span className="text-[#EAD8C5] font-normal">{item.spain}</span>
                </h3>
              </div>
              <button
                onClick={() => speakSpanish(`${item.rioplatense}. ${item.exampleEs}`)}
                className="p-2 text-[#D9B46B] hover:text-[#FFF9F0] bg-[#330C18] rounded-lg transition-colors cursor-pointer"
                title="Escuchar pronunciación"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-[#D9B46B] mb-0.5">Significado</p>
                <p className="text-[#FFF9F0]">
                  <Translatable es={item.meaningEs} arm={item.meaningArm} />
                </p>
              </div>
              <div>
                <p className="text-xs text-[#D9B46B] mb-0.5">Uso habitual</p>
                <p className="text-[#EAD8C5]">
                  <Translatable es={item.usageEs} arm={item.usageArm} />
                </p>
              </div>
              <div>
                <p className="text-xs text-[#D9B46B] mb-0.5">Diferencia con España</p>
                <p className="text-[#EAD8C5]">
                  <Translatable es={item.differenceEs} arm={item.differenceArm} />
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#3A0E1B] border border-[#D9B46B]/15 space-y-1">
              <p className="text-xs text-[#DFC8B0]">
                Ejemplo de {item.speaker} · Capítulo {item.episode}
              </p>
              <p className="text-sm italic text-[#FFF9F0]">
                <Translatable es={`«${item.exampleEs}»`} arm={`«${item.exampleArm}»`} />
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
