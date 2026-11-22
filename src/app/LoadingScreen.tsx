"use client";

import { useEffect, useState, useRef, useSyncExternalStore } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const TARGET = "LSRSP";
const INITIAL_SCRAMBLE = ["X", "4", "K", "9", "M"];
const LETTER_EXIT_ORDER = [2, 0, 4, 1, 3];

// 8x5 render-bucket grid (40 tiles) with deterministic pseudo-random delays & rare orange flashes
const TILES = Array.from({ length: 40 }, (_, i) => {
  const hash = (i * 17 + 7) % 40;
  const delay = Math.round((hash / 39) * 460);
  const orangeFlash = (i * 13 + 3) % 6 === 0; // ~16% of tiles briefly blink #FF5F1F
  return { delay, orangeFlash };
});

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getShouldSkipSnapshot() {
  try {
    const seen = sessionStorage.getItem("lsrsp_intro_seen") === "true";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return seen || reducedMotion;
  } catch {
    return false;
  }
}

function getShouldSkipServerSnapshot() {
  return false;
}

interface LetterState {
  char: string;
  locked: boolean;
  glitched?: boolean;
  gone?: boolean;
}

export default function LoadingScreen() {
  const shouldSkip = useSyncExternalStore(
    subscribeReducedMotion,
    getShouldSkipSnapshot,
    getShouldSkipServerSnapshot
  );

  const [letters, setLetters] = useState<LetterState[]>(() =>
    INITIAL_SCRAMBLE.map((char) => ({ char, locked: false }))
  );
  const [started, setStarted] = useState(false);
  const [decodingBg, setDecodingBg] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lockedCountRef = useRef(0);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    if (shouldSkip && !isPlayingRef.current) {
      try {
        sessionStorage.setItem("lsrsp_intro_seen", "true");
      } catch {
        // ignore storage errors
      }
      return;
    }

    isPlayingRef.current = true;
    document.body.style.overflow = "hidden";

    // Start immediately on the first animation frame so no static SSR characters ever freeze on screen
    const startRaf = requestAnimationFrame(() => {
      setLetters(TARGET.split("").map(() => ({ char: randomChar(), locked: false })));
      setStarted(true);
    });

    // Scramble unlocked letters every 55ms
    const scramble = setInterval(() => {
      setLetters((prev) =>
        prev.map((l, i) =>
          i < lockedCountRef.current ? l : { ...l, char: randomChar() }
        )
      );
    }, 55);

    // Lock letters left→right with stagger
    const LOCK_START = 320;
    const STAGGER = 180;

    const locks = TARGET.split("").map((targetChar, i) =>
      setTimeout(() => {
        lockedCountRef.current = i + 1;
        setLetters((prev) => {
          const next = [...prev];
          next[i] = { char: targetChar, locked: true };
          return next;
        });
      }, LOCK_START + i * STAGGER)
    );

    // Phase 2: decode out LSRSP letter-by-letter (brief orange scramble -> vanish) alongside the 12x7 tile grid
    const decodeStartAt = LOCK_START + (TARGET.length - 1) * STAGGER + 340;
    const exitTimers: Array<ReturnType<typeof setTimeout>> = [];

    const startDecodeTimer = setTimeout(() => {
      clearInterval(scramble);
      setDecodingBg(true);

      LETTER_EXIT_ORDER.forEach((letterIdx, orderPos) => {
        const t1 = setTimeout(() => {
          setLetters((prev) => {
            const next = [...prev];
            next[letterIdx] = {
              char: randomChar(),
              locked: false,
              glitched: true,
              gone: false,
            };
            return next;
          });
        }, orderPos * 65);

        const t2 = setTimeout(() => {
          setLetters((prev) => {
            const next = [...prev];
            next[letterIdx] = {
              ...next[letterIdx],
              gone: true,
            };
            return next;
          });
        }, orderPos * 65 + 75);

        exitTimers.push(t1, t2);
      });

      // Wait for all 84 tiles to finish decoding (max delay 460ms + 240ms animation)
      const finishTimer = setTimeout(() => {
        try {
          sessionStorage.setItem("lsrsp_intro_seen", "true");
        } catch {
          // ignore storage errors
        }
        setHidden(true);
        document.body.style.overflow = "";
      }, 760);

      exitTimers.push(finishTimer);
    }, decodeStartAt);

    return () => {
      cancelAnimationFrame(startRaf);
      clearInterval(scramble);
      locks.forEach(clearTimeout);
      clearTimeout(startDecodeTimer);
      exitTimers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, [shouldSkip]);

  if ((shouldSkip && !started) || hidden) return null;

  return (
    <div
      className="fixed inset-0 z-[500] pointer-events-none flex items-center justify-center"
      aria-hidden="true"
    >
      {/* 8x5 black render-bucket tile grid with rare #FF5F1F decode flashes */}
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-5">
        {TILES.map((tile, i) => (
          <div
            key={i}
            className="bg-black w-full h-full"
            style={{
              transform: "scale(1.02)",
              animation: decodingBg
                ? `${tile.orangeFlash ? "tileOrangeDecode" : "tileDecode"} 240ms cubic-bezier(0.22, 1, 0.36, 1) ${tile.delay}ms forwards`
                : "none",
              willChange: "opacity, transform",
            }}
          />
        ))}
      </div>

      {/* Decoded LSRSP title — dissolves letter-by-letter with orange scramble */}
      <div
        className="relative z-10 font-primary uppercase leading-none tracking-tight flex transition-opacity duration-150"
        style={{
          fontSize: "clamp(64px, 12vw, 180px)",
          opacity: started ? 1 : 0,
        }}
      >
        {letters.map((l, i) => (
          <span
            key={i}
            style={{
              color: l.locked ? "#ffffff" : "#FF5F1F",
              opacity: l.gone ? 0 : 1,
              transition: l.locked ? "color 0.08s ease-out" : "none",
              display: "inline-block",
              minWidth: "0.6em",
              textAlign: "center",
            }}
          >
            {l.char}
          </span>
        ))}
      </div>
    </div>
  );
}
