"use client";

import React, { useEffect, useRef, useState } from "react";

interface BreakdownVideoPlayerProps {
  src: string;
  title: string;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function BreakdownVideoPlayer({
  src,
  title,
  videoRef: externalRef,
}: BreakdownVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const internalRef = useRef<HTMLVideoElement>(null);
  const videoRef = externalRef ?? internalRef;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    const v = videoRef.current;
    if (!v) return;
    v.volume = val;
    if (val > 0) {
      v.muted = false;
      setIsMuted(false);
    } else {
      v.muted = true;
      setIsMuted(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!containerRef.current) return;
    if (document.fullscreenElement === containerRef.current) {
      document.exitFullscreen().catch(() => {});
    } else {
      containerRef.current.requestFullscreen().catch(() => {});
    }
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      className="relative aspect-video max-h-[85vh] w-full max-w-[1700px] mx-auto overflow-hidden rounded-sm group bg-black flex items-center justify-center select-none"
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={src}
        preload="metadata"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onVolumeChange={(e) => {
          setIsMuted(e.currentTarget.muted);
          setVolume(e.currentTarget.volume);
        }}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
          e.currentTarget.volume = volume;
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        className="w-full h-full object-contain cursor-pointer"
      />

      {/* Subtle hover/pause scrim */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30 transition-opacity duration-500 pointer-events-none ${
          isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
      />

      {/* Center Play Icon when paused */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:border-[#FF5F1F] group-hover:bg-black/40 transition-all duration-300">
            <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8 translate-x-[2px]">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* Top-Right REC HUD (matches Frost Core / Showcase player) */}
      <div
        className={`absolute top-6 right-6 md:top-10 md:right-10 flex items-center gap-3 z-20 pointer-events-none transition-opacity duration-500 ${
          isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
      >
        <div
          className={`w-2 h-2 md:w-3 md:h-3 rounded-full ${
            isPlaying ? "bg-[#FF5F1F] animate-pulse" : "bg-white/40"
          }`}
        />
        <span className="font-mono text-[10px] md:text-xs text-white uppercase tracking-[0.3em]">
          Breakdown // {isPlaying ? "Live" : "Paused"}
        </span>
      </div>

      {/* Bottom Controls Bar */}
      <div
        className={`absolute bottom-0 left-0 right-0 px-6 pb-5 pt-10 md:px-10 md:pb-8 flex flex-col gap-4 z-20 transition-opacity duration-500 ${
          isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scrub Bar */}
        <div className="relative w-full h-4 flex items-center group/scrub cursor-pointer">
          <div className="w-full h-[2px] group-hover/scrub:h-[4px] bg-white/20 transition-all duration-300 relative overflow-hidden">
            <div
              className="h-full bg-[#FF5F1F]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label={`${title} timeline`}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        {/* Bottom Controls Row */}
        <div className="flex items-center justify-between gap-4">
          {/* Left: Play/Pause + Timecode */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm border border-white/15 hover:border-[#FF5F1F] text-white hover:text-[#FF5F1F] flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <rect x="6" y="5" width="4" height="14" />
                  <rect x="14" y="5" width="4" height="14" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 translate-x-[1px]">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            <div className="flex flex-col">
              <span className="font-mono text-[10px] md:text-xs text-white/80 tracking-widest tabular-nums">
                {formatTime(currentTime)}{" "}
                <span className="text-white/30">/</span>{" "}
                <span className="text-white/50">{formatTime(duration)}</span>
              </span>
              <span className="hidden sm:block font-mono text-[9px] text-white/40 uppercase tracking-widest">
                {title} {"//"} Full Breakdown
              </span>
            </div>
          </div>

          {/* Right: Volume Pill + Fullscreen */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 group/vol bg-black/30 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full border border-white/15 hover:border-white/30 transition-all">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="text-white hover:text-[#FF5F1F] transition-colors cursor-pointer"
              >
                {isMuted || volume === 0 ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                )}
              </button>

              <div className="flex items-center gap-3 overflow-hidden max-w-0 group-hover/vol:max-w-[160px] transition-all duration-500 ease-out opacity-0 group-hover/vol:opacity-100">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  aria-label="Volume"
                  className="w-16 md:w-20 h-[2px] bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#FF5F1F]"
                />
                <span className="font-mono text-[9px] text-white/60 min-w-[28px] tabular-nums">
                  {Math.round((isMuted ? 0 : volume) * 100)}%
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm border border-white/15 hover:border-[#FF5F1F] text-white hover:text-[#FF5F1F] flex items-center justify-center transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
