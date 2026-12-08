import React, { useState } from 'react';
import { Award, RotateCcw, Trophy } from 'lucide-react';
import { GAME_CATALOG } from './gamesCoreData';
import { VOCABULARY_ITEMS } from './curriculum';
import type { EpisodeId, GameId, StudentProgress } from './types';
import { ACHIEVEMENTS } from './progressStore';
import { Translatable } from './Translatable';

interface ResultsDashboardProps {
  progress: StudentProgress;
  onLaunchGame: (ep: EpisodeId, gameId: GameId) => void;
  onResetProgress: () => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  progress,
  onLaunchGame,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const allResults = Object.values(progress.gameResults);
  const totalStars = allResults.reduce((acc, r) => acc + r.stars, 0);
  const maxStars = GAME_CATALOG.length * 2 * 3; // 90 stars across 30 chapter games
  const completedCount = allResults.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D9B46B]/20 pb-5">
        <div>
          <p className="text-xs text-[#D9B46B] mb-1">
            Progreso guardado localmente · Nivel objetivo A2–B2
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#FFF9F0]">
            <Translatable
              es="Mis resultados y logros"
              arm="Իմ արդյունքները և նվաճումները"
              showHintIcon
            />
          </h2>
        </div>

        <div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs text-[#DFC8B0] hover:text-rose-300 bg-[#4B1424] border border-[#D9B46B]/15 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar progreso</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2 text-xs font-medium bg-rose-900 hover:bg-rose-800 text-white rounded-lg cursor-pointer"
              >
                Confirmar reinicio
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-xs text-[#EAD8C5] bg-[#4B1424] rounded-lg cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg p-5 space-y-1">
          <p className="text-xs text-[#DFC8B0]">Puntos acumulados</p>
          <p className="text-3xl font-mono tabular-nums font-semibold text-[#F5D78E]">
            {progress.points}
          </p>
          <p className="text-xs text-[#D6BCA3]">Racha activa: {progress.streakDays} día(s)</p>
        </div>

        <div className="bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg p-5 space-y-1">
          <p className="text-xs text-[#DFC8B0]">Estrellas conseguidas</p>
          <p className="text-3xl font-mono tabular-nums font-semibold text-[#FFF9F0]">
            {totalStars} <span className="text-base text-[#CBB097]">/ {maxStars}</span>
          </p>
          <p className="text-xs text-[#D6BCA3]">{completedCount} / 30 juegos completados</p>
        </div>

        <div className="bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg p-5 space-y-1">
          <p className="text-xs text-[#DFC8B0]">Vocabulario dominado</p>
          <p className="text-3xl font-mono tabular-nums font-semibold text-[#FFF9F0]">
            {progress.masteredVocabIds.length}{' '}
            <span className="text-base text-[#CBB097]">/ {VOCABULARY_ITEMS.length}</span>
          </p>
          <p className="text-xs text-[#D6BCA3]">
            {progress.viewedSubtitleIds.length} subtítulos explorados
          </p>
        </div>

        <div className="bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg p-5 space-y-1">
          <p className="text-xs text-[#DFC8B0]">Logros desbloqueados</p>
          <p className="text-3xl font-mono tabular-nums font-semibold text-[#F5D78E]">
            {progress.unlockedAchievements.length}{' '}
            <span className="text-base text-[#CBB097]">/ {ACHIEVEMENTS.length}</span>
          </p>
          <p className="text-xs text-[#D6BCA3]">
            {progress.conversationAnsweredIds.length} respuestas orales
          </p>
        </div>
      </div>

      {/* Achievements Gallery */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold text-[#FFF9F0] flex items-center gap-2">
          <Award className="w-5 h-5 text-[#D9B46B]" />
          <Translatable es="Medallas de la Mansión Di Carlo" arm="Դի Կարլո առանձնատան մեդալները" />
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`p-5 rounded-lg border space-y-2 ${
                  unlocked
                    ? 'bg-[#561729] border-[#D9B46B]/50'
                    : 'bg-[#330C18] border-[#D9B46B]/15 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <Trophy
                    className={`w-4 h-4 ${unlocked ? 'text-[#F5D78E]' : 'text-[#6F5C4E]'}`}
                  />
                  <span className={unlocked ? 'text-emerald-300' : 'text-[#CBB097]'}>
                    {unlocked ? 'Desbloqueado' : 'Bloqueado'}
                  </span>
                </div>
                <h4 className="text-base font-semibold text-[#FFF9F0]">
                  <Translatable es={ach.titleEs} arm={ach.titleArm} />
                </h4>
                <p className="text-xs text-[#EAD8C5] leading-relaxed">
                  <Translatable es={ach.descEs} arm={ach.descArm} />
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Complete 15x2 Game Matrix */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold text-[#FFF9F0]">
          <Translatable
            es="Registro detallado por juego y capítulo"
            arm="Մանրամասն արդյունքներ ըստ խաղի և գլխի"
          />
        </h3>

        <div className="overflow-x-auto bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#D9B46B]/20 text-xs text-[#D9B46B]">
                <th className="py-3 px-4 font-medium">#</th>
                <th className="py-3 px-4 font-medium">Juego</th>
                <th className="py-3 px-4 font-medium">Capítulo 23</th>
                <th className="py-3 px-4 font-medium">Capítulo 24</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9B46B]/12">
              {GAME_CATALOG.map((g) => {
                const r23 = progress.gameResults[`23:${g.id}`];
                const r24 = progress.gameResults[`24:${g.id}`];
                return (
                  <tr key={g.id} className="hover:bg-[#23141A]">
                    <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#D6BCA3]">
                      {String(g.number).padStart(2, '0')}
                    </td>
                    <td className="py-3 px-4 text-[#FFF9F0] font-medium">
                      <Translatable es={g.titleEs} arm={g.titleArm} />
                    </td>
                    <td className="py-3 px-4">
                      {r23 ? (
                        <button
                          type="button"
                          onClick={() => onLaunchGame(23, g.id)}
                          className="font-mono tabular-nums text-xs text-[#F5D78E] hover:underline cursor-pointer"
                        >
                          {'★'.repeat(r23.stars)}
                          {'☆'.repeat(3 - r23.stars)} · {r23.bestScore}/{r23.maxScore}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onLaunchGame(23, g.id)}
                          className="text-xs text-[#DFC8B0] hover:text-[#FFF9F0] underline cursor-pointer"
                        >
                          Jugar Cap. 23
                        </button>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {r24 ? (
                        <button
                          type="button"
                          onClick={() => onLaunchGame(24, g.id)}
                          className="font-mono tabular-nums text-xs text-[#F5D78E] hover:underline cursor-pointer"
                        >
                          {'★'.repeat(r24.stars)}
                          {'☆'.repeat(3 - r24.stars)} · {r24.bestScore}/{r24.maxScore}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onLaunchGame(24, g.id)}
                          className="text-xs text-[#DFC8B0] hover:text-[#FFF9F0] underline cursor-pointer"
                        >
                          Jugar Cap. 24
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
