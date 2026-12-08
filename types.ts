export type EpisodeId = 23 | 24;

export type NavSection =
  | 'inicio'
  | 'cap23'
  | 'cap24'
  | 'subtitulos'
  | 'vocabulario'
  | 'gramatica'
  | 'argentino'
  | 'juegos'
  | 'conversacion'
  | 'resultados';

export type GrammarCategory =
  | 'Presente de Indicativo'
  | 'Pretérito Indefinido'
  | 'Pretérito Imperfecto'
  | 'Pretérito Perfecto'
  | 'Pluscuamperfecto'
  | 'Futuro simple'
  | 'Condicional'
  | 'Subjuntivo'
  | 'Imperativo'
  | 'Perífrasis verbales'
  | 'Pronombres'
  | 'Voseo argentino';

export interface SubtitleCue {
  id: string;
  start: number; // seconds
  end: number; // seconds
  speaker: string;
  scene?: string;
  es: string;
  arm: string;
  grammarTags: GrammarCategory[];
  hasInaudible?: boolean;
  asrFixed?: boolean;
}

export interface WordAnalysis {
  word: string;
  lemma: string;
  armenian: string;
  meaningEs: string;
  meaningArm: string;
  grammarEs: string;
  grammarArm: string;
  rioplatenseNote?: string;
}

export interface CharacterProfile {
  id: string;
  name: string;
  nickname?: string;
  actor: string;
  roleEs: string;
  roleArm: string;
  bioEs: string;
  bioArm: string;
  catchphraseEs: string;
  catchphraseArm: string;
  image?: string;
  initials: string;
  accentHex: string;
}

export interface EpisodeData {
  id: EpisodeId;
  titleEs: string;
  titleArm: string;
  subtitleEs: string;
  subtitleArm: string;
  youtubeId: string;
  startSeconds: number;
  durationLabel: string;
  level: string;
  synopsisEs: string;
  synopsisArm: string;
  bannerImage: string;
  keyScenes: Array<{
    id: string;
    time: number;
    titleEs: string;
    titleArm: string;
    summaryEs: string;
    summaryArm: string;
  }>;
  defaultSubtitles: SubtitleCue[];
}

export interface VocabItem {
  id: string;
  episode: EpisodeId;
  word: string;
  arm: string;
  category: string;
  categoryArm: string;
  level: 'A2' | 'B1' | 'B2';
  exampleEs: string;
  exampleArm: string;
  noteEs?: string;
  noteArm?: string;
}

export interface GrammarRule {
  id: GrammarCategory;
  titleEs: string;
  titleArm: string;
  level: 'A2' | 'B1' | 'B2';
  explanationEs: string;
  explanationArm: string;
  formulaEs: string;
  formulaArm: string;
  examples: Array<{
    episode: EpisodeId;
    time: number;
    speaker: string;
    es: string;
    highlight: string;
    arm: string;
  }>;
}

export interface ArgentineEntry {
  id: string;
  rioplatense: string;
  spain: string;
  type: 'voseo' | 'lexico' | 'modismo';
  meaningEs: string;
  meaningArm: string;
  usageEs: string;
  usageArm: string;
  differenceEs: string;
  differenceArm: string;
  exampleEs: string;
  exampleArm: string;
  speaker: string;
  episode: EpisodeId;
}

export interface ConversationScene {
  id: string;
  episode: EpisodeId;
  time: number;
  sceneTitleEs: string;
  sceneTitleArm: string;
  contextEs: string;
  contextArm: string;
  questions: Array<{
    id: string;
    es: string;
    arm: string;
    starterEs: string;
    starterArm: string;
  }>;
}

export type GameId =
  | 'quien-dijo'
  | 'completa-frase'
  | 'verdadero-falso'
  | 'escucha-responde'
  | 'ordena-palabras'
  | 'memory'
  | 'pasapalabra'
  | 'que-paso-despues'
  | 'detective'
  | 'millonario'
  | 'traduccion-rapida'
  | 'maquina-tiempo'
  | 'dialogo-perdido'
  | 'juego-roles'
  | 'escape-room';

export interface GameResult {
  gameId: GameId;
  episode: EpisodeId;
  bestScore: number;
  maxScore: number;
  stars: number; // 0..3
  completedAt: string;
  attempts: number;
}

export interface StudentProgress {
  points: number;
  streakDays: number;
  lastActiveDate: string;
  gameResults: Record<string, GameResult>; // key: `${episode}:${gameId}`
  masteredVocabIds: string[];
  viewedSubtitleIds: string[];
  conversationAnsweredIds: string[];
  unlockedAchievements: string[];
}
