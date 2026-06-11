import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";

const team = [
  { id: 'Ruthvik Reddy Gade', role: 'Founder Member', bg: 'bg-[#111111]', text: 'text-white', slug: 'ruthvik-reddy-gade' },
  { id: 'Jane Smith', role: 'Lead Designer', bg: 'bg-[#ff6b6b]', text: 'text-white', slug: 'jane-smith' },
  { id: 'Mike Johnson', role: 'Technical Director', bg: 'bg-[#4ecdc4]', text: 'text-[#111111]', slug: 'mike-johnson' },
  { id: 'Sarah Wilson', role: 'Creative Lead', bg: 'bg-[#ffe66d]', text: 'text-[#111111]', slug: 'sarah-wilson' },
];

export default function Team() {
  const navigate = useNavigate();
  const [transitionData, setTransitionData] = useState(null);

  const handleCardClick = (e, member) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTransitionData({ member, rect, isExpanding: false });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTransitionData(prev => ({ ...prev, isExpanding: true }));
      });
    });

    setTimeout(() => {
      navigate(`/team/${member.slug}`, { state: member });
    }, 700);
  };

  return (
    <div className="flex flex-col gap-16 lg:gap-24 pb-24 lg:pb-32 opacity-0 animate-smooth-fade pt-4 lg:pt-8">
      <section className="flex flex-col gap-6 lg:gap-12">
        <div>
          <h2 className="text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter">Our Team</h2>
          <p className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight mt-2 lg:mt-4 max-w-2xl opacity-90">
            The people behind the work. Meet the minds shaping every project.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 max-w-4xl mx-auto w-full">
          {team.map((member) => (
            <div
              key={member.id}
              onClick={(e) => handleCardClick(e, member)}
              className={`relative rounded-[2rem] lg:rounded-3xl overflow-hidden group cursor-pointer ${transitionData?.member.id === member.id ? 'opacity-0' : 'opacity-100'} ${member.bg} ${member.text} aspect-[11/12] w-full flex flex-col justify-between p-6 lg:p-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[0.96]`}
            >
              <div className="relative z-10 h-10 w-full shrink-0 flex items-start justify-between">
                <div className="flex flex-col transition-all duration-300 ease-out transform translate-x-0 opacity-100 lg:group-hover:translate-x-4 lg:group-hover:opacity-0 lg:delay-300 lg:group-hover:delay-0">
                  <h2 className="text-2xl lg:text-3xl font-black tracking-tighter">
                    {member.id}
                  </h2>
                  <span className="font-bold text-sm lg:text-base mt-0.5 block opacity-70">{member.role}</span>
                </div>
                
                <div className="absolute inset-0 hidden lg:flex items-center gap-2 transition-all duration-300 ease-out transform -translate-x-4 opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:delay-0 lg:group-hover:delay-[500ms]">
                  <span className="text-xl lg:text-2xl font-black tracking-tighter mt-0.5">View profile</span>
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
                <div className="w-full h-full bg-black/10 rounded-3xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[0.92]"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {transitionData && createPortal(
        <div
          className={`fixed z-[100] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${transitionData.member.bg}`}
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
