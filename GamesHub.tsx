import React, { useEffect, useState } from 'react';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import {
  COMPLETA_FRASE_DATA,
  DETECTIVE_DATA,
  ESCUCHA_RESPONDE_DATA,
  GAME_CATALOG,
  MEMORY_DATA,
  ORDENA_PALABRAS_DATA,
  PASAPALABRA_DATA,
  QUE_PASO_DESPUES_DATA,
  QUIEN_DIJO_DATA,
  VERDADERO_FALSO_DATA,
} from './gamesCoreData';
import {
  DIALOGO_PERDIDO_DATA,
  ESCAPE_ROOM_DATA,
  MAQUINA_TIEMPO_DATA,
  MILLONARIO_DATA,
  ROLEPLAY_SCENARIOS,
  TRADUCCION_RAPIDA_DATA,
} from './gamesAdvancedData';
import type { EpisodeId, GameId, StudentProgress } from './types';
import { Translatable } from './Translatable';
import {
  DetectiveGame,
  DialogoPerdidoGame,
  MemoryGame,
  OrdenaPalabrasGame,
  StandardQuizGame,
} from './QuizAndDialogueGames';
import {
  EscapeRoomGame,
  JuegoRolesGame,
  MillonarioGame,
  PasapalabraGame,
  TraduccionRapidaGame,
} from './SpecialGames';

interface GamesHubProps {
  episodeId: EpisodeId;
  onEpisodeChange: (ep: EpisodeId) => void;
  initialGameId: GameId | null;
  progress: StudentProgress;
  onRecordGame: (ep: EpisodeId, gameId: GameId, score: number, maxScore: number) => void;
  onJumpToVideo: (ep: EpisodeId, time: number) => void;
}

export const GamesHub: React.FC<GamesHubProps> = ({
  episodeId,
  onEpisodeChange,
  initialGameId,
  progress,
  onRecordGame,
  onJumpToVideo,
}) => {
  const [activeGameId, setActiveGameId] = useState<GameId | null>(initialGameId);

  useEffect(() => {
    setActiveGameId(initialGameId);
  }, [initialGameId]);

  const activeGameMeta = activeGameId
    ? GAME_CATALOG.find((g) => g.id === activeGameId) ?? null
    : null;

  const handleFinish = (score: number, maxScore: number) => {
    if (!activeGameId) return;
    onRecordGame(episodeId, activeGameId, score, maxScore);
  };

  const completedInEp = GAME_CATALOG.filter(
    (g) => Boolean(progress.gameResults[`${episodeId}:${g.id}`])
  ).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D9B46B]/20 pb-5">
        <div>
          <p className="text-xs text-[#D9B46B] mb-1">
            Juegos interactivos · 15 desafíos por capítulo · {completedInEp}/15 completados en Cap. {episodeId}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#FFF9F0]">
            <Translatable
              es={
                activeGameMeta
                  ? `${String(activeGameMeta.number).padStart(2, '0')}. ${activeGameMeta.titleEs}`
                  : `Juegos de Muñeca Brava — Capítulo ${episodeId}`
              }
              arm={
                activeGameMeta
                  ? activeGameMeta.titleArm
                  : `«Քաջ տիկնիկ» խաղեր — Գլուխ ${episodeId}`
              }
              showHintIcon
            />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeGameId && (
            <button
              type="button"
              onClick={() => setActiveGameId(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F0E1CF] bg-[#4B1424] hover:bg-[#5E1A2E] border border-[#D9B46B]/25 rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Todos los juegos</span>
            </button>
          )}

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
      </div>

      {/* Either Game Stage or 15-Game Catalog Grid */}
      {activeGameId && activeGameMeta ? (
        <div
          key={`${episodeId}-${activeGameId}`}
          className="bg-[#4B1424] border border-[#D9B46B]/25 rounded-xl p-6 sm:p-8 space-y-6"
        >
          <p className="text-sm text-[#EAD8C5]">
            <Translatable es={activeGameMeta.descEs} arm={activeGameMeta.descArm} />
          </p>

          {activeGameId === 'quien-dijo' && (
            <StandardQuizGame
              questions={QUIEN_DIJO_DATA[episodeId]}
              onFinish={handleFinish}
            />
          )}
          {activeGameId === 'completa-frase' && (
            <StandardQuizGame
              questions={COMPLETA_FRASE_DATA[episodeId]}
              onFinish={handleFinish}
            />
          )}
          {activeGameId === 'verdadero-falso' && (
            <StandardQuizGame
              questions={VERDADERO_FALSO_DATA[episodeId]}
              onFinish={handleFinish}
            />
          )}
          {activeGameId === 'escucha-responde' && (
            <StandardQuizGame
              questions={ESCUCHA_RESPONDE_DATA[episodeId]}
              isAudioMode
              onPlayVideoClip={(time) => onJumpToVideo(episodeId, time)}
              onFinish={handleFinish}
            />
          )}
          {activeGameId === 'ordena-palabras' && (
            <OrdenaPalabrasGame
              items={ORDENA_PALABRAS_DATA[episodeId]}
              onFinish={handleFinish}
            />
          )}
          {activeGameId === 'memory' && (
            <MemoryGame pairs={MEMORY_DATA[episodeId]} onFinish={handleFinish} />
          )}
          {activeGameId === 'pasapalabra' && (
            <PasapalabraGame items={PASAPALABRA_DATA[episodeId]} onFinish={handleFinish} />
          )}
          {activeGameId === 'que-paso-despues' && (
            <StandardQuizGame
              questions={QUE_PASO_DESPUES_DATA[episodeId]}
              onFinish={handleFinish}
            />
          )}
          {activeGameId === 'detective' && (
            <DetectiveGame cases={DETECTIVE_DATA[episodeId]} onFinish={handleFinish} />
          )}
          {activeGameId === 'millonario' && (
            <MillonarioGame questions={MILLONARIO_DATA[episodeId]} onFinish={handleFinish} />
          )}
          {activeGameId === 'traduccion-rapida' && (
            <TraduccionRapidaGame
              items={TRADUCCION_RAPIDA_DATA[episodeId]}
              onFinish={handleFinish}
            />
          )}
          {activeGameId === 'maquina-tiempo' && (
            <StandardQuizGame
              questions={MAQUINA_TIEMPO_DATA[episodeId]}
              onFinish={handleFinish}
            />
          )}
          {activeGameId === 'dialogo-perdido' && (
            <DialogoPerdidoGame
              items={DIALOGO_PERDIDO_DATA[episodeId]}
              onFinish={handleFinish}
            />
          )}
          {activeGameId === 'juego-roles' && (
            <JuegoRolesGame
              episode={episodeId}
              scenarios={ROLEPLAY_SCENARIOS[episodeId]}
              onFinish={handleFinish}
            />
          )}
          {activeGameId === 'escape-room' && (
            <EscapeRoomGame rooms={ESCAPE_ROOM_DATA[episodeId]} onFinish={handleFinish} />
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GAME_CATALOG.map((game) => {
            const res = progress.gameResults[`${episodeId}:${game.id}`];
            return (
              <div
                key={game.id}
                className="bg-[#4B1424] border border-[#D9B46B]/20 hover:border-[#D9B46B]/50 rounded-lg p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#DFC8B0]">
                    <span className="font-mono tabular-nums text-[#D9B46B]">
                      {String(game.number).padStart(2, '0')} · {game.categoryEs}
                    </span>
                    <span className="font-mono tabular-nums text-[#F5D78E]">
                      {res ? `${'★'.repeat(res.stars)}${'☆'.repeat(3 - res.stars)}` : 'Nuevo'}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#FFF9F0]">
                    <Translatable es={game.titleEs} arm={game.titleArm} />
                  </h3>
                  <p className="text-sm text-[#EAD8C5] leading-relaxed">
                    <Translatable es={game.descEs} arm={game.descArm} />
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#D9B46B]/12">
                  <button
                    type="button"
                    onClick={() => setActiveGameId(game.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] rounded-lg transition-colors cursor-pointer"
                  >
                    <Gamepad2 className="w-3.5 h-3.5" />
                    <span>{res ? 'Volver a jugar' : 'Jugar'}</span>
                  </button>
                  {res && (
                    <span className="text-xs font-mono tabular-nums text-[#DFC8B0]">
                      Mejor: {res.bestScore}/{res.maxScore}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
