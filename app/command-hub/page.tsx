import React from 'react';
import Link from 'next/link';

export default function CommandHubPage() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display antialiased">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] px-4 py-3 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-4 lg:gap-8">
          <div className="flex items-center gap-3 text-slate-900 dark:text-white">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined">analytics</span>
            </div>
            <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight hidden sm:block">Brokerage Command</h2>
          </div>
          <div className="hidden md:flex flex-col min-w-40 h-10 w-64">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-slate-100 dark:bg-slate-800 group focus-within:ring-2 focus-within:ring-primary/50 transition-all">
              <div className="text-slate-400 dark:text-slate-500 flex border-none items-center justify-center pl-3 rounded-l-lg">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-slate-400 dark:placeholder:text-slate-500 px-3 pl-2 text-sm font-normal leading-normal" placeholder="Search Intelligence..." defaultValue="" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 lg:gap-8">
          <div className="hidden lg:flex items-center gap-6">
            <Link className="text-primary text-sm font-bold leading-normal border-b-2 border-primary pb-0.5" href="/command-hub">Intel Hub</Link>
            <Link className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium leading-normal" href="/content-intelligence">Campaigns</Link>
            <Link className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium leading-normal" href="/video-hub">Fleet</Link>
            <Link className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium leading-normal" href="/compliance-queue">Compliance</Link>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center justify-center rounded-full size-9 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors relative">
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border border-white dark:border-slate-800"></span>
            </button>
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-9 border border-slate-200 dark:border-slate-700 cursor-pointer" data-alt="User profile photo of a man in a suit" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAIW2yC-PYUNDRJuv_BQB8sXhatH2fLLQBiyuXpMZOaQ5ENuDtgYoRKNowoyvM79MPBmqhLWm3yuItaf52RUB35B1hslxWJDx4FIuqtfo842NWrvAYrtTWhm_g3vV7HIdYqzK3pGmuHw4VuYdg4H4aMub6ji-D7NJxsRDvJGZdS_jBxuhLh6ThgZQiO670kg1nUT8VfzJmRAtIJl0V28EhrE5FwlB1I-Lia1XysX0peDXfBh9x2Hej0fTyrriUlCWtR2DHeaB5pQkY")'}}></div>
          </div>
        </div>
      </header>
      <main className="flex-1 px-4 lg:px-8 py-8 w-full max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <h1 className="text-slate-900 dark:text-white text-3xl font-extrabold leading-tight tracking-tight">Brokerage Intelligence &amp; Command Hub</h1>
            <p className="text-slate-500 dark:text-slate-400 text-base font-normal">Automating compliant outcomes based on market intelligence and legislative updates.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 bg-white dark:bg-[#1a2634] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Market Data Feed Active
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 relative overflow-hidden rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg group hover:shadow-xl transition-all border border-slate-700">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative p-6 h-full flex flex-col justify-between z-10">
              <div className="flex items-start justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 backdrop-blur-sm">
                  <span className="material-symbols-outlined filled text-[14px]">warning</span>
                  Urgent Market Shift
                </span>
                <span className="text-slate-300 text-xs font-medium uppercase tracking-wider">Florida Region</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Florida Insurance Legislation Update</h3>
                <p className="text-slate-300 text-sm max-w-xl mb-4">New bill passed affecting homeowner insurance premiums in coastal counties. Critical update for all Florida-licensed LOs.</p>
                <button className="bg-primary hover:bg-pink-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg active:scale-[0.98] transition-all flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-[18px]">videocam</span>
                  Generate Compliance Video
                </button>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-[#1a2634] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="size-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">Opportunity</span>
            </div>
            <div>
              <h4 className="text-slate-900 dark:text-white font-bold text-lg leading-tight mb-2">California FHA Limit Changes</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">Loan limits increasing in 12 counties. Perfect for first-time buyer campaigns.</p>
            </div>
            <button className="w-full mt-auto py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium transition-colors flex items-center justify-center gap-2">
              View Strategy <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight flex items-center gap-2">
                <span className="material-symbols-outlined filled text-primary">newspaper</span>
                Market Intelligence &amp; Legislative News
              </h2>
              <div className="flex gap-2">
                <button className="text-sm font-medium text-slate-500 hover:text-primary flex items-center gap-1 bg-white dark:bg-[#1a2634] px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 shadow-sm">
                  <span className="material-symbols-outlined text-[18px]">tune</span> Filter Feed
                </button>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1a2634] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="flex border-b border-slate-200 dark:border-slate-700 overflow-x-auto scrollbar-hide bg-slate-50/50 dark:bg-slate-900/20">
                <button className="px-6 py-4 text-sm font-bold text-primary border-b-2 border-primary bg-white dark:bg-[#1a2634] whitespace-nowrap flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">local_fire_department</span>
                  Trending Intelligence
                </button>
                <button className="px-6 py-4 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 whitespace-nowrap transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">gavel</span>
                  Legislative
                </button>
                <button className="px-6 py-4 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 whitespace-nowrap transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">show_chart</span>
                  Market Data
                </button>
              </div>
              <div className="p-6">
                <div className="space-y-6">
                  <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 bg-slate-50 dark:bg-slate-800/20">
                    <div className="flex gap-4 flex-col md:flex-row">
                      <div className="w-full md:w-1/3 aspect-video bg-slate-200 rounded-lg bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuChO6xS0nEiCTZdzh1wrQieKbZciAlK4MTr88ud7RJ_W-gCMTQqGp_LbCnWaGMohoGR6ZZ9RYJxxLG7c0RknGTu9uTuOCqvbkFQVSGsugZXhwy-m4P3-HFyRWYpeBT2leELEAyWJ0QJ6JdsZGfVjubgzoXQ7piA7zXCpjcF5hZI_K1_uzyybM4rfw--YxbM-IZvZebmfkYCtlFEmMW6CDRWm_VQZzrigAJj-kRMs8F6-E_DITqw6AoBtv_EXqtev1dU2GmUOjinPDI")'}}></div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 uppercase tracking-wide">Consumer Alert</span>
                            <span className="text-xs text-slate-400">Source: HousingWire • 2h ago</span>
                          </div>
                          <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">Fed Signals Pause on Rate Hikes</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mb-3">Implications for Q2 buyer sentiment are positive. Inventory expected to loosen as lock-in effect diminishes slightly.</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button className="flex-1 bg-primary hover:bg-pink-600 text-white text-sm font-bold py-2 px-4 rounded-lg shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-2 group">
                            <span className="material-symbols-outlined text-[18px]">movie_filter</span>
                            Convert to Video Campaign
                          </button>
                          <button className="p-2 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-500 hover:bg-white dark:hover:bg-slate-700 transition-colors" title="Read Full Article">
                            <span className="material-symbols-outlined">article</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 pl-4 border-l-4 border-l-primary">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">smart_toy</span> AI Generated Script
                        </span>
                        <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                          <span className="material-symbols-outlined filled text-[14px]">verified</span> Compliant
                        </span>
                      </div>
                      <p className="text-sm italic text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 p-3 rounded border border-slate-100 dark:border-slate-800">
                        &quot;Big news today! The Fed is signaling a pause on rate hikes. What does this mean for you? It means stability is returning to the market. If you&#39;ve been waiting on the sidelines for certainty, this is your signal. Let&#39;s look at what your monthly payment would be today versus last year...&quot;
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer">
                    <div className="size-16 rounded-lg bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 shrink-0">
                      <span className="material-symbols-outlined">attach_money</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">Conforming Loan Limits Rising</h4>
                        <span className="text-xs text-slate-400">FHFA • 5h ago</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">New baseline limit for 2024 set to increase, expanding access for high-cost areas.</p>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-primary text-xs font-bold whitespace-nowrap self-center px-3 py-1.5 rounded bg-primary/10 hover:bg-primary/20">
                      Create Video
                    </button>
                  </div>
                  <div className="flex gap-4 p-4 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer">
                    <div className="size-16 rounded-lg bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 shrink-0">
                      <span className="material-symbols-outlined">policy</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">NAR Settlement Update</h4>
                        <span className="text-xs text-slate-400">Industry News • 1d ago</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">Clarification released regarding buyer agent compensation disclosure rules.</p>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-primary text-xs font-bold whitespace-nowrap self-center px-3 py-1.5 rounded bg-primary/10 hover:bg-primary/20">
                      Create Video
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="bg-gradient-to-br from-slate-900 to-[#1a2634] rounded-xl shadow-md border border-slate-700 text-white p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <span className="material-symbols-outlined text-cyan-400">share_location</span>
                  Local Agent Insights
                </h3>
                <button className="text-xs bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded text-slate-300 transition-colors">Ingest Data</button>
              </div>
              <div className="bg-slate-800/50 rounded-lg border border-slate-700 border-dashed p-6 flex flex-col items-center justify-center text-center gap-3">
                <div className="size-12 rounded-full bg-slate-700/50 flex items-center justify-center mb-1">
                  <span className="material-symbols-outlined text-slate-400">upload_file</span>
                </div>
                <p className="text-sm text-slate-300 font-medium">Connect External MLS or CRM Data</p>
                <p className="text-xs text-slate-500 max-w-[200px]">Upload CSV or connect local feeds to generate hyper-local content.</p>
                <button className="mt-2 text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                  Connect Source <span className="material-symbols-outlined text-[14px]">add</span>
                </button>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1a2634] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-full max-h-[500px]">
              <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-500">emoji_events</span>
                  Top Performers
                </h3>
                <select className="bg-transparent border-none text-xs font-medium text-slate-500 dark:text-slate-400 focus:ring-0 cursor-pointer pr-6">
                  <option>This Week</option>
                  <option>This Month</option>
                </select>
              </div>
              <div className="overflow-y-auto flex-1 p-2">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase px-3 py-2">LO</th>
                      <th className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase px-3 py-2 text-right">Views</th>
                      <th className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase px-3 py-2 text-right">Adoption</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="size-8 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Portrait of Mike T" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCFKSek-OL8j2PalCopiVAvzQ0JdWi6CacZyqGwwrPnhhcGIb0hrUP3S4U35aG4npCoxjuGkXrhmtJ9h69-f6GFN-5maRMscgT5C16Cn9dwNEs_b_afocR3CBvBnW3tqeFdT9GT_LhdJAtfrKJxW4WFJH1aHc8oDn52h2k9oJkte6tpoTSrLM3oJob3CntCgKYg-H0B-Pxfvf4FuMGaS3gobAqC7rL_licKoV2y-sthYeDBRpAi54Oj97eq40wqUeSVdXb6kUOnmAw")'}}></div>
                            <div className="absolute -bottom-1 -right-1 bg-amber-400 text-white text-[8px] font-bold size-4 flex items-center justify-center rounded-full border border-white dark:border-slate-800">1</div>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Mike T.</p>
                            <p className="text-[10px] text-slate-500">NMLS #19283</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">15.2k</p>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                          98%
                        </span>
                      </td>
                    </tr>
                    <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="size-8 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Portrait of Jessica R" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD73LzLnOyNWRMEWhtKQr8IJ3AnR4BdMmhqkMUpjE36X38TG4hZ4HmazAjXL8_3Zd80Kh-4SThL01Rr_q0i73Idq5uF6JkyVq82eDhqNkr9b13jsQthOV7EhY2bpSF1z0MmHbmuFZZ2nLp8A9RAQLgdkt0jKOYCJiWhFfpahHTDIThqbo_yYQ04b8cmkizhUW9066Rx9FXfE-HgMwtZcFSyGCN2cXel2V9Xy3sGS9x5ut4vU4eG-qxhcLWQBqJH7SPhxbyBKGqapdw")'}}></div>
                            <div className="absolute -bottom-1 -right-1 bg-slate-400 text-white text-[8px] font-bold size-4 flex items-center justify-center rounded-full border border-white dark:border-slate-800">2</div>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Jessica R.</p>
                            <p className="text-[10px] text-slate-500">NMLS #88210</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">12.1k</p>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                          100%
                        </span>
                      </td>
                    </tr>
                    <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="size-8 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Portrait of David L" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB8oX7WhXKPeIVuuzC9BjjuOorWr0aHXUyRZvWpcCqZeaBfWfdV5b-iHT_x3U5E93PgF2RRK3WaEqPeAFYviOdfXlSBo9kreJvb3VbgqgjioyuyEsWejkmilf0K94iS-04pau-aj21Fq4r_i1RbHCyz89lpI7Sqk7VSi2YUDy1h4T9NTqptyil-QoHAk1Uz1sUqdfDEbr10SMOG3uaZtZ6r2Xl9lw2WZY0ZNzgoHt8vk1gsAdmBA9xHyR9cE-5EXDr5Buz_8l4UPe8")'}}></div>
                            <div className="absolute -bottom-1 -right-1 bg-amber-700 text-white text-[8px] font-bold size-4 flex items-center justify-center rounded-full border border-white dark:border-slate-800">3</div>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">David L.</p>
                            <p className="text-[10px] text-slate-500">NMLS #44021</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">9.8k</p>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                          92%
                        </span>
                      </td>
                    </tr>
                    <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="size-8 rounded-full bg-slate-200 bg-cover bg-center grayscale" data-alt="Portrait of Robert S" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCrBPLfQ3TY1Q21Smj9Nij55gLOr-Zn-QaamWXLzWQDsHnsTnKsb2pWBR_Lwk_f7-kSUcbzTeQXoO1fa3E2qUZl-b3Lz5FSHCoKBt8JHplYDJnbVjmbWzzigpXx_aeMZKEyH2yDdJNL7eRGjoiVICUh9BbUNURhKcjw6cb2NqMqCaHM2W_xXuN0axCedZeIWWZdsmxAiz8vPN3Nf4cbWDGOTuUCBYIz3pvHfJduYCMs6cQsIvapRn04GmvLByPhi4hoiMO6xrw7z-c")'}}></div>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Robert S.</p>
                            <p className="text-[10px] text-slate-500">NMLS #11200</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <p className="text-sm font-bold text-slate-400">--</p>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <button className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 border border-red-100 dark:border-red-900/50 hover:bg-red-100 transition-colors">
                          <span className="material-symbols-outlined text-[12px]">notifications_active</span> Nudge
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-3 border-t border-slate-200 dark:border-slate-700 text-center">
                <a className="text-xs font-bold text-primary hover:text-pink-700 uppercase tracking-wide" href="#">View Full Roster</a>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1a2634] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4">Live Activity</h3>
              <div className="flex flex-col gap-4 relative">
                <div className="absolute left-[11px] top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-700"></div>
                <div className="flex gap-3 relative z-10">
                  <div className="size-6 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center border-2 border-white dark:border-[#1a2634] shrink-0">
                    <span className="material-symbols-outlined text-[12px] text-emerald-600 dark:text-emerald-400">check</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-300"><span className="font-bold text-slate-900 dark:text-white">Sarah J.</span> posted &quot;Florida Ins Update&quot;</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">2 mins ago</p>
                  </div>
                </div>
                <div className="flex gap-3 relative z-10">
                  <div className="size-6 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center border-2 border-white dark:border-[#1a2634] shrink-0">
                    <span className="material-symbols-outlined text-[12px] text-blue-600 dark:text-blue-400">rocket_launch</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">Campaign &quot;Rate Drop&quot; deployed</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">15 mins ago • To 12 LOs</p>
                  </div>
                </div>
                <div className="flex gap-3 relative z-10">
                  <div className="size-6 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center border-2 border-white dark:border-[#1a2634] shrink-0">
                    <span className="material-symbols-outlined text-[12px] text-amber-600 dark:text-amber-400">warning</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">New Legislative Alert: CA FHA</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">1 hr ago • Review Required</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight mb-4">Regional Adoption Map</h2>
          <div className="bg-white dark:bg-[#1a2634] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 h-64 flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 opacity-10 dark:opacity-5 bg-[radial-gradient(#137fec_1px,transparent_1px)] bg-[size:16px_16px]"></div>
            <div className="w-full h-full bg-contain bg-center bg-no-repeat opacity-50 dark:opacity-30" data-alt="Map of the United States showing regional distribution" data-location="USA" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBiYKks3zzT9GgGkQUtW1gaOoWE0cj7U4b65q68FEbdoHa8gLs1fCWrQeRtbpuCUE1wc45K-SpEfD2tWfPtQ8XItZRu16axjtSUShpMPxp5j_dMiTVYGGxSTnee5TowNQfDhvSp9IGgNaAVGVw3_suiiBd6--bsBN7O5Np4lIuNPIuxCY1UteC7RlXnrZ9u-OuWQ90EAqCWoet3p6RccveID_GOTOYrPdbkP7ygVx4J0A41x5lUlvSvc4BfXbbauEF47HHly7VITas")'}}></div>
            <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-pulse">
              <div className="size-3 bg-primary rounded-full shadow-[0_0_10px_rgba(233,30,99,0.6)]"></div>
              <span className="text-[10px] font-bold text-slate-900 dark:text-white bg-white/80 dark:bg-black/50 px-1 rounded mt-1">West: 95%</span>
            </div>
            <div className="absolute top-1/3 right-1/3 transform translate-x-1/2 flex flex-col items-center">
              <div className="size-3 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.6)]"></div>
              <span className="text-[10px] font-bold text-slate-900 dark:text-white bg-white/80 dark:bg-black/50 px-1 rounded mt-1">Midwest: 82%</span>
            </div>
            <div className="absolute bottom-1/4 right-1/4 transform flex flex-col items-center">
              <div className="size-3 bg-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.6)]"></div>
              <span className="text-[10px] font-bold text-slate-900 dark:text-white bg-white/80 dark:bg-black/50 px-1 rounded mt-1">South: 65%</span>
            </div>
            <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur rounded-lg p-3 border border-slate-200 dark:border-slate-700 shadow-sm text-xs">
              <p className="font-bold mb-1">Fleet Status</p>
              <div className="flex items-center gap-2 mb-1"><span className="size-2 rounded-full bg-primary"></span> High Adoption (&gt;90%)</div>
              <div className="flex items-center gap-2 mb-1"><span className="size-2 rounded-full bg-emerald-500"></span> Med Adoption (70-90%)</div>
              <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-amber-500"></span> Low Adoption (&lt;70%)</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
