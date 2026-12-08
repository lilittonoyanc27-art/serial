import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useId,
  useRef,
  useState,
} from 'react';
import { AlertCircle, ExternalLink, Film, RefreshCw, Volume2 } from 'lucide-react';
import { Translatable } from './Translatable';

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        config: {
          width?: string | number;
          height?: string | number;
          videoId?: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayerInstance }) => void;
            onStateChange?: (e: { data: number; target: YTPlayerInstance }) => void;
            onError?: (e: { data: number; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  setPlaybackRate: (rate: number) => void;
  destroy: () => void;
}

export interface YouTubePlayerHandle {
  play: () => void;
  pause: () => void;
  restart: () => void;
  seekTo: (seconds: number, autoPlay?: boolean) => void;
  setPlaybackRate: (rate: number) => void;
  playSegment: (start: number, end: number) => void;
  getCurrentTime: () => number;
}

interface YouTubePlayerProps {
  videoId: string;
  startSeconds?: number;
  playbackRate: number;
  activeCueText?: string;
  onTimeUpdate?: (time: number) => void;
  onDurationChange?: (duration: number) => void;
  onPlayStateChange?: (isPlaying: boolean) => void;
  onReady?: () => void;
}

let ytApiPromise: Promise<void> | null = null;

function loadYouTubeIframeAPI(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<void>((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      resolve();
    };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  });
  return ytApiPromise;
}

export const YouTubePlayer = forwardRef<YouTubePlayerHandle, YouTubePlayerProps>(
  (
    {
      videoId,
      startSeconds = 0,
      playbackRate,
      activeCueText,
      onTimeUpdate,
      onDurationChange,
      onPlayStateChange,
      onReady,
    },
    ref
  ) => {
    const uniqueId = useId().replace(/:/g, '');
    const iframeId = `yt-player-${videoId}-${uniqueId}`;
    const iframeRef = useRef<HTMLIFrameElement | null>(null);
    const localVideoRef = useRef<HTMLVideoElement | null>(null);
    const localInputRef = useRef<HTMLInputElement | null>(null);
    const playerRef = useRef<YTPlayerInstance | null>(null);

    const segmentEndRef = useRef<number | null>(null);
    const pendingActionRef = useRef<(() => void) | null>(null);
    const isReadyRef = useRef(false);

    const [mode, setMode] = useState<'youtube' | 'nocookie' | 'local' | 'audio'>('youtube');
    const [ytErrorCode, setYtErrorCode] = useState<number | null>(null);
    const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);

    const [audioPlaying, setAudioPlaying] = useState(false);
    const audioTimeRef = useRef(0);
    const lastSpokenCueRef = useRef<string>('');

    const onTimeUpdateRef = useRef(onTimeUpdate);
    const onDurationChangeRef = useRef(onDurationChange);
    const onPlayStateChangeRef = useRef(onPlayStateChange);
    const onReadyRef = useRef(onReady);
    onTimeUpdateRef.current = onTimeUpdate;
    onDurationChangeRef.current = onDurationChange;
    onPlayStateChangeRef.current = onPlayStateChange;
    onReadyRef.current = onReady;

    useEffect(() => {
      setMode('youtube');
      setYtErrorCode(null);
      setAudioPlaying(false);
      audioTimeRef.current = 0;
      segmentEndRef.current = null;
      isReadyRef.current = false;
      pendingActionRef.current = null;
    }, [videoId]);

    useEffect(() => {
      return () => {
        if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
      };
    }, [localVideoUrl]);

    const sendIframeCommand = (func: string, args: unknown[] = []) => {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      try {
        win.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
      } catch {
        // Ignore cross-origin postMessage restriction
      }
    };

    // Attach YouTube IFrame API to the pre-rendered iframe
    useEffect(() => {
      if (mode !== 'youtube' && mode !== 'nocookie') return;

      let cancelled = false;
      isReadyRef.current = false;

      loadYouTubeIframeAPI().then(() => {
        if (cancelled || !iframeRef.current || !window.YT?.Player) return;

        try {
          playerRef.current?.destroy();
        } catch {
          // Ignore prior destroy error
        }

        playerRef.current = new window.YT.Player(iframeRef.current, {
          events: {
            onReady: (e) => {
              if (cancelled) return;
              isReadyRef.current = true;
              setYtErrorCode(null);
              try {
                if (typeof e.target.setPlaybackRate === 'function') {
                  e.target.setPlaybackRate(playbackRate);
                }
                if (typeof e.target.getDuration === 'function') {
                  const dur = e.target.getDuration();
                  if (typeof dur === 'number' && dur > 0) {
                    onDurationChangeRef.current?.(dur);
                  }
                }
              } catch {
                // Ignore if rate/duration cannot be read before play
              }
              if (pendingActionRef.current) {
                const action = pendingActionRef.current;
                pendingActionRef.current = null;
                action();
              }
              onReadyRef.current?.();
            },
            onStateChange: (e) => {
              if (cancelled) return;
              // Treat both PLAYING (1) and BUFFERING (3) as active so Play never toggles into Pause during buffering
              if (e.data === 1 || e.data === 3) {
                onPlayStateChangeRef.current?.(true);
              } else if (e.data === 2 || e.data === 0 || e.data === -1 || e.data === 5) {
                onPlayStateChangeRef.current?.(false);
                if (e.data === 2 || e.data === 0) {
                  segmentEndRef.current = null;
                }
              }
            },
            onError: (e) => {
              if (cancelled) return;
              setYtErrorCode(e.data);
              onPlayStateChangeRef.current?.(false);
            },
          },
        });
      });

      return () => {
        cancelled = true;
        isReadyRef.current = false;
        try {
          playerRef.current?.destroy();
        } catch {
          // Ignore destroy cleanup error
        }
        playerRef.current = null;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [videoId, mode]);

    // Sync playback speed without interrupting playback
    useEffect(() => {
      if (mode === 'local' && localVideoRef.current) {
        localVideoRef.current.playbackRate = playbackRate;
        return;
      }
      if ((mode === 'youtube' || mode === 'nocookie') && isReadyRef.current) {
        const p = playerRef.current;
        try {
          if (p && typeof p.setPlaybackRate === 'function') {
            p.setPlaybackRate(playbackRate);
          } else {
            sendIframeCommand('setPlaybackRate', [playbackRate]);
          }
        } catch {
          // Ignore rate error
        }
      }
    }, [playbackRate, mode]);

    // Polling loop for current video time
    useEffect(() => {
      if (mode === 'local') return;

      const interval = window.setInterval(() => {
        if (mode === 'audio') {
          if (!audioPlaying) return;
          audioTimeRef.current += 0.15 * playbackRate;
          onTimeUpdateRef.current?.(audioTimeRef.current);
          if (segmentEndRef.current !== null && audioTimeRef.current >= segmentEndRef.current) {
            segmentEndRef.current = null;
            setAudioPlaying(false);
            onPlayStateChangeRef.current?.(false);
          }
          return;
        }

        const p = playerRef.current;
        if (!p || typeof p.getCurrentTime !== 'function') return;
        try {
          const current = p.getCurrentTime();
          if (typeof current === 'number' && !Number.isNaN(current)) {
            onTimeUpdateRef.current?.(current);
            if (segmentEndRef.current !== null && current >= segmentEndRef.current) {
              segmentEndRef.current = null;
              if (typeof p.pauseVideo === 'function') p.pauseVideo();
            }
          }
          if (typeof p.getDuration === 'function') {
            const dur = p.getDuration();
            if (typeof dur === 'number' && dur > 0) {
              onDurationChangeRef.current?.(dur);
            }
          }
        } catch {
          // Ignore transient YT API error
        }
      }, 150);

      return () => window.clearInterval(interval);
    }, [mode, audioPlaying, playbackRate]);

    // Speak active subtitle line automatically when in synced audio fallback mode
    useEffect(() => {
      if (mode !== 'audio' || !audioPlaying || !activeCueText) return;
      if (lastSpokenCueRef.current === activeCueText) return;
      lastSpokenCueRef.current = activeCueText;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(activeCueText);
        u.lang = 'es-AR';
        u.rate = playbackRate;
        window.speechSynthesis.speak(u);
      }
    }, [mode, audioPlaying, activeCueText, playbackRate]);

    const runYouTubeCommand = (
      fn: (p: YTPlayerInstance) => void,
      fallbackCmd: string,
      fallbackArgs: unknown[] = []
    ) => {
      const p = playerRef.current;
      if (isReadyRef.current && p && typeof p.playVideo === 'function') {
        try {
          fn(p);
          return;
        } catch {
          // Fallback to postMessage below
        }
      }
      sendIframeCommand(fallbackCmd, fallbackArgs);
      pendingActionRef.current = () => {
        const readyPlayer = playerRef.current;
        if (readyPlayer && typeof readyPlayer.playVideo === 'function') {
          try {
            fn(readyPlayer);
          } catch {
            // Ignore
          }
        }
      };
    };

    useImperativeHandle(ref, () => ({
      play: () => {
        segmentEndRef.current = null;
        if (mode === 'local' && localVideoRef.current) {
          localVideoRef.current.play().catch(() => {});
          return;
        }
        if (mode === 'audio') {
          setAudioPlaying(true);
          onPlayStateChangeRef.current?.(true);
          return;
        }
        // Always play — never pause or stop
        onPlayStateChangeRef.current?.(true);
        runYouTubeCommand((p) => p.playVideo(), 'playVideo');
      },
      pause: () => {
        segmentEndRef.current = null;
        if (mode === 'local' && localVideoRef.current) {
          localVideoRef.current.pause();
          return;
        }
        if (mode === 'audio') {
          setAudioPlaying(false);
          onPlayStateChangeRef.current?.(false);
          if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
          }
          return;
        }
        onPlayStateChangeRef.current?.(false);
        runYouTubeCommand((p) => p.pauseVideo(), 'pauseVideo');
      },
      restart: () => {
        segmentEndRef.current = null;
        if (mode === 'local' && localVideoRef.current) {
          localVideoRef.current.currentTime = 0;
          localVideoRef.current.play().catch(() => {});
          return;
        }
        if (mode === 'audio') {
          audioTimeRef.current = 0;
          lastSpokenCueRef.current = '';
          onTimeUpdateRef.current?.(0);
          setAudioPlaying(true);
          onPlayStateChangeRef.current?.(true);
          return;
        }
        onTimeUpdateRef.current?.(0);
        onPlayStateChangeRef.current?.(true);
        runYouTubeCommand(
          (p) => {
            p.seekTo(0, true);
            p.playVideo();
          },
          'seekTo',
          [0, true]
        );
        if (!isReadyRef.current) {
          window.setTimeout(() => sendIframeCommand('playVideo'), 180);
        }
      },
      seekTo: (seconds: number, autoPlay = true) => {
        segmentEndRef.current = null;
        const clamped = Math.max(0, seconds);
        if (mode === 'local' && localVideoRef.current) {
          localVideoRef.current.currentTime = clamped;
          if (autoPlay) localVideoRef.current.play().catch(() => {});
          return;
        }
        if (mode === 'audio') {
          audioTimeRef.current = clamped;
          lastSpokenCueRef.current = '';
          onTimeUpdateRef.current?.(clamped);
          if (autoPlay) {
            setAudioPlaying(true);
            onPlayStateChangeRef.current?.(true);
          }
          return;
        }
        if (autoPlay) onPlayStateChangeRef.current?.(true);
        runYouTubeCommand(
          (p) => {
            p.seekTo(clamped, true);
            if (autoPlay) p.playVideo();
          },
          'seekTo',
          [clamped, true]
        );
        if (autoPlay && !isReadyRef.current) {
          window.setTimeout(() => sendIframeCommand('playVideo'), 180);
        }
      },
      setPlaybackRate: (rate: number) => {
        if (mode === 'local' && localVideoRef.current) {
          localVideoRef.current.playbackRate = rate;
          return;
        }
        if (mode === 'youtube' || mode === 'nocookie') {
          runYouTubeCommand((p) => p.setPlaybackRate(rate), 'setPlaybackRate', [rate]);
        }
      },
      playSegment: (start: number, end: number) => {
        const clampedStart = Math.max(0, start);
        const targetEnd = Math.max(clampedStart + 1.5, end);
        segmentEndRef.current = targetEnd;
        if (mode === 'local' && localVideoRef.current) {
          localVideoRef.current.currentTime = clampedStart;
          localVideoRef.current.play().catch(() => {});
          return;
        }
        if (mode === 'audio') {
          audioTimeRef.current = clampedStart;
          lastSpokenCueRef.current = '';
          onTimeUpdateRef.current?.(clampedStart);
          setAudioPlaying(true);
          onPlayStateChangeRef.current?.(true);
          return;
        }
        onPlayStateChangeRef.current?.(true);
        runYouTubeCommand(
          (p) => {
            p.seekTo(clampedStart, true);
            p.playVideo();
          },
          'seekTo',
          [clampedStart, true]
        );
        if (!isReadyRef.current) {
          window.setTimeout(() => sendIframeCommand('playVideo'), 180);
        }
      },
      getCurrentTime: () => {
        if (mode === 'local' && localVideoRef.current) {
          return localVideoRef.current.currentTime;
        }
        if (mode === 'audio') {
          return audioTimeRef.current;
        }
        try {
          return playerRef.current?.getCurrentTime() ?? 0;
        } catch {
          return 0;
        }
      },
    }));

    const handleLocalVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
      const url = URL.createObjectURL(file);
      setLocalVideoUrl(url);
      setMode('local');
      setYtErrorCode(null);
    };

    const embedHost =
      mode === 'nocookie'
        ? 'https://www.youtube-nocookie.com'
        : 'https://www.youtube.com';

    const originParam =
      typeof window !== 'undefined' && window.location?.origin
        ? `&origin=${encodeURIComponent(window.location.origin)}`
        : '';

    const startParam = startSeconds > 0 ? `&start=${startSeconds}` : '';
    const embedSrc = `${embedHost}/embed/${videoId}?enablejsapi=1${startParam}&rel=0&playsinline=1&hl=es${originParam}`;

    return (
      <div className="space-y-3">
        <div className="relative w-full aspect-video bg-[#240710] overflow-hidden rounded-xl border border-[#D9B46B]/30 shadow-lg">
          {(mode === 'youtube' || mode === 'nocookie') && (
            <iframe
              key={`${videoId}-${mode}`}
              id={iframeId}
              ref={iframeRef}
              src={embedSrc}
              title={`Muñeca Brava — Video ${videoId}`}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}

          {mode === 'local' && localVideoUrl && (
            <video
              ref={localVideoRef}
              src={localVideoUrl}
              controls
              playsInline
              className="w-full h-full bg-black"
              onLoadedMetadata={(e) => {
                const dur = e.currentTarget.duration;
                if (typeof dur === 'number' && dur > 0) {
                  onDurationChangeRef.current?.(dur);
                }
              }}
              onTimeUpdate={(e) => {
                const t = e.currentTarget.currentTime;
                onTimeUpdateRef.current?.(t);
                if (segmentEndRef.current !== null && t >= segmentEndRef.current) {
                  segmentEndRef.current = null;
                  e.currentTarget.pause();
                }
              }}
              onPlay={() => onPlayStateChangeRef.current?.(true)}
              onPause={() => onPlayStateChangeRef.current?.(false)}
            />
          )}

          {mode === 'audio' && (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#4B1424] via-[#3A0E1B] to-[#5E1A2E] space-y-4">
              <Volume2 className="w-10 h-10 text-[#F5D78E]" />
              <div className="space-y-2 max-w-2xl">
                <p className="text-sm text-[#F5D78E]">
                  Modo audio sincronizado · Voz española (es-AR)
                </p>
                <p className="text-xl sm:text-2xl font-medium text-[#FFF9F0] leading-relaxed">
                  {activeCueText || 'Pulsa Reproducir o selecciona una frase en los subtítulos.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAudioPlaying(false);
                  setMode('youtube');
                  setYtErrorCode(null);
                }}
                className="px-4 py-2 text-sm font-medium bg-[#5E1A2E] hover:bg-[#73223A] text-[#F5D78E] border border-[#D9B46B]/35 rounded-lg cursor-pointer"
              >
                Volver al reproductor de YouTube
              </button>
            </div>
          )}
        </div>

        {/* Fallback helper if YouTube blocks embedding */}
        {ytErrorCode !== null && (
          <div className="p-4 rounded-xl bg-[#4B1424] border border-[#D9B46B]/45 space-y-3">
            <div className="flex items-start gap-3 text-base text-[#FFF9F0]">
              <AlertCircle className="w-5 h-5 text-[#F5D78E] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-medium">
                  <Translatable
                    es={`YouTube restringió la reproducción incrustada de este video (código ${ytErrorCode}).`}
                    arm={`YouTube-ը սահմանափակել է այս տեսանյութի ներկառուցված նվագարկումը (կոդ ${ytErrorCode})։`}
                  />
                </p>
                <p className="text-sm text-[#EAD8C5]">
                  <Translatable
                    es="Puedes reintentar con el modo alternativo, abrir el video en YouTube, cargar tu archivo MP4 local o estudiar con el modo audio."
                    arm="Կարող ես փորձել այլընտրանքային ռեժիմը, բացել YouTube-ում, ներբեռնել տեղական MP4 ֆայլ կամ ուսումնասիրել աուդիո ռեժիմով։"
                  />
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setYtErrorCode(null);
                  setMode((m) => (m === 'youtube' ? 'nocookie' : 'youtube'));
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#8C1D38] hover:bg-[#A82646] text-[#FFF9F0] rounded-lg cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reintentar reproductor</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setYtErrorCode(null);
                  setMode('audio');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#5E1A2E] hover:bg-[#73223A] text-[#F5D78E] border border-[#D9B46B]/30 rounded-lg cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Modo audio</span>
              </button>

              <button
                type="button"
                onClick={() => localInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#5E1A2E] hover:bg-[#73223A] text-[#FFF9F0] border border-[#D9B46B]/30 rounded-lg cursor-pointer"
              >
                <Film className="w-4 h-4 text-[#F5D78E]" />
                <span>Cargar video local</span>
              </button>

              <a
                href={`https://www.youtube.com/watch?v=${videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#F5D78E] hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Abrir en YouTube</span>
              </a>
            </div>
          </div>
        )}

        {/* Quiet Utility Bar for alternate playback options */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#DFC8B0]">
          <input
            ref={localInputRef}
            type="file"
            accept="video/*"
            onChange={handleLocalVideoUpload}
            className="hidden"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => localInputRef.current?.click()}
              className="hover:text-[#F5D78E] transition-colors cursor-pointer"
            >
              Usar video local (MP4)
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                if (mode === 'audio') {
                  setAudioPlaying(false);
                  setMode('youtube');
                } else {
                  setMode('audio');
                }
              }}
              className="hover:text-[#F5D78E] transition-colors cursor-pointer"
            >
              {mode === 'audio' ? 'Volver a YouTube' : 'Modo audio con subtítulos'}
            </button>
          </div>

          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#F5D78E] hover:text-[#FFF9F0] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Abrir en YouTube</span>
          </a>
        </div>
      </div>
    );
  }
);

YouTubePlayer.displayName = 'YouTubePlayer';
