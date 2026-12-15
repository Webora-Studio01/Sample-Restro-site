"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Crown,
  Sparkles,
} from "lucide-react";
import { BANQUET_MENUS, BENVENUTO_LETTER, BanquetMenu } from "@/data/menu";

// Synthesize a subtle, realistic paper-turn sound using Web Audio API
function playPageTurnSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const duration = 0.22;
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.12;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1200, ctx.currentTime);
    filter.Q.setValueAtTime(0.8, ctx.currentTime);

    noise.connect(filter);
    filter.connect(ctx.destination);
    noise.start();
    noise.onended = () => ctx.close();
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

interface PageProps {
  children: React.ReactNode;
  className?: string;
}

const BookPage = React.forwardRef<HTMLDivElement, PageProps>(
  ({ children, className = "" }, ref) => {
    return (
      <div
        ref={ref}
        className={`paper-texture relative h-full w-full overflow-hidden shadow-inner border-r border-[#231712]/10 ${className}`}
      >
        {children}
      </div>
    );
  }
);
BookPage.displayName = "BookPage";

function BanquetMenuPageContent({
  menu,
  pageNumber,
}: {
  menu: BanquetMenu;
  pageNumber: number;
}) {
  return (
    <div className="h-full flex flex-col justify-between p-5 sm:p-8 border-[6px] border-double border-[#231712]/20 m-2 sm:m-3 bg-[#FAF6F0]/90">
      <div>
        <div className="text-center border-b border-[#C59B4B]/50 pb-3 mb-4">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.12em] text-[#231712]">
            {menu.name}
          </h3>
          <p className="text-xs sm:text-sm tracking-[0.2em] text-[#6B1D2F] font-semibold mt-1">
            ({menu.style} {menu.pricePerPerson})
          </p>
        </div>

        <div className="space-y-4">
          {menu.categories.map((cat) => (
            <div key={cat.title}>
              <h4 className="font-serif text-base sm:text-lg font-bold tracking-[0.15em] text-[#3F4D36] text-center uppercase mb-1.5">
                {cat.title}
              </h4>
              {cat.subtitle && (
                <p className="text-[11px] sm:text-xs italic text-[#231712]/80 text-center mb-2">
                  {cat.subtitle}
                </p>
              )}
              <div className="space-y-2">
                {cat.items.map((item) => (
                  <div key={item.name} className="text-center">
                    <p className="text-xs sm:text-sm font-bold tracking-[0.08em] text-[#231712]">
                      {item.name}
                    </p>
                    {item.description && (
                      <p className="text-[11px] sm:text-xs italic text-[#231712]/75 leading-snug max-w-md mx-auto">
                        ({item.description})
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-[#C59B4B]/30 flex items-center justify-between text-[10px] text-[#231712]/50 tracking-widest uppercase">
        <span>La Regina</span>
        <span>Page {pageNumber}</span>
      </div>
    </div>
  );
}

export default function InteractiveBookMenu() {
  const flipBookRef = useRef<{
    pageFlip: () => {
      flipNext: () => void;
      flipPrev: () => void;
      getCurrentPageIndex: () => number;
    };
  } | null>(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const totalPages = 8;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleFlip = useCallback(
    (e: { data: number }) => {
      setCurrentPage(e.data);
      if (!isMuted) {
        playPageTurnSound();
      }
    },
    [isMuted]
  );

  const goToPrev = () => {
    flipBookRef.current?.pageFlip()?.flipPrev();
  };

  const goToNext = () => {
    flipBookRef.current?.pageFlip()?.flipNext();
  };

  return (
    <section
      id="menu-book"
      className="relative py-20 sm:py-28 bg-[#0B162C] text-[#FAF6F0] overflow-hidden"
    >
      {/* Ambient radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,155,75,0.12)_0%,transparent_65%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#C59B4B]/60" />
            <span className="text-xs uppercase tracking-[0.35em] text-[#C59B4B]">
              The Banquet Collection
            </span>
            <span className="h-[1px] w-8 bg-[#C59B4B]/60" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-wide text-[#FAF6F0]">
            Interactive 3D Menu
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#F1E8DA]/75">
            Drag the corner to turn the page, or use the controls below to
            explore our sharing-style banquet menus.
          </p>
        </div>

        {/* 3D Book Container */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center w-full max-w-[960px] py-4">
            {/* @ts-expect-error react-pageflip types are slightly loose */}
            <HTMLFlipBook
              key={isMobile ? "mobile" : "desktop"}
              ref={flipBookRef}
              width={isMobile ? 300 : 440}
              height={isMobile ? 460 : 600}
              size="stretch"
              minWidth={260}
              maxWidth={480}
              minHeight={400}
              maxHeight={640}
              usePortrait={isMobile}
              maxShadowOpacity={0.65}
              showCover={true}
              mobileScrollSupport={true}
              onFlip={handleFlip}
              className="shadow-[0_25px_70px_rgba(0,0,0,0.75)] mx-auto"
            >
              {/* Page 1: Front Cover */}
              <BookPage className="leather-texture text-[#FAF6F0]">
                <div className="h-full flex flex-col items-center justify-between p-8 border-2 border-[#C59B4B]/50 m-4">
                  <div className="text-center mt-4">
                    <Crown className="w-12 h-12 text-[#C59B4B] mx-auto mb-3" />
                    <p className="text-[10px] tracking-[0.4em] text-[#C59B4B] uppercase">
                      Est. Hospitality
                    </p>
                  </div>

                  <div className="text-center">
                    <h3 className="font-serif text-4xl sm:text-5xl font-bold tracking-[0.14em] text-[#FAF6F0]">
                      LA REGINA
                    </h3>
                    <p className="text-xs tracking-[0.35em] text-[#C59B4B] uppercase mt-2">
                      Italian Restaurant
                    </p>
                    <div className="w-16 h-[1px] bg-[#C59B4B]/60 mx-auto my-6" />
                    <p className="font-serif italic text-xl sm:text-2xl text-[#F1E8DA]">
                      Banquet Menu
                    </p>
                  </div>

                  <div className="text-center mb-2">
                    <p className="text-[11px] tracking-[0.25em] text-[#C59B4B]/80 uppercase flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      Drag corner to open
                    </p>
                  </div>
                </div>
              </BookPage>

              {/* Page 2: Benvenuto Letter */}
              <BookPage>
                <div className="h-full flex flex-col justify-between p-6 sm:p-8 border-[6px] border-double border-[#231712]/20 m-2 sm:m-3 bg-[#FAF6F0]">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-center tracking-[0.12em] text-[#6B1D2F]">
                      {BENVENUTO_LETTER.title}
                    </h3>
                    <p className="font-serif italic text-xs sm:text-sm text-center text-[#231712]/80 mt-1 mb-4">
                      {BENVENUTO_LETTER.subtitle}
                    </p>
                    <div className="space-y-2.5 text-[11px] sm:text-xs leading-relaxed text-[#231712]/85">
                      {BENVENUTO_LETTER.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 text-right font-serif italic text-sm text-[#6B1D2F]">
                    <p>{BENVENUTO_LETTER.signOff}</p>
                    <p className="font-semibold not-italic tracking-wider">
                      {BENVENUTO_LETTER.signature}
                    </p>
                  </div>
                </div>
              </BookPage>

              {/* Pages 3-6: Roma, Milano, Sienna, Venezia */}
              {BANQUET_MENUS.map((menu, index) => (
                <BookPage key={menu.id}>
                  <BanquetMenuPageContent
                    menu={menu}
                    pageNumber={index + 3}
                  />
                </BookPage>
              ))}

              {/* Page 7: Sharing Style & Dietary Notes */}
              <BookPage>
                <div className="h-full flex flex-col justify-between p-6 sm:p-8 border-[6px] border-double border-[#231712]/20 m-2 sm:m-3 bg-[#FAF6F0]">
                  <div className="my-auto text-center space-y-5">
                    <Crown className="w-8 h-8 text-[#C59B4B] mx-auto" />
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.12em] text-[#231712]">
                      SHARING STYLE DINING
                    </h3>
                    <div className="w-12 h-[1px] bg-[#C59B4B] mx-auto" />
                    <p className="text-xs sm:text-sm text-[#231712]/80 leading-relaxed max-w-sm mx-auto">
                      Our banquet menus are designed for groups to slow down,
                      share generous dishes placed in the centre of the table,
                      and celebrate together.
                    </p>
                    <div className="bg-[#F1E8DA] p-4 rounded-sm border border-[#C59B4B]/30 text-left space-y-2">
                      <p className="text-xs font-semibold text-[#6B1D2F] uppercase tracking-wider">
                        Menu Notes:
                      </p>
                      <p className="text-xs text-[#231712]/80">
                        • Roma Menu mains exclude seafood for pasta and pizza
                        selections.
                      </p>
                      <p className="text-xs text-[#231712]/80">
                        • Sienna Menu Arancini flavor rotates weekly — please
                        contact us for this week&apos;s selection.
                      </p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#C59B4B]/30 flex items-center justify-between text-[10px] text-[#231712]/50 tracking-widest uppercase">
                    <span>La Regina</span>
                    <span>Page 7</span>
                  </div>
                </div>
              </BookPage>

              {/* Page 8: Back Cover */}
              <BookPage className="leather-texture text-[#FAF6F0]">
                <div className="h-full flex flex-col items-center justify-center p-8 border-2 border-[#C59B4B]/50 m-4 text-center">
                  <Crown className="w-10 h-10 text-[#C59B4B] mb-4" />
                  <h3 className="font-serif text-3xl font-bold tracking-[0.15em]">
                    LA REGINA
                  </h3>
                  <p className="text-xs tracking-[0.3em] text-[#C59B4B] uppercase mt-2">
                    Italian Restaurant
                  </p>
                  <div className="w-12 h-[1px] bg-[#C59B4B]/50 my-6" />
                  <p className="font-serif italic text-sm text-[#F1E8DA]/80 max-w-xs">
                    &ldquo;From our kitchen to your table, we look forward to
                    making your next occasion one to remember.&rdquo;
                  </p>
                </div>
              </BookPage>
            </HTMLFlipBook>
          </div>

          {/* Book Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={goToPrev}
              aria-label="Previous page"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF6F0]/10 hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#231712] rounded-sm text-xs uppercase tracking-widest transition-colors border border-[#C59B4B]/30"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <span className="text-xs tracking-[0.2em] text-[#C59B4B] uppercase font-medium min-w-[120px] text-center">
              Page {currentPage + 1} of {totalPages}
            </span>

            <button
              onClick={goToNext}
              aria-label="Next page"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF6F0]/10 hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#231712] rounded-sm text-xs uppercase tracking-widest transition-colors border border-[#C59B4B]/30"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              aria-label={isMuted ? "Unmute page sound" : "Mute page sound"}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#FAF6F0]/5 hover:bg-[#FAF6F0]/15 text-[#FAF6F0]/80 rounded-sm text-xs uppercase tracking-widest transition-colors border border-[#FAF6F0]/15"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-[#C59B4B]" />
                  Muted
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#C59B4B]" />
                  Sound On
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
