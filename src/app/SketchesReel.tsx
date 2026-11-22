"use client";

import { useRef, useState, useEffect, useCallback, useSyncExternalStore, type MouseEvent } from "react";

export interface SketchItem {
  id: string;
  video?: string;
  isImage?: boolean;
  image?: string;
  label: string;
  poster?: string;
  posterTime?: number;
  aspect: number;
}

interface SketchesReelProps {
  sketches: SketchItem[];
  onOpenSketch: (sketch: SketchItem) => void;
}

function subscribeFinePointer(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(hover: hover) and (pointer: fine)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

export default function SketchesReel({ sketches, onOpenSketch }: SketchesReelProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const hasDraggedRef = useRef(false);
  const [currentIndex, setCurrentIndex] = useState(1);
  const [scrollProgress, setScrollProgress] = useState(0); // 0 to 1
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );

  const updateProgress = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) {
      setCurrentIndex(1);
      setScrollProgress(0);
      return;
    }
    const ratio = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));
    setScrollProgress(ratio);
    const idx = Math.min(sketches.length, Math.max(1, Math.round(ratio * (sketches.length - 1)) + 1));
    setCurrentIndex(idx);
  }, [sketches.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", updateProgress, { passive: true });
    return () => track.removeEventListener("scroll", updateProgress);
  }, [updateProgress]);

  const scrollByAmount = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const amount = trackRef.current.clientWidth * 0.7;
    trackRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    setIsMouseDown(true);
    hasDraggedRef.current = false;
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeft(trackRef.current.scrollLeft);
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    }
  };

  const handleMouseLeave = () => {
    setIsMouseDown(false);
    setIsHovered(false);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    }

    if (!isMouseDown) return;
    if (!track) return;

    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;

    // If mouse has moved more than 5px, mark as drag to prevent onClick trigger
    if (Math.abs(walk) > 5) {
      hasDraggedRef.current = true;
    }

    track.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="w-full flex flex-col gap-4 relative">
      {/* Fixed Viewport Drag Cursor Badge */}
      {isFinePointer && (
        <div
          ref={cursorRef}
          className="pointer-events-none fixed top-0 left-0 z-[350] transition-opacity duration-150"
          style={{
            opacity: isHovered ? 1 : 0,
            transform: "translate3d(-9999px, -9999px, 0) translate(-50%, -50%)",
          }}
        >
          <div className="bg-[#FF5F1F] text-white font-mono text-[10px] font-bold tracking-[0.25em] uppercase px-4 py-2 rounded-sm whitespace-nowrap flex items-center gap-1.5">
            <span>‹</span>
            <span>{isMouseDown ? "HOLD" : "DRAG"}</span>
            <span>›</span>
          </div>
        </div>
      )}

      {/* Reel Track */}
      <div
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="w-full overflow-x-auto no-scrollbar flex gap-4 md:gap-6 px-[18px] select-none [@media(hover:hover)_and_(pointer:fine)]:cursor-none cursor-grab"
        style={{ scrollBehavior: isMouseDown ? "auto" : "smooth" }}
      >
        {sketches.map((sketch) => (
          <ReelCard
            key={sketch.id}
            sketch={sketch}
            onOpen={() => {
              if (!hasDraggedRef.current) {
                onOpenSketch(sketch);
              }
            }}
          />
        ))}
      </div>

      {/* Control bar with branded custom scroll progress indicator */}
      <div className="px-[18px] flex items-center justify-between font-mono text-xs select-none">
        <div className="flex items-center gap-3 text-black/60">
          <span className="text-[#FF5F1F] font-bold">⬡</span>
          <span className="tracking-[0.3em] uppercase">
            [ {String(currentIndex).padStart(2, "0")} / {String(sketches.length).padStart(2, "0")} ]
          </span>
        </div>

        {/* Custom Brand Progress Line */}
        <div className="flex-1 max-w-[160px] sm:max-w-[240px] md:max-w-[340px] h-[3px] bg-black/10 relative overflow-hidden rounded-full mx-4">
          <div
            className="h-full bg-[#FF5F1F] transition-all duration-150 rounded-full"
            style={{ width: `${Math.max(8, scrollProgress * 100)}%` }}
          />
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollByAmount("left")}
            className="px-3 py-1.5 border border-black/10 hover:border-[#FF5F1F] hover:text-[#FF5F1F] transition-colors duration-200 tracking-[0.2em] bg-white/40 backdrop-blur-xs"
            aria-label="Previous sketch"
          >
            [ ← ]
          </button>
          <button
            onClick={() => scrollByAmount("right")}
            className="px-3 py-1.5 border border-black/10 hover:border-[#FF5F1F] hover:text-[#FF5F1F] transition-colors duration-200 tracking-[0.2em] bg-white/40 backdrop-blur-xs"
            aria-label="Next sketch"
          >
            [ → ]
          </button>
        </div>
      </div>
    </div>
  );
}

function ReelCard({ sketch, onOpen }: { sketch: SketchItem; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (!sketch.isImage && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (!sketch.isImage && videoRef.current) {
      videoRef.current.pause();
      if (sketch.posterTime !== undefined) {
        videoRef.current.currentTime = sketch.posterTime;
      }
    }
  };

  return (
    <div
      onClick={onOpen}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden bg-black rounded-sm shrink-0 [@media(hover:hover)_and_(pointer:fine)]:cursor-none cursor-pointer h-[280px] md:h-[400px] transition-transform duration-300 hover:scale-[1.01]"
      style={{ aspectRatio: sketch.aspect }}
    >
      {sketch.isImage ? (
        <img
          src={sketch.image}
          alt={sketch.label}
          className="w-full h-full object-cover pointer-events-none"
        />
      ) : (
        <video
          ref={videoRef}
          src={sketch.video}
          poster={sketch.poster}
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover pointer-events-none"
        />
      )}

      {/* Expand indicator */}
      <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-sm border border-white/10">
          <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-white/80">
            EXPAND ⬡
          </span>
        </div>
      </div>

      {/* Permanent subtle bottom scrim */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none z-[5]" />

      {/* Label */}
      <div className="absolute bottom-4 left-4 z-10">
        <p className="font-mono text-[9px] md:text-[10px] tracking-[0.35em] uppercase text-white/75 group-hover:text-white/95 transition-colors duration-300">
          <span className="text-[#FF5F1F]/70 group-hover:text-[#FF5F1F] transition-colors duration-300 mr-1.5">⬡</span>
          {sketch.label}
        </p>
      </div>
    </div>
  );
}
