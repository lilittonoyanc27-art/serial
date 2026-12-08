import type { EpisodeId, GameId, StudentProgress } from './types';

const STORAGE_KEY = 'muneca_brava_academia_progress_v1';

export interface AchievementDef {
  id: string;
  titleEs: string;
  titleArm: string;
  descEs: string;
  descArm: string;
  condition: (p: StudentProgress) => boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'primera_escena',
    titleEs: 'Primera escena en la Mansión',
    titleArm: 'Առաջին տեսարանը առանձնատանը',
    descEs: 'Explora al menos 5 frases en los subtítulos interactivos.',
    descArm: 'Ուսումնասիրիր առնվազն 5 արտահայտություն ինտերակտիվ ենթագրերում։',
    condition: (p) => p.viewedSubtitleIds.length >= 5,
  },
  {
    id: 'primer_juego',
    titleEs: 'Espíritu de la Cholito',
    titleArm: 'Չոլիտոյի ոգին',
    descEs: 'Completa tu primer juego interactivo.',
    descArm: 'Ավարտիր քո առաջին ինտերակտիվ խաղը։',
    condition: (p) => Object.keys(p.gameResults).length >= 1,
  },
  {
    id: 'cinco_juegos',
    titleEs: 'Habitante de los Di Carlo',
    titleArm: 'Դի Կարլոների տան անդամ',
    descEs: 'Completa 5 juegos diferentes con al menos 2 estrellas.',
    descArm: 'Ավարտիր 5 տարբեր խաղ առնվազն 2 աստղով։',
    condition: (p) => Object.values(p.gameResults).filter((r) => r.stars >= 2).length >= 5,
  },
  {
    id: 'vocab_10',
    titleEs: 'Diccionario Porteño',
    titleArm: 'Բուենոս Այրեսի բառարան',
    descEs: 'Domina 10 palabras o expresiones del vocabulario.',
    descArm: 'Յուրացրու բառապաշարի 10 բառ կամ արտահայտություն։',
    condition: (p) => p.masteredVocabIds.length >= 10,
  },
  {
    id: 'voz_brava',
    titleEs: 'Voz de Muñeca Brava',
    titleArm: 'Քաջ տիկնիկի ձայնը',
    descEs: 'Responde al menos 3 preguntas de conversación oral o escrita.',
    descArm: 'Պատասխանիր առնվազն 3 խոսակցական հարցի։',
    condition: (p) => p.conversationAnsweredIds.length >= 3,
  },
  {
    id: 'maestro_mansion',
    titleEs: 'Maestro de la Mansión',
    titleArm: 'Առանձնատան վարպետ',
    descEs: 'Acumula 1.000 puntos totales en la plataforma.',
    descArm: 'Հավաքիր ընդհանուր 1000 միավոր հարթակում։',
    condition: (p) => p.points >= 1000,
  },
];

export function getInitialProgress(): StudentProgress {
  const today = new Date().toISOString().slice(0, 10);
  return {
    points: 0,
    streakDays: 1,
    lastActiveDate: today,
    gameResults: {},
    masteredVocabIds: [],
    viewedSubtitleIds: [],
    conversationAnsweredIds: [],
    unlockedAchievements: [],
  };
}

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialProgress();
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    const base = getInitialProgress();
    const merged: StudentProgress = {
      ...base,
      ...parsed,
      gameResults: parsed.gameResults ?? {},
      masteredVocabIds: parsed.masteredVocabIds ?? [],
      viewedSubtitleIds: parsed.viewedSubtitleIds ?? [],
      conversationAnsweredIds: parsed.conversationAnsweredIds ?? [],
      unlockedAchievements: parsed.unlockedAchievements ?? [],
    };
    const today = new Date().toISOString().slice(0, 10);
    if (merged.lastActiveDate !== today) {
      const prev = new Date(merged.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      merged.streakDays = diffDays === 1 ? merged.streakDays + 1 : 1;
      merged.lastActiveDate = today;
    }
    return evaluateAchievements(merged);
  } catch {
    return getInitialProgress();
  }
}

export function evaluateAchievements(progress: StudentProgress): StudentProgress {
  const unlocked = new Set(progress.unlockedAchievements);
  for (const ach of ACHIEVEMENTS) {
    if (ach.condition(progress)) {
      unlocked.add(ach.id);
    }
  }
  return {
    ...progress,
    unlockedAchievements: Array.from(unlocked),
  };
}

export function saveProgress(progress: StudentProgress): StudentProgress {
  const next = evaluateAchievements(progress);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function recordGameOutcome(
  current: StudentProgress,
  episode: EpisodeId,
  gameId: GameId,
  score: number,
  maxScore: number
): StudentProgress {
  const key = `${episode}:${gameId}`;
  const ratio = maxScore > 0 ? score / maxScore : 0;
  const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : ratio > 0 ? 1 : 0;
  const prev = current.gameResults[key];
  const earnedPoints = Math.max(25, Math.round(ratio * 150));

  const next: StudentProgress = {
    ...current,
    points: current.points + earnedPoints,
    gameResults: {
      ...current.gameResults,
      [key]: {
        gameId,
        episode,
        bestScore: prev ? Math.max(prev.bestScore, score) : score,
        maxScore,
        stars: prev ? Math.max(prev.stars, stars) : stars,
        completedAt: new Date().toISOString(),
        attempts: (prev?.attempts ?? 0) + 1,
      },
    },
  };
  return saveProgress(next);
}

export function resetAllProgress(): StudentProgress {
  const fresh = getInitialProgress();
  return saveProgress(fresh);
}
