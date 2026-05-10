import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ScriptLabPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-50 min-h-screen flex flex-col font-display">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="size-8 text-primary flex items-center justify-center bg-primary/10 rounded-lg">
            <span className="material-symbols-outlined">smart_toy</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Smart Script &amp; Topic Lab</h2>
        </div>
        <div className="flex gap-3">
          <button className="flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>
          <button className="flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-100 dark:bg-slate-800 pl-3 pr-4 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <div className="h-6 w-6 rounded-full bg-slate-300 overflow-hidden relative">
              {/* ⚡ Bolt Optimization: Converted raw img to next/image for better LCP, responsive sizing, and automatic formatting. Priority=true because it is in the header above the fold. */}
              <Image
                alt="User Profile"
                className="object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAl4JQ9CjSMM5aBY5lGI6iPgZQ6MJZX9XFpsqKIKTgCyF0iC2zDGv7tE3S9Y5IPeMoFrsBXK6lna3dIRhrAiPlXgddT35lTznEpkSZ-kiAp0Ds8wi8gBT9lgxJzLtzRIFV2g13Q_gJe7rS39Av7Biu7RI4TeSxxuxe346ORCASKRAkTepsRZ-ooH4uGW1s7T60S4vgyxqlzTvvnrMSejTco4M-8BYOXgu8obb16WKEtm5iC_fek448ppoZKk-fssD_LyPtM7eoFx-E"
                fill
                sizes="24px"
                priority
              />
            </div>
            <span className="text-sm font-bold">Jane Doe</span>
          </button>
        </div>
      </header>
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-72 hidden md:flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] overflow-y-auto">
          <div className="p-4">
            <div className="flex flex-col gap-1 mb-6">
              <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 w-full text-left transition-colors mb-2">
                <span className="material-symbols-outlined">arrow_back</span>
                <span className="text-sm font-medium">Back to Dashboard</span>
              </Link>
              <h3 className="px-3 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Script Categories</h3>
              {/* Active Item */}
              <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary dark:text-primary dark:bg-primary/20 w-full text-left transition-colors">
                <span className="material-symbols-outlined fill">newspaper</span>
                <span className="text-sm font-bold">Market News</span>
              </button>
              <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 w-full text-left transition-colors">
                <span className="material-symbols-outlined">school</span>
                <span className="text-sm font-medium">Educational</span>
              </button>
              <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 w-full text-left transition-colors">
                <span className="material-symbols-outlined">person</span>
                <span className="text-sm font-medium">Personal Brand</span>
              </button>
              <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 w-full text-left transition-colors">
                <span className="material-symbols-outlined">campaign</span>
                <span className="text-sm font-medium">Promotional</span>
              </button>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="px-3 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Recents</h3>
              <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 w-full text-left transition-colors group">
                <span className="material-symbols-outlined text-[20px] text-slate-400 group-hover:text-primary">history</span>
                <span className="text-sm truncate">Rate Cut Analysis - Oct...</span>
              </button>
              <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 w-full text-left transition-colors group">
                <span className="material-symbols-outlined text-[20px] text-slate-400 group-hover:text-primary">history</span>
                <span className="text-sm truncate">First-Time Buyer Tips</span>
              </button>
            </div>
          </div>
          <div className="mt-auto p-4 border-t border-slate-200 dark:border-slate-800">
            <div className="bg-gradient-to-br from-primary/10 to-indigo-500/10 dark:from-primary/20 dark:to-indigo-500/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2 text-primary dark:text-white font-bold text-sm">
                <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                <span>AI Credits</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-2">
                <div className="bg-primary h-2 rounded-full" style={{width: '75%'}}></div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">750/1000 credits remaining</p>
            </div>
          </div>
        </aside>
        {/* Main Content Area */}
        <main className="flex-1 flex flex-col h-full overflow-hidden relative">
          {/* Page Header */}
          <div className="px-6 py-6 md:px-10 md:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-primary mb-1">
                <span className="material-symbols-outlined text-[20px] fill">newspaper</span>
                <span className="text-sm font-bold uppercase tracking-wide">Market News</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">Why Interest Rates are Moving Today</h1>
              <p className="mt-2 text-slate-500 dark:text-slate-400 max-w-2xl">Review and approve this AI-generated script based on the latest Fed announcements. Estimated duration: 45s.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-bold text-sm">
                <span className="material-symbols-outlined text-[18px]">refresh</span>
                Regenerate
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white hover:bg-blue-600 transition-colors font-bold text-sm shadow-lg shadow-blue-500/20">
                <span className="material-symbols-outlined text-[18px]">check</span>
                Approve Script
              </button>
            </div>
          </div>
          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6 md:px-10 pb-10">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {/* Left Column: Script Editor */}
              <div className="xl:col-span-2 flex flex-col gap-4">
                <div className="bg-white dark:bg-[#1a2634] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-full min-h-[500px]">
                  {/* Editor Toolbar */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">format_bold</span>
                      </button>
                      <button className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">format_italic</span>
                      </button>
                      <div className="w-px h-4 bg-slate-300 dark:bg-slate-700 mx-2"></div>
                      <button className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">sentiment_satisfied</span>
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 rounded">Compliance Checked</span>
                    </div>
                  </div>
                  {/* Editor Content */}
                  <div className="flex-1 p-6 relative">
                    <textarea className="w-full h-full resize-none outline-none border-none bg-transparent text-lg leading-relaxed text-slate-800 dark:text-slate-200 placeholder-slate-400" spellCheck="false" defaultValue="Hey everyone, it's Jane. &#10;&#10;You might have seen the news about the Federal Reserve today. There's a lot of noise out there, but here's what it actually means for your mortgage rates.&#10;&#10;Basically, the Fed signaled they are pausing hikes for now. This stability is good news if you've been waiting on the sidelines.&#10;&#10;While we aren't seeing rates drop to 3% again anytime soon, today's move brings some much-needed predictability to the market. &#10;&#10;If you're wondering how this specific news impacts your pre-approval or buying power, shoot me a DM. Let's run the numbers for your scenario."></textarea>
                  </div>
                  {/* Editor Footer/Feedback */}
                  <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-[#131d27]/50 rounded-b-xl">
                    <span className="text-xs text-slate-500 dark:text-slate-400">128 words • Approx 45s read time</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500 dark:text-slate-400 mr-2">Was this script helpful?</span>
                      <button className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-green-600 transition-colors">
                        <span className="material-symbols-outlined text-[18px]">thumb_up</span>
                      </button>
                      <button className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-red-600 transition-colors">
                        <span className="material-symbols-outlined text-[18px]">thumb_down</span>
                      </button>
                    </div>
                  </div>
                </div>
                {/* Compliance Toggle Block */}
                <div className="bg-white dark:bg-[#1a2634] rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex items-center justify-between">
                  <div className="flex flex-col">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </div>
                      <span className="text-slate-900 dark:text-white font-bold text-sm">Auto-insert Compliance Footer</span>
                    </label>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 ml-13 pl-1">Automatically appends NMLS #12345 &amp; Equal Housing Lender logo to video.</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 opacity-50 relative h-8">
                    {/* ⚡ Bolt Optimization: Converted raw img to next/image for automatic WebP format. Used width=0 height=0 with sizes="100vw" to maintain aspect ratio with fixed parent height. */}
                    <Image
                      alt="Equal Housing Lender"
                      className="grayscale"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8KVoj_OZWb5pxTkR_N-s9lUo7rKpJ0V-lGAP5Y_2F3EHW_3-jOKywa7CRGJ1ARl482o2-juJa_TqOiLKsJxT0b52uto3gDnU6WY1sOh1ipErbkCF8e9ocdjMHNJll6GPbOf9bO52MRKl2TZPJTpUsixqeyW9d2CLosAp4-zDLwiZU8QScOfKxFG_DeyFslRogPVfsFDkkcQR-xzeBTg-nnGGsAla8EOtjyoXezU0D4kPc4fmZMW-jjfW288_0VbyNo-uCrIcjatk"
                      width={0}
                      height={0}
                      sizes="100vw"
                      style={{ width: 'auto', height: '100%' }}
                    />
                  </div>
                </div>
              </div>
              {/* Right Column: Avatar Preview */}
              <div className="xl:col-span-1 flex flex-col gap-4">
                <div className="bg-white dark:bg-[#1a2634] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 sticky top-6">
                  <h3 className="text-slate-900 dark:text-white font-bold mb-4">Video Preview</h3>
                  {/* Video Placeholder */}
                  <div className="relative w-full aspect-[9/16] bg-slate-100 dark:bg-slate-900 rounded-lg overflow-hidden group mb-4">
                    <div className="absolute inset-0 bg-cover bg-center opacity-80" data-alt="Professional woman in business suit smiling" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC1oOSq0-PGVVJfJxlo_0shNtG-Iy7pXxUk8rc9jRjl9eWm5nWMKImveg6C2XUYmgQuPlK0YBIs1zBzAkSuKMv0DPsJ3VLoqohBiV-6-sv1gY6NV4-j-R3PibOQQ69B7NpGLDrzky37yWH-aLQrKxFCxKd-QYdE1cme6rXjSRu_mOea2Q5uTLDB8EQcymFhxhcL4nyN4jWcLnHnPD7WkcTr5OFmBakVRaHgOnzf8dEMTN_FidX728zTnulvFQwCtGsx5uR2y6ZDisM")'}}></div>
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    {/* Play Button */}
                    <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all cursor-pointer group-hover:scale-110">
                      <span className="material-symbols-outlined text-white text-[40px] ml-1">play_arrow</span>
                    </button>
                    {/* Simulated Captions */}
                    <div className="absolute bottom-16 left-4 right-4 text-center">
                      <p className="text-white text-lg font-bold drop-shadow-md leading-tight">&quot;Basically, the Fed signaled they are pausing hikes for now...&quot;</p>
                    </div>
                    {/* Compliance Overlay Preview */}
                    <div className="absolute bottom-2 left-0 right-0 flex justify-center items-center gap-2 opacity-80">
                      <span className="text-[10px] text-white/80 uppercase tracking-widest">NMLS #12345 • Equal Housing Lender</span>
                    </div>
                  </div>
                  <button className="w-full flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 py-3 rounded-lg font-bold transition-all mb-3">
                    <span className="material-symbols-outlined">play_circle</span>
                    Preview with My Avatar
                  </button>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">info</span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        This is a low-res preview generated by HeyGen. The final video will be rendered in 1080p HD upon approval.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
