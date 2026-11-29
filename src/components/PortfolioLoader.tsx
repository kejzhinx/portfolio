import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

interface PortfolioLoaderProps {
  onComplete: () => void;
}

export default function PortfolioLoader({ onComplete }: PortfolioLoaderProps) {
  const { isDark } = useTheme();

  // Lifecycle states:
  // 'jumping': letters jump one by one in linear line
  // 'revealing': loader smoothly fades out to reveal the portfolio
  const [phase, setPhase] = useState<'jumping' | 'revealing'>('jumping');
  const [activeJumpIndex, setActiveJumpIndex] = useState(0);

  const rawText = 'Loading my portfolio';
  const letters = Array.from(rawText);

  // Phase 1: Jump each letter in sequence from 0 to last, then reveal site
  useEffect(() => {
    if (phase !== 'jumping') return;

    let revealTimer: ReturnType<typeof setTimeout> | undefined;
    const letterStepMs = 115;

    const interval = setInterval(() => {
      setActiveJumpIndex((prev) => {
        let next = prev + 1;
        while (next < rawText.length && rawText[next] === ' ') {
          next += 1;
        }

        if (next >= rawText.length) {
          clearInterval(interval);
          // Wait brief moment for the last letter ('o') to land before revealing
          revealTimer = setTimeout(() => {
            setPhase('revealing');
          }, 260);
          return prev;
        }
        return next;
      });
    }, letterStepMs);

    return () => {
      clearInterval(interval);
      if (revealTimer) clearTimeout(revealTimer);
    };
  }, [phase, rawText]);

  // Phase 2: Complete reveal transition and unmount loader
  useEffect(() => {
    if (phase !== 'revealing') return;

    const doneTimer = setTimeout(() => {
      onComplete();
    }, 650);

    return () => clearTimeout(doneTimer);
  }, [phase, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center select-none overflow-hidden transition-all duration-700 ease-out ${
        phase === 'revealing' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      } ${
        isDark ? 'bg-[#070B14]' : 'bg-[#FAFCFF]'
      }`}
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <motion.div
          animate={
            phase === 'revealing'
              ? { scale: 1.4, opacity: 0 }
              : { scale: 1, opacity: 0.15 }
          }
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className={`w-[220px] h-[220px] rounded-full blur-[70px] pointer-events-none ${
            isDark
              ? 'bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400'
              : 'bg-gradient-to-tr from-indigo-400 via-violet-300 to-blue-300'
          }`}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-xl px-4">
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={phase === 'revealing' ? { opacity: 0, y: -6 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <div
            className="flex items-baseline text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
            style={{
              fontFamily:
                '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              letterSpacing: '-0.02em',
            }}
          >
            {letters.map((char, index) => {
              if (char === ' ') {
                return (
                  <span key={index} className="inline-block w-1.5 sm:w-2">
                    &nbsp;
                  </span>
                );
              }

              const isJumping = phase === 'jumping' && activeJumpIndex === index;

              return (
                <div
                  key={index}
                  className="relative inline-flex flex-col items-center justify-end"
                >
                  <motion.span
                    className="inline-block"
                    animate={
                      isJumping
                        ? {
                            y: -12,
                            scale: 1.08,
                            color: isDark ? '#818CF8' : '#4F46E5',
                            filter: isDark
                              ? 'drop-shadow(0 3px 10px rgba(129, 140, 248, 0.5))'
                              : 'drop-shadow(0 3px 8px rgba(79, 70, 229, 0.3))',
                          }
                        : {
                            y: 0,
                            scale: 1,
                            color: isDark ? '#FFFFFF' : '#0F172A',
                            filter: 'drop-shadow(0 0 0 rgba(0,0,0,0))',
                          }
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 480,
                      damping: 15,
                      mass: 0.6,
                    }}
                  >
                    {char}
                  </motion.span>

                  {/* Ground Shadow underneath the jumping character */}
                  <motion.span
                    className="absolute -bottom-0.5 w-2 sm:w-2.5 h-0.5 rounded-full pointer-events-none"
                    animate={
                      isJumping
                        ? {
                            scaleX: 0.35,
                            opacity: isDark ? 0.2 : 0.25,
                            backgroundColor: '#6366F1',
                          }
                        : {
                            scaleX: 1,
                            opacity: 0,
                            backgroundColor: 'transparent',
                          }
                    }
                    transition={{ duration: 0.15 }}
                  />
                </div>
              );
            })}
          </div>

          {/* Kinetic Gradient Baseline Bar */}
          <div className="mt-3.5 flex items-center justify-center w-full max-w-[140px] sm:max-w-[170px]">
            <div
              className={`h-[2px] w-full rounded-full overflow-hidden ${
                isDark ? 'bg-white/[0.08]' : 'bg-slate-200'
              }`}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 rounded-full"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  ease: 'easeInOut',
                }}
                style={{ width: '40%' }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
