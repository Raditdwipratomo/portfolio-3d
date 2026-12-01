import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  ChevronUp,
  ListMusic,
  Pause,
  Play,
  Plus,
  Repeat,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { favoriteTracks } from "../constants";
import { createSynthPlayer } from "../utils/spaceSynth";

const DEFAULT_BARS = [0.28, 0.52, 0.36, 0.44];

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
};

const parseTitleFromFile = (filename) =>
  filename
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .trim() || "Untitled track";

/**
 * Custom hairline scrubber / volume bar with pointer drag and keyboard support.
 */
const PrecisionSlider = ({
  value,
  max,
  onChange,
  label,
  className = "w-full",
  trackHeight = "h-1.5",
}) => {
  const trackRef = useRef(null);
  const safeMax = max > 0 ? max : 1;
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100));

  const updateFromClientX = (clientX) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    onChange(ratio * safeMax);
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore synthetic pointer events
    }
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (e.buttons !== 1) return;
    updateFromClientX(e.clientX);
  };

  const handleKeyDown = (e) => {
    const step = safeMax * 0.05;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      onChange(Math.min(safeMax, value + step));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      onChange(Math.max(0, value - step));
    }
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(safeMax * 100) / 100}
      aria-valuenow={Math.round(value * 100) / 100}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onKeyDown={handleKeyDown}
      className={`group relative flex items-center py-2 cursor-pointer touch-none focus:outline-none ${className}`}
    >
      <div className={`w-full ${trackHeight} rounded-full bg-white/12 overflow-hidden`}>
        <div
          className="h-full bg-white transition-[width] duration-75"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity pointer-events-none"
        style={{ left: `${percent}%` }}
      />
    </div>
  );
};

const MiniVinylIcon = ({ isPlaying, accent }) => (
  <div
    className="relative size-7 shrink-0 rounded-full border border-white/20 bg-[#08090c] flex items-center justify-center motion-safe:animate-vinyl"
    style={{
      animationPlayState: isPlaying ? "running" : "paused",
      backgroundImage:
        "repeating-radial-gradient(circle, #0b0c10 0px, #0b0c10 2px, #191c26 2.5px, #0b0c10 3px)",
    }}
    aria-hidden="true"
  >
    <div
      className="size-2.5 rounded-full flex items-center justify-center border border-white/25"
      style={{ backgroundColor: accent }}
    >
      <div className="size-0.5 rounded-full bg-black" />
    </div>
  </div>
);

const AudioBars = ({ bars, isPlaying }) => (
  <div className="flex items-end gap-[2.5px] h-3.5 w-4 shrink-0" aria-hidden="true">
    {bars.map((level, idx) => (
      <span
        key={idx}
        className="w-[2.5px] rounded-full bg-white transition-[height,opacity] duration-100"
        style={{
          height: isPlaying ? `${Math.round(Math.max(0.24, level) * 100)}%` : "25%",
          opacity: isPlaying ? 0.9 : 0.32,
        }}
      />
    ))}
  </div>
);

/**
 * Interactive turntable platter bay with grooved vinyl disc, specular sheen,
 * brushed platter ring, and mechanical tonearm pivoting onto the record.
 */
const TurntableDeck = ({ isPlaying, trackTitle, accent, onTogglePlay }) => (
  <div className="relative h-36 w-full rounded-xl bg-[#0b0c11] border border-white/[0.08] shadow-[inset_0_2px_12px_rgba(0,0,0,0.85)] overflow-hidden flex items-center justify-center select-none">
    {/* Subtle brushed metal grain & corner screws */}
    <span className="absolute top-2 left-2 size-1.5 rounded-full bg-white/10" aria-hidden="true" />
    <span className="absolute top-2 right-2 size-1.5 rounded-full bg-white/10" aria-hidden="true" />
    <span className="absolute bottom-2 left-2 size-1.5 rounded-full bg-white/10" aria-hidden="true" />
    <span className="absolute bottom-2 right-2 size-1.5 rounded-full bg-white/10" aria-hidden="true" />

    {/* Strobe / speed indicator LED */}
    <div className="absolute bottom-2.5 left-3.5 flex items-center gap-1.5" aria-hidden="true">
      <span
        className={`size-1.5 rounded-full transition-all duration-300 ${
          isPlaying
            ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
            : "bg-neutral-600"
        }`}
      />
      <span className="text-[10px] tracking-tight text-neutral-500 font-mono">
        {isPlaying ? "33 rpm" : "idle"}
      </span>
    </div>

    {/* Turntable Platter + Vinyl */}
    <button
      type="button"
      onClick={onTogglePlay}
      aria-label={isPlaying ? "Pause turntable" : "Play turntable"}
      className="relative size-[126px] -translate-x-2 rounded-full p-1 bg-gradient-to-b from-neutral-700/40 via-neutral-900 to-neutral-800/50 border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.8)] cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
    >
      {/* Dotted platter strobe rim */}
      <div
        className="absolute inset-[2px] rounded-full border border-dashed border-white/15 pointer-events-none"
        aria-hidden="true"
      />

      {/* Spinning vinyl disc */}
      <div
        className="relative w-full h-full rounded-full flex items-center justify-center motion-safe:animate-vinyl shadow-inner"
        style={{
          animationPlayState: isPlaying ? "running" : "paused",
          backgroundImage:
            "repeating-radial-gradient(circle at center, #08090c 0px, #08090c 2px, #161822 3px, #08090c 4px)",
        }}
      >
        {/* Rotating vinyl specular sheen */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none opacity-60"
          style={{
            background:
              "conic-gradient(from 35deg, transparent 0deg, rgba(255,255,255,0.13) 26deg, transparent 58deg, transparent 180deg, rgba(255,255,255,0.08) 210deg, transparent 245deg)",
          }}
        />

        {/* Vinyl center paper label */}
        <div
          className="relative size-10 rounded-full border border-black/40 shadow-sm flex flex-col items-center justify-center px-1"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${accent}, #181a24 90%)`,
          }}
        >
          <span className="text-[7px] font-medium text-white/90 truncate max-w-[28px] leading-none">
            {trackTitle.slice(0, 6)}
          </span>
          {/* Chrome center spindle */}
          <div className="mt-0.5 size-2 rounded-full bg-neutral-200 border border-neutral-600 shadow-inner" />
        </div>
      </div>
    </button>

    {/* Mechanical Tonearm Assembly */}
    <div className="absolute top-4 right-7 pointer-events-none" aria-hidden="true">
      {/* Gimbal base mount */}
      <div className="relative size-7 rounded-full bg-gradient-to-b from-neutral-500 to-neutral-800 border border-white/20 shadow-md flex items-center justify-center">
        <div className="size-3.5 rounded-full bg-neutral-900 border border-white/15" />

        {/* Pivoting arm */}
        <motion.div
          animate={{ rotate: isPlaying ? 38 : -2 }}
          transition={{ type: "spring", stiffness: 130, damping: 18 }}
          style={{ transformOrigin: "50% 6px" }}
          className="absolute top-[8px] left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          {/* Counterweight above pivot */}
          <div className="-mt-2.5 w-3 h-2 rounded-xs bg-gradient-to-r from-neutral-400 to-neutral-600 border border-white/20" />
          {/* Tonearm shaft */}
          <div className="w-[3px] h-[68px] bg-gradient-to-r from-neutral-300 via-neutral-500 to-neutral-300 rounded-full shadow" />
          {/* Angled headshell & cartridge */}
          <div className="-mt-1 -translate-x-1 rotate-[20deg] w-2.5 h-3.5 rounded-xs bg-neutral-200 border border-neutral-500 shadow flex items-end justify-center pb-0.5">
            <span className="w-1 h-1 rounded-full bg-neutral-900" />
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

const MusicPlayer = () => {
  const [tracks, setTracks] = useState(favoriteTracks);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [awaitingUnlock, setAwaitingUnlock] = useState(false);
  const [isLooping, setIsLooping] = useState(true);
  const [volume, setVolume] = useState(0.42);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(favoriteTracks[0]?.duration ?? 0);
  const [eqBars, setEqBars] = useState(DEFAULT_BARS);
  const [showQueue, setShowQueue] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const wrapperRef = useRef(null);
  const fileInputRef = useRef(null);
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const analyserRef = useRef(null);
  const synthRef = useRef(null);
  const loadedAudioIdRef = useRef(null);
  const playRequestIdRef = useRef(0);
  const synthElapsedRef = useRef(0);
  const uploadedUrlsRef = useRef(new Set());
  const volumeRef = useRef(0.42);
  const isMutedRef = useRef(false);
  const userPausedRef = useRef(false);
  const awaitingAutoStartRef = useRef(true);

  const currentTrack = tracks[activeIndex] ?? tracks[0];
  const isSynthTrack = Boolean(currentTrack && !currentTrack.src);
  const activeAccent = currentTrack?.accent ?? "#7a57db";

  const ensureAudioGraph = useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current) {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;

      masterGain.gain.value = isMutedRef.current ? 0 : volumeRef.current;
      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      audioCtxRef.current = ctx;
      masterGainRef.current = masterGain;
      analyserRef.current = analyser;
      synthRef.current = createSynthPlayer(ctx, masterGain);
    }

    if (audioCtxRef.current.state === "suspended") {
      try {
        await audioCtxRef.current.resume();
      } catch {
        // Browser blocked resume prior to user gesture
      }
    }
    return audioCtxRef.current;
  }, []);

  const stopAllSources = useCallback(() => {
    playRequestIdRef.current += 1;
    synthRef.current?.stop();
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  const startTrack = useCallback(
    async (track, offsetSeconds = 0, { isAutoplay = false } = {}) => {
      if (!track) return;
      setErrorMsg("");

      const reqId = ++playRequestIdRef.current;

      if (!track.src) {
        const ctx = await ensureAudioGraph();
        if (playRequestIdRef.current !== reqId) return;
        if (isAutoplay && ctx && ctx.state !== "running") {
          awaitingAutoStartRef.current = true;
          setAwaitingUnlock(true);
          return;
        }
        if (audioRef.current) {
          audioRef.current.pause();
        }
        synthElapsedRef.current = offsetSeconds;
        synthRef.current?.start(track.synthPreset, offsetSeconds);
        setIsPlaying(true);
        return;
      }

      synthRef.current?.stop();
      const audio = audioRef.current;
      if (!audio) return;

      if (loadedAudioIdRef.current !== track.id) {
        loadedAudioIdRef.current = track.id;
        audio.src = track.src;
      }
      if (offsetSeconds > 0) {
        audio.currentTime = offsetSeconds;
      }
      audio.volume = isMutedRef.current ? 0 : volumeRef.current;

      try {
        await audio.play();
        if (playRequestIdRef.current !== reqId) return;
        awaitingAutoStartRef.current = false;
        setAwaitingUnlock(false);
        setIsPlaying(true);
      } catch (err) {
        if (playRequestIdRef.current !== reqId) return;
        if (err?.name === "NotAllowedError" && isAutoplay) {
          awaitingAutoStartRef.current = true;
          setAwaitingUnlock(true);
          setIsPlaying(false);
        } else if (err?.name === "AbortError") {
          setIsPlaying(!audio.paused);
        } else {
          setIsPlaying(false);
          setErrorMsg("Unable to play audio file.");
        }
      }
    },
    [ensureAudioGraph]
  );

  const handleSelectTrack = useCallback(
    (index, autoPlay = true) => {
      const target = tracks[index];
      if (!target) return;
      setActiveIndex(index);
      synthElapsedRef.current = 0;
      setCurrentTime(0);
      setDuration(target.duration ?? 0);
      setErrorMsg("");

      if (autoPlay) {
        userPausedRef.current = false;
        awaitingAutoStartRef.current = false;
        setAwaitingUnlock(false);
        void startTrack(target, 0);
      } else {
        stopAllSources();
        setIsPlaying(false);
      }
    },
    [startTrack, stopAllSources, tracks]
  );

  const handlePlayPause = useCallback(() => {
    if (!currentTrack) return;
    awaitingAutoStartRef.current = false;
    setAwaitingUnlock(false);

    if (isPlaying) {
      userPausedRef.current = true;
      stopAllSources();
      setIsPlaying(false);
      return;
    }
    userPausedRef.current = false;
    void startTrack(currentTrack, currentTime);
  }, [currentTime, currentTrack, isPlaying, startTrack, stopAllSources]);

  const handleNext = useCallback(() => {
    if (tracks.length === 0) return;
    const nextIdx = (activeIndex + 1) % tracks.length;
    handleSelectTrack(nextIdx, isPlaying);
  }, [activeIndex, handleSelectTrack, isPlaying, tracks.length]);

  const handlePrev = useCallback(() => {
    if (tracks.length === 0) return;
    if (currentTime > 3) {
      synthElapsedRef.current = 0;
      setCurrentTime(0);
      if (isPlaying) void startTrack(currentTrack, 0);
      return;
    }
    const prevIdx = (activeIndex - 1 + tracks.length) % tracks.length;
    handleSelectTrack(prevIdx, isPlaying);
  }, [activeIndex, currentTime, currentTrack, handleSelectTrack, isPlaying, startTrack, tracks.length]);

  const handleSeek = (nextTime) => {
    synthElapsedRef.current = nextTime;
    setCurrentTime(nextTime);
    if (!currentTrack) return;

    if (currentTrack.src && audioRef.current) {
      audioRef.current.currentTime = nextTime;
    } else if (isPlaying) {
      synthRef.current?.start(currentTrack.synthPreset, nextTime);
    }
  };

  const applyVolume = useCallback((nextVol, muted) => {
    const effective = muted ? 0 : nextVol;
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(effective, audioCtxRef.current.currentTime, 0.03);
    }
    if (audioRef.current) {
      audioRef.current.volume = effective;
    }
  }, []);

  const handleVolumeChange = (nextVol) => {
    const clamped = Math.min(1, Math.max(0, nextVol));
    const nextMuted = clamped === 0;
    volumeRef.current = clamped;
    isMutedRef.current = nextMuted;
    setVolume(clamped);
    setIsMuted(nextMuted);
    applyVolume(clamped, nextMuted);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    applyVolume(volume, nextMuted);
  };

  const handleUploadFiles = (e) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    const newTracks = files.map((file, idx) => {
      const blobUrl = URL.createObjectURL(file);
      uploadedUrlsRef.current.add(blobUrl);
      return {
        id: `custom-${Date.now()}-${idx}`,
        title: parseTitleFromFile(file.name),
        artist: "Local audio file",
        src: blobUrl,
        duration: 0,
        accent: "#33c2cc",
        isCustom: true,
      };
    });

    const firstNewIndex = tracks.length;
    setTracks((prev) => [...prev, ...newTracks]);
    setActiveIndex(firstNewIndex);
    synthElapsedRef.current = 0;
    setCurrentTime(0);
    setDuration(0);
    void startTrack(newTracks[0], 0);
  };

  const handleRemoveCustomTrack = (indexToRemove) => {
    const target = tracks[indexToRemove];
    if (!target?.isCustom) return;

    const nextTracks = tracks.filter((_, idx) => idx !== indexToRemove);
    if (target.src) {
      URL.revokeObjectURL(target.src);
      uploadedUrlsRef.current.delete(target.src);
    }

    if (indexToRemove === activeIndex) {
      stopAllSources();
      setIsPlaying(false);
      loadedAudioIdRef.current = null;
      const fallbackIdx = Math.min(indexToRemove, nextTracks.length - 1);
      setTracks(nextTracks);
      setActiveIndex(fallbackIdx);
      synthElapsedRef.current = 0;
      setCurrentTime(0);
      setDuration(nextTracks[fallbackIdx]?.duration ?? 0);
      return;
    }

    setTracks(nextTracks);
    if (indexToRemove < activeIndex) {
      setActiveIndex((prev) => Math.max(0, prev - 1));
    }
  };

  useEffect(() => {
    if (!isPlaying || !isSynthTrack) return undefined;

    const trackDur = currentTrack?.duration ?? 96;
    const interval = setInterval(() => {
      const next = synthElapsedRef.current + 0.25;
      if (next < trackDur) {
        synthElapsedRef.current = next;
        setCurrentTime(next);
        return;
      }
      if (isLooping) {
        synthElapsedRef.current = 0;
        setCurrentTime(0);
        return;
      }
      const nextIdx = (activeIndex + 1) % tracks.length;
      handleSelectTrack(nextIdx, true);
    }, 250);

    return () => clearInterval(interval);
  }, [activeIndex, currentTrack, handleSelectTrack, isLooping, isPlaying, isSynthTrack, tracks.length]);

  useEffect(() => {
    if (!isPlaying) return undefined;

    let rafId = 0;
    const buffer = analyserRef.current
      ? new Uint8Array(analyserRef.current.frequencyBinCount)
      : null;

    const sampleEq = (timestamp) => {
      if (isSynthTrack && analyserRef.current && buffer) {
        analyserRef.current.getByteFrequencyData(buffer);
        const nextBars = [1, 3, 6, 10].map((bin, i) => {
          const val = (buffer[bin] ?? 0) / 255;
          const fallbackWave = 0.25 + 0.12 * Math.sin(timestamp / 180 + i * 1.4);
          return val > 0.04 ? Math.min(1, val * 1.25) : fallbackWave;
        });
        setEqBars(nextBars);
      } else {
        const nextBars = [0, 1, 2, 3].map((i) =>
          Math.min(
            0.96,
            Math.max(
              0.24,
              0.48 +
                0.28 * Math.sin(timestamp / (210 + i * 50) + i * 1.35) +
                0.16 * Math.cos(timestamp / 145 + i * 2.1)
            )
          )
        );
        setEqBars(nextBars);
      }
      rafId = requestAnimationFrame(sampleEq);
    };

    rafId = requestAnimationFrame(sampleEq);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isSynthTrack]);

  useEffect(() => {
    if (!isExpanded) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsExpanded(false);
    };
    const handleOutsideClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsExpanded(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handleOutsideClick);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [isExpanded]);

  useEffect(() => {
    let cancelled = false;
    const tryImmediateAutoplay = async () => {
      if (cancelled || userPausedRef.current || !awaitingAutoStartRef.current) return;
      if (audioRef.current && !audioRef.current.paused) {
        awaitingAutoStartRef.current = false;
        setAwaitingUnlock(false);
        setIsPlaying(true);
        return;
      }
      await startTrack(favoriteTracks[0], 0, { isAutoplay: true });
    };

    void tryImmediateAutoplay();
    return () => {
      cancelled = true;
    };
  }, [startTrack]);

  useEffect(() => {
    if (!awaitingUnlock) return undefined;

    const handleUnlock = (e) => {
      if (userPausedRef.current) {
        awaitingAutoStartRef.current = false;
        setAwaitingUnlock(false);
        return;
      }
      if (wrapperRef.current?.contains(e.target)) return;

      awaitingAutoStartRef.current = false;
      setAwaitingUnlock(false);
      void startTrack(currentTrack, currentTrack?.src ? audioRef.current?.currentTime ?? 0 : synthElapsedRef.current);
    };

    window.addEventListener("pointerdown", handleUnlock);
    window.addEventListener("keydown", handleUnlock);
    window.addEventListener("touchstart", handleUnlock, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handleUnlock);
      window.removeEventListener("keydown", handleUnlock);
      window.removeEventListener("touchstart", handleUnlock);
    };
  }, [awaitingUnlock, currentTrack, startTrack]);

  useEffect(() => {
    const urls = uploadedUrlsRef.current;
    return () => {
      synthRef.current?.dispose();
      synthRef.current = null;
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
      audioCtxRef.current = null;
      masterGainRef.current = null;
      analyserRef.current = null;
      for (const url of urls) {
        URL.revokeObjectURL(url);
      }
    };
  }, []);

  const safeDuration = duration > 0 ? duration : 1;

  return (
    <div
      ref={wrapperRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40"
    >
      <audio
        ref={audioRef}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const dur = e.currentTarget.duration;
          if (Number.isFinite(dur) && dur > 0) setDuration(dur);
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => {
          if (!isSynthTrack) setIsPlaying(false);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          if (isLooping && audioRef.current) {
            audioRef.current.currentTime = 0;
            void audioRef.current.play();
          } else {
            handleNext();
          }
        }}
        onError={() => {
          setIsPlaying(false);
          setErrorMsg("Audio file unavailable. Drop an .mp3 in public/music/ or pick a synth track.");
        }}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        multiple
        className="hidden"
        onChange={handleUploadFiles}
        aria-label="Upload audio tracks"
      />

      <AnimatePresence mode="wait" initial={false}>
        {!isExpanded ? (
          <motion.div
            key="collapsed-capsule"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5 pl-2 pr-2 py-1.5 rounded-full border border-white/12 bg-[#0c0d12]/95 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.65)] max-w-[calc(100vw-2rem)]"
          >
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              aria-expanded={false}
              aria-label="Open turntable player"
              className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer group"
            >
              <MiniVinylIcon isPlaying={isPlaying} accent={activeAccent} />
              <div className="min-w-0 max-w-[8rem] sm:max-w-[10.5rem]">
                <p className="text-xs font-medium text-neutral-100 truncate group-hover:text-white transition-colors">
                  {currentTrack?.title}
                </p>
                <p className="text-[11px] text-neutral-400 truncate">
                  {isPlaying
                    ? currentTrack?.artist
                    : awaitingUnlock
                      ? "Click anywhere to play"
                      : "Play music"}
                </p>
              </div>
              {isPlaying && <AudioBars bars={eqBars} isPlaying={isPlaying} />}
            </button>

            <button
              type="button"
              onClick={handlePlayPause}
              aria-label={isPlaying ? "Pause music" : "Play music"}
              className="size-7 shrink-0 rounded-full flex items-center justify-center bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="size-3.5 fill-current" />
              ) : (
                <Play className="size-3.5 fill-current translate-x-[0.5px]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              aria-expanded={false}
              aria-label="Expand turntable player"
              className="p-1 shrink-0 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronUp className="size-4" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="expanded-deck"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            role="region"
            aria-label="Turntable music player"
            className="w-[calc(100vw-2rem)] max-w-[308px] rounded-2xl border border-white/12 bg-[#12131a]/96 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.75)] p-3.5 text-neutral-100"
          >
            {/* Top chassis header */}
            <div className="flex items-center justify-between mb-2.5 px-0.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-medium text-neutral-300">Turntable</span>
                <AudioBars bars={eqBars} isPlaying={isPlaying} />
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowQueue((prev) => !prev)}
                  aria-expanded={showQueue}
                  aria-label="Toggle playlist queue"
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                    showQueue
                      ? "bg-white text-black font-medium"
                      : "text-neutral-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <ListMusic className="size-3.5" />
                  <span>{tracks.length}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  aria-label="Minimize music player"
                  className="p-1 rounded-md text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronDown className="size-4" />
                </button>
              </div>
            </div>

            {/* Turntable Bay */}
            <TurntableDeck
              isPlaying={isPlaying}
              trackTitle={currentTrack?.title ?? ""}
              accent={activeAccent}
              onTogglePlay={handlePlayPause}
            />

            {/* Track Info & Custom Scrubber */}
            <div className="mt-3 px-0.5">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-medium text-white truncate">
                  {currentTrack?.title}
                </p>
                <span className="text-[11px] text-neutral-400 tabular-nums shrink-0">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>
              <p className="text-xs text-neutral-400 truncate mt-0.5">
                {currentTrack?.artist}
              </p>

              <PrecisionSlider
                value={Math.min(currentTime, safeDuration)}
                max={safeDuration}
                onChange={handleSeek}
                label="Seek track position"
                className="mt-1"
                trackHeight="h-1"
              />
            </div>

            {errorMsg && (
              <p className="mt-1.5 text-xs text-coral bg-coral/10 border border-coral/25 rounded-lg px-2.5 py-1.5">
                {errorMsg}
              </p>
            )}

            {/* Monochrome Transport Bar */}
            <div className="flex items-center justify-between mt-1 pt-2 border-t border-white/[0.07]">
              <button
                type="button"
                onClick={() => setIsLooping((prev) => !prev)}
                aria-label={isLooping ? "Disable repeat" : "Enable repeat"}
                aria-pressed={isLooping}
                title={isLooping ? "Repeat current track" : "Advance through playlist"}
                className={`relative p-1.5 rounded-md transition-colors cursor-pointer ${
                  isLooping
                    ? "text-white bg-white/10"
                    : "text-neutral-500 hover:text-neutral-200"
                }`}
              >
                <Repeat className="size-3.5" />
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous track"
                  className="p-2 rounded-full text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <SkipBack className="size-4 fill-current" />
                </button>

                <button
                  type="button"
                  onClick={handlePlayPause}
                  aria-label={isPlaying ? "Pause music" : "Play music"}
                  className="size-9 rounded-full flex items-center justify-center bg-white text-black shadow-[0_4px_14px_rgba(255,255,255,0.2)] hover:bg-neutral-200 active:scale-95 transition cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="size-4 fill-current" />
                  ) : (
                    <Play className="size-4 fill-current translate-x-[1px]" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next track"
                  className="p-2 rounded-full text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <SkipForward className="size-4 fill-current" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  className="p-1.5 rounded-md text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="size-3.5 text-neutral-500" />
                  ) : (
                    <Volume2 className="size-3.5" />
                  )}
                </button>
                <PrecisionSlider
                  value={isMuted ? 0 : volume}
                  max={1}
                  onChange={handleVolumeChange}
                  label="Volume"
                  className="w-12"
                  trackHeight="h-1"
                />
              </div>
            </div>

            {/* Collapsible Queue Drawer */}
            <AnimatePresence initial={false}>
              {showQueue && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 pt-2.5 border-t border-white/[0.08]">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-neutral-300">
                        Playlist ({tracks.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1 text-xs text-neutral-200 hover:text-white bg-white/10 hover:bg-white/15 px-2 py-0.5 rounded-md transition-colors cursor-pointer"
                      >
                        <Plus className="size-3" />
                        Add MP3
                      </button>
                    </div>

                    <ul className="space-y-1 max-h-40 overflow-y-auto pr-0.5 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent]">
                      {tracks.map((track, idx) => {
                        const isCurrent = idx === activeIndex;
                        return (
                          <li key={track.id} className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleSelectTrack(idx, true)}
                              className={`flex-1 min-w-0 flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-left transition-colors cursor-pointer ${
                                isCurrent
                                  ? "bg-white/12 text-white"
                                  : "text-neutral-400 hover:bg-white/[0.06] hover:text-neutral-200"
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-medium truncate">{track.title}</p>
                                <p className="text-[11px] text-neutral-400 truncate">
                                  {track.artist}
                                </p>
                              </div>
                              {isCurrent && (
                                <span
                                  className={`size-1.5 shrink-0 rounded-full ${
                                    isPlaying ? "bg-emerald-400 animate-pulse" : "bg-white/60"
                                  }`}
                                />
                              )}
                            </button>
                            {track.isCustom && (
                              <button
                                type="button"
                                onClick={() => handleRemoveCustomTrack(idx)}
                                aria-label={`Remove ${track.title}`}
                                className="p-1.5 rounded-lg text-neutral-500 hover:text-coral hover:bg-white/5 transition-colors cursor-pointer"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MusicPlayer;
