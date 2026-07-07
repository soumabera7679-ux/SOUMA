import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Sparkles, Heart, Gift, Share2, Compass } from 'lucide-react';

interface CelebrateOverlayProps {
  onClose: () => void;
  imageUrl: string;
}

export const CelebrateOverlay: React.FC<CelebrateOverlayProps> = ({ onClose, imageUrl }) => {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [wish, setWish] = useState('');
  const [submittedWish, setSubmittedWish] = useState<string | null>(null);
  const [rosePetalsCount, setRosePetalsCount] = useState(0);
  const [isRoseBloomed, setIsRoseBloomed] = useState(false);
  const [currentKeepsakeIndex, setCurrentKeepsakeIndex] = useState(0);

  // Calculate live countdown to August 12
  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date();
      let targetYear = now.getFullYear();
      
      // Target is August 12
      let targetDate = new Date(`August 12, ${targetYear} 00:00:00`);
      
      // If August 12 has already passed this year, countdown to next year
      if (now.getTime() > targetDate.getTime()) {
        targetDate = new Date(`August 12, ${targetYear + 1} 00:00:00`);
      }

      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const m = Math.floor((difference / 1000 / 60) % 60);
      const s = Math.floor((difference / 1000) % 60);

      setCountdown({ days: d, hours: h, minutes: m, seconds: s });
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle wish submission
  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wish.trim()) return;
    setSubmittedWish(wish);
    setWish('');
    // Save to local storage for cute persistent memory
    localStorage.setItem('priyanka_birthday_wish', wish);
  };

  const keepsakes = [
    {
      title: "Our Cinematic Connection",
      subtitle: "Like a Ghibli Movie Scene",
      description: "Sitting next to you in the theater, whispering, laughing at inside jokes, sharing popcorn... Every single moment with you is high-art cinema. I've captured our soul in this hand-painted world.",
      image: imageUrl,
    },
    {
      title: "My Soulmate, My Safe Place",
      subtitle: "Two Hearts, One Journey",
      description: "You've taught me what true, unconditional friendship is. When the world gets too loud, your smile is my quiet sanctuary. Here is to our forever laughter and endless late-night drives.",
      image: "https://picsum.photos/seed/cozy-anime/600/450"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-40 bg-gradient-to-b from-rose-950 via-purple-950 to-neutral-950 text-white overflow-y-auto no-scrollbar pb-16 flex flex-col"
    >
      {/* Falling star / Sparkle visual effect */}
      <div className="absolute top-12 left-1/4 h-2 w-2 bg-yellow-300 rounded-full animate-ping opacity-70" />
      <div className="absolute top-36 right-1/3 h-1.5 w-1.5 bg-pink-300 rounded-full animate-ping opacity-60" style={{ animationDelay: '1.2s' }} />
      <div className="absolute top-2/3 left-1/5 h-2 w-2 bg-cyan-300 rounded-full animate-ping opacity-50" style={{ animationDelay: '2.5s' }} />

      {/* Floating Header */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-rose-950/40 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-rose-500 fill-rose-500 animate-pulse" />
          <span className="font-serif italic text-lg tracking-wider text-rose-200">August 12 • Special Day</span>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-transform duration-200 hover:rotate-90 text-rose-200 hover:text-white"
          id="btn-close-celebration"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 flex-grow flex flex-col gap-12 w-full">
        {/* 1. Grand Header */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-block px-4 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs tracking-widest uppercase font-semibold"
          >
            💖 Celebrating our Beautiful Girl 💖
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-script text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 py-2 filter drop-shadow-[0_2px_10px_rgba(244,63,94,0.3)]"
          >
            Happy Birthday Priyanka!
          </motion.h1>
          <p className="font-serif italic text-rose-200 text-sm md:text-base max-w-lg mx-auto">
            "Chand Mera Dil, Chandni Ho Tum... Every second with you is a frame of cinematic magic."
          </p>
        </div>

        {/* 2. Birthday Countdown Section */}
        <motion.div
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-rose-500/10 to-transparent pointer-events-none" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-rose-300">
                <Calendar className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider font-semibold font-sans">Counting Down to August 12</span>
              </div>
              <h3 className="text-xl font-serif font-semibold text-rose-100">The Magical Day Approaches</h3>
              <p className="text-xs text-rose-300/80 max-w-sm">Every single second draws us closer to celebrating the most breathtaking person in the universe.</p>
            </div>

            {/* Countdown Clock Grid */}
            <div className="flex items-center gap-3">
              {[
                { value: countdown.days, label: 'Days' },
                { value: countdown.hours, label: 'Hours' },
                { value: countdown.minutes, label: 'Mins' },
                { value: countdown.seconds, label: 'Secs' }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="h-14 w-14 md:h-16 md:w-16 flex items-center justify-center rounded-xl bg-gradient-to-b from-rose-900/40 to-black border border-rose-500/20 text-xl md:text-2xl font-mono font-bold text-rose-200 shadow-inner">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-rose-300 mt-1.5">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 3. Memory Keepsake Polaroid Frame */}
        <div className="grid md:grid-cols-5 gap-8 items-start">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="md:col-span-3 flex flex-col items-center"
          >
            {/* The Polaroid container */}
            <div className="relative bg-white text-slate-900 p-4 md:p-5 pb-8 rounded-sm shadow-[0_15px_35px_rgba(0,0,0,0.6)] transform -rotate-1 max-w-sm border border-slate-100 group transition-all duration-300 hover:rotate-0 hover:scale-[1.02]">
              {/* Fake tape tape top-center */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-amber-100/60 shadow-sm border border-amber-200/40 rotate-1 transform origin-center z-10" />
              
              {/* Ghibli illustration image */}
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-slate-100 relative">
                <img
                  src={keepsakes[currentKeepsakeIndex].image}
                  alt="A magical portrait of us in Ghibli style"
                  className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Keepsake title/date */}
              <div className="mt-5 space-y-1.5 px-1">
                <p className="font-script text-3xl text-rose-600 leading-tight">
                  {keepsakes[currentKeepsakeIndex].subtitle}
                </p>
                <div className="flex justify-between items-center text-[10px] text-slate-500 tracking-wider font-semibold font-mono uppercase border-t border-dashed border-slate-200 pt-2">
                  <span>Frame #{currentKeepsakeIndex + 1}</span>
                  <span className="text-rose-500">Priyanka & Soulmate</span>
                </div>
              </div>
            </div>

            {/* Keepsake toggler buttons */}
            <div className="flex gap-2 mt-4">
              {keepsakes.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentKeepsakeIndex(i)}
                  className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${currentKeepsakeIndex === i ? 'bg-rose-400 w-6' : 'bg-white/25'}`}
                  aria-label={`Show Frame ${i + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* Side content describing memory and interaction */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="md:col-span-2 space-y-6"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-amber-300">
                <Compass className="h-4 w-4 animate-spin-slow" />
                <span className="text-[10px] font-mono tracking-widest uppercase">Keepsake Story</span>
              </div>
              <h2 className="text-2xl font-serif font-bold text-rose-100">
                {keepsakes[currentKeepsakeIndex].title}
              </h2>
              <p className="text-sm text-rose-200/80 leading-relaxed font-sans">
                {keepsakes[currentKeepsakeIndex].description}
              </p>
            </div>

            {/* Interactive Blossoming Rose module */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-pink-500/30 transition-all duration-300 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">🌹</span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-300 font-sans">An Interactive Red Rose</h4>
                  <p className="text-[10px] text-rose-200/60">Click the rose below to make it bloom for her.</p>
                </div>
              </div>

              <div className="flex justify-center py-2">
                <button
                  onClick={() => {
                    setIsRoseBloomed(!isRoseBloomed);
                    if (!isRoseBloomed) setRosePetalsCount(p => p + 1);
                  }}
                  className="focus:outline-none transition-transform duration-300 active:scale-95"
                  id="btn-rose-interaction"
                >
                  <div className="relative h-20 w-20 flex items-center justify-center">
                    {/* Glowing aura */}
                    <div className={`absolute inset-0 bg-rose-500/20 rounded-full blur-xl transition-opacity duration-700 ${isRoseBloomed ? 'opacity-100 animate-pulse' : 'opacity-0'}`} />
                    
                    {/* SVG Interactive blooming Rose */}
                    <svg viewBox="0 0 100 100" className={`h-16 w-16 transition-all duration-700 ${isRoseBloomed ? 'scale-110 rotate-12' : 'scale-90 hover:scale-100'}`}>
                      {/* Stem */}
                      <path d="M50,45 Q50,75 45,85" stroke="#16a34a" strokeWidth="4" fill="none" strokeLinecap="round" />
                      {/* Leaves */}
                      <path d="M49,65 Q35,62 40,55 Q48,58 49,65" fill="#15803d" />
                      <path d="M48,73 Q60,70 56,63 Q48,65 48,73" fill="#15803d" />
                      {/* Rose flower petals */}
                      <g className="transition-all duration-700 transform-gpu">
                        {/* outer petals */}
                        <path d="M35,40 C30,25 70,25 65,40 C75,50 60,60 50,55 C40,60 25,50 35,40 Z" fill={isRoseBloomed ? '#e11d48' : '#be123c'} />
                        {/* mid petals */}
                        <path d="M40,38 C38,30 62,30 60,38 C65,43 58,48 50,45 C42,48 35,43 40,38 Z" fill={isRoseBloomed ? '#f43f5e' : '#9f1239'} className="transition-all duration-500" />
                        {/* bud center */}
                        <circle cx="50" cy="37" r={isRoseBloomed ? '7' : '4'} fill={isRoseBloomed ? '#fda4af' : '#e11d48'} className="transition-all duration-500" />
                      </g>
                    </svg>
                  </div>
                </button>
              </div>

              <div className="text-center">
                <span className="text-[10px] bg-rose-500/20 text-rose-200 font-mono px-2 py-0.5 rounded-full">
                  {isRoseBloomed ? "✨ Beautiful Rose is fully bloomed! ✨" : "Click to bloom"}
                </span>
                {rosePetalsCount > 0 && (
                  <p className="text-[10px] text-rose-300 mt-1">
                    You've gifted her <strong>{rosePetalsCount}</strong> digital rose{rosePetalsCount > 1 ? 's' : ''}! 🌹
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4. Magical Wish Jar */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/10 shadow-2xl flex flex-col md:flex-row items-center gap-8"
        >
          {/* Wish jar SVG animation */}
          <div className="flex-shrink-0 relative">
            <div className="absolute inset-0 bg-yellow-400/20 rounded-full blur-2xl animate-pulse-glow" />
            
            <svg viewBox="0 0 100 120" className="h-32 w-28 filter drop-shadow-[0_0_15px_rgba(250,204,21,0.4)]">
              {/* Jar lid */}
              <rect x="35" y="10" width="30" height="8" rx="3" fill="#fb923c" />
              <rect x="33" y="18" width="34" height="4" rx="1" fill="#ea580c" />
              {/* Jar ribbon neck */}
              <path d="M35,22 Q50,26 65,22" stroke="#f43f5e" strokeWidth="3" fill="none" />
              <circle cx="50" cy="24" r="3" fill="#f43f5e" />
              {/* Jar body */}
              <path d="M35,22 C25,35 15,40 15,70 C15,95 25,110 50,110 C75,110 85,95 85,70 C85,40 75,35 65,22 Z" fill="rgba(255, 255, 255, 0.12)" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2.5" />
              
              {/* Glowing star lights inside */}
              <g className="animate-pulse">
                <circle cx="35" cy="55" r="4" fill="#fde047" className="animate-ping" style={{ animationDuration: '2s' }} />
                <circle cx="35" cy="55" r="2.5" fill="#fff" />
                <circle cx="65" cy="75" r="5" fill="#f472b6" className="animate-ping" style={{ animationDuration: '3s' }} />
                <circle cx="65" cy="75" r="3" fill="#fff" />
                <circle cx="50" cy="90" r="3" fill="#fb923c" />
                <circle cx="45" cy="40" r="2" fill="#fff" />
                <circle cx="55" cy="65" r="4.5" fill="#67e8f9" className="animate-ping" style={{ animationDuration: '2.5s' }} />
                <circle cx="55" cy="65" r="2.5" fill="#fff" />
              </g>

              {/* Sweet tag */}
              <rect x="35" y="45" width="30" height="15" rx="2" fill="#ffedd5" stroke="#fb923c" strokeWidth="1" />
              <text x="50" y="55" fontFamily="sans-serif" fontSize="6" fontWeight="bold" textAnchor="middle" fill="#ea580c">WISHES</text>
            </svg>
          </div>

          {/* Form to submit wish */}
          <div className="flex-grow space-y-4 w-full">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-rose-300">
                <Sparkles className="h-4 w-4 text-amber-300 animate-spin-slow" />
                <span className="text-xs font-mono uppercase tracking-wider font-semibold">Interactive Birthday Wish Jar</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-rose-100">Make A Special Wish, Priyanka</h3>
              <p className="text-xs text-rose-200/70 max-w-lg leading-relaxed">
                Type a secret birthday wish into the magical jar. Your wish will be sealed, floating away into the cosmic sky, and it will trigger gorgeous fireworks!
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!submittedWish ? (
                <motion.form
                  key="wish-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleWishSubmit}
                  className="flex flex-col sm:flex-row gap-3 w-full"
                  id="form-birthday-wish"
                >
                  <input
                    type="text"
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="E.g., May our friendship grow stronger forever... 🌟"
                    className="flex-grow bg-white/10 hover:bg-white/15 focus:bg-white/20 border border-white/20 focus:border-rose-400 outline-none rounded-xl px-4 py-3 text-sm text-white placeholder-rose-200/40 transition-all duration-200"
                    maxLength={120}
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-sm font-semibold rounded-xl border border-rose-400/20 shadow-lg shadow-rose-950/40 transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 cursor-pointer"
                  >
                    <Gift className="h-4 w-4" />
                    <span>Seal in Jar!</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="wish-sealed"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2 relative"
                >
                  <div className="flex items-center gap-2 text-amber-300">
                    <Sparkles className="h-4 w-4 animate-bounce" />
                    <span className="text-xs font-bold font-sans uppercase">Wish Locked in Magical Jar!</span>
                  </div>
                  <p className="text-xs text-rose-100 font-mono italic">
                    " {submittedWish} "
                  </p>
                  <p className="text-[11px] text-amber-200/70 font-sans leading-tight">
                    Your wish has been securely locked in the gold-glowing glass jar and sent to the stars. May the cosmos orchestrate to make it come true, Priyanka. 💖✨
                  </p>
                  <button
                    onClick={() => setSubmittedWish(null)}
                    className="text-[9px] underline text-rose-300 hover:text-rose-200 mt-2 block"
                  >
                    Seal another wish
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* 5. Custom keepsake signature */}
        <div className="text-center pt-8 border-t border-white/5 space-y-4">
          <p className="text-rose-300/60 text-xs font-mono font-medium tracking-wide">
            Designed with absolute adoration & care • August 12, Priyanka's Birthday
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full border border-rose-300/20 bg-rose-500/10 text-rose-200 hover:bg-rose-500/20 text-xs font-medium tracking-wide transition-all duration-200 flex items-center gap-1.5"
            >
              <Heart className="h-3.5 w-3.5" />
              <span>Back to Slides</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
