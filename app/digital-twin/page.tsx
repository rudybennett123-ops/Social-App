import React from 'react';
import Link from 'next/link';

export default function DigitalTwinPage() {
  return (
    <div className="bg-background-light font-sans text-text-primary antialiased min-h-screen flex flex-col overflow-x-hidden selection:bg-executive-navy selection:text-white">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-gray-100 px-6 lg:px-12 py-5 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="size-8 text-executive-navy">
            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z" fill="currentColor"></path>
            </svg>
          </Link>
          <h2 className="text-executive-navy text-xl font-serif font-semibold tracking-wide">BrokerAI <span className="text-executive-gold">/ Executive</span></h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-4 pl-6 border-l border-gray-100">
            <div className="text-right hidden md:block">
              <p className="text-sm font-semibold text-executive-navy leading-none">Alex Morgan</p>
              <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Loan Officer</p>
            </div>
            <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 border border-gray-200 ring-2 ring-gray-50" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCAnYkadOx8p-p1alkVZVXbdxzRlZP8LsyESi5eq3lr4aNMExXfd9NdThXQ8ExjmIxxKvfFNGk6LzC0CynPNUUeIzepS8vWIW9vjb_b8ac-9YzyoJcE-18whB9npZSzmhQkn1k9D-Bp8-S8TNBlCxXBD5GC2WJ0hDVgxZSkk7F9K1Xznv0CwhgVOX9V8V7Fm68UZtp30blWeXOffEs6Vmyn57R7o59szvJirTqRKnAiKmx_VXk6LxmwFmcdIS4mBFRFdIjF3AWn8ZE")'}}></div>
          </div>
        </div>
      </header>
      <main className="flex-1 flex flex-col p-6 lg:p-12 max-w-7xl mx-auto w-full gap-10">
        <div className="w-full">
          <div className="flex items-center justify-between relative mb-8 max-w-4xl mx-auto px-4">
            <div className="absolute left-0 top-[15px] w-full h-[1px] bg-gray-200 -z-10"></div>
            <div className="absolute left-0 top-[15px] w-[38%] h-[1px] bg-executive-navy -z-10 transition-all duration-500"></div>
            <div className="flex flex-col items-center gap-3">
              <div className="size-8 rounded-full bg-executive-navy text-white flex items-center justify-center font-bold text-xs ring-4 ring-white shadow-sm">
                <span className="material-symbols-outlined text-sm">check</span>
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-executive-navy">Profile</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="size-8 rounded-full bg-executive-navy text-white flex items-center justify-center font-serif text-sm ring-4 ring-white shadow-lg shadow-executive-navy/10">2</div>
              <span className="text-xs font-bold uppercase tracking-widest text-executive-navy">Assets</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="size-8 rounded-full bg-white border border-gray-300 text-gray-400 flex items-center justify-center font-serif text-sm ring-4 ring-white">3</div>
              <span className="text-xs font-medium uppercase tracking-widest text-gray-400">Compliance</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="size-8 rounded-full bg-white border border-gray-300 text-gray-400 flex items-center justify-center font-serif text-sm ring-4 ring-white">4</div>
              <span className="text-xs font-medium uppercase tracking-widest text-gray-400">Complete</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <div className="flex-1 space-y-8 w-full">
            <div className="mb-6 border-b border-gray-100 pb-6">
              <h1 className="text-4xl font-serif text-executive-navy mb-3">Create Your Digital Twin</h1>
              <p className="text-text-secondary font-light text-lg">Upload professional assets to generate your AI avatar. This ensures consistent, high-quality video content for your brokerage.</p>
            </div>
            <div className="bg-white rounded-none border border-gray-200 p-8 shadow-soft relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-executive-navy"></div>
              <div className="flex items-start justify-between mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-executive-navy text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">Step 01</span>
                    <h3 className="text-xl font-serif text-executive-navy">Professional Headshot</h3>
                  </div>
                  <p className="text-sm text-gray-500 font-light pl-1">Front-facing, neutral expression, executive lighting.</p>
                </div>
                <span className="material-symbols-outlined text-executive-gold text-3xl opacity-80">portrait</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="col-span-1 md:col-span-1 aspect-[3/4] bg-accent-gray border border-dashed border-gray-300 flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:border-executive-navy hover:bg-gray-50 transition-all duration-300 group relative">
                  <div className="absolute inset-0 opacity-5 bg-cover bg-center transition-all group-hover:opacity-10" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAsazJmGvro7bg9bWao3wt-qBsFECGo9zZlT5xRsy-rWIEXNJ81b_ypXABcTZZqvKbcgnPGR1ffyobum0zB03H8YdazIRl12lm_JQeBWRhb0zpq2w6nUijFZ92rDKvefAu4HB7DJvwfQbxLKgtajwrAI1_QcIfOQKamKlCM0SgniapWHWtDtU3fDoPdvzY75xamlida48JYv6zF4D-_bjG756OZ1A9AboZsHaCOLozUI0izIKl5g3kLHgvswy-Ae65-E7JdkNNGGnQ')"}}></div>
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="size-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-2xl text-executive-navy">add_a_photo</span>
                    </div>
                    <span className="text-sm font-semibold text-executive-navy mb-1">Upload Portrait</span>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide">JPG/PNG, Max 10MB</span>
                  </div>
                </div>
                <div className="col-span-1 md:col-span-2 flex flex-col justify-center space-y-5">
                  <div className="flex items-start gap-4 p-4 bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <span className="material-symbols-outlined text-executive-gold text-xl mt-0.5">check_circle</span>
                    <div>
                      <span className="block text-sm font-semibold text-executive-navy mb-1">Face Clearly Visible</span>
                      <span className="text-xs text-gray-500">Ensure good lighting without shadows on the face.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <span className="material-symbols-outlined text-executive-gold text-xl mt-0.5">check_circle</span>
                    <div>
                      <span className="block text-sm font-semibold text-executive-navy mb-1">Professional Attire</span>
                      <span className="text-xs text-gray-500">Suit, blazer, or business formal wear recommended.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <span className="material-symbols-outlined text-executive-gold text-xl mt-0.5">check_circle</span>
                    <div>
                      <span className="block text-sm font-semibold text-executive-navy mb-1">Office Environment</span>
                      <span className="text-xs text-gray-500">Neutral background or blurred executive office setting.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-none border border-gray-200 p-8 shadow-soft relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-executive-navy"></div>
              <div className="flex items-start justify-between mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-executive-navy text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">Step 02</span>
                    <h3 className="text-xl font-serif text-executive-navy">Voice Calibration</h3>
                  </div>
                  <p className="text-sm text-gray-500 font-light pl-1">Record a 30-second sample to clone your professional tone and cadence.</p>
                </div>
                <span className="material-symbols-outlined text-executive-gold text-3xl opacity-80">graphic_eq</span>
              </div>
              <div className="bg-accent-gray border border-gray-200 p-8 mb-8 relative">
                <span className="absolute top-4 left-4 font-serif text-6xl text-gray-200 leading-none">“</span>
                <div className="relative z-10 px-4">
                  <p className="font-serif italic text-executive-navy leading-relaxed text-xl text-center">
                    &quot;Hi, this is Alex from BrokerAI Mortgage. I&#39;m reaching out because I want to ensure you have the best possible financing options for your new home. Market rates fluctuate daily, and my goal is to help you navigate these changes with confidence and clarity.&quot;
                  </p>
                </div>
                <span className="absolute bottom-4 right-4 font-serif text-6xl text-gray-200 leading-none rotate-180">“</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                <button className="flex items-center justify-center gap-3 px-8 py-3.5 bg-executive-navy hover:bg-opacity-90 text-white font-medium shadow-lg shadow-executive-navy/20 transition-all active:scale-95 min-w-[200px]">
                  <span className="size-2 rounded-full bg-red-500 animate-pulse"></span>
                  Record Now
                </button>
                <span className="text-gray-400 text-sm font-serif italic px-2">or</span>
                <button className="flex items-center justify-center gap-3 px-8 py-3.5 bg-white border border-gray-300 hover:border-executive-navy hover:bg-gray-50 text-executive-navy font-medium transition-all min-w-[200px]">
                  <span className="material-symbols-outlined text-gray-400">upload_file</span>
                  Upload Audio
                </button>
              </div>
            </div>
            <div className="flex justify-end pt-6">
              <Link href="/compliance-queue" className="flex items-center gap-3 bg-executive-gold hover:bg-executive-gold-dark text-white px-10 py-4 font-bold shadow-gold transition-all text-sm uppercase tracking-wider group">
                Next: Compliance Review
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="lg:w-80 xl:w-96 shrink-0 space-y-6">
            <div className="bg-executive-navy text-white p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-executive-gold via-transparent to-transparent"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-executive-gold mb-8">
                  <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                  Executive Insight
                </div>
                <h3 className="text-2xl font-serif text-white mb-6 leading-tight">Why Quality Is Non-Negotiable</h3>
                <div className="space-y-8 relative">
                  <div className="absolute left-[15px] top-4 bottom-4 w-px bg-white/10 -z-10"></div>
                  <div className="flex gap-5 items-start group">
                    <div className="relative z-10 bg-executive-navy pt-1">
                      <div className="size-8 rounded-full border border-executive-gold/30 flex items-center justify-center text-executive-gold group-hover:bg-executive-gold group-hover:text-executive-navy transition-colors">
                        <span className="material-symbols-outlined text-sm">diamond</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1 font-serif text-lg">Premium Assets</h4>
                      <p className="text-sm text-gray-400 leading-relaxed font-light">High-fidelity inputs create a flawless digital representation.</p>
                    </div>
                  </div>
                  <div className="flex gap-5 items-start group">
                    <div className="relative z-10 bg-executive-navy pt-1">
                      <div className="size-8 rounded-full border border-executive-gold/30 flex items-center justify-center text-executive-gold group-hover:bg-executive-gold group-hover:text-executive-navy transition-colors">
                        <span className="material-symbols-outlined text-sm">person_check</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1 font-serif text-lg">Authentic AI</h4>
                      <p className="text-sm text-gray-400 leading-relaxed font-light">Your twin will capture the nuances of your professional delivery.</p>
                    </div>
                  </div>
                  <div className="flex gap-5 items-start group">
                    <div className="relative z-10 bg-executive-navy pt-1">
                      <div className="size-8 rounded-full border border-executive-gold/30 flex items-center justify-center text-executive-gold group-hover:bg-executive-gold group-hover:text-executive-navy transition-colors">
                        <span className="material-symbols-outlined text-sm">trending_up</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1 font-serif text-lg">Lead Conversion</h4>
                      <p className="text-sm text-gray-400 leading-relaxed font-light">Trust is currency. A realistic presence closes more mortgage deals.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-10 pt-6 border-t border-white/10">
                  <p className="text-xs text-gray-400 italic font-serif">&quot;Loan Officers with HD twins see a 40% higher open rate on video emails.&quot;</p>
                </div>
              </div>
            </div>
            <div className="bg-white border border-gray-200 p-6 shadow-soft group hover:border-executive-gold/50 transition-colors">
              <h4 className="font-serif font-bold text-executive-navy mb-2 text-lg">Concierge Support</h4>
              <p className="text-sm text-gray-500 font-light mb-4">Our team can assist with studio setup and capture guidelines.</p>
              <a href="#" className="text-executive-navy text-sm font-bold uppercase tracking-wide border-b border-executive-gold pb-0.5 hover:text-executive-gold transition-colors flex items-center gap-2 w-max">
                Access Guide
                <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
