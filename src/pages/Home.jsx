import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const workCards = (
    <>
      <div className="w-[160px] h-[180px] sm:w-[200px] sm:h-[230px] lg:w-[280px] lg:h-[320px] bg-[#0b2b46] rounded-2xl lg:rounded-3xl shrink-0 p-4 lg:p-6 flex flex-col justify-between outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]">
        <h3 className="text-white font-black text-base lg:text-xl tracking-tighter">Stake</h3>
        <div className="w-full aspect-[4/3] bg-white/10 rounded-xl lg:rounded-2xl"></div>
      </div>
      
      <div className="w-[160px] h-[180px] sm:w-[200px] sm:h-[230px] lg:w-[280px] lg:h-[320px] bg-[#fbb03b] rounded-2xl lg:rounded-3xl shrink-0 p-4 lg:p-6 flex flex-col justify-between outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]">
        <h3 className="text-[#111111] font-black text-base lg:text-xl tracking-tighter">Akobi</h3>
        <div className="w-full aspect-[4/3] bg-black/10 rounded-xl lg:rounded-2xl"></div>
      </div>
      
      <div className="w-[160px] h-[180px] sm:w-[200px] sm:h-[230px] lg:w-[280px] lg:h-[320px] bg-[#ffffff] rounded-2xl lg:rounded-3xl shrink-0 p-4 lg:p-6 flex flex-col justify-between outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]">
        <h3 className="text-[#111111] font-black text-base lg:text-xl tracking-tighter">Glorify</h3>
        <div className="w-full aspect-[4/3] bg-black/10 rounded-xl lg:rounded-2xl"></div>
      </div>
      
      <div className="w-[160px] h-[180px] sm:w-[200px] sm:h-[230px] lg:w-[280px] lg:h-[320px] bg-[#502bba] rounded-2xl lg:rounded-3xl shrink-0 p-4 lg:p-6 flex flex-col justify-between outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]">
        <h3 className="text-white font-black text-base lg:text-xl tracking-tighter">Paxful</h3>
        <div className="w-full aspect-[4/3] bg-white/10 rounded-xl lg:rounded-2xl"></div>
      </div>
      
      <div className="w-[160px] h-[180px] sm:w-[200px] sm:h-[230px] lg:w-[280px] lg:h-[320px] bg-[#111111] rounded-2xl lg:rounded-3xl shrink-0 p-4 lg:p-6 flex flex-col justify-between outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]">
        <h3 className="text-white font-black text-base lg:text-xl tracking-tighter">The Economist</h3>
        <div className="w-full aspect-[4/3] bg-white/10 rounded-xl lg:rounded-2xl"></div>
      </div>
    </>
  );

  const storyCards = (
    <>
      <div className="w-[180px] h-[135px] sm:w-[220px] sm:h-[165px] lg:w-[320px] lg:h-[240px] bg-black/20 rounded-2xl lg:rounded-3xl shrink-0 outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]"></div>
      <div className="w-[160px] h-[180px] sm:w-[200px] sm:h-[230px] lg:w-[280px] lg:h-[320px] bg-black/15 rounded-2xl lg:rounded-3xl shrink-0 -mt-6 lg:-mt-10 outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]"></div>
      <div className="w-[210px] h-[145px] sm:w-[260px] sm:h-[180px] lg:w-[380px] lg:h-[260px] bg-black/25 rounded-2xl lg:rounded-3xl shrink-0 mt-6 lg:mt-10 outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]"></div>
      <div className="w-[160px] h-[125px] sm:w-[200px] sm:h-[155px] lg:w-[280px] lg:h-[220px] bg-black/20 rounded-2xl lg:rounded-3xl shrink-0 -mt-8 lg:-mt-12 outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]"></div>
    </>
  );

  const teamCards = (
    <>
      <div className="w-[160px] h-[180px] sm:w-[200px] sm:h-[230px] lg:w-[280px] lg:h-[320px] bg-[#111111] rounded-2xl lg:rounded-3xl shrink-0 p-4 lg:p-6 flex flex-col justify-between outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]">
        <div>
          <h3 className="text-white font-black text-base lg:text-xl tracking-tighter">Ruthvik Reddy</h3>
          <span className="text-white/70 font-bold text-xs lg:text-sm block mt-0.5 lg:mt-1">Founder Member</span>
        </div>
        <div className="w-full aspect-[4/3] bg-white/10 rounded-xl lg:rounded-2xl"></div>
      </div>
      <div className="w-[160px] h-[180px] sm:w-[200px] sm:h-[230px] lg:w-[280px] lg:h-[320px] bg-[#ff6b6b] rounded-2xl lg:rounded-3xl shrink-0 p-4 lg:p-6 flex flex-col justify-between outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]">
        <div>
          <h3 className="text-white font-black text-base lg:text-xl tracking-tighter">Jane Smith</h3>
          <span className="text-white/70 font-bold text-xs lg:text-sm block mt-0.5 lg:mt-1">Lead Designer</span>
        </div>
        <div className="w-full aspect-[4/3] bg-white/10 rounded-xl lg:rounded-2xl"></div>
      </div>
      <div className="w-[160px] h-[180px] sm:w-[200px] sm:h-[230px] lg:w-[280px] lg:h-[320px] bg-[#4ecdc4] rounded-2xl lg:rounded-3xl shrink-0 p-4 lg:p-6 flex flex-col justify-between outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]">
        <div>
          <h3 className="text-[#111111] font-black text-base lg:text-xl tracking-tighter">Mike Johnson</h3>
          <span className="text-[#111111]/70 font-bold text-xs lg:text-sm block mt-0.5 lg:mt-1">Technical Director</span>
        </div>
        <div className="w-full aspect-[4/3] bg-black/10 rounded-xl lg:rounded-2xl"></div>
      </div>
      <div className="w-[160px] h-[180px] sm:w-[200px] sm:h-[230px] lg:w-[280px] lg:h-[320px] bg-[#ffe66d] rounded-2xl lg:rounded-3xl shrink-0 p-4 lg:p-6 flex flex-col justify-between outline outline-1 outline-transparent backface-hidden cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]">
        <div>
          <h3 className="text-[#111111] font-black text-base lg:text-xl tracking-tighter">Sarah Wilson</h3>
          <span className="text-[#111111]/70 font-bold text-xs lg:text-sm block mt-0.5 lg:mt-1">Creative Lead</span>
        </div>
        <div className="w-full aspect-[4/3] bg-black/10 rounded-xl lg:rounded-2xl"></div>
      </div>
    </>
  );
  return (
    <div className="flex flex-col gap-8 lg:gap-12 pb-24 lg:pb-32 opacity-0 animate-smooth-fade">
      
      <section className="pt-4 lg:pt-8 flex flex-col justify-center px-4">
        <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter mb-4 sm:mb-6 leading-none max-w-5xl">
          Lorem ipsum dolor sit amet consectetur.
        </h1>
        <p className="text-xl sm:text-2xl lg:text-4xl font-bold tracking-tight mt-4 opacity-90 max-w-3xl">
          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </section>

      <section className="px-4 pt-8 lg:pt-20">
        <h2 className="text-6xl sm:text-[8rem] lg:text-[11rem] font-black tracking-tighter leading-none text-black/15">
          Lorem ipsum dolor sit amet.
        </h2>
      </section>

      <section
        onClick={() => navigate('/work')}
        className="relative flex flex-col gap-8 group cursor-pointer bg-black/10 hover:bg-black/20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.98] rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-10 overflow-hidden mx-4 lg:mx-0"
      >
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 md:gap-6 relative z-10">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black tracking-tighter">Our work</h2>
            <p className="text-base sm:text-lg font-bold opacity-80 mt-1 sm:mt-2">2014 to Present</p>
          </div>
          <div className="text-lg sm:text-xl lg:text-2xl font-black tracking-tighter flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-4">
            See all projects
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="mt-1 w-5 h-5 sm:w-6 sm:h-6">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>
        </div>

        <div className="relative w-[120%] -ml-[10%] md:w-[150%] md:-ml-[25%] h-[220px] sm:h-[260px] lg:h-[380px] -rotate-2 md:-rotate-3 transform-gpu pointer-events-none mt-4 flex items-center">
          <div className="flex w-max animate-marquee">
            <div className="flex gap-4 sm:gap-6 pr-4 sm:pr-6">
              {workCards}
            </div>
            <div className="flex gap-4 sm:gap-6 pr-4 sm:pr-6">
              {workCards}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pt-8 lg:pt-20">
        <h2 className="text-6xl sm:text-[8rem] lg:text-[11rem] font-black tracking-tighter leading-none text-black/15">
          Consectetur adipiscing elit.
        </h2>
      </section>

      <section
        onClick={() => navigate('/story')}
        className="relative flex flex-col gap-8 group cursor-pointer bg-black/10 hover:bg-black/20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.98] rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-10 overflow-hidden mx-4 lg:mx-0"
      >
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 md:gap-6 relative z-10">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black tracking-tighter">Our story</h2>
            <p className="text-base sm:text-lg font-bold opacity-80 mt-1 sm:mt-2">2008 to Present</p>
          </div>
          <div className="text-lg sm:text-xl lg:text-2xl font-black tracking-tighter flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-4">
            Read our story
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="mt-1 w-5 h-5 sm:w-6 sm:h-6">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>
        </div>

        <div className="relative w-[120%] -ml-[10%] md:w-[150%] md:-ml-[25%] h-[220px] sm:h-[260px] lg:h-[380px] rotate-2 transform-gpu pointer-events-none mt-4 flex items-center">
          <div className="flex w-max animate-marquee" style={{ animationDirection: 'reverse' }}>
            <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6">
              {storyCards}
            </div>
            <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6">
              {storyCards}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pt-8 lg:pt-20">
        <h2 className="text-6xl sm:text-[8rem] lg:text-[11rem] font-black tracking-tighter leading-none text-black/15">
          Meet the team.
        </h2>
      </section>

      <section
        onClick={() => navigate('/team')}
        className="relative flex flex-col gap-8 group cursor-pointer bg-black/10 hover:bg-black/20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.98] rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-10 overflow-hidden mx-4 lg:mx-0"
      >
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 md:gap-6 relative z-10">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black tracking-tighter">Our team</h2>
            <p className="text-base sm:text-lg font-bold opacity-80 mt-1 sm:mt-2">The people behind the work</p>
          </div>
          <div className="text-lg sm:text-xl lg:text-2xl font-black tracking-tighter flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-4">
            View team
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="mt-1 w-5 h-5 sm:w-6 sm:h-6">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>
        </div>

        <div className="relative w-[120%] -ml-[10%] md:w-[150%] md:-ml-[25%] h-[220px] sm:h-[260px] lg:h-[380px] -rotate-1 md:-rotate-2 transform-gpu pointer-events-none mt-4 flex items-center">
          <div className="flex w-max animate-marquee">
            <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6">
              {teamCards}
            </div>
            <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6">
              {teamCards}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}