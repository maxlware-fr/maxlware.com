import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume, VolumeCross } from '@getpapillon/papicons';

const formatTime = (value) => {
  if (!Number.isFinite(value) || value <= 0) return '0:00';
  const total = Math.round(value);
  const minutes = Math.floor(total / 60);
  const seconds = String(total % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
};

function FullscreenIcon({ exit = false }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {exit ? (
        <>
          <path d="M8 3v3a2 2 0 0 1-2 2H3" />
          <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
          <path d="M3 16h3a2 2 0 0 1 2 2v3" />
          <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
        </>
      ) : (
        <>
          <path d="M8 3H5a2 2 0 0 0-2 2v3" />
          <path d="M16 3h3a2 2 0 0 1 2 2v3" />
          <path d="M8 21H5a2 2 0 0 1-2-2v-3" />
          <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
        </>
      )}
    </svg>
  );
}

export default function VideoPlayer({ src, poster, title, caption, durationLabel }) {
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const hideTimerRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => () => window.clearTimeout(hideTimerRef.current), []);

  const revealControls = useCallback(() => {
    setControlsVisible(true);
    window.clearTimeout(hideTimerRef.current);
    const video = videoRef.current;
    if (video && !video.paused) {
      hideTimerRef.current = window.setTimeout(() => setControlsVisible(false), 2600);
    }
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const toggleFullscreen = () => {
    const frame = frameRef.current;
    if (!frame) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      frame.requestFullscreen?.().catch(() => {});
    }
  };

  const seek = (event) => {
    const video = videoRef.current;
    if (!video) return;
    const next = Number(event.target.value);
    if (!Number.isFinite(next)) return;
    video.currentTime = next;
    setCurrent(next);
  };

  const handlePlay = () => {
    setPlaying(true);
    setWaiting(false);
    document.querySelectorAll('.video-player__video').forEach((node) => {
      if (node !== videoRef.current && !node.paused) node.pause();
    });
    revealControls();
  };

  const handlePause = () => {
    setPlaying(false);
    setWaiting(false);
    setControlsVisible(true);
    window.clearTimeout(hideTimerRef.current);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video) setCurrent(video.currentTime);
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video) setDuration(Number.isFinite(video.duration) ? video.duration : 0);
  };

  const handleProgress = () => {
    const video = videoRef.current;
    if (!video || !video.buffered.length) return;
    setBuffered(video.buffered.end(video.buffered.length - 1));
  };

  const progress = duration > 0 ? Math.min((current / duration) * 100, 100) : 0;
  const bufferedPct = duration > 0 ? Math.min((buffered / duration) * 100, 100) : 0;

  return (
    <figure className="video-player" aria-label={title}>
      <div
        ref={frameRef}
        className={`video-player__frame${playing ? ' is-playing' : ''}${
          controlsVisible || !playing ? ' is-controls' : ''
        }`}
        onPointerMove={revealControls}
        onPointerLeave={() => {
          if (playing) setControlsVisible(false);
        }}
        onFocusCapture={() => {
          setControlsVisible(true);
          window.clearTimeout(hideTimerRef.current);
        }}
        onBlurCapture={revealControls}
      >
        <video
          ref={videoRef}
          className="video-player__video"
          src={src}
          poster={poster}
          preload="metadata"
          playsInline
          onClick={togglePlay}
          onPlay={handlePlay}
          onPause={handlePause}
          onEnded={handlePause}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onDurationChange={handleLoadedMetadata}
          onProgress={handleProgress}
          onWaiting={() => setWaiting(true)}
          onPlaying={() => setWaiting(false)}
          onVolumeChange={() => setMuted(Boolean(videoRef.current?.muted))}
          aria-label={title}
        />

        {waiting && <span className="video-player__spinner" aria-hidden="true" />}

        {!playing && !waiting && (
          <button
            type="button"
            className="video-player__big"
            onClick={togglePlay}
            aria-label={`Lire la vidéo : ${title}`}
          >
            <Play size={30} aria-hidden="true" />
          </button>
        )}

        <div className="video-player__controls">
          <button
            type="button"
            className="video-player__btn"
            onClick={togglePlay}
            aria-label={playing ? 'Mettre en pause' : 'Lire la vidéo'}
          >
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>

          <span className="video-player__time" aria-hidden="true">
            {formatTime(current)} / {formatTime(duration)}
          </span>

          <div className="video-player__seek">
            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(current, duration || 0)}
              onChange={seek}
              aria-label="Position de la vidéo"
              aria-valuetext={`${formatTime(current)} sur ${formatTime(duration)}`}
              disabled={!duration}
              style={{
                '--seek-progress': `${progress}%`,
                '--seek-buffered': `${bufferedPct}%`,
              }}
            />
          </div>

          <button
            type="button"
            className="video-player__btn"
            onClick={toggleMute}
            aria-label={muted ? 'Activer le son' : 'Couper le son'}
            aria-pressed={muted}
          >
            {muted ? <VolumeCross size={18} aria-hidden="true" /> : <Volume size={18} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="video-player__btn"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? 'Quitter le plein écran' : 'Passer en plein écran'}
          >
            <FullscreenIcon exit={fullscreen} />
          </button>
        </div>
      </div>

      <figcaption className="video-player__caption">
        <span className="video-player__heading">
          <strong>{title}</strong>
          {durationLabel && <span className="pill">{durationLabel}</span>}
        </span>
        {caption && <span className="video-player__desc">{caption}</span>}
      </figcaption>
    </figure>
  );
}
