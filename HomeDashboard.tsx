import React from 'react';
import { Play, ArrowRight, BookOpen, Gamepad2, Globe2 } from 'lucide-react';
import { ASSETS, CHARACTERS, EPISODES } from './episodes';
import type { EpisodeId, NavSection, StudentProgress } from './types';
import { Translatable } from './Translatable';

interface HomeDashboardProps {
  progress: StudentProgress;
  onNavigate: (section: NavSection) => void;
  onWatchEpisode: (ep: EpisodeId, time?: number) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  progress,
  onNavigate,
  onWatchEpisode,
}) => {
  const totalCompletedGames = Object.keys(progress.gameResults).length;

  return (
    <div className="space-y-12">
      {/* Cinematic Mansion Hero */}
      <section className="relative rounded-xl overflow-hidden border border-[#D9B46B]/30 min-h-[420px] flex items-end">
        <img
          src={ASSETS.heroMansion}
          alt="La Mansión Di Carlo en Buenos Aires"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3A0E1B] via-[#3A0E1B]/70 to-[#3A0E1B]/20" />

        <div className="relative z-10 p-6 sm:p-10 max-w-3xl space-y-5">
          <p className="text-xs tracking-wide text-[#F5D78E]">
            Academia de Español · Nivel A2–B2 · Buenos Aires 1998 · Traducción al armenio oriental al hacer clic
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-[#FFF9F0] leading-[1.12] [text-wrap:balance]">
            <Translatable
              es="Aprende español real con Muñeca Brava — Capítulos 23 y 24"
              arm="Սովորիր իրական իսպաներեն «Քաջ տիկնիկ» սերիալով — Գլուխներ 23 և 24"
            />
          </h1>
          <p className="text-base text-[#F0E1CF] leading-relaxed max-w-2xl">
            <Translatable
              es="Explora escenas sincronizadas con YouTube, subtítulos interactivos palabra por palabra, 12 estructuras gramaticales, español argentino y 30 desafíos interactivos dentro de la Mansión Di Carlo."
              arm="Ուսումնասիրիր YouTube-ի հետ համաժամեցված տեսարանները, բառ առ բառ ինտերակտիվ ենթագրերը, 12 քերականական կառույցները, արգենտինական իսպաներենը և 30 խաղերը Դի Կարլո առանձնատանը։"
            />
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onWatchEpisode(23, EPISODES[23].startSeconds)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Comenzar Capítulo 23</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('cap24')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#4B1424]/90 hover:bg-[#5E1A2E] border border-[#D9B46B]/35 text-[#FFF9F0] text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explorar Capítulo 24</span>
              <ArrowRight className="w-4 h-4 text-[#D9B46B]" />
            </button>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Quick Progress Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('subtitulos')}
          className="text-left p-5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/20 hover:border-[#D9B46B]/45 transition-colors space-y-1 cursor-pointer"
        >
          <p className="text-xs text-[#D9B46B]">Subtítulos sincronizados</p>
          <p className="text-2xl font-mono tabular-nums font-semibold text-[#FFF9F0]">
            2 Capítulos
          </p>
          <p className="text-xs text-[#D6BCA3]">Pausa y traducción al armenio con un clic</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('juegos')}
          className="text-left p-5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/20 hover:border-[#D9B46B]/45 transition-colors space-y-1 cursor-pointer"
        >
          <p className="text-xs text-[#D9B46B]">Juegos completados</p>
          <p className="text-2xl font-mono tabular-nums font-semibold text-[#FFF9F0]">
            {totalCompletedGames} / 30
          </p>
          <p className="text-xs text-[#D6BCA3]">15 juegos distintos por cada episodio</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('gramatica')}
          className="text-left p-5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/20 hover:border-[#D9B46B]/45 transition-colors space-y-1 cursor-pointer"
        >
          <p className="text-xs text-[#D9B46B]">Gramática y voseo</p>
          <p className="text-2xl font-mono tabular-nums font-semibold text-[#FFF9F0]">
            12 + 13
          </p>
          <p className="text-xs text-[#D6BCA3]">Temas gramaticales y modismos argentinos</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('resultados')}
          className="text-left p-5 rounded-lg bg-[#4B1424] border border-[#D9B46B]/20 hover:border-[#D9B46B]/45 transition-colors space-y-1 cursor-pointer"
        >
          <p className="text-xs text-[#D9B46B]">Tu puntuación</p>
          <p className="text-2xl font-mono tabular-nums font-semibold text-[#F5D78E]">
            {progress.points} pts
          </p>
          <p className="text-xs text-[#D6BCA3]">Racha activa de {progress.streakDays} día(s)</p>
        </button>
      </section>

      {/* Two Chapters Side-by-Side */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold text-[#FFF9F0]">
            <Translatable es="Capítulos disponibles" arm="Հասանելի գլուխները" showHintIcon />
          </h2>
          <span className="text-xs text-[#DFC8B0]">Haz clic en cualquier texto español para traducirlo</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {([23, 24] as EpisodeId[]).map((epId) => {
            const ep = EPISODES[epId];
            return (
              <article
                key={epId}
                className="bg-[#4B1424] border border-[#D9B46B]/25 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={ep.bannerImage}
                      alt={ep.titleEs}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4B1424] via-transparent to-transparent" />
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="text-xs text-[#D9B46B]">
                      Capítulo {ep.id} · {ep.durationLabel} · Nivel {ep.level}
                    </p>
                    <h3 className="text-2xl font-semibold text-[#FFF9F0]">
                      <Translatable es={ep.titleEs} arm={ep.titleArm} />
                    </h3>
                    <p className="text-sm text-[#EAD8C5] leading-relaxed">
                      <Translatable es={ep.synopsisEs} arm={ep.synopsisArm} />
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onWatchEpisode(epId, ep.startSeconds)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-xs font-medium rounded-lg transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Ver y estudiar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(epId === 23 ? 'cap23' : 'cap24')}
                    className="px-4 py-2 bg-[#5E1A2E] hover:bg-[#73223A] text-[#F0E1CF] text-xs font-medium rounded-lg transition-colors cursor-pointer"
                  >
                    Abrir sección del capítulo
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Mansion Learning Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-6 rounded-xl bg-[#4B1424] border border-[#D9B46B]/20 space-y-3">
          <BookOpen className="w-5 h-5 text-[#D9B46B]" />
          <h3 className="text-lg font-semibold text-[#FFF9F0]">
            <Translatable es="Gramática real en escena" arm="Իրական քերականություն տեսարաններում" />
          </h3>
          <p className="text-sm text-[#EAD8C5] leading-relaxed">
            <Translatable
              es="Desde el Presente hasta el Pluscuamperfecto y el Subjuntivo, explicados con ejemplos directos de los diálogos."
              arm="Ներկայից մինչև վաղակատար անցյալ և ստորադասական՝ բացատրված երկխոսությունների ուղիղ օրինակներով։"
            />
          </p>
          <button
            type="button"
            onClick={() => onNavigate('gramatica')}
            className="text-xs font-medium text-[#F5D78E] hover:underline cursor-pointer"
          >
            Ir a Gramática →
          </button>
        </div>

        <div className="p-6 rounded-xl bg-[#4B1424] border border-[#D9B46B]/20 space-y-3">
          <Globe2 className="w-5 h-5 text-[#D9B46B]" />
          <h3 className="text-lg font-semibold text-[#FFF9F0]">
            <Translatable es="Español argentino auténtico" arm="Իսկական արգենտինական իսպաներեն" />
          </h3>
          <p className="text-sm text-[#EAD8C5] leading-relaxed">
            <Translatable
              es="Domina el voseo (vos, sos, tenés, decime) y expresiones porteñas como «dar bronca», «bancarse» y «pavadas»."
              arm="Տիրապետիր վոսեոյին և արգենտինական հայտնի դարձվածքներին՝ համեմատելով Իսպանիայի իսպաներենի հետ։"
            />
          </p>
          <button
            type="button"
            onClick={() => onNavigate('argentino')}
            className="text-xs font-medium text-[#F5D78E] hover:underline cursor-pointer"
          >
            Ir a Español argentino →
          </button>
        </div>

        <div className="p-6 rounded-xl bg-[#4B1424] border border-[#D9B46B]/20 space-y-3">
          <Gamepad2 className="w-5 h-5 text-[#D9B46B]" />
          <h3 className="text-lg font-semibold text-[#FFF9F0]">
            <Translatable es="15 juegos por cada capítulo" arm="15 ինտերակտիվ խաղ յուրաքանչյուր գլխի համար" />
          </h3>
          <p className="text-sm text-[#EAD8C5] leading-relaxed">
            <Translatable
              es="Pasapalabra de 27 letras, Millonario de 15 niveles, Escape Room de la Mansión, Detective y Juego de roles en vivo."
              arm="27-տառանոց Պասապալաբրա, 15-մակարդականոց Միլիոնատեր, Փախուստի սենյակ, Դետեկտիվ և ուղիղ դերային խաղ։"
            />
          </p>
          <button
            type="button"
            onClick={() => onNavigate('juegos')}
            className="text-xs font-medium text-[#F5D78E] hover:underline cursor-pointer"
          >
            Abrir Juegos →
          </button>
        </div>
      </section>

      {/* Cast Cards — Personajes de la Mansión Di Carlo */}
      <section className="space-y-5">
        <div className="border-b border-[#D9B46B]/15 pb-3">
          <p className="text-xs text-[#D9B46B] mb-1">Elenco principal · Mansión Di Carlo</p>
          <h2 className="text-2xl font-semibold text-[#FFF9F0]">
            <Translatable
              es="Personajes de Muñeca Brava"
              arm="«Քաջ տիկնիկ» սերիալի կերպարները"
              showHintIcon
            />
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CHARACTERS.map((ch) => (
            <article
              key={ch.id}
              className="bg-[#4B1424] border border-[#D9B46B]/20 rounded-xl overflow-hidden flex flex-col"
            >
              {ch.image ? (
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={ch.image}
                    alt={ch.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4B1424] via-transparent to-transparent" />
                </div>
              ) : (
                <div
                  className="h-32 flex items-center justify-center border-b border-[#D9B46B]/15"
                  style={{
                    background: `radial-gradient(circle at 30% 25%, ${ch.accentHex}55, #330C18 78%)`,
                  }}
                >
                  <span className="font-editorial text-4xl font-semibold text-[#F5D78E] tracking-wider">
                    {ch.initials}
                  </span>
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#D9B46B]">{ch.actor}</p>
                  <h3 className="text-lg font-semibold text-[#FFF9F0]">
                    {ch.name}
                    {ch.nickname && (
                      <span className="block text-xs font-normal text-[#DFC8B0] mt-0.5">
                        {ch.nickname}
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-[#EAD8C5] leading-relaxed">
                    <Translatable es={ch.bioEs} arm={ch.bioArm} />
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D9B46B]/15 text-xs italic text-[#F5D78E]">
                  <Translatable es={`«${ch.catchphraseEs}»`} arm={`«${ch.catchphraseArm}»`} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
