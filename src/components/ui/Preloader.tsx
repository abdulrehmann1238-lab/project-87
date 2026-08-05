import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const duration = 2800; // 2.8 seconds
    const intervalTime = 30;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(nextProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(() => {
            onComplete();
          }, 800); // Allow curtain exit duration
        }, 300);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.77, 0, 0.175, 1] } }}
          className="fixed inset-0 z-[9999] bg-[#FAF8F5] flex flex-col justify-between p-8 md:p-16 select-none overflow-hidden grain-overlay"
        >
          {/* Top Architectural Metadata */}
          <div className="flex justify-between items-center text-xs tracking-[0.25em] text-[#8C857B] uppercase font-sans">
            <motion.span 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6 }}
            >
              Melbourne & Sydney, AU
            </motion.span>

            <motion.span 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden sm:inline-block"
            >
              Architectural Motion Sanctuary
            </motion.span>

            <motion.button
              onClick={() => {
                setIsFinished(true);
                onComplete();
              }}
              whileHover={{ scale: 1.05 }}
              className="text-[#5F6450] font-medium border-b border-[#5F6450]/30 hover:border-[#5F6450] transition-colors pb-0.5"
            >
              SKIP INTRO →
            </motion.button>
          </div>

          {/* Center Brand Identity & Typography Assembly */}
          <div className="my-auto text-center max-w-4xl mx-auto flex flex-col items-center">
            {/* Fine Champagne Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-24 h-[1px] bg-[#C5A059] mb-8 origin-center"
            />

            {/* Main Brand Title with Split Stagger */}
            <div className="overflow-hidden mb-4">
              <motion.h1
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-6xl sm:text-8xl md:text-9xl tracking-[0.18em] font-light text-[#121316] uppercase"
              >
                K I N E T I C
              </motion.h1>
            </div>

            {/* Subtitle */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xs sm:text-sm tracking-[0.35em] text-[#5F6450] uppercase font-medium"
              >
                Aerial • Dance • Movement • Sanctuary
              </motion.p>
            </div>
          </div>

          {/* Bottom Progress Counter & Fine Bar */}
          <div className="max-w-xl w-full mx-auto flex flex-col items-center space-y-4">
            <div className="flex justify-between w-full text-xs font-mono tracking-widest text-[#8C857B]">
              <span>INITIALIZING EXPERIENCE</span>
              <span>{progress}%</span>
            </div>

            {/* Micro Progress Track */}
            <div className="w-full h-[2px] bg-[#EBE6DD] rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-[#121316] rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
