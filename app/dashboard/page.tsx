import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function DashboardPage() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 antialiased">
      {/* Sidebar */}
      <div className="hidden lg:flex w-72 flex-col bg-slate-50 dark:bg-[#15202b] border-r border-slate-200 dark:border-slate-800 h-full">
        <div className="flex flex-col h-full justify-between p-4">
          <div className="flex flex-col gap-6">
            {/* User Profile */}
            <div className="flex gap-3 items-center px-2">
              <div className="relative size-10 rounded-full ring-2 ring-primary/20 overflow-hidden shrink-0">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkCNFxHR7V0mnum69qZ6aCMAXQzRRnVUIiKa3Pa_j6Er42wpaUkErGfHJEqMer_LpJDGRhSHWTCkbiJLrD-RWE5IO0Q95n0YC9CVa42RtbPjaZ5k_b9frWf7NisNVG_1frVv7S_SIrDJ7evFt6IBqagZfv9k22fOpHfAzqREvRioo3KdEt8TBm3-NfD067qegXE7_Q3F5GskvgbXRqRf-qdNaEzGBOWje4qkMJxItn4mN1gar2dBy7lP2qiI-AQu3R0NUrY3oWUi4"
                  alt="Portrait of a professional loan officer"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="flex flex-col">
                <h1 className="text-slate-900 dark:text-slate-100 text-sm font-bold leading-tight">Michael Scott</h1>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Loan Officer Portal</p>
              </div>
            </div>
            {/* Navigation */}
            <nav className="flex flex-col gap-1">
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary dark:text-blue-400 group transition-colors" href="/dashboard">
                <span className="material-symbols-outlined filled text-[20px]">dashboard</span>
                <span className="text-sm font-semibold">Dashboard</span>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="#">
                <span className="material-symbols-outlined text-[20px]">video_library</span>
                <span className="text-sm font-medium">My Videos</span>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="#">
                <span className="material-symbols-outlined text-[20px]">group</span>
                <span className="text-sm font-medium">Leads</span>
                <span className="ml-auto bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-bold px-2 py-0.5 rounded-full">12</span>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="#">
                <span className="material-symbols-outlined text-[20px]">bar_chart</span>
                <span className="text-sm font-medium">Analytics</span>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="#">
                <span className="material-symbols-outlined text-[20px]">settings</span>
                <span className="text-sm font-medium">Settings</span>
              </Link>
            </nav>
          </div>
          {/* Create Button */}
          <Link href="/script-lab" className="flex w-full items-center justify-center gap-2 rounded-lg h-10 px-4 bg-primary hover:bg-blue-600 text-white transition-all shadow-md shadow-primary/20">
            <span className="material-symbols-outlined text-[20px]">videocam</span>
            <span className="text-sm font-bold">New Video</span>
          </Link>
        </div>
      </div>
      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto bg-background-light dark:bg-background-dark">
        <div className="max-w-6xl mx-auto p-6 lg:p-10 flex flex-col gap-8">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Growth &amp; Revenue</h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium">Track your origination pipeline and video performance.</p>
            </div>
            <div className="flex items-center gap-2 bg-white dark:bg-[#1e2936] rounded-lg px-3 py-1.5 border border-slate-200 dark:border-slate-700 shadow-sm">
              <span className="material-symbols-outlined text-slate-400 text-[18px]">calendar_today</span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">October 2023</span>
              <span className="material-symbols-outlined text-slate-400 text-[18px]">expand_more</span>
            </div>
          </div>
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Revenue Metric */}
            <div className="bg-white dark:bg-[#1e2936] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-primary text-[80px]">attach_money</span>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-slate-500 dark:text-slate-400 font-semibold text-sm uppercase tracking-wider">Potential Revenue Generated</h3>
                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span> +12%
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">$142,500</span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Based on <span className="font-bold text-slate-700 dark:text-slate-300">15 active leads</span> in pipeline</p>
            </div>
            {/* Reach Metric */}
            <div className="bg-white dark:bg-[#1e2936] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-indigo-500 text-[80px]">public</span>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-slate-500 dark:text-slate-400 font-semibold text-sm uppercase tracking-wider">Total Video Reach</h3>
                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span> +15%
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">12.4k</span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Unique viewers across all platforms</p>
            </div>
          </div>
          {/* Split Content: Tracker & Stories */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Origination Tracker Table */}
            <div className="xl:col-span-2 bg-white dark:bg-[#1e2936] rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col">
              <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Origination Tracker</h3>
                <button className="text-primary text-sm font-semibold hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 dark:bg-[#15202b] text-slate-500 dark:text-slate-400 text-xs uppercase font-semibold">
                    <tr>
                      <th className="px-6 py-4">Video Content</th>
                      <th className="px-6 py-4">Published</th>
                      <th className="px-6 py-4">Inquiries</th>
                      <th className="px-6 py-4 text-right">Est. Volume</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700 text-sm">
                    <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded bg-slate-200 dark:bg-slate-700 overflow-hidden shrink-0">
                            <Image
                              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwZ6WRzNHYri-VSIczsT2f8817d0AtI1Hnn5i8tauobdyNBq_jWGJ6JZDMUhfStNrc5AhZ5qjx0SptEfK48SEULp5s7b5Q0v8JjO6cFZvV8tt5j9OqEKDunqFFPcFBVipmZi3-T1dWta2ZVM5PiZl0PKRU8QoTywj3eaMYqOwvsJ6VYUNfOmPmgGxRv4CsusN4YWm7GBAgVshLUQGkspNZn2NWVGWr-BAjnup2E06AzfYa9cU7AYc39-e-gahUOSDV6WvvaFU2_Ac"
                              alt="Modern house exterior thumbnail"
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </div>
                          <span className="font-bold text-slate-900 dark:text-slate-200">First-Time Buyer Guide</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400">Oct 12</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                          3 Active
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-slate-900 dark:text-slate-200">$1.2M</td>
                    </tr>
                    <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded bg-slate-200 dark:bg-slate-700 overflow-hidden shrink-0">
                            <Image
                              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA60YJVFsiWjMmI4hFCNX1gp_TmXDSJgI8uqXmCm96iCiknyCqCknvdjj2omDVQRxAJhz9AVc_5_bcXbvbE-ef4Ato2dO6XBTux6rI6m-8PyLxgEioLHziLutk846Qk82iYL3WxAhYSlIIQ8PU94FidqGDhNAp3gbtw9TAkAW1-CiZlMt_-hQKZGYf2iOG1AMhzlraCPtyFFGosjNE9E5o68zVLWg6wFOeKR-qM5I6Vy4jSdUOptxQ9kj8vBs3chERsv07tM73uU5o"
                              alt="Financial document thumbnail"
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </div>
                          <span className="font-bold text-slate-900 dark:text-slate-200">Rates Update: Fall &#39;23</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400">Oct 08</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          5 Active
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-slate-900 dark:text-slate-200">$2.4M</td>
                    </tr>
                    <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded bg-slate-200 dark:bg-slate-700 overflow-hidden shrink-0">
                            <Image
                              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv2V3MvpDQEtMMEeOhY34Fi_-vamVH1KuBvHRyuEM3hpDAXPpsYH36lzWdqDdKBX2epBsYWfFLNdKTDnUiR6xEjXVvVuBtCxjxTi1FmbvzBbGYQPtRCn23qMoK6R2oqYo4CG_tpG1KJq0eruJ8w7Oau3aRqndNgYOxotxW16OMKlGPDTvnQkJ7KaqaGN8fP2Ste8iAysejEVm_YJUWiJrAg15rMRHDnSc5eZrAzoMXcTVKXdFx2QNBHTx8l41gDPkX3WBYTnEr7S0"
                              alt="Refinance Mythbusting"
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </div>
                          <span className="font-bold text-slate-900 dark:text-slate-200">Refinance Mythbusting</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400">Oct 01</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">
                          1 Lead
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-slate-900 dark:text-slate-200">$450k</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Success Story Card */}
            <div className="bg-white dark:bg-[#1e2936] rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col overflow-hidden">
              <div className="h-40 relative overflow-hidden">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAGlKrOT7YQl5sMz3-Etvhkux7a_bNPv9TseMK8bfNdCfef97lhrJ8v0dCArqKEZjUyFy9hZTgQW0WEbJR0MqF82xwg9X_GckcgKjJGy7T7f0tuhsd_vUEisBkrVt_APRkDC5iPLT4FTOikDZ3lou65wG8gWP0EqGRBlbfmO2JFerAq-GrUphRkdvXtZJBhbe-JHfCssmezH3n9b8kurs46w-3CQ1L-hRiZdzlmHBUFLhaDr7yDdF3_R2pNdWm3lnWvkBQtBweJZk"
                  alt="Professional woman in office smiling at laptop"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1280px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <span className="bg-primary/90 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">Success Story</span>
                  <h3 className="text-white font-bold text-lg leading-tight">Christy&#39;s Win: 3 loans from one HELOC video</h3>
                </div>
              </div>
              <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  Learn the exact script and targeting strategy Christy used to generate <span className="font-bold text-slate-900 dark:text-white">$3M in volume</span> last month using our AI tools.
                </p>
                <button className="w-full py-2.5 rounded-lg border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-sm flex items-center justify-center gap-2">
                  Read Case Study
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
          {/* Take Action Section */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-100 dark:bg-indigo-900/30 p-2 rounded-lg text-indigo-600 dark:text-indigo-400">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">AI-Suggested Actions</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Boost your pipeline with these high-converting topics.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Action Card 1 */}
              <div className="bg-gradient-to-b from-white to-slate-50 dark:from-[#1e2936] dark:to-[#15202b] p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <span className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 text-xs font-bold px-2 py-1 rounded uppercase">Trending</span>
                  <span className="text-slate-400 text-xs font-medium">Est. ROI: High</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg">HELOC Explained</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Home equity is at an all-time high. Explain how clients can tap into it.</p>
                </div>
                <Link href="/script-lab" className="mt-auto w-full py-2.5 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm shadow-primary/20">
                  <span className="material-symbols-outlined text-[18px]">videocam</span>
                  Generate &amp; Post
                </Link>
              </div>
              {/* Action Card 2 */}
              <div className="bg-gradient-to-b from-white to-slate-50 dark:from-[#1e2936] dark:to-[#15202b] p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <span className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-xs font-bold px-2 py-1 rounded uppercase">Urgent</span>
                  <span className="text-slate-400 text-xs font-medium">Est. ROI: Med</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg">Market Update: Rates</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Rates shifted yesterday. Be the first to explain what it means for buyers.</p>
                </div>
                <Link href="/script-lab" className="mt-auto w-full py-2.5 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm shadow-primary/20">
                  <span className="material-symbols-outlined text-[18px]">videocam</span>
                  Generate &amp; Post
                </Link>
              </div>
              {/* Action Card 3 */}
              <div className="bg-gradient-to-b from-white to-slate-50 dark:from-[#1e2936] dark:to-[#15202b] p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-xs font-bold px-2 py-1 rounded uppercase">Educational</span>
                  <span className="text-slate-400 text-xs font-medium">Est. ROI: Long-term</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg">Rent vs. Buy Calculator</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Walk through a scenario showing why buying now still builds wealth.</p>
                </div>
                <Link href="/script-lab" className="mt-auto w-full py-2.5 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm shadow-primary/20">
                  <span className="material-symbols-outlined text-[18px]">videocam</span>
                  Generate &amp; Post
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
