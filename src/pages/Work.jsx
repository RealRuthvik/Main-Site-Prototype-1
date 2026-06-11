import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";

const projects = [
  { id: 'kick', title: 'Kick', year: '2023', headline: 'The future of digital streaming.', bg: 'bg-[#111111]', text: 'text-white' },
  { id: 'akobi', title: 'Akobi', year: '2022', headline: 'Handcrafting a beautiful NFT.', bg: 'bg-[#fbb03b]', text: 'text-[#111111]' },
  { id: 'studio-m', title: 'Studio M', year: '2022', headline: 'Making crypto accessible to all.', bg: 'bg-[#e24a48]', text: 'text-white' },
  { id: 'notetracks', title: 'Notetracks', year: '2021', headline: 'Redefining music collaboration.', bg: 'bg-[#e6e6e6]', text: 'text-[#111111]' },
  { id: 'venda-roja', title: 'Venda Roja', year: '2020', headline: 'Promoting geek culture globally.', bg: 'bg-[#deaa63]', text: 'text-[#111111]' },
  { id: 'trippin', title: 'Trippin', year: '2017', headline: 'Inspiring mindful travel.', bg: 'bg-[#8cc63f]', text: 'text-[#111111]' },
];

export default function Work() {
  const navigate = useNavigate();
  const [transitionData, setTransitionData] = useState(null);

  const handleCardClick = (e, project) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTransitionData({ project, rect, isExpanding: false });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTransitionData(prev => ({ ...prev, isExpanding: true }));
      });
    });

    setTimeout(() => {
      navigate(`/work/${project.id}`, { state: project });
    }, 700);
  };

  return (
    <div className="flex flex-col gap-12 lg:gap-32 pb-24 lg:pb-32 opacity-0 animate-smooth-fade relative">
      <section className="pt-4 lg:pt-8 flex flex-col items-start">
        <h1 className="text-4xl sm:text-7xl lg:text-9xl font-black tracking-tighter mb-4 lg:mb-6 leading-tight max-w-5xl">
          Selected Work
        </h1>
        <p className="text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight mt-2 lg:mt-4 max-w-2xl">
          A collection of our recent projects and case studies.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 max-w-4xl mx-auto w-full">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={(e) => handleCardClick(e, project)}
            className={`relative rounded-[2rem] lg:rounded-3xl overflow-hidden group cursor-pointer ${transitionData?.project.id === project.id ? 'opacity-0' : 'opacity-100'} ${project.bg} ${project.text} aspect-[11/12] w-full flex flex-col justify-between p-6 lg:p-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]`}
          >
            
            <div className="relative z-10 h-10 w-full shrink-0 flex items-start justify-between">
              <div className="flex flex-col transition-all duration-300 ease-out transform translate-x-0 opacity-100 lg:group-hover:translate-x-4 lg:group-hover:opacity-0 lg:delay-300 lg:group-hover:delay-0">
                <h2 className="text-xl lg:text-2xl font-black tracking-tighter">
                  {project.title}
                </h2>
                <span className="font-bold text-xs lg:text-sm mt-0.5 block opacity-70">{project.year}</span>
              </div>
              
              <div className="absolute inset-0 hidden lg:flex items-center gap-2 transition-all duration-300 ease-out transform -translate-x-4 opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:delay-0 lg:group-hover:delay-[500ms]">
                <span className="text-xl lg:text-2xl font-black tracking-tighter mt-0.5">Check it out</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>

              <div className="flex lg:hidden items-center justify-center opacity-70">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </div>

            <div className="flex-grow flex items-center justify-center min-h-0 py-8 pointer-events-none">
              <div className="w-full h-full bg-black/10 rounded-2xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[0.92]"></div>
            </div>

            <div className="relative z-10 shrink-0">
              <h3 className="text-3xl lg:text-4xl font-black tracking-tighter leading-tight pr-4">
                {project.headline}
              </h3>
            </div>
          </div>
        ))}
      </section>

      {transitionData && createPortal(
        <div
          className={`fixed z-[100] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${transitionData.project.bg}`}
          style={{
            top: transitionData.isExpanding ? 0 : transitionData.rect.top,
            left: transitionData.isExpanding ? 0 : transitionData.rect.left,
            width: transitionData.isExpanding ? '100%' : transitionData.rect.width,
            height: transitionData.isExpanding ? '100vh' : transitionData.rect.height,
            borderRadius: transitionData.isExpanding ? 0 : '24px',
          }}
        ></div>,
        document.body
      )}
    </div>
  );
}