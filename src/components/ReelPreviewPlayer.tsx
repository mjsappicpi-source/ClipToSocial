import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  Bookmark,
  Film,
  Heart,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Send,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ReelSample } from '../data/siteData';

interface ReelPreviewPlayerProps {
  sample: ReelSample;
  compact?: boolean;
  autoPlayPreview?: boolean;
  instagramReel?: boolean;
}

export default function ReelPreviewPlayer({
  sample,
  compact = false,
  autoPlayPreview = false,
  instagramReel = false,
}: ReelPreviewPlayerProps) {
  const hasVideo = Boolean(sample.videoSrc);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(autoPlayPreview);
  const [isMuted, setIsMuted] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(sample.durationSeconds);
  const [showCaptions, setShowCaptions] = useState(true);
  const [mediaFailed, setMediaFailed] = useState(false);

  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number | null>(null);

  // Enforce muted state and trigger autoplay cleanly
  useEffect(() => {
    if (!hasVideo || !videoRef.current) return;
    const video = videoRef.current;
    video.defaultMuted = true;
    video.muted = instagramReel ? true : isMuted;

    if (autoPlayPreview || instagramReel) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    }
  }, [hasVideo, autoPlayPreview, instagramReel, isMuted]);

  // Fallback timer animation for image-based demo reels
  useEffect(() => {
    if (hasVideo) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isPlaying || prefersReduced) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTickRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTickRef.current !== null) {
        const delta = (now - lastTickRef.current) / 1000;
        setElapsed((prev) => {
          const next = prev + delta;
          return next >= sample.durationSeconds ? 0 : next;
        });
      }
      lastTickRef.current = now;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTickRef.current = null;
    };
  }, [hasVideo, isPlaying, sample.durationSeconds]);

  const activeDuration = duration > 0 ? duration : sample.durationSeconds;
  const progress = Math.min(1, Math.max(0, elapsed / activeDuration));
  const beatIndex = Math.min(
    sample.beats.length - 1,
    Math.floor(progress * sample.beats.length)
  );
  const activeBeat = sample.beats[beatIndex];

  const handleTogglePlay = () => {
    if (instagramReel) return;
    if (hasVideo && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    if (hasVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setElapsed(0);
      setIsPlaying(true);
      return;
    }
    setElapsed(0);
    setIsPlaying(true);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleBeatSelect = (idx: number) => {
    const targetTime = (idx / sample.beats.length) * activeDuration + 0.05;
    if (hasVideo && videoRef.current) {
      videoRef.current.currentTime = targetTime;
    }
    setElapsed(targetTime);
  };

  const handleTimelineSeek = (e: MouseEvent<HTMLDivElement>) => {
    if (!hasVideo || !videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const targetTime = ratio * activeDuration;
    videoRef.current.currentTime = targetTime;
    setElapsed(targetTime);
  };

  const formatSeconds = (sec: number) => {
    const s = Math.floor(sec);
    return `0:${s < 10 ? '0' : ''}${s}`;
  };

  // Pure Instagram Reel presentation (no pause, reload, muted, hooks buttons, or center play/pause icon)
  if (instagramReel) {
    const handle = sample.instagramHandle ?? 'cliptosocial';
    const initials = sample.instagramInitials ?? 'CS';
    const overlayCaption = sample.instagramCaption ?? sample.captionPreview;

    return (
      <div className="flex flex-col">
        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#121B2E] border border-white/15 shadow-2xl">
          {hasVideo && !mediaFailed ? (
            <video
              ref={videoRef}
              src={sample.videoSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label={sample.imageAlt}
              onLoadedMetadata={(e) => {
                const vidDuration = e.currentTarget.duration;
                if (Number.isFinite(vidDuration) && vidDuration > 0) {
                  setDuration(vidDuration);
                }
              }}
              onTimeUpdate={(e) => {
                setElapsed(e.currentTarget.currentTime);
              }}
              onError={() => setMediaFailed(true)}
              className="w-full h-full object-cover select-none pointer-events-none"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#121B2E] via-[#0B1220] to-[#1D283E]">
              <Film className="w-10 h-10 text-slate-400 mb-3" />
              <p className="font-serif text-lg text-white">{sample.title}</p>
              <p className="text-xs text-slate-400 mt-1">{sample.businessType}</p>
            </div>
          )}

          {/* Subtle top/bottom gradient scrim for Instagram Reel legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none"
          />

          {/* Top Instagram Reel header */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 px-4 pt-3.5 pb-2 flex items-center justify-between text-white/95 pointer-events-none"
          >
            <span className="text-sm font-semibold tracking-tight">Reels</span>
            <span className="text-[11px] font-medium text-white/80">9:16</span>
          </div>

          {/* Right-side Instagram Reel action column */}
          <div
            aria-hidden="true"
            className="absolute right-3 bottom-16 flex flex-col items-center gap-4 text-white/90 pointer-events-none"
          >
            <Heart className="w-5 h-5 drop-shadow" />
            <MessageCircle className="w-5 h-5 drop-shadow" />
            <Send className="w-5 h-5 drop-shadow" />
            <Bookmark className="w-5 h-5 drop-shadow" />
          </div>

          {/* Bottom Instagram account & caption row + hairline reel progress */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 pointer-events-none"
          >
            <div className="px-4 pb-3.5 pr-12 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#A3152E] border border-white/40 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                  {initials}
                </span>
                <span className="text-xs font-semibold text-white tracking-tight truncate">
                  {handle}
                </span>
              </div>
              <p className="text-[11px] text-white/85 leading-snug line-clamp-2">
                {overlayCaption}
              </p>
            </div>

            <div className="h-[2px] w-full bg-white/25">
              <div
                className="h-full bg-white transition-[width] duration-75"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        </div>

        {!compact && (
          <div className="mt-4 space-y-1.5">
            <h3 className="font-serif text-xl font-semibold text-white">{sample.title}</h3>
            <p className="text-xs text-slate-400">{sample.platforms}</p>
            <p className="text-sm text-slate-300 leading-relaxed">{sample.captionPreview}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#121B2E] border border-white/15 shadow-2xl group">
        {hasVideo && !mediaFailed ? (
          <video
            ref={videoRef}
            src={sample.videoSrc}
            autoPlay={autoPlayPreview}
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            aria-label={sample.imageAlt}
            onLoadedMetadata={(e) => {
              const vidDuration = e.currentTarget.duration;
              if (Number.isFinite(vidDuration) && vidDuration > 0) {
                setDuration(vidDuration);
              }
            }}
            onTimeUpdate={(e) => {
              setElapsed(e.currentTarget.currentTime);
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setMediaFailed(true)}
            className="w-full h-full object-cover select-none"
          />
        ) : !mediaFailed ? (
          <img
            src={sample.imageSrc}
            alt={sample.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setMediaFailed(true)}
            style={{
              transform: isPlaying
                ? `scale(${activeBeat.zoomScale}) translate(${activeBeat.panX}px, ${activeBeat.panY}px)`
                : 'scale(1.01) translate(0px, 0px)',
            }}
            className="w-full h-full object-cover transition-transform duration-700 ease-out select-none"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#121B2E] via-[#0B1220] to-[#1D283E]">
            <Film className="w-10 h-10 text-slate-400 mb-3" />
            <p className="font-serif text-lg text-white">{sample.title}</p>
            <p className="text-xs text-slate-400 mt-1">{sample.businessType}</p>
          </div>
        )}

        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none ${
            hasVideo
              ? 'bg-gradient-to-t from-black/75 via-transparent to-black/45'
              : 'bg-gradient-to-t from-black/85 via-black/30 to-black/45'
          }`}
        />

        {/* Top timeline */}
        <div className="absolute top-0 inset-x-0 p-3 z-10">
          {hasVideo ? (
            <div
              role="slider"
              tabIndex={0}
              aria-label="Video playback progress"
              aria-valuemin={0}
              aria-valuemax={Math.round(activeDuration)}
              aria-valuenow={Math.round(elapsed)}
              onClick={handleTimelineSeek}
              className="h-1.5 bg-white/25 rounded-full overflow-hidden mb-2.5 cursor-pointer"
            >
              <div
                className="h-full bg-white transition-[width] duration-75"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1.5 mb-2.5">
              {sample.beats.map((beat, idx) => {
                const segStart = idx / sample.beats.length;
                const segEnd = (idx + 1) / sample.beats.length;
                const segFill =
                  progress >= segEnd
                    ? 100
                    : progress <= segStart
                      ? 0
                      : ((progress - segStart) / (segEnd - segStart)) * 100;

                return (
                  <button
                    key={beat.timeLabel}
                    type="button"
                    onClick={() => handleBeatSelect(idx)}
                    aria-label={`Jump to segment ${idx + 1}: ${beat.timeLabel}`}
                    className="h-1.5 bg-white/25 rounded-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span
                      className="block h-full bg-white transition-[width] duration-75"
                      style={{ width: `${segFill}%` }}
                    />
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between gap-2 text-[11px] text-white/90 font-medium">
            <span className="truncate">{sample.businessType}</span>
            <span className="tabular-nums text-white/80 shrink-0">
              {formatSeconds(elapsed)} / {formatSeconds(activeDuration)}
            </span>
          </div>
        </div>

        {/* Center Play/Pause trigger */}
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? `Pause ${sample.title} preview` : `Play ${sample.title} preview`}
          className="absolute inset-0 z-10 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white cursor-pointer"
        >
          <span
            className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0B1220]/80 text-white border border-white/25 transition-all duration-200 ${
              isPlaying
                ? 'opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100'
                : 'opacity-100 scale-100 hover:bg-[#A3152E] hover:border-[#A3152E]'
            }`}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </span>
        </button>

        {/* Bottom hook overlay + controls */}
        <div className="absolute bottom-0 inset-x-0 p-4 z-20 flex flex-col gap-3 pointer-events-none">
          {!hasVideo && showCaptions && (
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.14em] text-rose-300 font-semibold tabular-nums">
                {activeBeat.timeLabel}
              </p>
              <p
                className={`font-serif font-semibold text-white leading-snug ${
                  compact ? 'text-base' : 'text-lg'
                }`}
              >
                {activeBeat.hookOverlay}
              </p>
              {!compact && (
                <p className="text-xs text-slate-200/90 leading-relaxed">{activeBeat.subline}</p>
              )}
            </div>
          )}

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/15 pointer-events-auto">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-white bg-white/15 hover:bg-white/25 rounded transition-colors min-h-[32px] cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleRestart}
                aria-label={`Restart ${sample.title}`}
                className="inline-flex items-center justify-center p-1.5 text-white/85 hover:text-white bg-white/10 hover:bg-white/20 rounded transition-colors min-h-[32px] min-w-[32px] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {hasVideo ? (
              <button
                type="button"
                onClick={handleToggleMute}
                aria-pressed={!isMuted}
                aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-white/90 hover:text-white bg-white/10 hover:bg-white/20 rounded transition-colors min-h-[32px] cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>Muted</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowCaptions((prev) => !prev)}
                aria-pressed={showCaptions}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-white/90 hover:text-white bg-white/10 hover:bg-white/20 rounded transition-colors min-h-[32px] cursor-pointer"
              >
                <Subtitles className="w-3.5 h-3.5" />
                <span>{showCaptions ? 'Hooks On' : 'Hooks Off'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="mt-4 space-y-1.5">
          <h3 className="font-serif text-xl font-semibold text-white">{sample.title}</h3>
          <p className="text-xs text-slate-400">{sample.platforms}</p>
          <p className="text-sm text-slate-300 leading-relaxed">{sample.captionPreview}</p>
        </div>
      )}
    </div>
  );
}
