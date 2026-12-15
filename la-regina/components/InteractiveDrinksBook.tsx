"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Wine,
  Sparkles,
} from "lucide-react";

const DRINK_PAGES = [
  {
    title: "Aperitivi & Signature Cocktails",
    items: [
      {
        name: "Aperol Spritz",
        description: "Aperol, Prosecco, soda water, fresh orange slice",
        price: "$18",
      },
      {
        name: "Negroni Classico",
        description: "Gin, Campari, sweet vermouth, orange peel",
        price: "$21",
      },
      {
        name: "Limoncello Spritz",
        description: "House-style Limoncello, Prosecco, fresh mint, lemon",
        price: "$19",
      },
      {
        name: "Amaretto Sour",
        description: "Disaronno Amaretto, fresh lemon juice, bitters",
        price: "$20",
      },
    ],
  },
  {
    title: "Italian Wines (Glass / Bottle)",
    items: [
      {
        name: "Prosecco DOC, Veneto",
        description: "Crisp, delicate bubbles with green apple & pear notes",
        price: "$14 / $58",
      },
      {
        name: "Pinot Grigio, Alto Adige",
        description: "Light-bodied, citrus blossom, mineral finish",
        price: "$15 / $62",
      },
      {
        name: "Chianti Classico DOCG, Tuscany",
        description: "Sangiovese with ripe cherry, herbs, and warm spice",
        price: "$17 / $72",
      },
      {
        name: "Montepulciano d'Abruzzo",
        description: "Rich, velvety dark berry & plum notes",
        price: "$16 / $66",
      },
    ],
  },
  {
    title: "Non-Alcoholic & Italian Sodas",
    items: [
      {
        name: "San Pellegrino Sparkling (750ml)",
        description: "Classic Italian sparkling mineral water",
        price: "$9",
      },
      {
        name: "Chinotto / Aranciata Rossa",
        description: "Traditional Italian citrus sodas",
        price: "$7",
      },
      {
        name: "Virgin Blood Orange Spritz",
        description: "Blood orange, rosemary, sparkling water",
        price: "$12",
      },
    ],
  },
  {
    title: "Espresso & Digestivi",
    items: [
      {
        name: "Espresso / Macchiato",
        description: "Traditional Italian roast",
        price: "$5",
      },
      {
        name: "Limoncello",
        description: "Chilled Amalfi-style lemon liqueur",
        price: "$12",
      },
      {
        name: "Amaro Montenegro",
        description: "Herbal Italian digestivo served neat or over ice",
        price: "$14",
      },
    ],
  },
];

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
    // ignore
  }
}

const BookPage = React.forwardRef<
  HTMLDivElement,
  { children: React.ReactNode; className?: string }
>(({ children, className = "" }, ref) => (
  <div
    ref={ref}
    className={`paper-texture relative h-full w-full overflow-hidden shadow-inner border-r border-[#0B162C]/15 ${className}`}
  >
    {children}
  </div>
));
BookPage.displayName = "BookPage";

export default function InteractiveDrinksBook() {
  const flipBookRef = useRef<{
    pageFlip: () => { flipNext: () => void; flipPrev: () => void };
  } | null>(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const totalPages = 6;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleFlip = useCallback(
    (e: { data: number }) => {
      setCurrentPage(e.data);
      if (!isMuted) playPageTurnSound();
    },
    [isMuted]
  );

  return (
    <section className="relative py-16 sm:py-24 bg-[#0B162C] text-[#FAF6F0] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,155,75,0.12)_0%,transparent_65%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#C59B4B]/60" />
            <span className="text-xs uppercase tracking-[0.35em] text-[#C59B4B]">
              Cellar &amp; Bar
            </span>
            <span className="h-[1px] w-8 bg-[#C59B4B]/60" />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-wide">
            3D Drinks &amp; Wine Book
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#F1E8DA]/75">
            Drag the corner to turn the page and explore our Italian cocktails,
            wines, and digestivi.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center w-full max-w-[960px] py-4">
            {/* @ts-expect-error react-pageflip types */}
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
              {/* Front Cover */}
              <BookPage className="leather-texture text-[#FAF6F0]">
                <div className="h-full flex flex-col items-center justify-between p-8 border-2 border-[#C59B4B]/50 m-4">
                  <div className="text-center mt-4">
                    <Wine className="w-12 h-12 text-[#C59B4B] mx-auto mb-3" />
                    <p className="text-[10px] tracking-[0.4em] text-[#C59B4B] uppercase">
                      La Regina Cellar
                    </p>
                  </div>
                  <div className="text-center">
                    <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-[0.14em]">
                      LA REGINA
                    </h2>
                    <p className="text-xs tracking-[0.35em] text-[#C59B4B] uppercase mt-2">
                      Drinks &amp; Wine List
                    </p>
                    <div className="w-16 h-[1px] bg-[#C59B4B]/60 mx-auto my-6" />
                    <p className="font-serif italic text-lg text-[#F1E8DA]">
                      Aperitivi, Vini &amp; Digestivi
                    </p>
                  </div>
                  <p className="text-[11px] tracking-[0.25em] text-[#C59B4B]/80 uppercase flex items-center gap-2 mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    Drag corner to open
                  </p>
                </div>
              </BookPage>

              {/* Drink Pages */}
              {DRINK_PAGES.map((page, idx) => (
                <BookPage key={page.title}>
                  <div className="h-full flex flex-col justify-between p-6 sm:p-8 border-[6px] border-double border-[#0B162C]/20 m-2 sm:m-3 bg-[#FAF6F0]">
                    <div>
                      <div className="text-center border-b border-[#C59B4B]/50 pb-3 mb-5">
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B162C]">
                          {page.title}
                        </h3>
                      </div>
                      <div className="space-y-4">
                        {page.items.map((item) => (
                          <div
                            key={item.name}
                            className="flex items-start justify-between gap-3 border-b border-[#0B162C]/10 pb-3"
                          >
                            <div>
                              <p className="font-serif text-base sm:text-lg font-bold text-[#0B162C]">
                                {item.name}
                              </p>
                              <p className="text-xs italic text-[#0B162C]/70">
                                {item.description}
                              </p>
                            </div>
                            <span className="font-serif text-base sm:text-lg font-bold text-[#C59B4B] whitespace-nowrap">
                              {item.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="pt-2 border-t border-[#C59B4B]/30 flex items-center justify-between text-[10px] text-[#0B162C]/50 tracking-widest uppercase">
                      <span>La Regina Bar</span>
                      <span>Page {idx + 2}</span>
                    </div>
                  </div>
                </BookPage>
              ))}

              {/* Back Cover */}
              <BookPage className="leather-texture text-[#FAF6F0]">
                <div className="h-full flex flex-col items-center justify-center p-8 border-2 border-[#C59B4B]/50 m-4 text-center">
                  <Wine className="w-10 h-10 text-[#C59B4B] mb-4" />
                  <h3 className="font-serif text-3xl font-bold tracking-[0.15em]">
                    SALUTE!
                  </h3>
                  <div className="w-12 h-[1px] bg-[#C59B4B]/50 my-5" />
                  <p className="font-serif italic text-sm text-[#F1E8DA]/80 max-w-xs">
                    &ldquo;Good wine and good company make every evening
                    unforgettable.&rdquo;
                  </p>
                </div>
              </BookPage>
            </HTMLFlipBook>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => flipBookRef.current?.pageFlip()?.flipPrev()}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF6F0]/10 hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#0B162C] rounded-sm text-xs uppercase tracking-widest transition-colors border border-[#C59B4B]/30"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <span className="text-xs tracking-[0.2em] text-[#C59B4B] uppercase font-medium min-w-[120px] text-center">
              Page {currentPage + 1} of {totalPages}
            </span>

            <button
              onClick={() => flipBookRef.current?.pageFlip()?.flipNext()}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF6F0]/10 hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#0B162C] rounded-sm text-xs uppercase tracking-widest transition-colors border border-[#C59B4B]/30"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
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
