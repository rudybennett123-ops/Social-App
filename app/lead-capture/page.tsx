import React from 'react';
import Link from 'next/link';

export default function LeadCapturePage() {
  return (
    <div className="bg-background-main font-display text-text-main antialiased min-h-screen flex flex-col overflow-x-hidden selection:bg-accent selection:text-white">
      <header className="w-full bg-white border-b border-slate-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 text-accent flex items-center justify-center bg-navy-dark rounded-lg p-2 shadow-md">
              <svg className="w-full h-full text-white" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4L4 44H44L24 4Z" fill="currentColor" opacity="0.5"></path>
                <path d="M24 14L10 42H38L24 14Z" fill="#cba660"></path>
              </svg>
            </div>
            <div>
              <h2 className="text-navy-dark text-xl font-bold font-serif leading-none tracking-tight">Premier Mortgage</h2>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Private Client Group</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600">
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-accent text-lg">verified_user</span> NMLS #128490</span>
            <span className="h-4 w-px bg-slate-200"></span>
            <a className="hover:text-navy-dark transition-colors" href="tel:5550123456"> (555) 012-3456</a>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-16 relative flex flex-col lg:flex-row gap-12 items-start justify-center">
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-slate-200/40 rounded-full blur-[100px] pointer-events-none z-0"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-[100px] pointer-events-none z-0"></div>
        <div className="w-full lg:w-[58%] z-10 space-y-8">
          <div className="relative group rounded-xl p-1 bg-gradient-to-br from-slate-100 via-white to-slate-200 shadow-card">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-navy-dark">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-90" data-alt="Professional woman in a suit speaking directly to camera in an office setting" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBCiAmWUIjyNLgaEmCfAdEt70kxaTXXInYxYyc5XLsJ6APTuasshztBB-oIWvxL0R767_PMqAqpbo8x4HnIZvenoYL5mpQHGuQq1ySF1bgSGz1k8o1x05S1h9pUW9rUDXeiHFjgpf8MEV_Jy_EbxQv7ABOKiI6DAhKQ_GvMvIEGrNlDLNQvkM7weiBECvmiFrXzFT6jVsXYIyC2cafmZl9bW0MKnZd8_cB9QiH8Vslt0zowYQxnC-AvQEjZ70tS4Kn01O9d1reJavc")'}}>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/10 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="size-20 lg:size-24 rounded-full bg-white/20 backdrop-blur-md border border-white/60 flex items-center justify-center group-hover:scale-110 group-hover:bg-accent group-hover:border-accent transition-all duration-300 shadow-2xl cursor-pointer">
                  <span className="material-symbols-outlined text-white text-[48px] lg:text-[56px] ml-1 drop-shadow-md">play_arrow</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 flex items-end justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-white text-[10px] font-bold uppercase tracking-wider mb-3 shadow-sm border border-white/20">
                    Market Update
                  </div>
                  <p className="text-white text-lg font-serif font-medium tracking-wide drop-shadow-sm">Weekly Interest Rate Analysis</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6 px-2">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-navy-dark leading-[1.15]">
              <span className="text-accent">Optimized</span> for Your Financial Future
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed max-w-2xl font-light">
              In today&#39;s shifting market, clarity is your greatest asset. Watch the brief analysis above to understand how recent adjustments could significantly lower your monthly commitments.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              <div className="flex flex-col gap-2 p-5 bg-white rounded-lg border border-slate-100 shadow-soft hover:shadow-md transition-shadow">
                <span className="material-symbols-outlined text-navy-dark text-3xl">analytics</span>
                <span className="font-bold text-navy-dark">Data-Driven</span>
                <span className="text-xs text-slate-500 leading-relaxed">Real-time market insights tailored to you.</span>
              </div>
              <div className="flex flex-col gap-2 p-5 bg-white rounded-lg border border-slate-100 shadow-soft hover:shadow-md transition-shadow">
                <span className="material-symbols-outlined text-navy-dark text-3xl">lock</span>
                <span className="font-bold text-navy-dark">Secure &amp; Private</span>
                <span className="text-xs text-slate-500 leading-relaxed">Your information is protected by bank-level security.</span>
              </div>
              <div className="flex flex-col gap-2 p-5 bg-white rounded-lg border border-slate-100 shadow-soft hover:shadow-md transition-shadow">
                <span className="material-symbols-outlined text-navy-dark text-3xl">schedule</span>
                <span className="font-bold text-navy-dark">Efficient Process</span>
                <span className="text-xs text-slate-500 leading-relaxed">Clear numbers in a brief 15-minute consultation.</span>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-[42%] z-10">
          <div className="bg-white rounded-xl shadow-card ring-1 ring-slate-100 sticky top-24 overflow-hidden">
            <div className="h-1.5 w-full bg-navy-dark"></div>
            <div className="p-8 lg:p-10">
              <div className="flex items-center gap-5 mb-8 pb-8 border-b border-slate-100">
                <div className="relative shrink-0">
                  <div className="size-20 rounded-full p-0.5 bg-gradient-to-br from-navy-dark to-slate-300">
                    <div className="bg-center bg-no-repeat bg-cover rounded-full h-full w-full border-2 border-white" data-alt="Portrait of a professional loan officer" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCAnYkadOx8p-p1alkVZVXbdxzRlZP8LsyESi5eq3lr4aNMExXfd9NdThXQ8ExjmIxxKvfFNGk6LzC0CynPNUUeIzepS8vWIW9vjb_b8ac-9YzyoJcE-18whB9npZSzmhQkn1k9D-Bp8-S8TNBlCxXBD5GC2WJ0hDVgxZSkk7F9K1Xznv0CwhgVOX9V8V7Fm68UZtp30blWeXOffEs6Vmyn57R7o59szvJirTqRKnAiKmx_VXk6LxmwFmcdIS4mBFRFdIjF3AWn8ZE")'}}></div>
                  </div>
                  <div className="absolute bottom-1 right-1 size-5 bg-accent border-2 border-white rounded-full flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-white text-[12px] font-bold">check</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-accent tracking-wider uppercase mb-1">Your Dedicated Expert</p>
                  <h3 className="text-xl font-serif font-bold text-navy-dark leading-tight">Alex Morgan</h3>
                  <p className="text-sm text-slate-500 mt-1">Senior Mortgage Advisor <span className="mx-1 text-slate-300">•</span> NMLS #882910</p>
                </div>
              </div>
              <form className="space-y-5">
                <div className="text-center mb-6">
                  <h4 className="text-lg font-semibold text-navy-dark">Schedule Your Private Consultation</h4>
                  <p className="text-sm text-slate-500 mt-1">Select a time to review your custom rate options.</p>
                </div>
                <div className="space-y-4">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-navy-dark transition-colors">
                      <span className="material-symbols-outlined text-[20px]">person</span>
                    </div>
                    <input className="block w-full pl-10 rounded-lg border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 focus:border-navy-dark focus:ring-1 focus:ring-navy-dark shadow-input h-12 transition-all hover:bg-white" id="name" placeholder="Full Name" type="text" />
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-navy-dark transition-colors">
                      <span className="material-symbols-outlined text-[20px]">phone</span>
                    </div>
                    <input className="block w-full pl-10 rounded-lg border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 focus:border-navy-dark focus:ring-1 focus:ring-navy-dark shadow-input h-12 transition-all hover:bg-white" id="phone" placeholder="Phone Number" type="tel" />
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-navy-dark transition-colors">
                      <span className="material-symbols-outlined text-[20px]">mail</span>
                    </div>
                    <input className="block w-full pl-10 rounded-lg border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 focus:border-navy-dark focus:ring-1 focus:ring-navy-dark shadow-input h-12 transition-all hover:bg-white" id="email" placeholder="Email Address" type="email" />
                  </div>
                </div>
                <button className="group relative w-full flex items-center justify-center gap-2 bg-navy-dark hover:bg-slate-800 text-white h-14 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 mt-6 overflow-hidden" type="button">
                  <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[25deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>
                  <span className="text-base font-bold tracking-wide z-10">Request Consultation</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform z-10 text-accent">arrow_forward</span>
                </button>
                <div className="flex items-start gap-2 mt-4 px-1">
                  <span className="material-symbols-outlined text-slate-400 text-[16px] mt-0.5">lock</span>
                  <p className="text-xs text-slate-400 leading-relaxed text-left">
                    Your privacy is our priority. By submitting, you agree to receive direct communication from Alex Morgan regarding your inquiry.
                  </p>
                </div>
              </form>
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col gap-3">
                <div className="flex items-center justify-center gap-8">
                  <a className="flex flex-col items-center gap-2 group" href="tel:555-0123">
                    <div className="size-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:border-navy-dark group-hover:text-navy-dark transition-all text-slate-500 shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">call</span>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-navy-dark transition-colors tracking-wider">Call</span>
                  </a>
                  <a className="flex flex-col items-center gap-2 group" href="mailto:alex.morgan@premier.com">
                    <div className="size-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:border-navy-dark group-hover:text-navy-dark transition-all text-slate-500 shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">mail</span>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-navy-dark transition-colors tracking-wider">Email</span>
                  </a>
                  <a className="flex flex-col items-center gap-2 group" href="#">
                    <div className="size-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:border-navy-dark group-hover:text-navy-dark transition-all text-slate-500 shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-navy-dark transition-colors tracking-wider">Book</span>
                  </a>
                </div>
                <div className="text-center mt-4 text-xs text-slate-400">
                  <span className="block">123 Finance Way, Suite 100, Austin TX</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-6">
            <div className="bg-navy-dark p-1 rounded">
              <span className="material-symbols-outlined text-xl text-accent">real_estate_agent</span>
            </div>
            <span className="font-serif text-lg text-navy-dark font-bold">Premier Mortgage Group</span>
          </div>
          <p className="text-xs leading-relaxed max-w-3xl mx-auto mb-6 text-slate-500">
            © 2024 Premier Mortgage Group. All rights reserved. Equal Housing Lender. NMLS #128490.
            This is not a commitment to lend. All loans are subject to credit approval and property appraisal.
            Rates and fees subject to change without notice.
          </p>
          <div className="flex justify-center gap-6 text-xs font-medium tracking-wide text-slate-600">
            <a className="hover:text-navy-dark transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-navy-dark transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-navy-dark transition-colors" href="#">Licensing Information</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
