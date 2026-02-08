import React from 'react';
import Link from 'next/link';

export default function LeadCaptureWhitePage() {
  return (
    <div className="bg-background-main font-display text-text-main antialiased min-h-screen flex flex-col overflow-x-hidden selection:bg-accent selection:text-white">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.4]" style={{backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)', backgroundSize: '24px 24px'}}></div>
      <header className="w-full bg-white border-b border-border-light sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-10 text-accent flex items-center justify-center bg-white border border-border-light rounded-lg shadow-sm">
              <span className="material-symbols-outlined text-navy-dark text-2xl">account_balance</span>
            </div>
            <div className="flex flex-col">
              <h2 className="text-navy-dark text-xl font-bold font-serif leading-none tracking-tight">Premier Mortgage</h2>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold mt-0.5">Private Client Group</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100"><span className="material-symbols-outlined text-accent text-lg">verified_user</span> NMLS #128490</span>
            <span className="h-4 w-px bg-slate-200"></span>
            <a className="hover:text-navy-dark transition-colors font-semibold" href="tel:5550123456"> (555) 012-3456</a>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16 relative flex flex-col lg:flex-row gap-12 lg:gap-16 items-start justify-center z-10">
        <div className="w-full lg:w-[58%] z-10 space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-navy-dark/5 text-navy-dark text-[11px] font-bold uppercase tracking-wider mb-2">
              <span className="size-2 bg-accent rounded-full"></span>
              Market Update
            </div>
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-navy-dark leading-[1.15]">
              Expert Insights on <br /> <span className="text-accent underline decoration-2 underline-offset-4 decoration-accent/30">Interest Rates</span>
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed max-w-2xl font-light">
              Watch this exclusive briefing to understand how the latest changes in interest rates affect your purchasing power and long-term financial strategy.
            </p>
          </div>
          <div className="relative group rounded-2xl p-1.5 bg-white border border-slate-100 shadow-card mt-6">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-100">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBCiAmWUIjyNLgaEmCfAdEt70kxaTXXInYxYyc5XLsJ6APTuasshztBB-oIWvxL0R767_PMqAqpbo8x4HnIZvenoYL5mpQHGuQq1ySF1bgSGz1k8o1x05S1h9pUW9rUDXeiHFjgpf8MEV_Jy_EbxQv7ABOKiI6DAhKQ_GvMvIEGrNlDLNQvkM7weiBECvmiFrXzFT6jVsXYIyC2cafmZl9bW0MKnZd8_cB9QiH8Vslt0zowYQxnC-AvQEjZ70tS4Kn01O9d1reJavc")'}}>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="size-20 lg:size-24 rounded-full bg-white/90 backdrop-blur-sm border border-white flex items-center justify-center group-hover:scale-110 group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all duration-300 shadow-lg cursor-pointer text-navy-dark">
                  <span className="material-symbols-outlined text-[40px] lg:text-[48px] ml-1">play_arrow</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 flex items-end justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/95 text-navy-dark text-[11px] font-bold uppercase tracking-wider mb-3 shadow-sm">
                    <span className="size-2 bg-red-500 rounded-full animate-pulse"></span>
                    Now Playing
                  </div>
                  <p className="text-white text-xl font-serif font-medium tracking-wide drop-shadow-md">Q4 Market Forecast</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100 mt-8">
            <div className="flex flex-col gap-3">
              <div className="size-10 rounded-full bg-slate-50 flex items-center justify-center text-navy-dark border border-slate-100">
                <span className="material-symbols-outlined text-2xl">analytics</span>
              </div>
              <div>
                <span className="font-bold text-navy-dark block text-sm">Data-Driven</span>
                <span className="text-xs text-slate-500 leading-relaxed mt-1 block">Real-time insights on interest rates.</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="size-10 rounded-full bg-slate-50 flex items-center justify-center text-navy-dark border border-slate-100">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <div>
                <span className="font-bold text-navy-dark block text-sm">Official Source</span>
                <span className="text-xs text-slate-500 leading-relaxed mt-1 block">Verified by Premier Mortgage.</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="size-10 rounded-full bg-slate-50 flex items-center justify-center text-navy-dark border border-slate-100">
                <span className="material-symbols-outlined text-2xl">schedule</span>
              </div>
              <div>
                <span className="font-bold text-navy-dark block text-sm">Actionable</span>
                <span className="text-xs text-slate-500 leading-relaxed mt-1 block">Clear next steps for your mortgage.</span>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-[42%] z-10 flex flex-col gap-6">
          <div className="bg-white rounded-xl shadow-xl ring-1 ring-slate-200/60 overflow-hidden">
            <div className="h-1.5 w-full bg-navy-dark"></div>
            <div className="p-6 lg:p-8">
              <div className="flex items-center gap-5 mb-8 pb-8 border-b border-slate-100">
                <div className="relative shrink-0">
                  <div className="size-16 rounded-full p-0.5 bg-slate-100 ring-1 ring-slate-200">
                    <div className="bg-center bg-no-repeat bg-cover rounded-full h-full w-full grayscale-[20%]" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCAnYkadOx8p-p1alkVZVXbdxzRlZP8LsyESi5eq3lr4aNMExXfd9NdThXQ8ExjmIxxKvfFNGk6LzC0CynPNUUeIzepS8vWIW9vjb_b8ac-9YzyoJcE-18whB9npZSzmhQkn1k9D-Bp8-S8TNBlCxXBD5GC2WJ0hDVgxZSkk7F9K1Xznv0CwhgVOX9V8V7Fm68UZtp30blWeXOffEs6Vmyn57R7o59szvJirTqRKnAiKmx_VXk6LxmwFmcdIS4mBFRFdIjF3AWn8ZE")'}}></div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 size-6 bg-white border border-slate-100 rounded-full flex items-center justify-center shadow-sm text-accent">
                    <span className="material-symbols-outlined text-[14px] font-bold">verified</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-1">Your Dedicated Advisor</p>
                  <h3 className="text-xl font-serif font-bold text-navy-dark leading-tight">Alex Morgan</h3>
                  <p className="text-sm text-slate-500 mt-1">Senior Mortgage Advisor</p>
                </div>
              </div>
              <form className="space-y-5">
                <div className="text-center mb-4">
                  <h4 className="text-lg font-bold text-navy-dark font-serif">Request Your Interest Rate Report</h4>
                  <p className="text-xs text-slate-500 mt-1.5">Complete the form below to unlock full details.</p>
                </div>
                <div className="space-y-4">
                  <div className="relative group">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1.5 ml-1">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <span className="material-symbols-outlined text-[18px]">person</span>
                      </div>
                      <input className="block w-full pl-10 rounded-md border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-300 focus:border-navy-dark focus:ring-1 focus:ring-navy-dark shadow-sm h-10 text-sm transition-all" id="name" placeholder="First Last" type="text" />
                    </div>
                  </div>
                  <div className="relative group">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1.5 ml-1">Mobile Phone</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <span className="material-symbols-outlined text-[18px]">smartphone</span>
                      </div>
                      <input className="block w-full pl-10 rounded-md border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-300 focus:border-navy-dark focus:ring-1 focus:ring-navy-dark shadow-sm h-10 text-sm transition-all" id="phone" placeholder="(555) 000-0000" type="tel" />
                    </div>
                  </div>
                  <div className="relative group">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1.5 ml-1">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <span className="material-symbols-outlined text-[18px]">mail</span>
                      </div>
                      <input className="block w-full pl-10 rounded-md border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-300 focus:border-navy-dark focus:ring-1 focus:ring-navy-dark shadow-sm h-10 text-sm transition-all" id="email" placeholder="name@company.com" type="email" />
                    </div>
                  </div>
                </div>
                <button className="group relative w-full flex items-center justify-center gap-2 bg-navy-dark hover:bg-slate-800 text-white h-12 rounded-md shadow-md hover:shadow-xl transition-all duration-300 mt-2 overflow-hidden" type="button">
                  <span className="text-xs font-bold tracking-wide uppercase z-10">Get Expert Insights</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform z-10 text-accent text-base">arrow_forward</span>
                </button>
              </form>
            </div>
          </div>
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Official Disclosure</span>
              <span className="material-symbols-outlined text-slate-300 text-lg">gavel</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="size-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-navy-dark text-sm">business</span>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-navy-dark uppercase tracking-wide">Company</p>
                  <p className="text-xs text-slate-600 font-medium">Premier Mortgage</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="size-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-navy-dark text-sm">badge</span>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-navy-dark uppercase tracking-wide">NMLS ID</p>
                  <p className="text-xs text-slate-600 font-medium">#128490</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="size-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-navy-dark text-sm">map</span>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-navy-dark uppercase tracking-wide">Licensing</p>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">Licensed in TX, FL, CA, NY.</p>
                </div>
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-center">
              <div className="flex items-center gap-2 opacity-70 grayscale hover:grayscale-0 transition-all">
                <span className="material-symbols-outlined text-2xl text-navy-dark">other_houses</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Equal Housing Opportunity</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-white border-t border-slate-200 py-12 mt-auto relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-3 mb-8 opacity-80">
            <div className="bg-slate-100 p-1.5 rounded-md border border-slate-200">
              <span className="material-symbols-outlined text-2xl text-navy-dark">real_estate_agent</span>
            </div>
            <span className="font-serif text-lg text-navy-dark font-bold tracking-tight">Premier Mortgage</span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs font-medium tracking-wide text-slate-500 mb-8">
            <a className="hover:text-navy-dark transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-navy-dark transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-navy-dark transition-colors" href="#">Licensing Information</a>
          </div>
          <p className="text-[10px] leading-relaxed max-w-3xl mx-auto text-slate-400">
            © 2024 Premier Mortgage. All rights reserved. Equal Housing Lender. NMLS #128490.
            This is not a commitment to lend. All loans are subject to credit approval and property appraisal.
            Rates and fees subject to change without notice. Licensed in TX, FL, CA, NY.
          </p>
        </div>
      </footer>
    </div>
  );
}
