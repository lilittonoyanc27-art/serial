import React, { useState } from 'react';
import {
  Home,
  Film,
  Subtitles,
  BookA,
  GraduationCap,
  Globe2,
  Gamepad2,
  Mic,
  Trophy,
  Menu,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { EpisodeId, GameId, NavSection, StudentProgress, SubtitleCue } from './types';
import {
  loadProgress,
  recordGameOutcome,
  resetAllProgress,
  saveProgress,
} from './progressStore';
import { HomeDashboard } from './HomeDashboard';
import { EpisodeOverview } from './EpisodeOverview';
import { InteractiveSubtitlesStudio } from './InteractiveSubtitlesStudio';
import { VocabularySection } from './VocabularySection';
import { GrammarSection } from './GrammarSection';
import { ArgentineSpanishSection } from './ArgentineSpanishSection';
import { GamesHub } from './GamesHub';
import { ConversationSection } from './ConversationSection';
import { ResultsDashboard } from './ResultsDashboard';

interface MenuItem {
  id: NavSection;
  label: string;
  arm: string;
  icon: React.FC<{ className?: string }>;
}

const MAIN_MENU: MenuItem[] = [
  { id: 'inicio', label: 'Inicio', arm: 'Գլխավոր', icon: Home },
  { id: 'cap23', label: 'Capítulo 23', arm: 'Գլուխ 23', icon: Film },
  { id: 'cap24', label: 'Capítulo 24', arm: 'Գլուխ 24', icon: Film },
  { id: 'subtitulos', label: 'Subtítulos interactivos', arm: 'Ինտերակտիվ ենթագրեր', icon: Subtitles },
  { id: 'vocabulario', label: 'Vocabulario', arm: 'Բառապաշար', icon: BookA },
  { id: 'gramatica', label: 'Gramática', arm: 'Քերականություն', icon: GraduationCap },
  { id: 'argentino', label: 'Español argentino', arm: 'Արգենտինական իսպաներեն', icon: Globe2 },
  { id: 'juegos', label: 'Juegos', arm: 'Խաղեր (15×2)', icon: Gamepad2 },
  { id: 'conversacion', label: 'Conversación', arm: 'Խոսակցություն', icon: Mic },
  { id: 'resultados', label: 'Mis resultados', arm: 'Իմ արդյունքները', icon: Trophy },
];

export default function App() {
  const [section, setSection] = useState<NavSection>('inicio');
  const [activeEpisode, setActiveEpisode] = useState<EpisodeId>(23);
  const [seekTime, setSeekTime] = useState<number | null>(null);
  const [selectedGameId, setSelectedGameId] = useState<GameId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [customSubtitles, setCustomSubtitles] = useState<
    Record<EpisodeId, { fileName: string; cues: SubtitleCue[] } | null>
  >({
    23: null,
    24: null,
  });

  const navigateTo = (next: NavSection) => {
    setSection(next);
    if (next === 'cap23') setActiveEpisode(23);
    if (next === 'cap24') setActiveEpisode(24);
    if (next !== 'juegos') setSelectedGameId(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWatchEpisode = (ep: EpisodeId, time?: number) => {
    setActiveEpisode(ep);
    setSeekTime(typeof time === 'number' ? time : null);
    setSection('subtitulos');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchGame = (ep: EpisodeId, gameId: GameId) => {
    setActiveEpisode(ep);
    setSelectedGameId(gameId);
    setSection('juegos');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConversation = (ep: EpisodeId) => {
    setActiveEpisode(ep);
    setSection('conversacion');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordGame = (ep: EpisodeId, gameId: GameId, score: number, maxScore: number) => {
    setProgress((prev) => recordGameOutcome(prev, ep, gameId, score, maxScore));
  };

  const handleToggleVocabMastered = (vocabId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredVocabIds.includes(vocabId);
      const nextList = exists
        ? prev.masteredVocabIds.filter((id) => id !== vocabId)
        : [...prev.masteredVocabIds, vocabId];
      return saveProgress({
        ...prev,
        points: exists ? prev.points : prev.points + 15,
        masteredVocabIds: nextList,
      });
    });
  };

  const handleSubtitleStudied = (cueId: string) => {
    setProgress((prev) => {
      if (prev.viewedSubtitleIds.includes(cueId)) return prev;
      return saveProgress({
        ...prev,
        points: prev.points + 5,
        viewedSubtitleIds: [...prev.viewedSubtitleIds, cueId],
      });
    });
  };

  const handleConversationAnswered = (questionId: string) => {
    setProgress((prev) => {
      if (prev.conversationAnsweredIds.includes(questionId)) return prev;
      return saveProgress({
        ...prev,
        points: prev.points + 35,
        conversationAnsweredIds: [...prev.conversationAnsweredIds, questionId],
      });
    });
  };

  const handleCustomSubtitlesChange = (
    ep: EpisodeId,
    data: { fileName: string; cues: SubtitleCue[] } | null
  ) => {
    setCustomSubtitles((prev) => ({ ...prev, [ep]: data }));
  };

  const activeNavLabel = MAIN_MENU.find((m) => m.id === section)?.label ?? 'Inicio';

  return (
    <div className="min-h-screen bg-[#3A0E1B] text-[#FFF9F0] flex flex-col lg:flex-row">
      {/* Desktop Mansion Left Sidebar (All 10 required sections) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-68 lg:shrink-0 bg-[#2E0A15] border-r border-[#D9B46B]/25 sticky top-0 h-screen">
        <div className="px-6 py-5 border-b border-[#D9B46B]/20">
          <button
            type="button"
            onClick={() => navigateTo('inicio')}
            className="text-left font-editorial text-2xl font-semibold tracking-tight text-[#FFF9F0] whitespace-nowrap cursor-pointer"
          >
            Muñeca Brava
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5" aria-label="Menú principal">
          {MAIN_MENU.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-base transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#8C1D38] text-[#FFF9F0] font-semibold'
                    : 'text-[#EAD8C5] hover:bg-[#4B1424] hover:text-[#FFF9F0]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-[#F5D78E]' : 'text-[#D9B46B]/85'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#D9B46B]/20 text-sm text-[#DFC8B0] flex items-center justify-between font-mono tabular-nums">
          <span>A2–B2</span>
          <span className="text-[#F5D78E] font-medium">{progress.points} pts</span>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean 3-Zone Top Bar */}
        <header className="sticky top-0 z-30 bg-[#2E0A15]/95 backdrop-blur border-b border-[#D9B46B]/25 px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 text-[#FFF9F0] hover:text-[#F5D78E] rounded-lg hover:bg-[#4B1424] cursor-pointer"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('inicio')}
              className="lg:hidden font-editorial text-xl font-semibold text-[#FFF9F0] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Muñeca Brava
            </button>
            <span className="hidden lg:inline text-base text-[#EAD8C5] whitespace-nowrap shrink-0">
              {activeNavLabel}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-base text-[#EAD8C5]">
            <button
              type="button"
              onClick={() => navigateTo('cap23')}
              className={`hover:text-[#FFF9F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                section === 'cap23' ? 'text-[#F5D78E] underline underline-offset-4' : ''
              }`}
            >
              Capítulo 23
            </button>
            <button
              type="button"
              onClick={() => navigateTo('cap24')}
              className={`hover:text-[#FFF9F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                section === 'cap24' ? 'text-[#F5D78E] underline underline-offset-4' : ''
              }`}
            >
              Capítulo 24
            </button>
            <button
              type="button"
              onClick={() => navigateTo('juegos')}
              className={`hover:text-[#FFF9F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                section === 'juegos' ? 'text-[#F5D78E] underline underline-offset-4' : ''
              }`}
            >
              Juegos
            </button>
            <button
              type="button"
              onClick={() => navigateTo('resultados')}
              className={`hover:text-[#FFF9F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                section === 'resultados' ? 'text-[#F5D78E] underline underline-offset-4' : ''
              }`}
            >
              Mis resultados
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleWatchEpisode(activeEpisode)}
              className="px-4 py-2 text-sm font-medium bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver subtítulos
            </button>
          </div>
        </header>

        {/* Mobile Slide-Over Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-[#2E0A15]/98 pt-16 overflow-y-auto">
            <nav className="p-5 space-y-2" aria-label="Menú móvil">
              {MAIN_MENU.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-base cursor-pointer ${
                      active
                        ? 'bg-[#8C1D38] text-[#FFF9F0] font-semibold'
                        : 'text-[#FFF9F0] hover:bg-[#4B1424]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#F5D78E]" />
                      <span>{item.label}</span>
                    </span>
                    <span className="font-armenian text-sm text-[#F5D78E]">{item.arm}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* Main Active Content Canvas */}
        <main className="flex-1 w-full max-w-[1260px] mx-auto px-4 sm:px-8 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${section}-${section === 'cap23' || section === 'cap24' ? section : activeEpisode}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {section === 'inicio' && (
                <HomeDashboard
                  progress={progress}
                  onNavigate={navigateTo}
                  onWatchEpisode={handleWatchEpisode}
                />
              )}

              {section === 'cap23' && (
                <EpisodeOverview
                  episodeId={23}
                  progress={progress}
                  onWatchEpisode={handleWatchEpisode}
                  onLaunchGame={handleLaunchGame}
                  onOpenConversation={handleOpenConversation}
                />
              )}

              {section === 'cap24' && (
                <EpisodeOverview
                  episodeId={24}
                  progress={progress}
                  onWatchEpisode={handleWatchEpisode}
                  onLaunchGame={handleLaunchGame}
                  onOpenConversation={handleOpenConversation}
                />
              )}

              {section === 'subtitulos' && (
                <InteractiveSubtitlesStudio
                  episodeId={activeEpisode}
                  onEpisodeChange={(ep) => {
                    setActiveEpisode(ep);
                    setSeekTime(null);
                  }}
                  initialSeekTime={seekTime}
                  onSubtitleStudied={handleSubtitleStudied}
                  customSubtitles={customSubtitles}
                  onCustomSubtitlesChange={handleCustomSubtitlesChange}
                />
              )}

              {section === 'vocabulario' && (
                <VocabularySection
                  masteredIds={progress.masteredVocabIds}
                  onToggleMastered={handleToggleVocabMastered}
                />
              )}

              {section === 'gramatica' && (
                <GrammarSection
                  onJumpToVideo={(ep, time) => handleWatchEpisode(ep, time)}
                  customSubtitles={customSubtitles}
                />
              )}

              {section === 'argentino' && <ArgentineSpanishSection />}

              {section === 'juegos' && (
                <GamesHub
                  episodeId={activeEpisode}
                  onEpisodeChange={setActiveEpisode}
                  initialGameId={selectedGameId}
                  progress={progress}
                  onRecordGame={handleRecordGame}
                  onJumpToVideo={(ep, time) => handleWatchEpisode(ep, time)}
                />
              )}

              {section === 'conversacion' && (
                <ConversationSection
                  episodeId={activeEpisode}
                  onEpisodeChange={setActiveEpisode}
                  answeredIds={progress.conversationAnsweredIds}
                  onMarkAnswered={handleConversationAnswered}
                  onJumpToVideo={(ep, time) => handleWatchEpisode(ep, time)}
                />
              )}

              {section === 'resultados' && (
                <ResultsDashboard
                  progress={progress}
                  onLaunchGame={handleLaunchGame}
                  onResetProgress={() => setProgress(resetAllProgress())}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#D9B46B]/20 px-6 sm:px-8 py-5 text-sm text-[#DFC8B0] flex flex-wrap items-center justify-between gap-2">
          <span>Muñeca Brava — Academia de Español · Capítulos 23 y 24</span>
          <span>Español A2–B2 · Traducción interactiva al armenio oriental</span>
        </footer>
      </div>
    </div>
  );
}
