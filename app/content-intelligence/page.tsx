import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ContentIntelligencePage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main antialiased h-screen overflow-hidden flex">
      <aside className="w-64 bg-surface-light dark:bg-surface-dark border-r border-slate-200 dark:border-slate-800 flex flex-col h-full shrink-0 z-20 transition-all duration-300">
        <div className="p-6 pb-2">
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-gradient-to-br from-primary to-accent-purple rounded-lg p-2 text-white">
              <span className="material-symbols-outlined text-2xl">auto_awesome</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-extrabold leading-none tracking-tight text-slate-900 dark:text-white">ContentAI</h1>
              <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider">Intelligence Suite</span>
            </div>
          </div>
          <nav className="flex flex-col gap-1.5">
            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/5 text-primary font-semibold group transition-colors border border-primary/10" href="/content-intelligence">
              <span className="material-symbols-outlined filled">explore</span>
              <span>Discovery</span>
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium group transition-colors" href="/video-hub">
              <span className="material-symbols-outlined">video_library</span>
              <span>Content Library</span>
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium group transition-colors" href="/command-hub">
              <span className="material-symbols-outlined">campaign</span>
              <span>Campaigns</span>
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium group transition-colors" href="/analytics">
              <span className="material-symbols-outlined">analytics</span>
              <span>Analytics</span>
            </Link>
          </nav>
        </div>
        <div className="px-6 py-4">
          <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
            <h3 className="text-xs font-bold uppercase text-slate-500 mb-3 tracking-wide">Social Impact</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-end mb-1">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">42</span>
                  <span className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded flex items-center gap-0.5"><span className="material-symbols-outlined text-[12px]">arrow_upward</span> 12%</span>
                </div>
                <span className="text-xs text-slate-500 font-medium">New Leads (WTD)</span>
              </div>
              <div className="w-full h-px bg-slate-200 dark:bg-slate-700"></div>
              <div>
                <div className="flex justify-between items-end mb-1">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">15.2k</span>
                  <span className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded flex items-center gap-0.5"><span className="material-symbols-outlined text-[12px]">arrow_upward</span> 8%</span>
                </div>
                <span className="text-xs text-slate-500 font-medium">Video Views</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-auto p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors">
            <div className="h-9 w-9 rounded-full bg-slate-200 overflow-hidden relative ring-2 ring-white dark:ring-slate-700 shadow-sm">
              {/* ⚡ Bolt Optimization: Converted raw img to next/image for better LCP, automatic WebP format, and responsive sizing. Added priority=true since this is above the fold. */}
              <Image
                alt="Professional headshot of a loan officer"
                className="object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqTSljzCP1FfEHnzb-M7KHnxy6gOtUNkmssUnq7qDUZsYH97UcR0QKAbYMmIEqGCHDRACOohbKhikrE9bRG9p1et8OzIErIdm2ZPH96Ps57ryuu2kUM5n1GlTdQbMSsGaAgArnmBjBCx9FUZlY5mnVRtDVJaAIakVH6DgG7iLB9iCbOXbbUfXlasiyE_47q3-98F8F9aw6VBv-vVlC5EnL1Bbpxu4yD5rZncyrgoed0pk2fsNZI1HSy8OzTawhoQ4kQO9cLIphX2Q"
                fill
                sizes="36px"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">Michael Scott</p>
              <p className="text-xs text-slate-500 truncate">NMLS #892011</p>
            </div>
          </div>
        </div>
      </aside>
      <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark h-full relative overflow-hidden">
        <header className="flex items-center justify-between px-8 py-6 bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 shrink-0 z-10">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">AI Content Discovery</h2>
            <p className="text-sm text-text-secondary mt-1">AI-curated opportunities based on real-time market data.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Market Data Live</span>
            </div>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full">
                <span className="material-symbols-outlined text-[16px] text-slate-500">check_circle</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Pick Topic</span>
              </div>
              <span className="w-4 h-px bg-slate-300 dark:bg-slate-600"></span>
              <div className="flex items-center gap-2 px-3 py-1 border border-slate-200 dark:border-slate-700 rounded-full opacity-50">
                <span className="material-symbols-outlined text-[16px]">description</span>
                <span className="text-xs font-medium">Confirm Script</span>
              </div>
              <span className="w-4 h-px bg-slate-300 dark:bg-slate-600"></span>
              <div className="flex items-center gap-2 px-3 py-1 border border-slate-200 dark:border-slate-700 rounded-full opacity-50">
                <span className="material-symbols-outlined text-[16px]">send</span>
                <span className="text-xs font-medium">Post</span>
              </div>
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-10">
            <section>
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary text-2xl">insights</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">This Week&#39;s Top Opportunities</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="group relative bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden flex flex-col">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent-teal"></div>
                  <div className="p-6 flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-[11px] font-bold uppercase tracking-wider rounded-md border border-blue-100 dark:border-blue-800">High Urgency</span>
                      <span className="text-xs text-slate-400 font-medium">Updated 2h ago</span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">Fed Rate Hold Implications</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                      The Fed kept rates steady. Buyers are confused. Explain why this stability is actually a buying signal before prices jump.
                    </p>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                      <span className="material-symbols-outlined text-[16px] text-green-500">trending_up</span>
                      <span>predicted +24% engagement</span>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700">
                    <button className="w-full py-2.5 bg-slate-900 hover:bg-primary text-white rounded-lg font-bold text-sm transition-all shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2 group-hover:scale-[1.02]">
                      <span className="material-symbols-outlined text-[18px]">videocam</span>
                      Generate My Video
                    </button>
                  </div>
                </div>
                <div className="group relative bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden flex flex-col">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-purple to-pink-500"></div>
                  <div className="p-6 flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-2.5 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 text-[11px] font-bold uppercase tracking-wider rounded-md border border-purple-100 dark:border-purple-800">First-Time Buyer</span>
                      <span className="text-xs text-slate-400 font-medium">Updated 5h ago</span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-accent-purple transition-colors">New FHA Policy Updates</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                      Recent changes to FHA student loan calculations make qualifying easier. Target recent grads with this breakdown.
                    </p>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                      <span className="material-symbols-outlined text-[16px] text-green-500">trending_up</span>
                      <span>predicted +18% leads</span>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700">
                    <button className="w-full py-2.5 bg-white border border-slate-200 hover:border-accent-purple hover:text-accent-purple text-slate-900 dark:bg-slate-800 dark:text-white dark:border-slate-600 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">videocam</span>
                      Generate My Video
                    </button>
                  </div>
                </div>
                <div className="group relative bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden flex flex-col">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-400"></div>
                  <div className="p-6 flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-2.5 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 text-[11px] font-bold uppercase tracking-wider rounded-md border border-green-100 dark:border-green-800">Evergreen</span>
                      <span className="text-xs text-slate-400 font-medium">Daily Trend</span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-green-600 transition-colors">Rent vs. Buy Analysis</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                      Rents in your local metro area just hit a new peak. Show a visual comparison of paying a landlord vs. building equity.
                    </p>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                      <span className="material-symbols-outlined text-[16px] text-green-500">trending_up</span>
                      <span>high local relevance</span>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700">
                    <button className="w-full py-2.5 bg-white border border-slate-200 hover:border-green-500 hover:text-green-600 text-slate-900 dark:bg-slate-800 dark:text-white dark:border-slate-600 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">videocam</span>
                      Generate My Video
                    </button>
                  </div>
                </div>
              </div>
            </section>
            <section>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-slate-400 text-2xl">grid_view</span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Content Library</h3>
                </div>
                <div className="flex gap-2">
                  <button className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-900 text-white">All Templates</button>
                  <button className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400">Market Updates</button>
                  <button className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400">Educational</button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="group cursor-pointer">
                  <div className="relative aspect-[9/16] rounded-xl overflow-hidden mb-3 shadow-sm border border-slate-200 dark:border-slate-700">
                    {/* ⚡ Bolt Optimization: Converted raw img to next/image for better layout shift prevention, lazy loading below fold, and optimized dimensions matching CSS grid breakpoints. */}
                    <Image
                      alt="Realistic video preview of market update"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLAvArEvHMwM0ruh68vVKTyFZbETsj-yP5wDWYS6gt7vzRyf4oqm7ymDni7eD_cc0OvXUzMFsdm6ScCsVd8ZWWbfv6Rfy-YHKB6KUWh3fyWCYKBqpsPBNbDSLDv56rwNgjm0hKhnfL1TesmsDlrZTlba_4Lqz-WNXRb-osQ22pqBNlNmci5vnUHQVhC8bdGbOxxp5HKFkCMNrjODTbB9X_9JhB_wGz1U-2MN4gj2JWEQ3wLsMzOdTymZn_OlDFz4zXB6XBxPQ7OGo"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-white text-3xl">play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-[10px] text-white font-medium">0:45</div>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1 group-hover:text-primary transition-colors">Weekly Rate Update</h4>
                  <p className="text-xs text-slate-500">Green Screen • Professional</p>
                </div>
                <div className="group cursor-pointer">
                  <div className="relative aspect-[9/16] rounded-xl overflow-hidden mb-3 shadow-sm border border-slate-200 dark:border-slate-700">
                    <Image
                      alt="Realistic video preview of loan tips"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGfoR8B-cof9shYCUDruAO0ZnyxNOBxjW-QTBCle9pLVIIvo_OyLI_WBlX3_AkA6Weu01IaAJPOeZnVHPR0TltTIr_jzjJBcD2t80V-uXH35sYsQ17Pbm3Hq9kasyGF_Kk6SkUaoq7nBX0UEI5va--bFPVslWeeGz_jrm9FaROZMi-NRTwLTtab4hUIu2fqdft4G7tef3j4UkWjWft4XtJx-L4wKEkowzMkLo1_dO2NhiDruiSZDI4fHqC_J1ZrsQSkNRTZNZ-dKI"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-white text-3xl">play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-[10px] text-white font-medium">1:12</div>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1 group-hover:text-primary transition-colors">3 Tips for Closing Costs</h4>
                  <p className="text-xs text-slate-500">Office Setting • Casual</p>
                </div>
                <div className="group cursor-pointer">
                  <div className="relative aspect-[9/16] rounded-xl overflow-hidden mb-3 shadow-sm border border-slate-200 dark:border-slate-700">
                    <Image
                      alt="Realistic video preview of neighborhood tour"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZQODjRnkcAnDOv-uq-vjFcaUSsQDG3_pnlDQFgGQQB38giLdUrynpUiAghOA5TkaA79khKlvlWbKOdnaZrSdPM1Whk1vS14YDv8jnJQOSSI9FtxZqfXiYpcY_KvSvUYFrlQRuyoodRrRODJ5NNCR4cSO7kT0uCB11J5WAPVw4BPmThYI7zGh4oNh54ZVk1hSdZfu8koLTuE8g2SYdKO3wQtBOq-vC0hMhD9onV9YXGeX5nfDMTbG4e8FrffbcIpySGU3aTehw8Fw"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-white text-3xl">play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-[10px] text-white font-medium">0:58</div>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1 group-hover:text-primary transition-colors">Home Inspection 101</h4>
                  <p className="text-xs text-slate-500">On-Site • Educational</p>
                </div>
                <div className="group cursor-pointer">
                  <div className="relative aspect-[9/16] rounded-xl overflow-hidden mb-3 shadow-sm border border-slate-200 dark:border-slate-700">
                    <Image
                      alt="Realistic video preview of credit tips"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0vn86zO6UwlXXIbEpOMvi4_7mp0qItI9288Ln4BKTjCR12BX-2YMDoUw3tiWehu__y-9jTDCGTRK_2qURjsVYaow9Pkr4OcVgTtAhjsnbq2KKZuBu1y_h9W2x-76bgEkaljO1XbyF5yia8EXZIiwLns7FCvCj9HF7Q9uqr71ncIiNX0LNFRHGVsy6gRN-EhvfVAYwfdXjCeje80fWgrBK15O3UAQjSNEPiizlN2cjSJK1O_vZs1rhwzWr6XshC6R-lxFLxLkeUMk"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-white text-3xl">play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-[10px] text-white font-medium">1:30</div>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1 group-hover:text-primary transition-colors">Boosting Credit Score</h4>
                  <p className="text-xs text-slate-500">Graphic Overlay • Fast</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
