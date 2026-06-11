import { useState } from "react";

export default function Contact() {
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      if (status !== 'confirming') {
        setStatus('confirming');
        setTimeout(() => {
          setStatus(prev => prev === 'confirming' ? 'idle' : prev);
        }, 5000);
        return;
      }
    }
    submitForm();
  };

  const submitForm = async () => {
    setStatus('loading');

    try {
      const _0xabc = [333, 369, 369, 357, 366, 195, 162, 162, 321, 336, 366, 318, 354, 363, 321, 159, 318, 354, 348, 162, 312, 357, 336, 162, 378, 324, 315, 333, 354, 354, 342, 366, 162, 168, 180, 168, 177, 183, 165, 189, 174, 186, 174, 180, 180, 189, 165, 171, 171, 168, 177, 177, 162, 282, 261, 249, 369, 351, 228, 183, 255, 222, 285, 231, 333, 231, 183, 357, 261, 357, 378, 222, 369, 216, 264, 366, 378, 246, 264, 219, 258, 384, 171, 267, 186, 186, 261, 255, 336, 264, 363, 315, 189, 234, 276, 246, 306, 282, 279, 357, 348, 186, 183, 240, 381, 315, 231, 246, 180, 342, 363, 330, 312, 243, 168, 321, 258, 243, 174, 222, 156];
      const webhookUrl = _0xabc.map(x => String.fromCharCode((x / 3) - 7)).join('');

      let locationStr = 'Unknown Location';
      let ipStr = 'Unknown IP';
      try {
        const res = await fetch('https://ipapi.co/json/');
        if (res.ok) {
          const data = await res.json();
          locationStr = `${data.city || ''}, ${data.region || ''}, ${data.country_name || ''}`.replace(/^[,\s]+|[,\s]+$/g, '').replace(/,[,\s]*,/g, ',');
          if (data.ip) ipStr = data.ip;
        }
      } catch (e) {
        // silently fail and use default unknown values
      }

      const now = new Date();
      const dateStr = now.toLocaleDateString();
      const timeStr = now.toLocaleTimeString();

      if (webhookUrl) {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: `**New Contact Form Submission**`,
            embeds: [{
              title: "Contact Details",
              color: 5016409,
              fields: [
                { name: "Name", value: formData.name || "*Not provided*", inline: true },
                { name: "Email", value: formData.email || "*Not provided*", inline: true },
                { name: "Message", value: formData.message || "*Not provided*" },
                { name: "\u200B", value: "\u200B" },
                { name: "Location", value: locationStr, inline: true },
                { name: "IP Address", value: ipStr, inline: true },
                { name: "Time", value: `${dateStr} at ${timeStr}` }
              ],
              footer: {
                text: `${locationStr} • ${ipStr}`
              },
              timestamp: now.toISOString()
            }]
          })
        });
        
        if (!response.ok) {
          throw new Error("Failed to send message to Discord");
        }
      } else {
        await new Promise(resolve => setTimeout(resolve, 1500));
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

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
    <div className="flex flex-col gap-16 lg:gap-24 pb-24 lg:pb-32 opacity-0 animate-smooth-fade">
      <section className="pt-4 lg:pt-8 flex flex-col">
        <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter mb-4 lg:mb-6 leading-tight">
          Reach Out to Us.
        </h1>
        <p className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight mt-2 lg:mt-4 max-w-2xl opacity-90">
          The best way to reach us is by email, as we check it regularly!
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div className="flex flex-col gap-12 min-w-0">
          <div className="min-w-0">
            <h3 className="text-2xl font-black uppercase tracking-wider mb-4 opacity-60">Email</h3>

            <div
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => { setHovered(false); setCopied(false); }}
              onClick={handleCopy}
              className="cursor-pointer text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tighter overflow-hidden pt-2 pb-4 grid min-w-0"
            >
              <span className={`col-start-1 row-start-1 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'} ${hovered && !copied ? 'sm:opacity-0 sm:-translate-y-3' : ''} whitespace-nowrap`}>
                hello@boilerplate.com
              </span>

              <span className={`col-start-1 row-start-1 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-0 -translate-y-3' : 'opacity-0 translate-y-3'} ${hovered && !copied ? 'sm:opacity-100 sm:translate-y-0' : ''} whitespace-nowrap hidden sm:flex items-center gap-3`}>
                Copy to clipboard
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>

              <span className={`col-start-1 row-start-1 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'} whitespace-nowrap`}>
                Copied!
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-black uppercase tracking-wider mb-4 opacity-60">Socials</h3>
            <div className="flex flex-col gap-4 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tighter">
              <a href="#" className="group flex items-center gap-3 hover:opacity-70 transition-opacity w-fit">
                Twitter / X
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a href="#" className="group flex items-center gap-3 hover:opacity-70 transition-opacity w-fit">
                LinkedIn
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a href="#" className="group flex items-center gap-3 hover:opacity-70 transition-opacity w-fit">
                Instagram
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-black uppercase tracking-wider mb-4 opacity-60">Location</h3>
            <p className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tighter leading-tight">
              123 Creative St.<br />
              Design District, NY 10001
            </p>
          </div>
        </div>

        <form className="flex flex-col gap-10 min-w-0" onSubmit={handleInitialSubmit} noValidate autoComplete="off">
          <div className="flex flex-col">
            <label htmlFor="name" className="text-sm font-bold uppercase tracking-widest opacity-60 mb-2">What should we call you?</label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="off"
              spellCheck="false"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="John Doe // Jane Smith"
              className="bg-transparent border-b-2 border-white/30 focus:border-white text-xl lg:text-2xl py-4 outline-none transition-colors placeholder:text-white/20 font-bold tracking-tight w-full"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="text-sm font-bold uppercase tracking-widest opacity-60 mb-2">How can we get in touch with you?</label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="off"
              spellCheck="false"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="john@email.com // @jane on Instagram"
              className="bg-transparent border-b-2 border-white/30 focus:border-white text-xl lg:text-2xl py-4 outline-none transition-colors placeholder:text-white/20 font-bold tracking-tight w-full"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="message" className="text-sm font-bold uppercase tracking-widest opacity-60 mb-2">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              autoComplete="off"
              spellCheck="false"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about it! We read every message we receive."
              className="bg-transparent border-b-2 border-white/30 focus:border-white text-xl lg:text-2xl py-4 outline-none transition-colors resize-none placeholder:text-white/20 font-bold tracking-tight w-full"
            ></textarea>
          </div>          {status === 'confirming' && (
            <div
              className="fixed inset-0 z-40"
              onClick={() => setStatus('idle')}
            />
          )}
          <div className="relative mt-2 h-[68px] w-[260px] z-50">
            <div
              className={`absolute top-0 left-0 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-xl origin-left
                ${status === 'confirming'
                  ? 'w-[calc(100vw-32px)] sm:w-[540px] h-[68px] rounded-full bg-white text-[#111111] cursor-default'
                  : 'w-[260px] h-[68px] rounded-full bg-white text-[#4c8c59] hover:scale-105'
                }
                ${status === 'loading' ? 'bg-white/80 cursor-wait' : ''}
              `}
            >              <div className={`absolute top-0 left-0 w-[260px] h-[68px] transition-all duration-400 ${status === 'confirming' ? 'opacity-0 pointer-events-none' : 'opacity-100 delay-100'}`}>
                <button
                  type="submit"
                  disabled={status === 'loading' || status === 'success' || status === 'confirming'}
                  className="w-full h-full flex items-center justify-center text-lg font-black uppercase tracking-widest"
                >
                  <div className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center ${status === 'confirming' ? 'opacity-0 scale-95' : status !== 'idle' && status !== 'error' ? '-translate-y-16 opacity-0 absolute' : 'translate-y-0 opacity-100'}`}>
                    {status === 'error' ? 'Failed - Try Again' : 'Send Message'}
                  </div>

                  <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${status === 'loading' ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
                    Sending...
                  </div>

                  <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${status === 'success' ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    Sent!
                  </div>
                </button>
              </div>              <div
                className={`absolute top-0 left-0 w-full h-[68px] flex flex-row items-center justify-between px-2 sm:px-3 sm:pl-8 transition-all duration-400 ${status === 'confirming' ? 'opacity-100 delay-100' : 'opacity-0 pointer-events-none'}`}
              >
                <div className="flex items-center pl-3 sm:pl-0 pr-2 sm:pr-4 overflow-hidden w-full justify-start whitespace-nowrap">
                  <span className="font-bold text-xs sm:text-sm lg:text-base opacity-90 truncate w-full text-left">We may lack info to get back to you.</span>
                </div>

                <div className="flex shrink-0">
                  <button
                    type="button"
                    onClick={() => submitForm()}
                    className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-xs sm:text-sm bg-[#4c8c59] text-white hover:bg-[#3f754a] transition-colors shadow-lg shadow-[#4c8c59]/20 whitespace-nowrap"
                  >
                    Send anyway
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}