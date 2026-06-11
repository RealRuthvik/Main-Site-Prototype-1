import { useState } from "react";

export default function Story() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 4;

  const handlePageChange = (newPage) => {
    if (newPage !== currentPage) {
      setCurrentPage(newPage);

      const galleryElement = document.getElementById('story-gallery');
      if (galleryElement) {
        const targetPosition = galleryElement.getBoundingClientRect().top + window.scrollY - 320;
        const startPosition = window.scrollY;
        const distance = targetPosition - startPosition;
        const duration = 800;
        let start = null;

        const animation = (currentTime) => {
          if (start === null) start = currentTime;
          const timeElapsed = currentTime - start;
          const progress = Math.min(timeElapsed / duration, 1);

          const ease = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

          window.scrollTo(0, startPosition + distance * ease);

          if (timeElapsed < duration) {
            requestAnimationFrame(animation);
          }
        };

        requestAnimationFrame(animation);
      }
    }
  };

  return (
    <div className="flex flex-col gap-20 lg:gap-32 pb-16 lg:pb-24 opacity-0 animate-smooth-fade">
      <section className="pt-4 lg:pt-8 flex flex-col items-start">
        <h1 className="text-4xl sm:text-7xl lg:text-9xl font-black tracking-tighter mb-4 lg:mb-6 leading-tight max-w-5xl">
          Our Story
        </h1>
        <p className="text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight mt-2 lg:mt-4 max-w-2xl">
          Lorem ipsum dolor sit amet consectetur. Sed do eiusmod tempor incididunt ut labore et dolore.
        </p>
      </section>

      <section id="story-gallery" className="flex flex-col gap-10 lg:gap-16 w-full">
        <div key={currentPage} className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 sm:gap-6 lg:gap-12 w-full animate-smooth-fade">
          <div className="flex flex-col gap-4 sm:gap-6 lg:gap-12">
            <div className="w-full aspect-[4/3] bg-black/20 rounded-2xl sm:rounded-3xl relative overflow-hidden group cursor-pointer">
              <span className="absolute top-3 sm:top-4 lg:top-6 right-3 sm:right-4 lg:right-6 text-white font-black text-[10px] sm:text-xs lg:text-sm tracking-widest z-10">2018</span>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="w-full aspect-[4/5] bg-black/15 rounded-2xl sm:rounded-3xl relative overflow-hidden group cursor-pointer">
              <span className="absolute top-3 sm:top-4 lg:top-6 right-3 sm:right-4 lg:right-6 text-white font-black text-[10px] sm:text-xs lg:text-sm tracking-widest z-10">2019</span>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="w-full aspect-[16/9] bg-black/25 rounded-2xl sm:rounded-3xl relative overflow-hidden group cursor-pointer">
              <span className="absolute top-3 sm:top-4 lg:top-6 right-3 sm:right-4 lg:right-6 text-white font-black text-[10px] sm:text-xs lg:text-sm tracking-widest z-10">2019</span>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:gap-6 lg:gap-12 mt-0 min-[420px]:mt-8 sm:mt-12 md:mt-24">
            <div className="w-full aspect-[3/2] bg-black/15 rounded-2xl sm:rounded-3xl relative overflow-hidden group cursor-pointer">
              <span className="absolute top-3 sm:top-4 lg:top-6 right-3 sm:right-4 lg:right-6 text-white font-black text-[10px] sm:text-xs lg:text-sm tracking-widest z-10">2020</span>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="w-full aspect-square bg-black/20 rounded-2xl sm:rounded-3xl relative overflow-hidden group cursor-pointer">
              <span className="absolute top-3 sm:top-4 lg:top-6 right-3 sm:right-4 lg:right-6 text-white font-black text-[10px] sm:text-xs lg:text-sm tracking-widest z-10">2019</span>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="w-full aspect-[4/3] bg-black/25 rounded-2xl sm:rounded-3xl relative overflow-hidden group cursor-pointer">
              <span className="absolute top-3 sm:top-4 lg:top-6 right-3 sm:right-4 lg:right-6 text-white font-black text-[10px] sm:text-xs lg:text-sm tracking-widest z-10">2020</span>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-1 sm:gap-2 w-full flex-wrap sm:flex-nowrap mt-4">
          <button
            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
            className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full transition-colors duration-300 ${currentPage === 1 ? 'opacity-50 cursor-default bg-black/5' : 'bg-black/10 hover:bg-black/20 cursor-pointer'}`}
            disabled={currentPage === 1}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="sm:w-6 sm:h-6">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          {[1, 2, 3, 4].map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full font-black text-base sm:text-lg transition-colors duration-300 ${currentPage === page ? 'bg-white text-[#4c8c59]' : 'bg-black/10 hover:bg-black/20 text-white cursor-pointer'}`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
            className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full transition-colors duration-300 ${currentPage === totalPages ? 'opacity-50 cursor-default bg-black/5' : 'bg-black/10 hover:bg-black/20 cursor-pointer'}`}
            disabled={currentPage === totalPages}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="sm:w-6 sm:h-6">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}
