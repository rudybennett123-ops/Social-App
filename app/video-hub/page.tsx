import React from 'react';
import Link from 'next/link';

export default function VideoHubPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex overflow-hidden font-display">
      {/* Left Sidebar */}
      <aside className="w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen sticky top-0 z-20 hidden lg:flex">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined">play_circle</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">LO Studio</h1>
          </div>
          <nav className="flex flex-col gap-2">
            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium" href="/dashboard">
              <span className="material-symbols-outlined">dashboard</span>
              Hub
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary font-semibold" href="/video-hub">
              <span className="material-symbols-outlined filled">folder_open</span>
              Asset Management
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium" href="/analytics">
              <span className="material-symbols-outlined">bar_chart</span>
              Analytics
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium" href="/brand-manager">
              <span className="material-symbols-outlined">settings</span>
              Settings
            </Link>
          </nav>
        </div>
        <div className="px-6 pb-6 mt-auto">
          <Link href="/script-lab" className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white py-3 rounded-lg font-bold transition-all shadow-md shadow-blue-500/20 mb-6">
            <span className="material-symbols-outlined text-xl">add</span>
            New Video
          </Link>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cover bg-center" data-alt="Portrait of Alex Morgan, Senior Loan Officer" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAWgjR7Y88UgLrv1BkrJ2qEoloFJrlnDmWXp_xZNUWRrjI-iTmSSGwRU-lV0wHHkrAfgoBDNH_9d4EYw2VckurYZpCTo1P30f4zwfX3zDmIgCyCy-ODT246xCGmqxMNF3J-Gv0hb8sPLlIFglUoZc0CcxLyfjrts8zj1aA_z9wEKuUTt19wFx0mKiXd8MERURElTGLQ9uwL7QAkNZIMqAjNvhZAzHeFhCvqhT5S6YoigQX7xZhrSHW1OqR4GQ8A1edGzLcRNrCyfxU")'}}></div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-900 dark:text-white">Alex Morgan</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Senior Loan Officer</span>
            </div>
          </div>
        </div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto bg-white dark:bg-background-dark relative">
        {/* Top Mobile Header (Visible on small screens) */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-lg">play_circle</span>
            </div>
            <span className="font-bold text-lg">LO Studio</span>
          </div>
          <button className="p-2 text-slate-600 dark:text-slate-300">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
        <div className="p-6 md:p-8 max-w-5xl mx-auto w-full">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Welcome back, Alex</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-1">You have <span className="font-bold text-primary">3 pending videos</span> and <span className="font-bold text-primary">2 new market updates</span>.</p>
            </div>
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Market Open
              </span>
            </div>
          </div>
          {/* Content Grid */}
          <div className="space-y-10">
            {/* Pending Approval Section */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-orange-500">assignment_late</span>
                  Pending Approval (Brokerage)
                </h3>
                <a className="text-sm font-semibold text-primary hover:text-blue-700" href="#">View All</a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Card 1 */}
                <div className="group bg-white dark:bg-slate-800 rounded-xl border-l-4 border-l-orange-500 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all p-4 flex flex-col sm:flex-row gap-5">
                  <div className="w-full sm:w-48 aspect-video sm:aspect-auto rounded-lg bg-cover bg-center relative overflow-hidden shrink-0" data-alt="Office chart showing financial growth" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDie1DCpeGIreuQFFsvkDZIkDyreeYjikqlRExXSuNcsFGkNcXHWCgL12gSfIY5NNTg_Ukw_vT06C4XjFr4OZyrQA8pgr7isJQfDQaA1NOldD8oY4oCfnonbS1PgcK0vJ3Z6O39liPrLJSStj2CgTdIULT1LkdJB-zxPwYaiaoo_AYMX6GhLkXT-RPvItDL2Wq3_bvQCLPevHJAKUNCPtIsaPDWfGcg59O2XdC86at0HW9klE0Fmu7rSDg3cB5Bybxewrishk-qmS4")'}}>
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                      <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-primary shadow-lg backdrop-blur-sm">
                        <span className="material-symbols-outlined">play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Required</div>
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-tight mb-1">Q4 Market Update: Rate Lock Advisory</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Assigned by Corporate Marketing • Due in 2 days</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-2">
                      <button className="bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm shadow-blue-500/20 transition-colors flex items-center gap-2">
                        Review &amp; Post
                        <span className="material-symbols-outlined text-base">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </div>
                {/* Card 2 */}
                <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all p-4 flex flex-col sm:flex-row gap-5">
                  <div className="w-full sm:w-48 aspect-video sm:aspect-auto rounded-lg bg-cover bg-center relative overflow-hidden shrink-0" data-alt="Two people discussing documents" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC8idOjmsshnJoDgkWl8g5Ba3bZRV_qFp759uOq-pGHEzyrMjVOUYwWdqmQTIM2rIqcI62fe7dYDSvg0Ztrez78gBycuNBEjpkYsLhbGvNN7aU3TJXYXTOv3v8lXB7jw2oIu3MYa-H43xAOmKAWC3dzX_WUX41AWJg88FcLT5BqgrWNyqmn-1NoKkITzpZcbffYA7V3CyOA4ln1vUiuVx038i2a6pvv7yZqSt5qVtcpIHRTLkcckKzYD1JHXRff04pvtEmo3pkFo64")'}}>
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                      <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-primary shadow-lg backdrop-blur-sm">
                        <span className="material-symbols-outlined">play_arrow</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-tight mb-1">New Product Launch: FHA 203(k)</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Optional Campaign • Expires in 5 days</p>
                    </div>
                    <div className="flex items-center gap-3 mt-auto pt-2">
                      <button className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-600 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                        Preview
                      </button>
                      <button className="bg-primary/10 hover:bg-primary/20 text-primary dark:text-blue-400 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                        Approve
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* AI Suggested Section */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-purple-600">auto_awesome</span>
                  AI Suggested (Trending Now)
                </h3>
                <div className="flex gap-2">
                  <button className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <button className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* AI Card 1 */}
                <div className="bg-gradient-to-br from-purple-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-xl border border-purple-100 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">Fed Rate Hike</span>
                    <span className="text-slate-400 material-symbols-outlined text-lg">bolt</span>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg mb-2 line-clamp-2">&quot;What the 0.25% hike means for your pre-approval&quot;</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-3">The Fed just announced a rate hike. Explain how this impacts buying power for active shoppers in your pipeline.</p>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-white py-2 rounded-lg text-sm font-semibold hover:border-purple-300 dark:hover:border-purple-500 transition-colors flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-base">description</span>
                      Script
                    </button>
                    <button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm shadow-purple-500/20">
                      <span className="material-symbols-outlined text-base">videocam</span>
                      Record
                    </button>
                  </div>
                </div>
                {/* AI Card 2 */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">First Time Buyer</span>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg mb-2 line-clamp-2">&quot;5 Down Payment Myths Debunked&quot;</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-3">Target renters in your area. Use data from the latest NAR report showing first-time buyer activity is up.</p>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-white py-2 rounded-lg text-sm font-semibold hover:border-blue-300 transition-colors flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-base">description</span>
                      Script
                    </button>
                    <button className="flex-1 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-base">videocam</span>
                      Record
                    </button>
                  </div>
                </div>
                {/* AI Card 3 */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-shadow opacity-75 hover:opacity-100">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">Refinance</span>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg mb-2 line-clamp-2">&quot;Cash-out Refi for Home Renovations&quot;</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-3">Home equity is at an all-time high. Suggest using equity for improvements instead of high-interest personal loans.</p>
                  <div className="flex gap-2">
                    <button className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 py-2 rounded-lg text-sm font-semibold transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </section>
            {/* Published Section */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-green-600">check_circle</span>
                  Published Recently
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Published Card 1 */}
                <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden hover:shadow-lg transition-all">
                  <div className="aspect-[9/16] bg-cover bg-center relative" data-alt="Modern house exterior" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAw_VJeXfbLRDExjD5Y37EwWhi_5NPzDq5x62zWAANuhIV5GijGDS7yySKVk_xmtYmzSb7T10UK6A_JwMrz6pokotXt_WOSZlxAQHc2wdZZjOK5Rcd4VlXJEyevr61g8VdxapFUdcvNM01hdgVJqqbvK8ouC204ifFjz38naf_7WYfoJ8xZS-YW48ECX40c7KUqFblJmQHA2omZjETF4WvR9B7AGfiB7ihodgHeElU-1w8blZHkMeXKSApE1uAOUX3QhrDDoVeLdxU")'}}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                      <div className="flex justify-between items-end text-white mb-2">
                        <div className="flex flex-col">
                          <span className="text-2xl font-bold font-display">1.2k</span>
                          <span className="text-xs text-slate-300 uppercase tracking-wide">Views</span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-2xl font-bold text-green-400 font-display">14</span>
                          <span className="text-xs text-slate-300 uppercase tracking-wide">Leads</span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md rounded px-2 py-1 text-white text-xs font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">youtube_trending</span>
                      TikTok
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3 truncate">First Time Homebuyer Tips</h4>
                    <button className="w-full py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-base">share</span>
                      Share Again
                    </button>
                  </div>
                </div>
                {/* Published Card 2 */}
                <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden hover:shadow-lg transition-all">
                  <div className="aspect-[9/16] bg-cover bg-center relative" data-alt="Couple keys to new home" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDu2mG-NDhAM1riWzzmyiuk9CceESAtho5_Kt5yzngJT_opEAch7NjrDcNv3rTAaXpA6cU21OS71MPbsgKFF2YEHOy7DE1kaAQAoMswf-AC9O_UfL2ihoNvSFpuRWCbD_Zb9C5onEihaf0Xyu9RF2kUiibppkjNrAaRtSW-BJt8_-RU276mRM6ESYRCmxIuqCrw_gzGhvF8ELyVrkSaK9PVrchHDV7xkZAuztLmXROlx66Kz82udVu5h7ol24-vjQVMMcG-Gy423C4")'}}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                      <div className="flex justify-between items-end text-white mb-2">
                        <div className="flex flex-col">
                          <span className="text-2xl font-bold font-display">856</span>
                          <span className="text-xs text-slate-300 uppercase tracking-wide">Views</span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-2xl font-bold text-green-400 font-display">8</span>
                          <span className="text-xs text-slate-300 uppercase tracking-wide">Leads</span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md rounded px-2 py-1 text-white text-xs font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">smart_display</span>
                      Reels
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3 truncate">Why Rent When You Can Buy?</h4>
                    <button className="w-full py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-base">share</span>
                      Share Again
                    </button>
                  </div>
                </div>
                {/* Published Card 3 */}
                <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden hover:shadow-lg transition-all">
                  <div className="aspect-[9/16] bg-cover bg-center relative" data-alt="Person checking phone" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA3GO0QMKcGBW2ZuSyzjGdO5aatL_LuQeBgpOaTFuVN31FPnr69yUDfRv0ehg9eL-MVZYT7u72WRPWBm38-vGD_paVuIYSEFqIOQ-iIrciHRMsZAFWclPyzyApTkH1XNPszA3ULfiD3bnFHs03H2uGdgWNW0lA22Q5Gc4xIYqKnnhyo4tPA8TD3FyLlQUZ2q2Lh2b6d2LELFadUN37yCpMkw0JXMAGrBuw7u4tvPyY3HDIvbc9rZltFnbecrOpCAe1VLuEiIfS2gKo")'}}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                      <div className="flex justify-between items-end text-white mb-2">
                        <div className="flex flex-col">
                          <span className="text-2xl font-bold font-display">3.4k</span>
                          <span className="text-xs text-slate-300 uppercase tracking-wide">Views</span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-2xl font-bold text-green-400 font-display">21</span>
                          <span className="text-xs text-slate-300 uppercase tracking-wide">Leads</span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md rounded px-2 py-1 text-white text-xs font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">play_circle</span>
                      Shorts
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3 truncate">Stop Waiting for Prices to Drop</h4>
                    <button className="w-full py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-base">share</span>
                      Share Again
                    </button>
                  </div>
                </div>
                {/* View All Placeholder */}
                <div className="group bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center p-6 text-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                  <div className="w-12 h-12 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-400 mb-3 shadow-sm">
                    <span className="material-symbols-outlined">grid_view</span>
                  </div>
                  <h4 className="font-bold text-slate-700 dark:text-slate-300">View All Content</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">Access your full library</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      {/* Right Sidebar (Market Intelligence) */}
      <aside className="w-80 bg-white dark:bg-background-dark border-l border-slate-200 dark:border-slate-800 h-screen sticky top-0 hidden 2xl:flex flex-col overflow-y-auto">
        <div className="p-6">
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-5">Market Intelligence</h3>
          {/* Rates Widget */}
          <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-6 border border-slate-100 dark:border-slate-700">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-slate-900 dark:text-white">Current Rates</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Daily Avg</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">30-Year Fixed</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-white font-display">7.12%</span>
                </div>
                <div className="flex items-center text-red-500 bg-red-50 dark:bg-red-900/20 px-1.5 py-0.5 rounded text-xs font-bold">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  +0.05%
                </div>
              </div>
              <div className="w-full h-px bg-slate-200 dark:bg-slate-700"></div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">15-Year Fixed</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-white font-display">6.45%</span>
                </div>
                <div className="flex items-center text-green-500 bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded text-xs font-bold">
                  <span className="material-symbols-outlined text-sm">trending_down</span>
                  -0.02%
                </div>
              </div>
            </div>
            <button className="w-full mt-3 py-1.5 text-xs text-primary font-bold hover:underline text-center">View Rate Sheet</button>
          </div>
          {/* News Ticker */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-slate-400 text-sm">feed</span>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Mortgage News</h4>
            </div>
            <div className="space-y-3">
              <a className="block group" href="#">
                <span className="text-[10px] text-slate-400 font-semibold uppercase">1 hour ago</span>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors leading-snug mt-0.5">Existing home sales dropped 2% in September, NAR reports.</p>
              </a>
              <a className="block group" href="#">
                <span className="text-[10px] text-slate-400 font-semibold uppercase">4 hours ago</span>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors leading-snug mt-0.5">Inflation data shows cooling trend, markets react positively.</p>
              </a>
              <a className="block group" href="#">
                <span className="text-[10px] text-slate-400 font-semibold uppercase">Yesterday</span>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors leading-snug mt-0.5">Freddie Mac: Mortgage application volume holds steady despite rate volatility.</p>
              </a>
            </div>
          </div>
          {/* Top Scripts */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-slate-400 text-sm">leaderboard</span>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Top Performing Scripts</h4>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer group">
                <span className="text-lg font-bold text-slate-300 group-hover:text-primary font-display">01</span>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">The &quot;Buy Down&quot; Strategy</span>
                  <span className="text-xs text-slate-400">Used by 42 LOs this week</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer group">
                <span className="text-lg font-bold text-slate-300 group-hover:text-primary font-display">02</span>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Rent vs Buy 2024</span>
                  <span className="text-xs text-slate-400">High engagement on IG</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer group">
                <span className="text-lg font-bold text-slate-300 group-hover:text-primary font-display">03</span>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Renovation Loan Basics</span>
                  <span className="text-xs text-slate-400">Trending topic</span>
                </div>
              </div>
            </div>
          </div>
          {/* Ad / Promo Box */}
          <div className="mt-auto bg-gradient-to-br from-primary to-blue-600 rounded-xl p-4 text-white">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mb-3 backdrop-blur-sm">
              <span className="material-symbols-outlined">school</span>
            </div>
            <h4 className="font-bold text-lg leading-tight mb-1">Webinar Tomorrow</h4>
            <p className="text-blue-100 text-sm mb-3">Mastering Video SEO for Loan Officers.</p>
            <button className="w-full bg-white text-primary text-sm font-bold py-2 rounded-lg hover:bg-blue-50 transition-colors">Register Free</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
