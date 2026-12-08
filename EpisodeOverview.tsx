import React from 'react';
import { Play, Gamepad2, MessageSquare, BookOpen } from 'lucide-react';
import { EPISODES } from './episodes';
import { GAME_CATALOG } from './gamesCoreData';
import type { EpisodeId, GameId, StudentProgress } from './types';
import { formatTimecode } from './subtitleParser';
import { Translatable } from './Translatable';

interface EpisodeOverviewProps {
  episodeId: EpisodeId;
  progress: StudentProgress;
  onWatchEpisode: (ep: EpisodeId, time?: number) => void;
  onLaunchGame: (ep: EpisodeId, gameId: GameId) => void;
  onOpenConversation: (ep: EpisodeId) => void;
}

export const EpisodeOverview: React.FC<EpisodeOverviewProps> = ({
  episodeId,
  progress,
  onWatchEpisode,
  onLaunchGame,
  onOpenConversation,
}) => {
  const episode = EPISODES[episodeId];

  const completedGamesCount = GAME_CATALOG.filter(
    (g) => Boolean(progress.gameResults[`${episodeId}:${g.id}`])
  ).length;

  return (
    <div className="space-y-10">
      {/* Cinematic Episode Hero */}
      <section className="relative rounded-xl overflow-hidden border border-[#D9B46B]/30 bg-[#4B1424]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[360px]">
            <img
              src={episode.bannerImage}
              alt={episode.titleEs}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3A0E1B] via-[#3A0E1B]/35 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#4B1424]" />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-5">
            <p className="text-xs text-[#D9B46B]">
              Muñeca Brava · Capítulo {episode.id} · {episode.durationLabel} · Nivel {episode.level}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#FFF9F0] leading-tight [text-wrap:balance]">
              <Translatable es={episode.titleEs} arm={episode.titleArm} showHintIcon />
            </h1>
            <p className="text-[15px] leading-relaxed text-[#EAD8C5]">
              <Translatable es={episode.synopsisEs} arm={episode.synopsisArm} />
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onWatchEpisode(episodeId, episode.startSeconds)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Ver con subtítulos interactivos</span>
              </button>
              <button
                onClick={() => onOpenConversation(episodeId)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#5E1A2E] hover:bg-[#73223A] border border-[#D9B46B]/25 text-[#F0E1CF] text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#D9B46B]" />
                <span>Debate oral</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Scene Timeline */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold text-[#FFF9F0]">
            <Translatable
              es={`Escenas principales del Capítulo ${episodeId}`}
              arm={`Գլուխ ${episodeId}-ի գլխավոր տեսարանները`}
            />
          </h2>
          <span className="text-xs text-[#DFC8B0]">
            Haz clic en una escena para abrir el video exactamente en ese minuto
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {episode.keyScenes.map((scene) => (
            <div
              key={scene.id}
              className="bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg p-5 flex flex-col justify-between gap-4 hover:border-[#D9B46B]/45 transition-colors"
            >
              <div className="space-y-2">
                <p className="text-xs font-mono tabular-nums text-[#D9B46B]">
                  {formatTimecode(scene.time)}
                </p>
                <h3 className="text-base font-semibold text-[#FFF9F0]">
                  <Translatable es={scene.titleEs} arm={scene.titleArm} />
                </h3>
                <p className="text-sm text-[#EAD8C5] leading-relaxed">
                  <Translatable es={scene.summaryEs} arm={scene.summaryArm} />
                </p>
              </div>

              <button
                onClick={() => onWatchEpisode(episodeId, scene.time)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5D78E] hover:text-[#FFF9F0] transition-colors cursor-pointer self-start"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Estudiar esta escena</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* All 15 Games Launcher for this Episode */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D9B46B]/15 pb-3">
          <div>
            <h2 className="text-2xl font-semibold text-[#FFF9F0] flex items-center gap-2.5">
              <Gamepad2 className="w-5 h-5 text-[#D9B46B]" />
              <Translatable
                es={`Los 15 juegos del Capítulo ${episodeId}`}
                arm={`Գլուխ ${episodeId}-ի 15 ինտերակտիվ խաղերը`}
              />
            </h2>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#D9B46B]">
            {completedGamesCount} / 15 completados
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GAME_CATALOG.map((game) => {
            const res = progress.gameResults[`${episodeId}:${game.id}`];
            return (
              <div
                key={game.id}
                className="bg-[#4B1424] border border-[#D9B46B]/20 rounded-lg p-5 flex flex-col justify-between gap-4 hover:border-[#D9B46B]/45 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#DFC8B0]">
                    <span>
                      {String(game.number).padStart(2, '0')} · {game.categoryEs}
                    </span>
                    <span className="font-mono tabular-nums text-[#F5D78E]">
                      {res ? `${'★'.repeat(res.stars)}${'☆'.repeat(3 - res.stars)}` : 'Pendiente'}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#FFF9F0]">
                    <Translatable es={game.titleEs} arm={game.titleArm} />
                  </h3>
                  <p className="text-sm text-[#EAD8C5] leading-relaxed">
                    <Translatable es={game.descEs} arm={game.descArm} />
                  </p>
                </div>

                <button
                  onClick={() => onLaunchGame(episodeId, game.id)}
                  className="px-4 py-2 text-xs font-medium bg-[#5E1A2E] hover:bg-[#8C1D38] text-[#FFF9F0] rounded-lg transition-colors self-start cursor-pointer"
                >
                  {res ? 'Volver a jugar' : 'Jugar ahora'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
