import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);
  const sequenceTimerRef = useRef<number | null>(null);

  // Play/Pause toggle
  const togglePlay = () => {
    if (!audioCtxRef.current) {
      // Lazy initialization of Web Audio Context on user click
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtxRef.current = new AudioCtxClass();
      }
    }

    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    const nextState = !isPlaying;
    setIsPlaying(nextState);
    isPlayingRef.current = nextState;

    if (nextState) {
      startMelody();
    } else {
      stopMelody();
    }
  };

  // Safe cleanup on unmount
  useEffect(() => {
    return () => {
      stopMelody();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const stopMelody = () => {
    if (sequenceTimerRef.current) {
      clearTimeout(sequenceTimerRef.current);
      sequenceTimerRef.current = null;
    }
  };

  const startMelody = () => {
    if (!audioCtxRef.current) return;
    stopMelody();

    // Sweet Ghibli-inspired romantic chord progression and gentle melody
    // C major, G major, A minor, F major (The classic heart-touching progression)
    const notes = [
      // Beat 1-4 (C Major)
      { note: 'E5', time: 0 },
      { note: 'G5', time: 0.5 },
      { note: 'C6', time: 1.0 },
      { note: 'B5', time: 1.5 },
      
      // Beat 5-8 (G Major)
      { note: 'D5', time: 2.0 },
      { note: 'G5', time: 2.5 },
      { note: 'B5', time: 3.0 },
      { note: 'A5', time: 3.5 },
      
      // Beat 9-12 (A Minor)
      { note: 'C5', time: 4.0 },
      { note: 'E5', time: 4.5 },
      { note: 'A5', time: 5.0 },
      { note: 'G5', time: 5.5 },
      
      // Beat 13-16 (F Major)
      { note: 'C5', time: 6.0 },
      { note: 'F5', time: 6.5 },
      { note: 'A5', time: 7.0 },
      { note: 'G5', time: 7.5 },
    ];

    const noteFrequencies: { [key: string]: number } = {
      'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46,
      'G5': 783.99, 'A5': 880.00, 'B5': 987.77, 'C6': 1046.50
    };

    let beatCount = 0;
    const tempo = 500; // Time in ms between each 0.5 step

    const playStep = () => {
      if (!isPlayingRef.current || !audioCtxRef.current) return;

      const currentNoteIndex = beatCount % notes.length;
      const currentNote = notes[currentNoteIndex];
      const freq = noteFrequencies[currentNote.note];

      if (freq) {
        // Play soft tone
        playTone(freq, 0.45); // Warm duration
      }

      // Occasionally add a soft background chord bass note on beat 0, 4, 8, 12
      if (beatCount % 4 === 0) {
        const bassFreqs = [261.63, 196.00, 220.00, 174.61]; // C3, G2, A2, F2
        const bassFreq = bassFreqs[Math.floor(beatCount / 4) % bassFreqs.length];
        playTone(bassFreq, 1.2, 'triangle', 0.05); // soft warm bass
      }

      beatCount++;
      sequenceTimerRef.current = window.setTimeout(playStep, tempo);
    };

    playStep();
  };

  // Tone generator with custom ADSR and delay effects
  const playTone = (
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volumeMultiplier = 0.12
  ) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const delay = ctx.createDelay();
      const delayGain = ctx.createGain();

      // Configure Oscillator
      osc.type = type;
      osc.frequency.value = freq;

      // Filter to make sound softer and warm (remove sharp high frequencies)
      filter.type = 'lowpass';
      filter.frequency.value = type === 'triangle' ? 500 : 1200;

      // Echo Delay effect for Ghibli space Vibe
      delay.delayTime.value = 0.35;
      delayGain.gain.value = 0.25;

      // Connections
      osc.connect(filter);
      filter.connect(gainNode);
      
      // Delay Loop
      gainNode.connect(delay);
      delay.connect(delayGain);
      delayGain.connect(gainNode); // feedback loop
      
      gainNode.connect(ctx.destination);

      // ADSR Envelope
      const now = ctx.currentTime;
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(volumeMultiplier, now + 0.05); // Attack
      gainNode.gain.exponentialRampToValueAtTime(volumeMultiplier * 0.8, now + 0.15); // Decay
      gainNode.gain.setValueAtTime(volumeMultiplier * 0.8, now + duration - 0.1); // Sustain
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration); // Release

      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {
      console.error("Audio playback error", e);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-pink-100 dark:border-pink-900/30 shadow-sm transition-all duration-300 hover:scale-105 select-none">
      <button
        onClick={togglePlay}
        className="flex items-center gap-2 text-xs font-semibold text-rose-500 dark:text-rose-400 focus:outline-none transition-colors duration-200"
        aria-label="Toggle Birthday Music"
        id="btn-toggle-music"
      >
        {isPlaying ? (
          <>
            <div className="flex items-end gap-[2px] h-3 w-3.5 mr-1" id="music-equalizer">
              <span className="w-[2px] bg-rose-500 rounded-full animate-bounce h-2" style={{ animationDelay: '0.1s', animationDuration: '0.6s' }} />
              <span className="w-[2px] bg-rose-500 rounded-full animate-bounce h-3" style={{ animationDelay: '0.3s', animationDuration: '0.8s' }} />
              <span className="w-[2px] bg-rose-500 rounded-full animate-bounce h-1.5" style={{ animationDelay: '0.5s', animationDuration: '0.5s' }} />
              <span className="w-[2px] bg-rose-500 rounded-full animate-bounce h-2.5" style={{ animationDelay: '0.2s', animationDuration: '0.7s' }} />
            </div>
            <span className="hidden sm:inline font-sans font-medium tracking-wide">Priyanka's Song</span>
            <Volume2 className="h-4 w-4 text-rose-500 animate-pulse" />
          </>
        ) : (
          <>
            <Music className="h-3.5 w-3.5 text-slate-400 mr-1" />
            <span className="hidden sm:inline font-sans font-medium text-slate-500 dark:text-slate-400 tracking-wide">Play Melody</span>
            <VolumeX className="h-4 w-4 text-slate-400" />
          </>
        )}
      </button>
    </div>
  );
};
