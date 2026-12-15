import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useHorizontalScroll } from '../hooks/useHorizontalScroll';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  UtensilsCrossed,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

const ReelThumbCard = ({ video, onClick, fullWidth = false }) => {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative rounded-2xl overflow-hidden border border-[#ede4d8] bg-[#1a0d08] shadow-[0_6px_18px_rgba(87,22,0,0.12)] text-left active:scale-95 transition cursor-pointer ${
        fullWidth ? 'w-full aspect-[9/14]' : 'w-28 h-44 shrink-0'
      }`}
    >
      {video.poster && (
        <img
          src={video.poster}
          alt={video.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      )}

      <video
        src={video.src}
        muted
        loop
        autoPlay
        playsInline
        preload="metadata"
        onLoadedData={() => setVideoReady(true)}
        className={`relative w-full h-full object-cover group-hover:scale-105 transition-all duration-300 ${
          videoReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25" />

      <span className="absolute top-2 left-2 rounded-full bg-black/55 backdrop-blur-xs border border-white/15 px-2 py-0.5 text-[9px] font-bold text-white">
        {video.tag}
      </span>

      <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#ed2433]/90 text-white flex items-center justify-center shadow">
        <Play className="w-3 h-3 fill-white ml-0.5" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-2.5">
        <p className="font-display text-xs leading-snug text-white line-clamp-2 drop-shadow">
          {video.title}
        </p>
      </div>
    </button>
  );
};

const FlamboReels = ({
  videos = [],
  title = 'Flambo Kitchen Reels',
  subtitle = 'Watch our dishes come to life',
  layout = 'strip',
}) => {
  const navigate = useNavigate();
  const { containerProps, handleItemClick } = useHorizontalScroll();
  const videoRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [muted, setMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInAppFull, setIsInAppFull] = useState(false);
  const [progress, setProgress] = useState(0);
  const [buffering, setBuffering] = useState(false);

  const activeVideo = activeIndex !== null ? videos[activeIndex] : null;

  useEffect(() => {
    const el = videoRef.current;
    if (!activeVideo || !el) return;

    let cancelled = false;
    el.currentTime = 0;

    const startPlayback = async () => {
      try {
        await el.play();
        if (!cancelled) {
          setIsPlaying(true);
        }
      } catch {
        // Fallback to muted autoplay if browser blocks unmuted autoplay
        if (!cancelled && el) {
          el.muted = true;
          setMuted(true);
          try {
            await el.play();
            if (!cancelled) setIsPlaying(true);
          } catch {
            if (!cancelled) setIsPlaying(false);
          }
        }
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
    };
  }, [activeVideo]);

  if (!videos || videos.length === 0) return null;

  const openReel = (idx) => {
    setActiveIndex(idx);
    setIsPlaying(true);
    setProgress(0);
    setBuffering(true);
  };

  const closeReel = () => {
    setActiveIndex(null);
    setIsInAppFull(false);
    setProgress(0);
    setBuffering(false);
  };

  const showPrev = () => {
    setIsPlaying(true);
    setProgress(0);
    setBuffering(true);
    setActiveIndex((idx) => (idx > 0 ? idx - 1 : videos.length - 1));
  };

  const showNext = () => {
    setIsPlaying(true);
    setProgress(0);
    setBuffering(true);
    setActiveIndex((idx) => (idx < videos.length - 1 ? idx + 1 : 0));
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    setProgress((el.currentTime / el.duration) * 100);
  };

  const handleSeek = (e) => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    el.currentTime = ratio * el.duration;
    setProgress(ratio * 100);
  };

  return (
    <>
      {layout === 'grid' ? (
        <div className="grid grid-cols-2 gap-3 px-4 pt-3 pb-6">
          {videos.map((video, idx) => (
            <ReelThumbCard
              key={video.id}
              video={video}
              fullWidth
              onClick={() => openReel(idx)}
            />
          ))}
        </div>
      ) : (
        <section className="px-4 mt-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ed2433]">
                <Film className="w-3 h-3" />
                <span>{subtitle}</span>
              </div>
              <h2 className="font-display text-lg text-[#571600] leading-tight mt-0.5">
                {title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/videos')}
              className="text-xs font-bold text-[#ed2433] hover:underline cursor-pointer"
            >
              See All
            </button>
          </div>

          <div
            {...containerProps}
            className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-1 cursor-grab active:cursor-grabbing select-none"
          >
            {videos.map((video, idx) => (
              <ReelThumbCard
                key={video.id}
                video={video}
                onClick={(e) => handleItemClick(e, () => openReel(idx))}
              />
            ))}
          </div>
        </section>
      )}

      {/* In-App Interactive Reel Modal */}
      {activeVideo &&
        createPortal(
          <div
            className={`absolute inset-0 z-50 bg-black flex flex-col justify-between animate-screen-in ${
              isInAppFull ? 'p-0' : 'p-4 bg-black/95 backdrop-blur-md'
            }`}
          >
            {/* Top Bar */}
            <div
              className={`flex items-center justify-between z-20 ${
                isInAppFull
                  ? 'absolute top-0 inset-x-0 p-4 bg-gradient-to-b from-black/75 to-transparent'
                  : ''
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#ed2433] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {activeVideo.tag}
                </span>
                <span className="text-xs text-white/80">
                  {activeIndex + 1} / {videos.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Unmute video' : 'Mute video'}
                  className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-xs flex items-center justify-center text-white cursor-pointer"
                >
                  {muted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIsInAppFull((f) => !f)}
                  aria-label={
                    isInAppFull ? 'Exit full view' : 'Full view in app'
                  }
                  className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-xs flex items-center justify-center text-white cursor-pointer"
                >
                  {isInAppFull ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={closeReel}
                  aria-label="Close video"
                  className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-xs flex items-center justify-center text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Video Canvas (Tap to Play/Pause) */}
            <div
              onClick={togglePlay}
              className={`relative flex-1 flex items-center justify-center min-h-0 cursor-pointer ${
                isInAppFull ? 'w-full h-full' : 'my-3'
              }`}
            >
              {buffering && (
                <div
                  aria-hidden="true"
                  className="skeleton absolute inset-4 rounded-2xl opacity-30 pointer-events-none"
                />
              )}

              <video
                ref={videoRef}
                key={activeVideo.id}
                src={activeVideo.src}
                poster={activeVideo.poster}
                muted={muted}
                autoPlay
                loop
                playsInline
                preload="auto"
                onCanPlay={() => setBuffering(false)}
                onLoadedData={() => setBuffering(false)}
                onWaiting={() => setBuffering(true)}
                onPlaying={() => {
                  setBuffering(false);
                  setIsPlaying(true);
                }}
                onTimeUpdate={handleTimeUpdate}
                className={
                  isInAppFull
                    ? 'w-full h-full object-cover'
                    : 'max-h-full max-w-full rounded-2xl object-contain shadow-2xl border border-white/10'
                }
              />

              {!isPlaying && !buffering && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-14 h-14 rounded-full bg-black/55 backdrop-blur-xs border border-white/25 flex items-center justify-center text-white shadow-xl">
                    <Play className="w-6 h-6 fill-white ml-0.5" />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Controls & Progress Bar */}
            <div
              className={`z-20 space-y-2.5 pb-safe ${
                isInAppFull
                  ? 'absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent'
                  : ''
              }`}
            >
              {/* Seekable Progress Bar + Play/Pause */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center text-white shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                  )}
                </button>
                <div
                  onClick={handleSeek}
                  role="slider"
                  aria-label="Video progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress)}
                  tabIndex={0}
                  className="flex-1 h-1.5 rounded-full bg-white/25 overflow-hidden cursor-pointer"
                >
                  <div
                    style={{ width: `${progress}%` }}
                    className="h-full rounded-full bg-[#ed2433] transition-[width] duration-100"
                  />
                </div>
              </div>

              {/* Prev / Title + Explore Menu / Next */}
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous video"
                  className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white active:scale-90 transition cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="text-center min-w-0 flex-1">
                  <p className="font-display text-base text-white truncate">
                    {activeVideo.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeReel();
                      navigate('/menu');
                    }}
                    className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#ed2433] px-4 py-1.5 text-[11px] font-bold text-white shadow cursor-pointer"
                  >
                    <UtensilsCrossed className="w-3 h-3" />
                    <span>Explore Menu</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next video"
                  className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white active:scale-90 transition cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>,
          document.getElementById('flambo-app-overlay') || document.body
        )}
    </>
  );
};

export default FlamboReels;
