"use client";

import { useRef } from "react";
import Link from "next/link";
import { useLanguage } from "./context/LanguageContext";
import type { Project } from "./data/projects";

interface ProjectCardProps {
  id: string;
  data: Project;
  onClick: (id: string) => void;
  className?: string;
  isFeatured?: boolean;
  /** Hide the idle-state title overlay (use when the hero art already carries a baked-in title/logo). Hover info still shows. */
  hideStaticTitle?: boolean;
}

export default function ProjectCard({ id, data, onClick, className = "", isFeatured = false, hideStaticTitle = false }: ProjectCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { lang } = useLanguage();

  const category = lang === 'ru' ? (data.categoryRu || data.category) : (data.categoryEn || data.category);
  const description = lang === 'ru' ? (data.descriptionRu || data.description) : (data.descriptionEn || data.description);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => { });
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      onClick(id);
    }
  };

  return (
    <Link
      href={`/work/${id}`}
      data-view-cursor
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative group overflow-hidden rounded-sm [@media(hover:hover)_and_(pointer:fine)]:cursor-none cursor-pointer block ${className}`}
    >
      {/* Base Image */}
      <img
        src={data.heroImage}
        alt={data.title}
        className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105"
      />

      {/* Hover Video */}
      {data.hoverVideo && (
        <video
          ref={videoRef}
          src={data.hoverVideo}
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        />
      )}

      {/* Permanent subtle bottom scrim for idle title legibility */}
      <div className="absolute inset-x-0 bottom-0 h-44 md:h-56 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none z-[5]" />

      {/* Overlay Content */}
      {isFeatured ? (
        <>
          {/* Static Title (fades on hover) */}
          {!hideStaticTitle && (
            <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 z-10 transition-opacity duration-300 group-hover:opacity-0">
              <p className="font-mono text-[10px] tracking-[0.35em] uppercase text-white/75 mb-2">{category || "Featured"}</p>
              <h3 className="font-primary text-4xl md:text-7xl uppercase leading-none text-white">{data.title}</h3>
              {/* Mobile software pills */}
              <div className="flex md:hidden flex-wrap gap-1.5 mt-3">
                {data.software.slice(0, 3).map((tag: string) => (
                  <span key={tag} className="font-mono text-[9px] tracking-widest uppercase px-2 py-0.5 border border-white/20 bg-black/40 text-white/80 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Hover Content */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-12 z-20">
            <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <p className="font-mono text-[10px] tracking-[0.35em] uppercase text-[#FF5F1F] mb-3">{category || "Featured"}</p>
              <h3 className="font-primary text-4xl md:text-7xl uppercase leading-none text-white mb-4">{data.title}</h3>
              <p className="font-mono text-sm leading-relaxed text-white/60 max-w-lg mb-6">{description}</p>
              <div className="flex flex-wrap gap-2">
                {data.software.map((tag: string) => (
                  <span key={tag} className="font-mono text-[10px] tracking-widest uppercase px-3 py-1 border border-white/30 text-white/70 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Default Overlay Content (Small Cards) */}
          {!hideStaticTitle && (
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10 transition-opacity duration-300 group-hover:opacity-0">
              <p className="font-mono text-[10px] tracking-[0.35em] uppercase text-white/75 mb-1">{category || "Project"}</p>
              <h3 className="font-primary text-3xl md:text-5xl uppercase leading-none text-white">{data.title}</h3>
              {/* Mobile software pills */}
              <div className="flex md:hidden flex-wrap gap-1.5 mt-2.5">
                {data.software.slice(0, 3).map((tag: string) => (
                  <span key={tag} className="font-mono text-[9px] tracking-widest uppercase px-2 py-0.5 border border-white/20 bg-black/40 text-white/80 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-10 z-20">
            <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <p className="font-mono text-[10px] tracking-[0.35em] uppercase text-[#FF5F1F] mb-2">{category || "Project"}</p>
              <h3 className="font-primary text-3xl md:text-5xl uppercase leading-none text-white mb-3">{data.title}</h3>
              <p className="font-mono text-xs leading-relaxed text-white/60 max-w-md mb-5">{description}</p>
              <div className="flex flex-wrap gap-2">
                {data.software.map((tag: string) => (
                  <span key={tag} className="font-mono text-[10px] tracking-widest uppercase px-3 py-1 border border-white/30 text-white/70 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </Link>
  );
}
