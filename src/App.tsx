import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
  Gift,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';

import { BackgroundAnimation } from './components/BackgroundAnimation';
import { AudioPlayer } from './components/AudioPlayer';
import { CelebrateOverlay } from './components/CelebrateOverlay';
import { adoreItems, SLIDE_INFO } from './data';
import { BackgroundStyleType, AdoreItem } from './types';

// Path of the generated Ghibli illustration
const GHIBLI_IMAGE_PATH = "/src/assets/images/ghibli_couple_1783447684674.jpg";

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeBgStyle, setActiveBgStyle] = useState<BackgroundStyleType>('stars');
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [selectedAdoreItem, setSelectedAdoreItem] = useState<AdoreItem | null>(null);

  // Set the background style dynamically based on the current active slide
  useEffect(() => {
    const bgStyles: BackgroundStyleType[] = ['stars', 'confetti', 'pulses', 'cinema', 'hearts'];
    if (bgStyles[currentSlide]) {
      setActiveBgStyle(bgStyles[currentSlide]);
    }
  }, [currentSlide]);

  // Support left/right arrow keys for navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isCelebrating) return; // disable during full celebrate overlay
      
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, isCelebrating]);

  const handleNext = () => {
    if (currentSlide < 4) {
      setCurrentSlide(currentSlide + 1);
      setSelectedAdoreItem(null); // Reset expanded box state
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      setSelectedAdoreItem(null); // Reset expanded box state
    }
  };

  const triggerCelebrate = () => {
    setIsCelebrating(true);
    setActiveBgStyle('romantic-explosion');
  };

  // Render a specific icon from lucide dynamically based on string name
  const renderAdoreIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="h-5 w-5 text-rose-500 fill-rose-500" />;
      case 'Sparkles':
        return <Sparkles className="h-5 w-5 text-amber-500" />;
      default:
        return <Heart className="h-5 w-5 text-indigo-500" />;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden font-sans select-none flex flex-col justify-between">
      {/* 1. HTML5 Canvas Dynamic Particle Background */}
      <BackgroundAnimation style={activeBgStyle} isCelebrating={isCelebrating} />

      {/* 2. Client-side Synthesized Ghibli Music Player */}
      <AudioPlayer />

      {/* 3. Top Decorative Progress indicators (Instagram Story Style) */}
      <div className="absolute top-4 left-4 right-16 md:left-6 md:right-32 z-30 flex gap-1.5 px-2">
        {[0, 1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className="h-1 flex-grow rounded-full bg-black/20 dark:bg-white/10 overflow-hidden"
          >
            <motion.div
              initial={false}
              animate={{
                width: idx < currentSlide ? '100%' : idx === currentSlide ? '100%' : '0%',
              }}
              transition={{ duration: idx === currentSlide ? 0.6 : 0.2 }}
              className={`h-full ${
                isCelebrating
                  ? 'bg-rose-500'
                  : currentSlide === 0
                  ? 'bg-amber-400'
                  : currentSlide === 1
                  ? 'bg-rose-500'
                  : currentSlide === 2
                  ? 'bg-rose-400'
                  : currentSlide === 3
                  ? 'bg-yellow-400'
                  : 'bg-pink-500'
              }`}
            />
          </div>
        ))}
      </div>

      {/* Ambient glowing backdrop spots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-pink-500/10 blur-[120px] dark:bg-pink-500/5" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-amber-500/10 blur-[120px] dark:bg-amber-500/5" />
      </div>

      {/* 4. Core Slide Container & Transition Deck */}
      <main className="flex-grow flex items-center justify-center p-4 md:p-8 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.98 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full max-w-2xl"
          >
            {/* The Floating Translucent Slide Card */}
            <div className={`backdrop-blur-xl rounded-3xl p-6 md:p-10 shadow-2xl border transition-colors duration-500 relative overflow-hidden ${
              currentSlide === 0
                ? 'bg-slate-950/40 text-slate-100 border-white/10 shadow-amber-500/5'
                : currentSlide === 1
                ? 'bg-white/40 text-slate-900 border-pink-200/40 shadow-rose-500/5'
                : currentSlide === 2
                ? 'bg-white/40 text-slate-900 border-rose-200/40'
                : currentSlide === 3
                ? 'bg-slate-950/50 text-slate-100 border-white/10'
                : 'bg-white/40 text-slate-900 border-pink-200/40'
            }`}>
              {/* Card top tiny sparkle/gift tag */}
              <div className="absolute top-4 right-6 flex items-center gap-1 opacity-60">
                <span className="text-xs uppercase tracking-widest font-mono text-current">
                  Aug 12 • Priyanka's World
                </span>
                <Heart className="h-3 w-3 animate-pulse text-rose-500" />
              </div>

              {/* SLIDE 1: Hey Priyanka */}
              {currentSlide === 0 && (
                <div className="space-y-6 text-center py-6 md:py-10">
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3, type: 'spring' }}
                    className="h-16 w-16 mx-auto rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-500/20"
                  >
                    <Sparkles className="h-8 w-8 text-slate-950 animate-pulse" />
                  </motion.div>
                  <div className="space-y-3">
                    <h1 className="text-5xl md:text-6xl font-serif font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300 py-1 leading-normal filter drop-shadow-[0_2px_4px_rgba(251,191,36,0.15)]">
                      {SLIDE_INFO.slide1.heading}
                    </h1>
                    <p className="text-lg md:text-xl font-sans font-light tracking-wide text-slate-200/95 max-w-lg mx-auto leading-relaxed">
                      {SLIDE_INFO.slide1.subtitle}
                    </p>
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.8 }}
                    transition={{ delay: 0.8 }}
                    className="text-xs text-amber-300/60 tracking-wider font-mono uppercase"
                  >
                    Press Next or use Right Arrow key ➔
                  </motion.div>
                </div>
              )}

              {/* SLIDE 2: Happy Birthday Sweety! */}
              {currentSlide === 1 && (
                <div className="space-y-6 text-center py-4">
                  <motion.div
                    initial={{ y: -15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 text-xs tracking-wider uppercase font-semibold"
                  >
                    <Gift className="h-3.5 w-3.5" />
                    <span>My Absolute Favorite Person</span>
                  </motion.div>
                  <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-rose-600 tracking-tight leading-tight">
                      {SLIDE_INFO.slide2.heading}
                    </h2>
                    <p className="text-sm md:text-base text-slate-700/90 max-w-lg mx-auto leading-relaxed font-sans font-medium">
                      {SLIDE_INFO.slide2.subtitle}
                    </p>
                  </div>
                  {/* Small decorative cake ribbon */}
                  <div className="flex justify-center gap-1.5 text-rose-400">
                    <span>✨</span>
                    <span>🎂</span>
                    <span>✨</span>
                  </div>
                </div>
              )}

              {/* SLIDE 3: A Few Things I Adore About You */}
              {currentSlide === 2 && (
                <div className="space-y-6">
                  <div className="text-center space-y-1">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-rose-600 tracking-tight">
                      {SLIDE_INFO.slide3.heading}
                    </h2>
                    <p className="text-xs text-slate-500/80 max-w-md mx-auto font-sans">
                      {SLIDE_INFO.slide3.subtitle}
                    </p>
                  </div>

                  {/* 3 Clickable Boxes */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    {adoreItems.map((item, index) => (
                      <motion.button
                        key={item.id}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: index * 0.15 + 0.2 }}
                        onClick={() => setSelectedAdoreItem(item)}
                        className="flex flex-col text-left p-4 rounded-2xl bg-white/60 hover:bg-white/90 border border-rose-200/30 hover:border-rose-400/50 hover:shadow-lg transition-all duration-300 focus:outline-none transform hover:-translate-y-1 active:scale-95 group cursor-pointer"
                        id={`btn-adore-box-${item.id}`}
                      >
                        <div className="flex items-center justify-between w-full mb-3">
                          <div className="p-2 rounded-xl bg-rose-50 border border-rose-100/30">
                            {renderAdoreIcon(item.icon)}
                          </div>
                          <span className="text-lg group-hover:scale-125 transition-transform duration-300">
                            {item.emoji}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-800 font-sans tracking-wide mb-1">
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                          {item.description}
                        </p>
                        <div className="mt-3 flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-rose-500 group-hover:translate-x-1 transition-transform duration-200 mt-auto">
                          <span>Read reason</span>
                          <ChevronRight className="h-3 w-3" />
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Absolute Popup for Expanded Detail reason */}
                  <AnimatePresence>
                    {selectedAdoreItem && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md rounded-3xl p-6 md:p-10 flex items-center justify-center z-20"
                      >
                        <motion.div
                          initial={{ scale: 0.9, y: 10 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0.9, y: 10 }}
                          className="bg-white rounded-2xl p-6 shadow-2xl max-w-md border border-pink-100 relative text-center space-y-4"
                        >
                          <div className="flex justify-center text-4xl">
                            {selectedAdoreItem.emoji}
                          </div>
                          <div className="space-y-1">
                            <h3 className="text-lg font-bold text-slate-800 font-sans">
                              {selectedAdoreItem.title}
                            </h3>
                            <p className="text-[11px] uppercase tracking-widest text-rose-500 font-bold">
                              From my heart to yours
                            </p>
                          </div>
                          <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-sans font-medium px-2">
                            {selectedAdoreItem.detail}
                          </p>
                          <button
                            onClick={() => setSelectedAdoreItem(null)}
                            className="px-5 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-semibold rounded-full hover:from-rose-600 hover:to-pink-600 transition-colors duration-200 cursor-pointer"
                            id="btn-close-adore-popup"
                          >
                            Close message
                          </button>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* SLIDE 4: That One Time */}
              {currentSlide === 3 && (
                <div className="space-y-6 text-center">
                  <div className="space-y-1">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-200 tracking-tight filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                      {SLIDE_INFO.slide4.heading}
                    </h2>
                  </div>

                  {/* Ghibli couple image center aligned */}
                  <div className="flex justify-center">
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="relative p-2.5 bg-slate-900/80 border border-white/10 rounded-2xl shadow-2xl max-w-sm overflow-hidden"
                    >
                      <div className="aspect-[4/3] rounded-lg overflow-hidden border border-white/5 bg-slate-950">
                        <img
                          src={GHIBLI_IMAGE_PATH}
                          alt="Ghibli-style couple sitting together in theater"
                          className="w-full h-full object-cover select-none"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      {/* Cinema filter tape lines */}
                      <div className="absolute top-4 left-4 h-5 w-[1px] bg-white/30" />
                      <div className="absolute top-4 left-4 w-5 h-[1px] bg-white/30" />
                      <div className="absolute bottom-4 right-4 h-5 w-[1px] bg-white/30" />
                      <div className="absolute bottom-4 right-4 w-5 h-[1px] bg-white/30" />
                    </motion.div>
                  </div>

                  <p className="text-sm md:text-base italic font-serif text-amber-100 max-w-md mx-auto leading-relaxed">
                    "{SLIDE_INFO.slide4.subtitle}"
                  </p>
                </div>
              )}

              {/* SLIDE 5: My Wish For You */}
              {currentSlide === 4 && (
                <div className="space-y-5 text-center py-2">
                  <div className="space-y-1.5">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-rose-600 tracking-tight">
                      {SLIDE_INFO.slide5.heading}
                    </h2>
                  </div>

                  {/* Elegant scrollable birthday letter body */}
                  <div className="max-h-56 overflow-y-auto pr-2 text-slate-700/95 space-y-4 text-xs md:text-sm leading-relaxed font-sans font-medium text-left bg-rose-500/5 p-4 rounded-2xl border border-rose-100/40 custom-scroll no-scrollbar">
                    <p className="indent-4">
                      Happy Birthday to my absolute favorite person in the whole entire world! 🎂✨ You are not just my best friend; you are my true soulmate, my safe place, and the brightest light in my life. 💖 Every single day, your beautiful smile and gorgeous heart make my world infinitely better. 🌸
                    </p>
                    <p className="indent-4">
                      I love you so much more than words could ever possibly explain. 🥺 Thank you for always standing by my side through every high and low. 🫂 May your special day be as incredibly breathtaking, magical, and perfectly sweet as you are. 🥂 Here is to forever together! I love you, my beautiful girl, always! 🌹🥰🎉
                    </p>
                  </div>

                  {/* Celebrate action button triggering romantic-explosion */}
                  <motion.div
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="pt-2"
                  >
                    <button
                      onClick={triggerCelebrate}
                      className="px-8 py-3.5 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 hover:from-rose-600 hover:via-pink-600 hover:to-rose-700 text-white font-sans font-bold text-sm uppercase tracking-wider rounded-2xl shadow-xl shadow-rose-950/20 hover:shadow-rose-500/25 border border-rose-400/20 hover:scale-[1.03] active:scale-95 transition-all duration-300 flex items-center gap-2 mx-auto cursor-pointer"
                      id="btn-trigger-celebrate"
                    >
                      <Sparkles className="h-4.5 w-4.5 animate-spin-slow" />
                      <span>Celebrate!</span>
                      <ArrowRight className="h-4.5 w-4.5" />
                    </button>
                  </motion.div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 5. Floating Bottom Navigation controls */}
      {!isCelebrating && (
        <footer className="w-full max-w-2xl mx-auto px-6 py-6 flex items-center justify-between z-20">
          <button
            onClick={handlePrev}
            disabled={currentSlide === 0}
            className={`p-3 rounded-full border flex items-center justify-center transition-all duration-300 select-none cursor-pointer ${
              currentSlide === 0
                ? 'opacity-30 border-slate-300 text-slate-300 dark:border-slate-800 dark:text-slate-800 cursor-not-allowed'
                : currentSlide === 0 || currentSlide === 3
                ? 'bg-slate-900/60 text-white border-white/10 hover:bg-slate-800/80 active:scale-95'
                : 'bg-white/80 text-slate-800 border-rose-100 hover:bg-white active:scale-95 shadow-sm'
            }`}
            aria-label="Previous Slide"
            id="btn-prev-slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {[0, 1, 2, 3, 4].map((idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentSlide(idx);
                  setSelectedAdoreItem(null);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? currentSlide === 0 || currentSlide === 3
                      ? 'bg-amber-300 w-6'
                      : 'bg-rose-500 w-6'
                    : currentSlide === 0 || currentSlide === 3
                    ? 'bg-white/20 hover:bg-white/40 w-2.5'
                    : 'bg-slate-800/20 hover:bg-slate-800/40 w-2.5'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
                id={`btn-dot-nav-${idx}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={currentSlide === 4}
            className={`p-3 rounded-full border flex items-center justify-center transition-all duration-300 select-none cursor-pointer ${
              currentSlide === 4
                ? 'opacity-30 border-slate-300 text-slate-300 dark:border-slate-800 dark:text-slate-800 cursor-not-allowed'
                : currentSlide === 0 || currentSlide === 3
                ? 'bg-slate-900/60 text-white border-white/10 hover:bg-slate-800/80 active:scale-95'
                : 'bg-white/80 text-slate-800 border-rose-100 hover:bg-white active:scale-95 shadow-sm'
            }`}
            aria-label="Next Slide"
            id="btn-next-slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </footer>
      )}

      {/* 6. Grand Full-Screen Celebration Modal overlay */}
      <AnimatePresence>
        {isCelebrating && (
          <CelebrateOverlay
            imageUrl={GHIBLI_IMAGE_PATH}
            onClose={() => {
              setIsCelebrating(false);
              // Reset background back to slide 5's background
              setActiveBgStyle('hearts');
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
