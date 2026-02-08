import React from 'react';
import Link from 'next/link';

export default function AnalyticsPage() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white transition-colors duration-200">
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-[#1a2632] border-r border-slate-200 dark:border-slate-700 h-full justify-between">
        <div className="p-6 flex flex-col gap-8">
          {/* User Profile / Brand */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full bg-cover bg-center border-2 border-primary" data-alt="Professional loan officer portrait" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDkwdaDHUqpFn4ZaUds37o3KpcwCLjXnKnLnRUE2VmPYSf3le-fu6lcSwS5pW5EtwOsLHJPFknrRUQEjw49Upw4foAq9oFL_1WxDEgpgWotv1J0UnNXBYla7ZlbnSr-tDWbLentsXU2KMVBDSyZVoLbcqje40zgKsyGEkZFlKWpVS5rNlye4DR8lMrXUFtBc0NLoGTEnxfkthLpsDCxRCMoczUFl6WFTHMMASMsmPop29o7bkSGHH5UIuGOZU313PQyOhy0a8zJV2k")'}}>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-slate-900 dark:text-white text-base font-bold leading-tight">LO Analytics</h1>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Mortgage Pro Suite</p>
            </div>
          </div>
          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            <Link className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="/dashboard">
              <span className="material-symbols-outlined">dashboard</span>
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="/content-intelligence">
              <span className="material-symbols-outlined">campaign</span>
              <span className="text-sm font-medium">Campaigns</span>
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="/video-hub">
              <span className="material-symbols-outlined">smart_display</span>
              <span className="text-sm font-medium">Videos</span>
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="/lead-capture">
              <span className="material-symbols-outlined">group</span>
              <span className="text-sm font-medium">Leads</span>
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary dark:text-blue-400" href="/analytics">
              <span className="material-symbols-outlined fill-1">bar_chart</span>
              <span className="text-sm font-bold">Analytics</span>
            </Link>
            <Link className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="/brand-manager">
              <span className="material-symbols-outlined">settings</span>
              <span className="text-sm font-medium">Settings</span>
            </Link>
          </nav>
        </div>
        {/* Bottom Action */}
        <div className="p-6 border-t border-slate-200 dark:border-slate-700">
          <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <span className="material-symbols-outlined text-lg">logout</span>
            Sign Out
          </button>
        </div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-full p-4 md:p-8 lg:px-12 xl:px-16">
        <div className="max-w-7xl mx-auto flex flex-col gap-8 pb-10">
          {/* Header Section */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Executive Performance &amp; ROI</h2>
              <p className="text-slate-500 dark:text-slate-400 text-base font-medium">Welcome back, Michael. Here is your performance overview for October.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <select className="appearance-none bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 py-2.5 pl-4 pr-10 rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary shadow-sm cursor-pointer">
                  <option>Last 30 Days</option>
                  <option>This Quarter</option>
                  <option>Year to Date</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none text-lg">expand_more</span>
              </div>
              <button className="bg-primary hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-bold shadow-md shadow-blue-900/10 flex items-center gap-2 transition-colors">
                <span className="material-symbols-outlined text-lg">download</span>
                Export Report
              </button>
            </div>
          </header>
          {/* KPI Cards Row */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white dark:bg-[#1a2632] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-8 -mt-8 pointer-events-none group-hover:bg-primary/10 transition-colors"></div>
              <div className="flex flex-col h-full justify-between">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">Total Origination Value</p>
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <span className="material-symbols-outlined text-xl">payments</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">$1.2M</h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="flex items-center text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded text-xs font-bold">
                      <span className="material-symbols-outlined text-sm">trending_up</span>
                      12%
                    </span>
                    <span className="text-slate-400 text-xs font-medium">vs last month</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Card 2 */}
            <div className="bg-white dark:bg-[#1a2632] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group hover:border-secondary/50 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full -mr-8 -mt-8 pointer-events-none group-hover:bg-secondary/10 transition-colors"></div>
              <div className="flex flex-col h-full justify-between">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">Total Leads Generated</p>
                  <div className="bg-secondary/10 p-2 rounded-lg text-secondary">
                    <span className="material-symbols-outlined text-xl">group_add</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">45</h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="flex items-center text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded text-xs font-bold">
                      <span className="material-symbols-outlined text-sm">trending_up</span>
                      5%
                    </span>
                    <span className="text-slate-400 text-xs font-medium">vs last month</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Card 3 */}
            <div className="bg-white dark:bg-[#1a2632] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group hover:border-blue-400/50 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100/50 dark:bg-blue-900/20 rounded-full -mr-8 -mt-8 pointer-events-none group-hover:bg-blue-200/50 dark:group-hover:bg-blue-800/20 transition-colors"></div>
              <div className="flex flex-col h-full justify-between">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">View-to-Lead Conv.</p>
                  <div className="bg-slate-100 dark:bg-slate-700 p-2 rounded-lg text-slate-600 dark:text-slate-300">
                    <span className="material-symbols-outlined text-xl">ads_click</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">3.8%</h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="flex items-center text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded text-xs font-bold">
                      <span className="material-symbols-outlined text-sm">trending_up</span>
                      1.2%
                    </span>
                    <span className="text-slate-400 text-xs font-medium">vs last month</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Chart Section */}
          <section className="bg-white dark:bg-[#1a2632] rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Lead Growth Velocity</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Daily lead generation tracking for October</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary"></span>
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Leads</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-600"></span>
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Projected</span>
                </div>
              </div>
            </div>
            {/* Chart Graphic */}
            <div className="relative w-full h-[300px] flex flex-col justify-end pb-8">
              {/* Grid Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8">
                <div className="w-full border-t border-slate-100 dark:border-slate-700/50 border-dashed"></div>
                <div className="w-full border-t border-slate-100 dark:border-slate-700/50 border-dashed"></div>
                <div className="w-full border-t border-slate-100 dark:border-slate-700/50 border-dashed"></div>
                <div className="w-full border-t border-slate-100 dark:border-slate-700/50 border-dashed"></div>
                <div className="w-full border-t border-slate-200 dark:border-slate-600"></div> {/* Baseline */}
              </div>
              {/* SVG Line Chart */}
              <svg className="absolute inset-0 w-full h-[calc(100%-2rem)] overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                {/* Gradient Defs */}
                <defs>
                  <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#0f61b3" stopOpacity="0.2"></stop>
                    <stop offset="100%" stopColor="#0f61b3" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                {/* Area Fill */}
                <path d="M0,80 Q10,75 20,60 T40,50 T60,30 T80,35 T100,20 V100 H0 Z" fill="url(#chartGradient)"></path>
                {/* Line Stroke */}
                <path d="M0,80 Q10,75 20,60 T40,50 T60,30 T80,35 T100,20" fill="none" stroke="#0f61b3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.5"></path>
                {/* Interactive Points (Decorational) */}
                <circle cx="20" cy="60" fill="#fff" r="1" stroke="#0f61b3" strokeWidth="0.5"></circle>
                <circle cx="40" cy="50" fill="#fff" r="1" stroke="#0f61b3" strokeWidth="0.5"></circle>
                <circle cx="60" cy="30" fill="#fff" r="1.5" stroke="#D4AF37" strokeWidth="0.5"></circle> {/* Highlight point with gold */}
                <circle cx="80" cy="35" fill="#fff" r="1" stroke="#0f61b3" strokeWidth="0.5"></circle>
                <circle cx="100" cy="20" fill="#fff" r="1" stroke="#0f61b3" strokeWidth="0.5"></circle>
              </svg>
              {/* Tooltip (Simulated) */}
              <div className="absolute left-[60%] top-[20%] -translate-x-1/2 bg-slate-900 text-white text-xs py-1 px-2 rounded shadow-lg pointer-events-none hidden md:block z-10">
                <div className="font-bold">Oct 18</div>
                <div className="text-slate-300">12 New Leads</div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 w-2 h-2 bg-slate-900 rotate-45"></div>
              </div>
            </div>
            {/* X-Axis Labels */}
            <div className="flex justify-between text-xs font-semibold text-slate-400 dark:text-slate-500 pt-2 border-t border-transparent">
              <span>Oct 1</span>
              <span>Oct 7</span>
              <span>Oct 14</span>
              <span>Oct 21</span>
              <span>Oct 28</span>
            </div>
          </section>
          {/* Bottom List Section */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Top Performing Insights</h3>
              <a className="text-sm font-semibold text-primary hover:text-blue-700 dark:hover:text-blue-400 flex items-center gap-1" href="#">
                View All Reports
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </a>
            </div>
            <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                      <th className="px-6 py-4">Topic Name</th>
                      <th className="px-6 py-4">Est. Revenue</th>
                      <th className="px-6 py-4 text-center">Leads Generated</th>
                      <th className="px-6 py-4 text-center">Engagement</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50 text-sm">
                    {/* Row 1 */}
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded bg-blue-100 dark:bg-blue-900/30 text-primary flex items-center justify-center font-bold text-xs">01</div>
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 dark:text-white">FHA Rate Drop Update</span>
                            <span className="text-xs text-slate-500">Market News • Video Campaign</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-900 dark:text-white">$450,000</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
                          12 Leads
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full mx-auto overflow-hidden">
                          <div className="h-full bg-secondary w-[85%] rounded-full"></div>
                        </div>
                        <span className="text-xs text-slate-400 mt-1 block">High Interest</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-primary transition-colors">
                          <span className="material-symbols-outlined">more_vert</span>
                        </button>
                      </td>
                    </tr>
                    {/* Row 2 */}
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 flex items-center justify-center font-bold text-xs">02</div>
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 dark:text-white">2024 Housing Market Forecast</span>
                            <span className="text-xs text-slate-500">Education • Blog Post</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-900 dark:text-white">$320,000</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 font-bold text-xs">
                          8 Leads
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full mx-auto overflow-hidden">
                          <div className="h-full bg-primary w-[65%] rounded-full"></div>
                        </div>
                        <span className="text-xs text-slate-400 mt-1 block">Avg. Interest</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-primary transition-colors">
                          <span className="material-symbols-outlined">more_vert</span>
                        </button>
                      </td>
                    </tr>
                    {/* Row 3 */}
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 flex items-center justify-center font-bold text-xs">03</div>
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 dark:text-white">First-Time Buyer Grants</span>
                            <span className="text-xs text-slate-500">Program Info • Email Blast</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-900 dark:text-white">$150,000</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 font-bold text-xs">
                          5 Leads
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full mx-auto overflow-hidden">
                          <div className="h-full bg-primary w-[40%] rounded-full"></div>
                        </div>
                        <span className="text-xs text-slate-400 mt-1 block">Moderate Interest</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-primary transition-colors">
                          <span className="material-symbols-outlined">more_vert</span>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 text-center">
                <button className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">Load More Insights</button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
