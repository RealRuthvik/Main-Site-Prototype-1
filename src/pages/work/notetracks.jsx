import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Notetracks() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText("hello@boilerplate.com");
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = "hello@boilerplate.com";
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
      } catch (error) {
        console.error('Failed to copy text', error);
      }
      textArea.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="relative flex-grow flex flex-col min-h-screen bg-[#e6e6e6] text-[#111111] selection:bg-[#111111] selection:text-[#e6e6e6]">
      <button
        onClick={() => navigate(-1)}
        className="fixed top-6 right-6 lg:top-12 lg:right-12 z-50 bg-[#1e1e1e] text-white w-12 h-12 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center transition-transform hover:scale-105 shadow-xl"
        aria-label="Close"
      >
        <svg width="24" height="24" className="lg:w-8 lg:h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      <div className="relative z-10 flex flex-col items-center flex-grow animate-smooth-fade pt-24 sm:pt-32 lg:pt-40 px-4 sm:px-6 lg:px-12 w-full">
        <article className="w-full max-w-3xl flex flex-col gap-12 lg:gap-16 pb-24">
          <header className="flex flex-col gap-8 items-start">
            <h1 className="text-4xl sm:text-5xl lg:text-8xl font-black tracking-tighter leading-none">
              Redefining music collaboration.
            </h1>
            <div className="flex flex-wrap items-center gap-6 mt-4 opacity-80">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-black/20 overflow-hidden"></div>
                <div className="flex flex-col">
                  <span className="font-black text-lg">Ruthvik Reddy</span>
                  <span className="text-sm font-bold uppercase tracking-widest">Notetracks, 2021</span>
                </div>
              </div>
              <div className="h-8 w-px bg-current opacity-30 hidden sm:block"></div>
              <div className="flex flex-col">
                <span className="font-bold">5 min read</span>
                <span className="text-sm font-bold opacity-70">Published on Medium</span>
              </div>
            </div>
          </header>

          <figure className="w-full aspect-[4/3] md:aspect-video bg-black/10 rounded-3xl overflow-hidden relative my-4">
            <figcaption className="absolute bottom-4 left-6 right-6 text-sm font-bold opacity-70 text-center">Hero image description or caption goes here.</figcaption>
          </figure>

          <div className="text-xl lg:text-2xl font-medium leading-loose opacity-90 space-y-10">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          </div>

          <blockquote className="border-l-8 border-current pl-8 lg:pl-12 py-4 my-8 space-y-6">
            <p className="font-black text-3xl lg:text-4xl tracking-tight leading-snug italic opacity-80">User 1: "Why don't we just bill people for each week up front?"</p>
            <p className="font-black text-3xl lg:text-4xl tracking-tight leading-snug italic opacity-80">User 2: "Don't we need to be a big company with a big reputation to do that?"</p>
          </blockquote>

          <div className="text-xl lg:text-2xl font-medium leading-loose opacity-90 space-y-10">
            <p>We decided to go for it anyway and it was fine. Mauris id lacus tincidunt, imperdiet diam sed, aliquet ipsum. Nunc at dolor at magna varius facilisis vel a neque.</p>
            <p>The result is that we are protected if a client ever just disappears. Phasellus ultrices, lectus a pulvinar tincidunt, nulla ligula sagittis odio, eu rhoncus est quam eget risus.</p>
          </div>

          <div className="w-full h-96 bg-black/10 rounded-3xl my-4"></div>
        </article>
      </div>

      <footer className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 pb-12 sm:pb-16 lg:pb-24 pt-12 lg:pt-24 flex flex-col items-start text-left relative z-10 mt-auto min-w-0">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 sm:mb-6 leading-tight max-w-3xl opacity-90">
          From the first click to the last, we never ghost. We actually reply to every email we get.
        </h2>
        
        <div 
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={handleCopy}
          className="cursor-pointer text-xl sm:text-2xl lg:text-4xl font-bold tracking-tight pt-2 pb-4 overflow-hidden min-w-0"
        >
          <div className="grid pointer-events-none">
            <span className={`col-start-1 row-start-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'} ${hovered && !copied ? 'sm:opacity-0 sm:-translate-y-3' : ''} whitespace-nowrap`}>
              hello@boilerplate.com
            </span>
            
            <span className={`col-start-1 row-start-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-0 -translate-y-3' : 'opacity-0 translate-y-3'} ${hovered && !copied ? 'sm:opacity-100 sm:translate-y-0' : ''} whitespace-nowrap hidden sm:block`}>
              Copy to clipboard &rarr;
            </span>

            <span className={`col-start-1 row-start-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'} whitespace-nowrap`}>
              Copied!
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
