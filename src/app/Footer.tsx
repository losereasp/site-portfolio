"use client";

import LocalTime from "./LocalTime";
import { useLanguage } from "./context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-[#F0F0EE] text-black py-20 px-8 md:px-16 flex flex-col lg:flex-row justify-between items-stretch gap-16">
      {/* Left Block */}
      <div className="flex flex-col w-full lg:w-5/12">
        <h2 className="font-primary leading-[0.85] text-[15vw] lg:text-[6.5vw] uppercase mb-4 tracking-normal text-[#FF5F1F]">
          Iaroslav <br/>Marchenkov
        </h2>
        <p className="font-mono text-lg md:text-2xl tracking-wide text-black/60 font-light">
          {t.footer.jobTitle}
        </p>
      </div>

      {/* Middle Block (Quote) & Vertical Divider */}
      <div className="flex flex-col lg:flex-row w-full lg:w-7/12 gap-8 lg:gap-10 xl:gap-14 min-w-0">
        
        <div className="flex flex-col flex-1 min-w-0 justify-center h-full xl:py-6">
          <div className="font-mono text-xl md:text-2xl xl:text-[1.75rem] leading-[1.55] tracking-wider text-black/70 uppercase font-light">
            <p className="max-w-xl mb-6 lg:mb-8">
              {t.footer.quote}
            </p>
          </div>
          
          <div>
            <div className="w-[120px] h-[2px] bg-[#FF5F1F] opacity-40 mb-4 lg:mb-6"></div>
            <LocalTime />
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-center justify-between min-h-[240px] opacity-30 px-2 shrink-0">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V4M5 11l7-7 7 7"/></svg>
           <div className="w-[1px] flex-grow bg-black my-2"></div>
           <div className="w-[4px] h-[4px] bg-black rounded-full"></div>
        </div>

        {/* Right Block (Links) */}
        <div className="flex flex-col justify-start font-mono text-sm md:text-base font-bold tracking-widest uppercase items-start text-left shrink-0 pt-1">
          <a href="mailto:iaroslav@losereasp.com" className="mb-6 pb-1 border-b-[3px] border-[#FF5F1F] hover:text-[#FF5F1F] transition-colors inline-block w-fit">
            iaroslav@losereasp.com
          </a>
          <div className="flex flex-row gap-8">
            <div className="flex flex-col gap-3.5 items-start">
              <a href="https://t.me/losereasp" target="_blank" rel="noopener noreferrer" className="pb-1 border-b-[3px] border-black/20 hover:border-[#FF5F1F] hover:text-[#FF5F1F] transition-colors w-fit">TELEGRAM</a>
              <a href="https://www.artstation.com/losereasp" target="_blank" rel="noopener noreferrer" className="pb-1 border-b-[3px] border-black/20 hover:border-[#FF5F1F] hover:text-[#FF5F1F] transition-colors w-fit">ARTSTATION</a>
              <a href="https://www.behance.net/losereasp" target="_blank" rel="noopener noreferrer" className="pb-1 border-b-[3px] border-black/20 hover:border-[#FF5F1F] hover:text-[#FF5F1F] transition-colors w-fit">BEHANCE</a>
              <a href="https://vimeo.com/1175696148" target="_blank" rel="noopener noreferrer" className="pb-1 border-b-[3px] border-black/20 hover:border-[#FF5F1F] hover:text-[#FF5F1F] transition-colors w-fit">VIMEO REEL</a>
            </div>
            <div className="flex flex-col gap-3.5 items-start">
              <a href="https://www.instagram.com/yaroslav.losereasp/" target="_blank" rel="noopener noreferrer" className="pb-1 border-b-[3px] border-black/20 hover:border-[#FF5F1F] hover:text-[#FF5F1F] transition-colors w-fit">INSTAGRAM</a>
              <a href="https://www.threads.com/@yaroslav.losereasp" target="_blank" rel="noopener noreferrer" className="pb-1 border-b-[3px] border-black/20 hover:border-[#FF5F1F] hover:text-[#FF5F1F] transition-colors w-fit">THREADS</a>
              <a href="https://www.linkedin.com/in/losereasp/" target="_blank" rel="noopener noreferrer" className="pb-1 border-b-[3px] border-black/20 hover:border-[#FF5F1F] hover:text-[#FF5F1F] transition-colors w-fit">LINKEDIN</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
