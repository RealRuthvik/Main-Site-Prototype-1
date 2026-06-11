import { useState } from "react";
import { useNavigate } from "react-router-dom";
import signatureImg from "../../assets/ruthvik-signature.png";

export default function RuthvikReddyGade() {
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
    <div className="relative flex-grow flex flex-col min-h-screen bg-[#111111] text-white selection:bg-white selection:text-[#111111]">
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

      <div className="relative z-10 flex flex-col lg:flex-row flex-grow w-full min-h-screen opacity-0 animate-smooth-fade">        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-8 lg:px-24 py-12 sm:py-16 lg:py-0 relative z-10 order-2 lg:order-1">
          <div className="max-w-md mx-auto lg:mx-0 lg:ml-auto w-full space-y-12">            <h1 className="text-2xl lg:text-3xl font-light tracking-wide opacity-80 leading-relaxed">
              "Handcrafting experiences that feel alive."
            </h1>            <div className="space-y-4">
              <p className="text-lg font-normal opacity-80 leading-relaxed">
                As a founder member, my focus is bridging the gap between aesthetics and functionality. Design isn't just about how it looks, it's about how it feels when you interact with it. We do not intend to become a conventional agency.
              </p>
            </div>            <div className="pt-8 flex flex-col gap-0">
              <div
                className="-ml-12 sm:-ml-14 lg:-ml-20 -my-8 sm:-my-12 lg:-my-16 select-none"
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
              >
                <img
                  src={signatureImg}
                  alt="Ruthvik Reddy Signature"
                  draggable={false}
                  className="w-64 sm:w-80 lg:w-[400px] h-auto object-contain object-left opacity-90 pointer-events-none"
                />
              </div>
              <p className="text-sm font-bold opacity-50 relative z-10">
                Ruthvik Reddy Gade
              </p>
              <p className="text-xs font-bold opacity-35 mt-1">
                Founder
              </p>
            </div>

          </div>
        </div>        <div className="w-full lg:w-1/2 lg:min-h-screen relative overflow-hidden order-1 lg:order-2">          <div className="w-full lg:absolute lg:inset-0 lg:h-full p-6 pt-20 sm:p-8 sm:pt-24 lg:p-24 lg:pt-32 lg:pr-32 flex flex-col items-center justify-start lg:justify-center gap-4 lg:gap-6">
            <div className="w-full aspect-[3/4] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:max-h-[70vh] rounded-2xl lg:rounded-[2rem] bg-white/5 relative">              <span className="absolute bottom-4 right-6 lg:bottom-6 lg:right-8 text-xs opacity-30 font-bold uppercase tracking-widest">Image Area</span>
            </div>            <div className="flex gap-4 w-full justify-start pl-2 lg:pl-4 opacity-70">
              <a href="https://x.com/RealRuthvik" target="_blank" className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
              <a href="https://www.instagram.com/realruthvik/" target="_blank" className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://steamcommunity.com/id/realRuthvik/" target="_blank" className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-steam" viewBox="0 0 16 16">
                  <path d="M.329 10.333A8.01 8.01 0 0 0 7.99 16C12.414 16 16 12.418 16 8s-3.586-8-8.009-8A8.006 8.006 0 0 0 0 7.468l.003.006 4.304 1.769A2.2 2.2 0 0 1 5.62 8.88l1.96-2.844-.001-.04a3.046 3.046 0 0 1 3.042-3.043 3.046 3.046 0 0 1 3.042 3.043 3.047 3.047 0 0 1-3.111 3.044l-2.804 2a2.223 2.223 0 0 1-3.075 2.11 2.22 2.22 0 0 1-1.312-1.568L.33 10.333Z" />
                  <path d="M4.868 12.683a1.715 1.715 0 0 0 1.318-3.165 1.7 1.7 0 0 0-1.263-.02l1.023.424a1.261 1.261 0 1 1-.97 2.33l-.99-.41a1.7 1.7 0 0 0 .882.84Zm3.726-6.687a2.03 2.03 0 0 0 2.027 2.029 2.03 2.03 0 0 0 2.027-2.029 2.03 2.03 0 0 0-2.027-2.027 2.03 2.03 0 0 0-2.027 2.027m2.03-1.527a1.524 1.524 0 1 1-.002 3.048 1.524 1.524 0 0 1 .002-3.048" />
                </svg>
              </a>
            </div>
          </div>
        </div>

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