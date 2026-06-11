import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { cowFrames, cowDanceSequence } from "../utils/cowAnimation";

export default function NotFound() {
  const [currentFrame, setCurrentFrame] = useState(cowFrames[cowDanceSequence[0]].join('\n'));

  useEffect(() => {
    let currentStep = 0;
    const animationLoop = setInterval(() => {
      currentStep = (currentStep + 1) % cowDanceSequence.length;
      setCurrentFrame(cowFrames[cowDanceSequence[currentStep]].join('\n'));
    }, 150);
    return () => clearInterval(animationLoop);
  }, []);

  return (
    <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8 pb-12 lg:pb-24 opacity-0 animate-smooth-fade flex-grow justify-start pt-0 px-4 w-full overflow-hidden relative">
      <section className="flex flex-col items-center text-center flex-grow">
        <div 
          className="relative w-full max-w-[220px] sm:max-w-[300px] lg:max-w-[380px] mx-auto h-[160px] sm:h-[220px] lg:h-[280px] mb-6 lg:mb-10 shrink-0"
          style={{ overflowAnchor: 'none' }}
        >
          <pre className="absolute bottom-0 left-0 text-[6px] sm:text-[8px] lg:text-[10px] leading-[1.1] font-mono font-black text-black/40 text-left whitespace-pre m-0 p-0 pointer-events-none">
            {currentFrame}
          </pre>
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter mb-4 lg:mb-6 leading-tight">
          Page not found.
        </h2>
        <p className="text-lg sm:text-2xl font-bold tracking-tight opacity-80 mb-10 lg:mb-12 max-w-2xl">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="group flex items-center gap-4 bg-black/10 hover:bg-black/20 text-white px-8 py-4 sm:px-12 sm:py-5 rounded-full font-black text-xl sm:text-2xl tracking-tighter transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
        >
          Go back home
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:translate-x-2">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </Link>
        <p className="mt-12 lg:mt-16 mb-4 text-[10px] sm:text-xs font-mono font-bold tracking-tight opacity-40 hover:opacity-80 transition-opacity duration-300">
          Animation credits: <a href="https://github.com/Sv443/PolishCow" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:opacity-100">PolishCow CLI by Sv443</a>
        </p>
      </section>
    </div>
  );
}
