import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Minimize2,
  Upload,
  Sparkles,
  Search,
  BookOpen,
  X,
  Volume2,
  ArrowDownCircle,
  Trash2,
  Loader2,
  AlertCircle,
  Link2,
  Unlink2,
  SlidersHorizontal,
  Languages,
  SkipBack,
  Clock,
} from 'lucide-react';
import { EPISODES, LOCAL_WORD_DICTIONARY } from './episodes';
import type { EpisodeId, GrammarCategory, SubtitleCue, WordAnalysis } from './types';
import {
  clearImportedSubtitles,
  formatTimecode,
  loadImportedSubtitles,
  parseTimedSubtitleFile,
  saveImportedSubtitles,
} from './subtitleParser';
import { Translatable } from './Translatable';
import { YouTubePlayer, type YouTubePlayerHandle } from './YouTubePlayer';

interface InteractiveSubtitlesStudioProps {
  episodeId: EpisodeId;
  onEpisodeChange: (ep: EpisodeId) => void;
  initialSeekTime?: number | null;
  onSubtitleStudied: (cueId: string) => void;
  customSubtitles: Record<EpisodeId, { fileName: string; cues: SubtitleCue[] } | null>;
  onCustomSubtitlesChange: (
    ep: EpisodeId,
    data: { fileName: string; cues: SubtitleCue[] } | null
  ) => void;
}

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25] as const;

const GRAMMAR_FILTERS: Array<'Todas' | GrammarCategory> = [
  'Todas',
  'Voseo argentino',
  'Presente de Indicativo',
  'Pretérito Indefinido',
  'Pretérito Imperfecto',
  'Pretérito Perfecto',
  'Pluscuamperfecto',
  'Futuro simple',
  'Condicional',
  'Subjuntivo',
  'Imperativo',
  'Perífrasis verbales',
  'Pronombres',
];

const BUNDLED_TRANSCRIPT_URLS: Record<EpisodeId, string> = {
  23: '/subtitles/cap23.json',
  24: '/subtitles/cap24.json',
};

interface SubtitleRowProps {
  cue: SubtitleCue;
  index: number;
  isActive: boolean;
  isRevealed: boolean;
  isTranslating: boolean;
  subtitleMode: 'independent' | 'synced';
  calibratedStart: number;
  onRegisterRef: (id: string, el: HTMLDivElement | null) => void;
  onLineClick: (cue: SubtitleCue) => void;
  onWordClick: (e: React.MouseEvent, token: string, cue: SubtitleCue) => void;
  onSeekToCue: (seconds: number) => void;
  onPlayCueSegment: (cue: SubtitleCue) => void;
  onCalibrateHere: (cueStart: number) => void;
}

const SubtitleRow = memo<SubtitleRowProps>(
  ({
    cue,
    index,
    isActive,
    isRevealed,
    isTranslating,
    subtitleMode,
    calibratedStart,
    onRegisterRef,
    onLineClick,
    onWordClick,
    onSeekToCue,
    onPlayCueSegment,
    onCalibrateHere,
  }) => {
    const tokens = useMemo(() => cue.es.split(/(\s+)/), [cue.es]);

    return (
      <div
        ref={(el) => onRegisterRef(cue.id, el)}
        onClick={() => onLineClick(cue)}
        className={`grid grid-cols-1 md:grid-cols-[155px_1fr_185px] gap-4 items-start px-5 sm:px-6 py-4 transition-colors cursor-pointer ${
          isActive
            ? 'bg-[#8C1D38]/55 ring-1 ring-inset ring-[#F5D78E]/50'
            : 'hover:bg-[#561729]'
        }`}
      >
        {/* Column 1: Exact Timecode on Video Scale + Line Number */}
        <div className="flex md:flex-col items-center md:items-start justify-between gap-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSeekToCue(calibratedStart);
              }}
              className={`font-mono text-base tabular-nums transition-colors cursor-pointer hover:underline ${
                isActive ? 'text-[#FFF9F0] font-bold' : 'text-[#F5D78E] font-medium'
              }`}
              title="Ir a este momento exacto del video"
            >
              {formatTimecode(calibratedStart)}
            </button>
            {isActive && (
              <span className="text-xs font-semibold text-[#F5D78E]">▶ Ahora</span>
            )}
          </div>
          <span className="text-xs font-mono tabular-nums text-[#DFC8B0]">
            #{index + 1} · {formatTimecode(calibratedStart)}–{formatTimecode(Math.max(calibratedStart + 1, calibratedStart + (cue.end - cue.start)))}
          </span>
          {cue.hasInaudible && (
            <span className="text-xs text-amber-200">[fragmento inaudible]</span>
          )}
        </div>

        {/* Column 2: Large Interactive Spanish Dialogue + Eastern Armenian Translation */}
        <div className="space-y-2 min-w-0">
          <p className="text-xl sm:text-2xl leading-relaxed font-medium text-[#FFF9F0]">
            {tokens.map((token, idx) => {
              if (/^\s+$/.test(token)) {
                return <React.Fragment key={idx}>{token}</React.Fragment>;
              }
              const isInaudibleToken = /^\[inaudible\]$/i.test(token);
              if (isInaudibleToken) {
                return (
                  <span key={idx} className="italic text-amber-200">
                    {token}
                  </span>
                );
              }
              return (
                <span
                  key={idx}
                  onClick={(e) => onWordClick(e, token, cue)}
                  className="hover:text-[#F5D78E] hover:underline decoration-[#F5D78E]/75 underline-offset-4 transition-colors rounded-xs"
                >
                  {token}
                </span>
              );
            })}
          </p>

          {cue.grammarTags.length > 0 && (
            <p className="text-xs sm:text-sm text-[#DFC8B0]">
              {cue.grammarTags.join(' · ')}
            </p>
          )}

          {/* Eastern Armenian Translation — opens smoothly WITHOUT stopping the video */}
          {isRevealed && (
            <div className="pt-2.5 border-t border-[#D9B46B]/25">
              {isTranslating ? (
                <p className="text-sm text-[#F5D78E] flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Traduciendo al armenio oriental...</span>
                </p>
              ) : cue.arm ? (
                <p className="font-armenian text-lg sm:text-xl leading-relaxed text-[#F5D78E]">
                  {cue.arm}
                </p>
              ) : (
                <p className="text-sm text-[#EAD8C5]">
                  Usa «Traducir al armenio» para traducir este archivo importado.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Column 3: Explicit Actions */}
        <div
          className="flex md:flex-col items-center md:items-end gap-2 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onLineClick(cue)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-[#330C18] hover:bg-[#5E1A2E] text-[#F5D78E] border border-[#D9B46B]/25 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <Languages className="w-4 h-4" />
            <span>{isRevealed ? 'Ocultar' : 'Traducir'}</span>
          </button>

          <button
            type="button"
            onClick={() => onPlayCueSegment(cue)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-[#5E1A2E] hover:bg-[#73223A] text-[#FFF9F0] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            title="Escuchar esta réplica en el video"
          >
            <Volume2 className="w-4 h-4 text-[#F5D78E]" />
            <span>Escuchar</span>
          </button>

          {subtitleMode === 'synced' && (
            <button
              type="button"
              onClick={() => onCalibrateHere(cue.start)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#EAD8C5] hover:text-[#F5D78E] hover:underline whitespace-nowrap cursor-pointer"
              title="Alinear esta línea con el segundo actual del video"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sincronizar aquí</span>
            </button>
          )}
        </div>
      </div>
    );
  }
);
SubtitleRow.displayName = 'SubtitleRow';

export const InteractiveSubtitlesStudio: React.FC<InteractiveSubtitlesStudioProps> = ({
  episodeId,
  onEpisodeChange,
  initialSeekTime,
  onSubtitleStudied,
  customSubtitles,
  onCustomSubtitlesChange,
}) => {
  const episode = EPISODES[episodeId];
  const playerRef = useRef<YouTubePlayerHandle | null>(null);
  const studioContainerRef = useRef<HTMLDivElement | null>(null);
  const cueElementsRef = useRef<Record<string, HTMLDivElement | null>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [currentTime, setCurrentTime] = useState<number>(0);
  const [videoDuration, setVideoDuration] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Full bundled transcripts loaded from /subtitles/cap23.json (624 lines) & /subtitles/cap24.json (962 lines)
  const [bundledTracks, setBundledTracks] = useState<Partial<Record<EpisodeId, SubtitleCue[]>>>({});
  const [loadingBundled, setLoadingBundled] = useState(false);

  // Default: independent mode (never stops video, read & translate freely) OR synced mode (follows video timeline scale)
  const [subtitleMode, setSubtitleMode] = useState<'independent' | 'synced'>('independent');
  const [autoScroll, setAutoScroll] = useState(true);
  const [timeOffset, setTimeOffset] = useState<number>(0);

  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showAllArmenian, setShowAllArmenian] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [grammarFilter, setGrammarFilter] = useState<'Todas' | GrammarCategory>('Todas');

  // Word Inspector state (opens without pausing video)
  const [selectedWordInfo, setSelectedWordInfo] = useState<WordAnalysis | null>(null);
  const [wordLoading, setWordLoading] = useState(false);
  const [wordError, setWordError] = useState<string | null>(null);
  const [wordCache, setWordCache] = useState<Record<string, WordAnalysis>>({});

  // Batch translation state for user-uploaded .timed.txt files
  const [translatingCueId, setTranslatingCueId] = useState<string | null>(null);
  const [batchTranslating, setBatchTranslating] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  // Load full bundled real transcripts (624 lines Cap 23 / 962 lines Cap 24) automatically
  useEffect(() => {
    let active = true;
    if (bundledTracks[episodeId]) return;
    setLoadingBundled(true);
    fetch(BUNDLED_TRANSCRIPT_URLS[episodeId])
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SubtitleCue[] | null) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setBundledTracks((prev) => ({ ...prev, [episodeId]: data }));
        }
      })
      .catch(() => {
        // Fallback to built-in curated track if fetch fails
      })
      .finally(() => {
        if (active) setLoadingBundled(false);
      });
    return () => {
      active = false;
    };
  }, [episodeId, bundledTracks]);

  const activeTrack = customSubtitles[episodeId];
  const subtitles: SubtitleCue[] =
    activeTrack?.cues ?? bundledTracks[episodeId] ?? episode.defaultSubtitles;

  // Load persisted IndexedDB transcript if user uploaded a custom file
  useEffect(() => {
    let active = true;
    loadImportedSubtitles(episodeId).then((saved) => {
      if (active && saved && saved.cues.length > 0 && !customSubtitles[episodeId]) {
        onCustomSubtitlesChange(episodeId, { fileName: saved.fileName, cues: saved.cues });
      }
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [episodeId]);

  // Reset clock & offset when switching episode
  useEffect(() => {
    setCurrentTime(typeof initialSeekTime === 'number' && initialSeekTime > 0 ? initialSeekTime : 0);
    setVideoDuration(0);
    setIsPlaying(false);
    setTimeOffset(0);
  }, [episodeId, initialSeekTime]);

  // Seek only when explicitly jumping to a scene > 0s from another section
  useEffect(() => {
    if (typeof initialSeekTime === 'number' && initialSeekTime > 0) {
      const timer = window.setTimeout(() => {
        playerRef.current?.seekTo(initialSeekTime, true);
        setCurrentTime(initialSeekTime);
      }, 350);
      return () => window.clearTimeout(timer);
    }
  }, [initialSeekTime, episodeId]);

  // Track fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const filteredSubtitles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subtitles.filter((cue) => {
      const matchesText =
        !q ||
        cue.es.toLowerCase().includes(q) ||
        cue.speaker.toLowerCase().includes(q) ||
        cue.arm.toLowerCase().includes(q);
      const matchesGrammar =
        grammarFilter === 'Todas' || cue.grammarTags.includes(grammarFilter);
      return matchesText && matchesGrammar;
    });
  }, [subtitles, searchQuery, grammarFilter]);

  // Total duration for the visual video/subtitle time scale
  const timelineDuration = useMemo(() => {
    const lastEnd = subtitles.length > 0 ? subtitles[subtitles.length - 1].end : 2100;
    return Math.max(videoDuration, lastEnd, 60);
  }, [videoDuration, subtitles]);

  // Effective subtitle time on the video timeline scale
  const syncedTime = Math.max(0, currentTime + timeOffset);

  // Exact binary-like reverse lookup so activeCueIndex ALWAYS matches the video timeline scale
  const activeCueIndex = useMemo(() => {
    if (subtitles.length === 0) return -1;
    // Match the exact spoken cue whose [start, end] covers syncedTime
    for (let i = subtitles.length - 1; i >= 0; i--) {
      const c = subtitles[i];
      if (syncedTime >= c.start && syncedTime <= c.end + 0.35) {
        return i;
      }
    }
    // If between two cues (e.g. intro music before 00:11), pick nearest preceding cue if started
    for (let i = subtitles.length - 1; i >= 0; i--) {
      if (syncedTime >= subtitles[i].start) {
        return i;
      }
    }
    return 0;
  }, [subtitles, syncedTime]);

  const activeCue = activeCueIndex >= 0 ? subtitles[activeCueIndex] : null;
  const activeCueId = activeCue?.id ?? null;

  // Auto-scroll active subtitle smoothly ONLY in 'synced' mode
  useEffect(() => {
    if (subtitleMode !== 'synced' || !autoScroll || !activeCueId) return;
    const el = cueElementsRef.current[activeCueId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeCueId, autoScroll, subtitleMode]);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && studioContainerRef.current) {
        await studioContainerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframe
    }
  };

  const handleRegisterRef = useCallback((id: string, el: HTMLDivElement | null) => {
    cueElementsRef.current[id] = el;
  }, []);

  // Clicking a subtitle line toggles Armenian translation WITHOUT stopping or pausing the video
  const revealedIdsRef = useRef(revealedIds);
  revealedIdsRef.current = revealedIds;

  const handleCueLineClick = useCallback(
    async (cue: SubtitleCue) => {
      onSubtitleStudied(cue.id);

      let willOpen = false;
      if (showAllArmenian) {
        const allMap: Record<string, boolean> = {};
        for (const item of subtitles) {
          allMap[item.id] = item.id !== cue.id;
        }
        setShowAllArmenian(false);
        setRevealedIds(allMap);
        willOpen = false;
      } else {
        willOpen = !revealedIdsRef.current[cue.id];
        setRevealedIds((prev) => ({ ...prev, [cue.id]: !prev[cue.id] }));
      }

      if (willOpen && !cue.arm && activeTrack) {
        setTranslatingCueId(cue.id);
        try {
          const res = await fetch('/api/translate-batch', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lines: [{ id: cue.id, text: cue.es }] }),
          });
          const data = await res.json();
          const translated = data?.translations?.[0];
          if (translated?.armenian) {
            const updatedCues = activeTrack.cues.map((item) =>
              item.id === cue.id
                ? {
                    ...item,
                    es: translated.cleanedEs || item.es,
                    arm: translated.armenian,
                    grammarTags:
                      translated.grammarTags?.length > 0
                        ? translated.grammarTags
                        : item.grammarTags,
                  }
                : item
            );
            onCustomSubtitlesChange(episodeId, {
              fileName: activeTrack.fileName,
              cues: updatedCues,
            });
            await saveImportedSubtitles(episodeId, activeTrack.fileName, updatedCues);
          }
        } catch {
          // Keep UI responsive even if offline
        } finally {
          setTranslatingCueId(null);
        }
      }
    },
    [onSubtitleStudied, showAllArmenian, subtitles, activeTrack, episodeId, onCustomSubtitlesChange]
  );

  // Clicking a word opens its Armenian translation & grammar card WITHOUT stopping the video
  const handleWordClick = useCallback(
    async (e: React.MouseEvent, rawWord: string, cue: SubtitleCue) => {
      e.stopPropagation();
      onSubtitleStudied(cue.id);

      const clean = rawWord.replace(/^[¡¿"«'([.,;:!?—-]+|[.,;:!?"»')\]—-]+$/g, '');
      if (!clean) return;
      const key = clean.toLowerCase();

      setWordError(null);

      if (LOCAL_WORD_DICTIONARY[key]) {
        setSelectedWordInfo(LOCAL_WORD_DICTIONARY[key]);
        return;
      }

      if (wordCache[key]) {
        setSelectedWordInfo(wordCache[key]);
        return;
      }

      setWordLoading(true);
      setSelectedWordInfo({
        word: clean,
        lemma: '...',
        armenian: 'Վերլուծվում է...',
        meaningEs: 'Analizando significado y forma gramatical...',
        meaningArm: '',
        grammarEs: 'Consultando diccionario',
        grammarArm: '',
      });

      try {
        const res = await fetch('/api/word-analysis', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ word: clean, sentence: cue.es }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'No se pudo analizar la palabra.');
        }
        setWordCache((prev) => ({ ...prev, [key]: data }));
        setSelectedWordInfo(data);
      } catch (err) {
        setWordError(err instanceof Error ? err.message : 'Error de conexión.');
      } finally {
        setWordLoading(false);
      }
    },
    [onSubtitleStudied, wordCache]
  );

  const handleSeekToCue = useCallback((seconds: number) => {
    playerRef.current?.seekTo(seconds, true);
    setCurrentTime(seconds);
  }, []);

  const handlePlayCueSegment = useCallback(
    (cue: SubtitleCue) => {
      const startPos = Math.max(0, cue.start - timeOffset);
      const endPos = Math.max(startPos + 2, cue.end - timeOffset);
      playerRef.current?.playSegment(startPos, endPos);
    },
    [timeOffset]
  );

  const handleCalibrateHere = useCallback(
    (cueStart: number) => {
      setTimeOffset(Math.round(cueStart - currentTime));
    },
    [currentTime]
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseTimedSubtitleFile(text, episodeId);
    if (parsed.length === 0) {
      setImportStatus('No se detectaron líneas con código de tiempo en el archivo.');
      return;
    }
    await saveImportedSubtitles(episodeId, file.name, parsed);
    onCustomSubtitlesChange(episodeId, { fileName: file.name, cues: parsed });
    setTimeOffset(0);
    setImportStatus(`Cargadas ${parsed.length} líneas desde ${file.name}.`);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleBatchTranslateImported = async () => {
    if (!activeTrack) return;
    const untranslated = activeTrack.cues.filter((c) => !c.arm).slice(0, 35);
    if (untranslated.length === 0) {
      setImportStatus('Todas las líneas de este archivo ya tienen traducción al armenio.');
      return;
    }
    setBatchTranslating(true);
    setImportStatus(null);
    try {
      const res = await fetch('/api/translate-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lines: untranslated.map((c) => ({ id: c.id, text: c.es })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Error en la traducción.');
      const byId = new Map<
        string,
        { cleanedEs: string; armenian: string; grammarTags: GrammarCategory[] }
      >();
      for (const item of data.translations ?? []) {
        byId.set(item.id, item);
      }
      const updated = activeTrack.cues.map((c) => {
        const t = byId.get(c.id);
        if (!t) return c;
        return {
          ...c,
          es: t.cleanedEs || c.es,
          arm: t.armenian || c.arm,
          grammarTags: t.grammarTags?.length ? t.grammarTags : c.grammarTags,
        };
      });
      await saveImportedSubtitles(episodeId, activeTrack.fileName, updated);
      onCustomSubtitlesChange(episodeId, { fileName: activeTrack.fileName, cues: updated });
      const remaining = updated.filter((c) => !c.arm).length;
      setImportStatus(
        remaining > 0
          ? `Se tradujeron ${untranslated.length} líneas al armenio oriental. Faltan ${remaining} líneas.`
          : 'Todas las líneas del capítulo están traducidas al armenio oriental.'
      );
    } catch (err) {
      setImportStatus(err instanceof Error ? err.message : 'Error al traducir lote.');
    } finally {
      setBatchTranslating(false);
    }
  };

  const handleResetToDefaultTrack = async () => {
    await clearImportedSubtitles(episodeId);
    onCustomSubtitlesChange(episodeId, null);
    setTimeOffset(0);
    setImportStatus(null);
  };

  const untranslatedCount = useMemo(
    () => (activeTrack ? activeTrack.cues.filter((c) => !c.arm).length : 0),
    [activeTrack]
  );

  // Build clean 5-minute tick marks along the video/subtitle scale
  const scaleTicks = useMemo(() => {
    const ticks: number[] = [];
    const step = 300; // every 5 minutes
    for (let t = 0; t <= timelineDuration; t += step) {
      ticks.push(t);
    }
    return ticks;
  }, [timelineDuration]);

  return (
    <div
      ref={studioContainerRef}
      className={`${
        isFullscreen ? 'bg-[#3A0E1B] p-6 overflow-y-auto h-screen' : ''
      } max-w-5xl mx-auto space-y-6`}
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D9B46B]/25 pb-5">
        <div>
          <p className="text-sm tracking-wide text-[#F5D78E] mb-1">
            Estudio audiovisual · {subtitles.length} réplicas completas · Escala 00:00–{formatTimecode(timelineDuration)}
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold text-[#FFF9F0]">
            <Translatable es={episode.titleEs} arm={episode.titleArm} />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center p-1 bg-[#4B1424] border border-[#D9B46B]/25 rounded-lg">
            {([23, 24] as EpisodeId[]).map((ep) => (
              <button
                key={ep}
                type="button"
                onClick={() => onEpisodeChange(ep)}
                className={`px-4 py-2 text-sm sm:text-base font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  episodeId === ep
                    ? 'bg-[#8C1D38] text-[#FFF9F0]'
                    : 'text-[#EAD8C5] hover:text-[#FFF9F0]'
                }`}
              >
                Capítulo {ep}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm sm:text-base text-[#FFF9F0] bg-[#4B1424] hover:bg-[#5E1A2E] border border-[#D9B46B]/30 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span>{isFullscreen ? 'Salir' : 'Pantalla completa'}</span>
          </button>
        </div>
      </div>

      {/* SECTION 1 (TOP OF COLUMN): Video Player + Transport + Synchronized Timeline Scale */}
      <section className="space-y-4">
        <YouTubePlayer
          ref={playerRef}
          videoId={episode.youtubeId}
          startSeconds={0}
          playbackRate={playbackRate}
          activeCueText={activeCue?.es}
          onTimeUpdate={setCurrentTime}
          onDurationChange={setVideoDuration}
          onPlayStateChange={setIsPlaying}
        />

        {/* Transport & Speed Controls */}
        <div className="bg-[#4B1424] border border-[#D9B46B]/25 rounded-xl p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => playerRef.current?.play()}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm sm:text-base font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isPlaying
                    ? 'bg-[#A82646] text-[#FFF9F0] ring-1 ring-[#F5D78E]/60'
                    : 'bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0]'
                }`}
              >
                <Play className="w-4 h-4" />
                <span>Reproducir</span>
              </button>

              <button
                type="button"
                onClick={() => playerRef.current?.pause()}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm sm:text-base font-medium bg-[#5E1A2E] hover:bg-[#73223A] text-[#FFF9F0] border border-[#D9B46B]/25 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Pause className="w-4 h-4" />
                <span>Pausar</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playerRef.current?.restart();
                  setCurrentTime(0);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium bg-[#330C18] hover:bg-[#5E1A2E] text-[#F5D78E] border border-[#D9B46B]/25 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="Empezar desde el principio (00:00)"
              >
                <SkipBack className="w-4 h-4" />
                <span>Desde 00:00</span>
              </button>

              <button
                type="button"
                onClick={() => playerRef.current?.seekTo(Math.max(0, currentTime - 5), true)}
                className="px-3 py-2.5 text-sm font-mono tabular-nums text-[#FFF9F0] bg-[#330C18] hover:bg-[#5E1A2E] rounded-lg transition-colors cursor-pointer"
              >
                -5s
              </button>

              <button
                type="button"
                onClick={() => playerRef.current?.seekTo(currentTime + 5, true)}
                className="px-3 py-2.5 text-sm font-mono tabular-nums text-[#FFF9F0] bg-[#330C18] hover:bg-[#5E1A2E] rounded-lg transition-colors cursor-pointer"
              >
                +5s
              </button>
            </div>

            {/* Playback Speed 0.5x, 0.75x, 1x, 1.25x */}
            <div className="flex items-center gap-2.5">
              <span className="text-sm text-[#EAD8C5]">Velocidad</span>
              <div className="flex items-center gap-1 p-1 bg-[#330C18] rounded-lg border border-[#D9B46B]/20">
                {SPEED_OPTIONS.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setPlaybackRate(rate)}
                    className={`px-3 py-1.5 text-sm font-mono tabular-nums rounded transition-colors cursor-pointer ${
                      playbackRate === rate
                        ? 'bg-[#D9B46B] text-[#2E0A15] font-semibold'
                        : 'text-[#EAD8C5] hover:text-[#FFF9F0]'
                    }`}
                  >
                    {rate}×
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Video + Subtitles Timeline Scale ("Escala de tiempo") */}
          <div className="pt-3 border-t border-[#D9B46B]/20 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="inline-flex items-center gap-2 font-mono tabular-nums text-[#F5D78E] font-semibold">
                <Clock className="w-4 h-4" />
                <span>
                  {formatTimecode(currentTime)} / {formatTimecode(timelineDuration)}
                </span>
              </span>
              {activeCue && (
                <button
                  type="button"
                  onClick={() => {
                    const el = cueElementsRef.current[activeCue.id];
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="text-sm text-[#EAD8C5] hover:text-[#F5D78E] transition-colors cursor-pointer"
                >
                  Línea actual: <strong className="text-[#F5D78E] font-mono">#{activeCueIndex + 1}/{subtitles.length}</strong> · [{formatTimecode(activeCue.start)}]
                </button>
              )}
            </div>

            {/* Scrubbable timeline scale aligned 1:1 with video & subtitles */}
            <div className="space-y-1.5">
              <input
                type="range"
                min={0}
                max={Math.round(timelineDuration)}
                step={1}
                value={Math.min(Math.round(currentTime), Math.round(timelineDuration))}
                onChange={(e) => {
                  const nextSec = Number(e.target.value);
                  setCurrentTime(nextSec);
                  playerRef.current?.seekTo(nextSec, isPlaying);
                }}
                aria-label="Escala de tiempo del video y subtítulos"
                className="w-full h-2.5 rounded-lg appearance-none bg-[#330C18] accent-[#F5D78E] cursor-pointer"
              />
              <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#DFC8B0]">
                {scaleTicks.map((tick) => (
                  <button
                    key={tick}
                    type="button"
                    onClick={() => {
                      setCurrentTime(tick);
                      playerRef.current?.seekTo(tick, true);
                    }}
                    className="hover:text-[#F5D78E] transition-colors cursor-pointer"
                  >
                    {formatTimecode(tick)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Synchronized Caption Strip — shows exact line matching current video second */}
        {activeCue && (
          <div
            onClick={() => handleCueLineClick(activeCue)}
            className="bg-[#561729] border border-[#D9B46B]/45 rounded-xl p-5 cursor-pointer hover:border-[#F5D78E] transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#F5D78E] mb-2">
              <span className="font-mono font-semibold tabular-nums">
                [{formatTimecode(activeCue.start)}] · Línea #{activeCueIndex + 1} de {subtitles.length}
              </span>
              <span className="text-[#EAD8C5]">
                Clic para ver el armenio sin detener el video
              </span>
            </div>
            <p className="text-xl sm:text-2xl font-medium text-[#FFF9F0] leading-relaxed">
              {activeCue.es}
            </p>
            {(showAllArmenian || revealedIds[activeCue.id]) && activeCue.arm && (
              <p className="mt-2.5 pt-2.5 border-t border-[#D9B46B]/25 font-armenian text-lg sm:text-xl text-[#F5D78E] leading-relaxed">
                {activeCue.arm}
              </p>
            )}
          </div>
        )}
      </section>

      {/* Word Grammatical & Translation Inspector (opens cleanly without pausing video) */}
      {selectedWordInfo && (
        <section className="bg-[#561729] border border-[#D9B46B]/50 rounded-xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-3 flex-wrap">
                <h3 className="text-3xl font-semibold text-[#FFF9F0]">
                  {selectedWordInfo.word}
                </h3>
                <span className="text-base text-[#F5D78E]">
                  Lema: <strong className="font-semibold">{selectedWordInfo.lemma}</strong>
                </span>
              </div>
              <p className="mt-1.5 font-armenian text-xl sm:text-2xl font-semibold text-[#F5D78E]">
                {wordLoading ? (
                  <span className="inline-flex items-center gap-2 text-base">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analizando palabra...
                  </span>
                ) : (
                  selectedWordInfo.armenian
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedWordInfo(null)}
              className="p-2 text-[#EAD8C5] hover:text-[#FFF9F0] rounded-lg hover:bg-[#6D1F36] cursor-pointer"
              aria-label="Cerrar diccionario"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {wordError ? (
            <p className="text-base text-rose-200 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{wordError}</span>
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-[#D9B46B]/25 text-base">
              <div>
                <p className="text-sm text-[#F5D78E] mb-1">Significado · Իմաստ</p>
                <p className="text-[#FFF9F0] leading-relaxed">{selectedWordInfo.meaningEs}</p>
                {selectedWordInfo.meaningArm && (
                  <p className="mt-1.5 font-armenian text-base text-[#F5D78E]/95 leading-relaxed">
                    {selectedWordInfo.meaningArm}
                  </p>
                )}
              </div>
              <div>
                <p className="text-sm text-[#F5D78E] mb-1">Forma gramatical · Քերականական ձև</p>
                <p className="text-[#FFF9F0] leading-relaxed">{selectedWordInfo.grammarEs}</p>
                {selectedWordInfo.grammarArm && (
                  <p className="mt-1.5 font-armenian text-base text-[#F5D78E]/95 leading-relaxed">
                    {selectedWordInfo.grammarArm}
                  </p>
                )}
              </div>
            </div>
          )}

          {selectedWordInfo.rioplatenseNote && (
            <p className="pt-3 border-t border-[#D9B46B]/25 text-sm sm:text-base text-[#F0E1CF]">
              <span className="text-[#F5D78E] font-semibold">Nota argentina:</span>{' '}
              {selectedWordInfo.rioplatenseNote}
            </p>
          )}
        </section>
      )}

      {/* SECTION 2 (COLUMN BELOW VIDEO): Full-Width Columnar Subtitles Studio */}
      <section className="bg-[#4B1424] border border-[#D9B46B]/25 rounded-xl overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-[#D9B46B]/20 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-2xl font-semibold text-[#FFF9F0] flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#F5D78E]" />
                <Translatable
                  es={`Todos los subtítulos del Capítulo ${episodeId} (${subtitles.length} líneas)`}
                  arm={`Գլուխ ${episodeId}-ի բոլոր ենթագրերը (${subtitles.length} տող)`}
                />
              </h3>
              <p className="text-sm sm:text-base text-[#EAD8C5]">
                {subtitleMode === 'independent'
                  ? 'Modo independiente: recorre las líneas libremente y haz clic para ver el armenio sin detener el video.'
                  : 'Modo sincronizado: la columna se desplaza automáticamente siguiendo cada segundo de la escala del video.'}
              </p>
            </div>

            {/* Independent vs. Synchronized Mode Toggle */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#330C18] border border-[#D9B46B]/25 rounded-xl">
              <button
                type="button"
                onClick={() => setSubtitleMode('independent')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm sm:text-base font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  subtitleMode === 'independent'
                    ? 'bg-[#8C1D38] text-[#FFF9F0]'
                    : 'text-[#EAD8C5] hover:text-[#FFF9F0]'
                }`}
              >
                <Unlink2 className="w-4 h-4" />
                <span>Subtítulos independientes</span>
              </button>

              <button
                type="button"
                onClick={() => setSubtitleMode('synced')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm sm:text-base font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  subtitleMode === 'synced'
                    ? 'bg-[#8C1D38] text-[#FFF9F0]'
                    : 'text-[#EAD8C5] hover:text-[#FFF9F0]'
                }`}
              >
                <Link2 className="w-4 h-4" />
                <span>Sincronizados con el video</span>
              </button>
            </div>
          </div>

          {/* Synced Mode Calibration Bar */}
          {subtitleMode === 'synced' && (
            <div className="p-4 rounded-xl bg-[#330C18] border border-[#D9B46B]/30 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm sm:text-base text-[#FFF9F0]">
                <SlidersHorizontal className="w-4 h-4 text-[#F5D78E] shrink-0" />
                <span>
                  Ajuste fino de escala:{' '}
                  <strong className="font-mono tabular-nums text-[#F5D78E]">
                    {timeOffset >= 0 ? `+${timeOffset.toFixed(0)}s` : `${timeOffset.toFixed(0)}s`}
                  </strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {[-10, -1, 1, 10].map((delta) => (
                  <button
                    key={delta}
                    type="button"
                    onClick={() => setTimeOffset((prev) => prev + delta)}
                    className="px-3 py-1.5 text-sm font-mono tabular-nums bg-[#4B1424] hover:bg-[#5E1A2E] text-[#FFF9F0] border border-[#D9B46B]/25 rounded-lg cursor-pointer"
                  >
                    {delta > 0 ? `+${delta}s` : `${delta}s`}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setTimeOffset(0)}
                  className="px-3 py-1.5 text-sm bg-[#5E1A2E] hover:bg-[#73223A] text-[#F5D78E] rounded-lg cursor-pointer"
                >
                  Restablecer (0s)
                </button>
                <button
                  type="button"
                  onClick={() => setAutoScroll((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    autoScroll
                      ? 'bg-[#8C1D38] border-[#F5D78E]/50 text-[#FFF9F0]'
                      : 'bg-[#4B1424] border-[#D9B46B]/25 text-[#EAD8C5]'
                  }`}
                >
                  <ArrowDownCircle className="w-4 h-4" />
                  <span>Auto-scroll</span>
                </button>
              </div>
            </div>
          )}

          {/* Search, Grammar Filter, and Show/Hide All Armenian */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#DFC8B0] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar frase o palabra en todo el capítulo..."
                className="w-full pl-10 pr-4 py-2.5 text-base bg-[#330C18] border border-[#D9B46B]/25 rounded-lg text-[#FFF9F0] placeholder:text-[#C9B09A] focus:outline-none focus:border-[#F5D78E]"
              />
            </div>

            <select
              value={grammarFilter}
              onChange={(e) => setGrammarFilter(e.target.value as 'Todas' | GrammarCategory)}
              className="px-3.5 py-2.5 text-base bg-[#330C18] border border-[#D9B46B]/25 rounded-lg text-[#FFF9F0] focus:outline-none focus:border-[#F5D78E]"
              aria-label="Filtrar por gramática"
            >
              {GRAMMAR_FILTERS.map((gf) => (
                <option key={gf} value={gf}>
                  {gf}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowAllArmenian((v) => !v)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm sm:text-base font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showAllArmenian
                  ? 'bg-[#8C1D38] border-[#F5D78E]/50 text-[#FFF9F0]'
                  : 'bg-[#330C18] border-[#D9B46B]/25 text-[#F5D78E] hover:bg-[#5E1A2E]'
              }`}
            >
              <Languages className="w-4 h-4" />
              <span>{showAllArmenian ? 'Ocultar armenio' : 'Mostrar todo en armenio'}</span>
            </button>
          </div>
        </div>

        {/* Column Table Header (Desktop) */}
        <div className="hidden md:grid md:grid-cols-[155px_1fr_185px] gap-4 px-6 py-3 bg-[#330C18] border-b border-[#D9B46B]/20 text-sm font-medium text-[#F5D78E]">
          <span>Escala de tiempo</span>
          <span>Diálogo en español (clic en frase o palabra para armenio)</span>
          <span className="text-right">Controles</span>
        </div>

        {/* Scrollable Columnar Subtitles Feed — ALL lines from start to finish */}
        <div className="max-h-[780px] overflow-y-auto divide-y divide-[#D9B46B]/18">
          {loadingBundled && subtitles.length < 50 ? (
            <div className="p-10 text-center text-base text-[#F5D78E] flex items-center justify-center gap-2.5">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Cargando todas las réplicas del Capítulo {episodeId}...</span>
            </div>
          ) : filteredSubtitles.length === 0 ? (
            <div className="p-10 text-center text-base text-[#EAD8C5]">
              No se encontraron réplicas con ese filtro.
            </div>
          ) : (
            filteredSubtitles.map((cue, index) => (
              <SubtitleRow
                key={cue.id}
                cue={cue}
                index={index}
                isActive={cue.id === activeCueId}
                isRevealed={showAllArmenian || Boolean(revealedIds[cue.id])}
                isTranslating={translatingCueId === cue.id}
                subtitleMode={subtitleMode}
                calibratedStart={Math.max(0, cue.start - timeOffset)}
                onRegisterRef={handleRegisterRef}
                onLineClick={handleCueLineClick}
                onWordClick={handleWordClick}
                onSeekToCue={handleSeekToCue}
                onPlayCueSegment={handlePlayCueSegment}
                onCalibrateHere={handleCalibrateHere}
              />
            ))
          )}
        </div>
      </section>

      {/* SECTION 3: Key Scenes + Custom .timed.txt Loader */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#4B1424] border border-[#D9B46B]/25 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-[#F5D78E]">
              <Translatable es="Escenas clave del capítulo" arm="Սերիայի առանցքային տեսարանները" />
            </h3>
            <span className="text-sm text-[#DFC8B0]">
              {episode.keyScenes.length} escenas · {episode.durationLabel}
            </span>
          </div>
          <div className="space-y-2.5">
            {episode.keyScenes.map((scene) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => {
                  playerRef.current?.seekTo(scene.time, true);
                  setCurrentTime(scene.time);
                }}
                className="w-full text-left p-3.5 rounded-lg bg-[#330C18] hover:bg-[#5E1A2E] border border-[#D9B46B]/20 hover:border-[#D9B46B]/45 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 text-sm text-[#F5D78E] font-mono tabular-nums mb-1">
                  <span>{formatTimecode(scene.time)}</span>
                  <span className="font-sans text-[#EAD8C5]">Ir a la escena</span>
                </div>
                <p className="text-base font-medium text-[#FFF9F0]">{scene.titleEs}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#4B1424] border border-[#D9B46B]/25 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-[#FFF9F0]">
              <Translatable
                es={`Transcripción completa del Capítulo ${episodeId}`}
                arm={`Գլուխ ${episodeId}-ի ամբողջական տեքստը`}
              />
            </h3>
            <p className="text-sm sm:text-base text-[#EAD8C5] leading-relaxed">
              {activeTrack
                ? `Archivo personalizado activo: ${activeTrack.fileName} · ${activeTrack.cues.length} réplicas.`
                : `Transcripción completa cargada (${subtitles.length} réplicas reales con traducción al armenio oriental y tiempos originales del video).`}
            </p>
            {importStatus && <p className="text-sm text-[#F5D78E]">{importStatus}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.srt,.vtt"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm sm:text-base font-medium bg-[#5E1A2E] hover:bg-[#73223A] text-[#FFF9F0] border border-[#D9B46B]/35 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-4 h-4 text-[#F5D78E]" />
              <span>Cargar otro .timed.txt</span>
            </button>

            {activeTrack && untranslatedCount > 0 && (
              <button
                type="button"
                onClick={handleBatchTranslateImported}
                disabled={batchTranslating}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm sm:text-base font-medium bg-[#8C1D38] hover:bg-[#A82646] disabled:opacity-60 text-[#FFF9F0] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {batchTranslating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>
                  {batchTranslating
                    ? 'Traduciendo lote...'
                    : `Traducir al armenio (${untranslatedCount})`}
                </span>
              </button>
            )}

            {activeTrack && (
              <button
                type="button"
                onClick={handleResetToDefaultTrack}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm text-[#EAD8C5] hover:text-rose-200 bg-[#330C18] rounded-lg transition-colors cursor-pointer"
                title="Volver a la transcripción completa original"
              >
                <Trash2 className="w-4 h-4" />
                <span>Restaurar original</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
