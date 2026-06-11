import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { cowFrames, cowDanceSequence } from "./utils/cowAnimation";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Akobi from "./pages/work/akobi";
import Notetracks from "./pages/work/notetracks";
import Trippin from "./pages/work/trippin";
import Kick from "./pages/work/kick";
import VendaRoja from "./pages/work/venda-roja";
import StudioM from "./pages/work/studio-m";
import Team from "./pages/Team";
import Story from "./pages/Story";
import RuthvikReddyGade from "./pages/team/ruthvik-reddy-gade";
import JaneSmith from "./pages/team/jane-smith";
import MikeJohnson from "./pages/team/mike-johnson";
import SarahWilson from "./pages/team/sarah-wilson";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppLayout() {
  const location = useLocation();
  const isDetailPage = location.pathname.includes('/work/') || location.pathname.includes('/team/');
  const isContactPage = location.pathname === '/contact';

  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let currentStep = 0;

    const animationLoop = setInterval(() => {
      console.clear();
      const frameIndex = cowDanceSequence[currentStep];
      console.log(
        `%c${cowFrames[frameIndex].join('\n')}\n\nCredits: PolishCow CLI by Sv443 (https://github.com/Sv443/PolishCow)`,
        "font-family: monospace; font-weight: 900; font-size: 10px; color: #4c8c59; line-height: 1.1; white-space: pre;"
      );
      currentStep = (currentStep + 1) % cowDanceSequence.length;
    }, 150);

    return () => clearInterval(animationLoop);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const handleNavClick = (e, path) => {
    setIsMenuOpen(false);
    if (window.location.pathname === path) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const appRoutes = (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work" element={<Work />} />
      <Route path="/work/akobi" element={<Akobi />} />
      <Route path="/work/notetracks" element={<Notetracks />} />
      <Route path="/work/trippin" element={<Trippin />} />
      <Route path="/work/kick" element={<Kick />} />
      <Route path="/work/venda-roja" element={<VendaRoja />} />
      <Route path="/work/studio-m" element={<StudioM />} />
      <Route path="/team" element={<Team />} />
      <Route path="/story" element={<Story />} />
      <Route path="/team/ruthvik-reddy-gade" element={<RuthvikReddyGade />} />
      <Route path="/team/jane-smith" element={<JaneSmith />} />
      <Route path="/team/mike-johnson" element={<MikeJohnson />} />
      <Route path="/team/sarah-wilson" element={<SarahWilson />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );

  return (
    <div className="min-h-screen bg-[#4c8c59] text-white flex flex-col font-sans selection:bg-white selection:text-[#4c8c59]">
      {isDetailPage ? (
        <main className="flex-grow flex flex-col w-full min-h-screen">
          {appRoutes}
        </main>
      ) : (
        <>
          <header className={`fixed top-0 left-0 w-full z-50 bg-[#4c8c59] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isScrolled ? 'py-4 lg:py-6' : 'pt-8 lg:pt-16 pb-6 lg:pb-8'}`}>
            <nav className="max-w-6xl mx-auto px-6 lg:px-12 flex justify-between items-center w-full">
              <Link
                to="/"
                onClick={(e) => handleNavClick(e, '/')}
                className={`lg:-ml-8 font-black tracking-tighter uppercase hover:opacity-70 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-50 relative ${isScrolled ? 'text-xl lg:text-2xl' : 'text-2xl lg:text-3xl'}`}
              >
                Boilerplate
              </Link>

              <div className="hidden md:flex gap-2">
                <NavLink to="/work" onClick={(e) => handleNavClick(e, '/work')}>
                  {({ isActive }) => (
                    <div className={`px-4 py-2 rounded-lg transition-colors duration-300 ${isActive ? '' : 'hover:bg-black/20'} cursor-pointer`}>
                      <div className={`relative inline-block font-bold tracking-wider uppercase transition-all duration-500 ${isScrolled ? 'text-sm lg:text-base' : 'text-base lg:text-lg'}`}>
                        <span>Work</span>
                        <span className={`absolute top-full left-0 w-full h-[6px] mt-1 bg-wave animate-wiggle-bg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`} />
                      </div>
                    </div>
                  )}
                </NavLink>

                <NavLink to="/story" onClick={(e) => handleNavClick(e, '/story')}>
                  {({ isActive }) => (
                    <div className={`px-4 py-2 rounded-lg transition-colors duration-300 ${isActive ? '' : 'hover:bg-black/20'} cursor-pointer`}>
                      <div className={`relative inline-block font-bold tracking-wider uppercase transition-all duration-500 ${isScrolled ? 'text-sm lg:text-base' : 'text-base lg:text-lg'}`}>
                        <span>Story</span>
                        <span className={`absolute top-full left-0 w-full h-[6px] mt-1 bg-wave animate-wiggle-bg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`} />
                      </div>
                    </div>
                  )}
                </NavLink>

                <NavLink to="/team" onClick={(e) => handleNavClick(e, '/team')}>
                  {({ isActive }) => (
                    <div className={`px-4 py-2 rounded-lg transition-colors duration-300 ${isActive ? '' : 'hover:bg-black/20'} cursor-pointer`}>
                      <div className={`relative inline-block font-bold tracking-wider uppercase transition-all duration-500 ${isScrolled ? 'text-sm lg:text-base' : 'text-base lg:text-lg'}`}>
                        <span>Team</span>
                        <span className={`absolute top-full left-0 w-full h-[6px] mt-1 bg-wave animate-wiggle-bg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`} />
                      </div>
                    </div>
                  )}
                </NavLink>

                <NavLink to="/contact" onClick={(e) => handleNavClick(e, '/contact')}>
                  {({ isActive }) => (
                    <div className={`px-4 py-2 rounded-lg transition-colors duration-300 ${isActive ? '' : 'hover:bg-black/20'} cursor-pointer`}>
                      <div className={`relative inline-block font-bold tracking-wider uppercase transition-all duration-500 ${isScrolled ? 'text-sm lg:text-base' : 'text-base lg:text-lg'}`}>
                        <span>Contact</span>
                        <span className={`absolute top-full left-0 w-full h-[6px] mt-1 bg-wave animate-wiggle-bg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`} />
                      </div>
                    </div>
                  )}
                </NavLink>
              </div>

              <button
                className="md:hidden z-50 relative w-6 h-4 flex flex-col justify-between focus:outline-none"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <span className={`w-full h-[2px] bg-white transition-all duration-300 ease-out ${isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`w-full h-[2px] bg-white transition-all duration-300 ease-out ${isMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`w-full h-[2px] bg-white transition-all duration-300 ease-out ${isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </button>
            </nav>
          </header>

          <div className="max-w-6xl mx-auto w-full flex flex-col flex-grow pt-[100px] lg:pt-[140px]">
            <div className={`fixed inset-0 bg-[#4c8c59] z-40 flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
              {[
                { path: '/', label: 'Home', delay: 'delay-[100ms]' },
                { path: '/work', label: 'Work', delay: 'delay-[200ms]' },
                { path: '/story', label: 'Story', delay: 'delay-[300ms]' },
                { path: '/team', label: 'Team', delay: 'delay-[400ms]' },
                { path: '/contact', label: 'Contact', delay: 'delay-[500ms]' }
              ].map((item) => (
                <NavLink key={item.path} to={item.path} onClick={(e) => handleNavClick(e, item.path)}>
                  {({ isActive }) => (
                    <div className={`transition-all duration-500 ${item.delay} ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                      <div className={`px-6 sm:px-8 py-3 sm:py-4 rounded-2xl transition-colors duration-300 ${isActive ? '' : 'hover:bg-black/20'} cursor-pointer inline-block`}>
                        <div className="relative inline-block text-4xl sm:text-5xl font-black uppercase tracking-tighter">
                          <span>{item.label}</span>
                          <span className={`absolute top-full left-0 w-full h-[6px] sm:h-[8px] mt-1 bg-wave animate-wiggle-bg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`} />
                        </div>
                      </div>
                    </div>
                  )}
                </NavLink>
              ))}
            </div>

            <main className="flex-grow flex flex-col px-4 sm:px-6 lg:px-12 mt-4 relative z-10">
              {appRoutes}
            </main>

            {!isContactPage && (
              <footer className="w-full px-4 sm:px-6 lg:px-12 pb-12 sm:pb-16 lg:pb-24 pt-16 sm:pt-24 lg:pt-32 flex flex-col items-start text-left relative z-10 mt-auto min-w-0">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 sm:mb-6 leading-tight max-w-3xl opacity-90">
                  From the first click to the last, we never ghost. We actually reply to every email we get.
                </h2>

                <div
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => { setHovered(false); setCopied(false); }}
                  onClick={handleCopy}
                  className="cursor-pointer text-xl sm:text-2xl lg:text-4xl font-bold tracking-tight pt-2 pb-4 overflow-hidden min-w-0"
                >
                  <div className="grid pointer-events-none min-w-0 w-full">
                    <span className={`col-start-1 row-start-1 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'} ${hovered && !copied ? 'sm:opacity-0 sm:-translate-y-3' : ''} whitespace-nowrap`}>
                      hello@boilerplate.com
                    </span>

                    <span className={`col-start-1 row-start-1 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-0 -translate-y-3' : 'opacity-0 translate-y-3'} ${hovered && !copied ? 'sm:opacity-100 sm:translate-y-0' : ''} whitespace-nowrap hidden sm:flex items-center gap-2 sm:gap-3`}>
                      Copy to clipboard
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 sm:w-7 sm:h-7">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </span>

                    <span className={`col-start-1 row-start-1 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'} whitespace-nowrap`}>
                      Copied!
                    </span>
                  </div>
                </div>
              </footer>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppLayout />
    </BrowserRouter>
  );
}