import React from 'react';
import Link from 'next/link';

export default function ComplianceQueuePage() {
  return (
    <div className="bg-surface-light text-text-main antialiased min-h-screen flex flex-col font-display selection:bg-accent selection:text-white">
      <header className="w-full bg-white border-b border-border-light sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3">
              <div className="size-9 text-accent flex items-center justify-center bg-navy-dark rounded shadow-sm">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 4L4 44H44L24 4Z" fill="currentColor" opacity="0.5"></path>
                  <path d="M24 14L10 42H38L24 14Z" fill="#cba660"></path>
                </svg>
              </div>
              <div>
                <h2 className="text-navy-dark text-lg font-bold font-serif leading-none tracking-tight">Premier Mortgage</h2>
                <span className="text-[9px] uppercase tracking-[0.2em] text-accent font-bold mt-0.5 block">Compliance Portal</span>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-1">
              <Link className="px-4 py-2 text-sm font-medium text-text-sub hover:text-navy-dark hover:bg-surface-light rounded-md transition-colors" href="/command-hub">Dashboard</Link>
              <Link className="px-4 py-2 text-sm font-bold text-navy-dark bg-surface-light rounded-md transition-colors" href="/compliance-queue">Queue</Link>
              <Link className="px-4 py-2 text-sm font-medium text-text-sub hover:text-navy-dark hover:bg-surface-light rounded-md transition-colors" href="#">Audit Logs</Link>
              <Link className="px-4 py-2 text-sm font-medium text-text-sub hover:text-navy-dark hover:bg-surface-light rounded-md transition-colors" href="/brand-manager">Settings</Link>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <span className="absolute top-0 right-0 size-2 bg-danger rounded-full ring-2 ring-white"></span>
              <button className="text-text-sub hover:text-navy-dark transition-colors">
                <span className="material-symbols-outlined">notifications</span>
              </button>
            </div>
            <div className="h-6 w-px bg-border-light"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-navy-dark">Sarah Jenkins</p>
                <p className="text-xs text-text-sub">Chief Compliance Officer</p>
              </div>
              <div className="size-9 rounded-full bg-navy-light text-white flex items-center justify-center font-serif font-bold border-2 border-white shadow-sm ring-1 ring-border-light">
                SJ
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-2xl font-serif font-semibold text-navy-dark">Review Queue</h1>
            <p className="text-sm text-text-sub mt-1">Manage pending video approvals and compliance flags.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white px-5 py-3 rounded-lg border border-border-light shadow-soft flex items-center gap-4 min-w-[160px]">
              <div className="size-10 rounded-full bg-navy-dark/5 flex items-center justify-center text-navy-dark">
                <span className="material-symbols-outlined">pending_actions</span>
              </div>
              <div>
                <p className="text-xs text-text-sub font-medium uppercase tracking-wider">Pending</p>
                <p className="text-xl font-bold text-navy-dark">24</p>
              </div>
            </div>
            <div className="bg-white px-5 py-3 rounded-lg border border-border-light shadow-soft flex items-center gap-4 min-w-[160px]">
              <div className="size-10 rounded-full bg-warning/10 flex items-center justify-center text-warning">
                <span className="material-symbols-outlined">flag</span>
              </div>
              <div>
                <p className="text-xs text-text-sub font-medium uppercase tracking-wider">Flagged</p>
                <p className="text-xl font-bold text-navy-dark">5</p>
              </div>
            </div>
            <div className="bg-white px-5 py-3 rounded-lg border border-border-light shadow-soft flex items-center gap-4 min-w-[160px]">
              <div className="size-10 rounded-full bg-success/10 flex items-center justify-center text-success">
                <span className="material-symbols-outlined">check_circle</span>
              </div>
              <div>
                <p className="text-xs text-text-sub font-medium uppercase tracking-wider">Approved</p>
                <p className="text-xl font-bold text-navy-dark">142</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-t-xl border border-border-light p-4 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-80">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-text-sub text-lg">search</span>
              </span>
              <input className="block w-full pl-10 pr-3 py-2 border border-border-light rounded-md leading-5 bg-surface-light placeholder-text-sub focus:outline-none focus:ring-1 focus:ring-navy-dark focus:border-navy-dark sm:text-sm" placeholder="Search by LO Name, NMLS, or ID..." type="text" />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 border border-border-light rounded-md bg-white text-sm font-medium text-text-main hover:bg-surface-light transition-colors">
              <span className="material-symbols-outlined text-lg">filter_list</span>
              Filters
            </button>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button className="flex items-center gap-2 px-4 py-2 bg-navy-dark text-white text-sm font-medium rounded-md hover:bg-navy-light transition-colors shadow-sm">
              <span className="material-symbols-outlined text-lg">play_arrow</span>
              Start Review Session
            </button>
          </div>
        </div>
        <div className="bg-white border-x border-b border-border-light rounded-b-xl overflow-hidden shadow-card">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border-light">
              <thead>
                <tr className="bg-navy-dark">
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider w-[50px]" scope="col">
                    <input className="rounded border-gray-400 text-accent focus:ring-accent bg-transparent" type="checkbox" />
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider" scope="col">Video Title / ID</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider" scope="col">Loan Officer</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider" scope="col">Submission Date</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider" scope="col">AI Risk Score</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider" scope="col">Status</th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-white uppercase tracking-wider" scope="col">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-border-light">
                <tr className="hover:bg-surface-hover transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input className="rounded border-border-light text-navy-dark focus:ring-navy-dark" type="checkbox" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-16 bg-gray-200 rounded overflow-hidden flex-shrink-0 relative mr-4">
                        <div className="absolute inset-0 bg-navy-light/10 flex items-center justify-center">
                          <span className="material-symbols-outlined text-navy-dark text-lg">play_circle</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy-dark">Weekly Market Update</div>
                        <div className="text-xs text-text-sub font-mono">ID: #VID-9928-AX</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-slate-200 flex-shrink-0 mr-3 overflow-hidden">
                        <div className="w-full h-full bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCAnYkadOx8p-p1alkVZVXbdxzRlZP8LsyESi5eq3lr4aNMExXfd9NdThXQ8ExjmIxxKvfFNGk6LzC0CynPNUUeIzepS8vWIW9vjb_b8ac-9YzyoJcE-18whB9npZSzmhQkn1k9D-Bp8-S8TNBlCxXBD5GC2WJ0hDVgxZSkk7F9K1Xznv0CwhgVOX9V8V7Fm68UZtp30blWeXOffEs6Vmyn57R7o59szvJirTqRKnAiKmx_VXk6LxmwFmcdIS4mBFRFdIjF3AWn8ZE")'}}></div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-navy-dark">Alex Morgan</div>
                        <div className="text-xs text-text-sub">NMLS #882910</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-sub">
                    Oct 24, 2023 <span className="text-xs ml-1 opacity-70">10:42 AM</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-success h-2 rounded-full" style={{width: '15%'}}></div>
                      </div>
                      <span className="text-xs font-bold text-success">Low (15%)</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-1.5"></span>
                      In Queue
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-navy-dark hover:text-accent font-bold">Review</button>
                  </td>
                </tr>
                <tr className="hover:bg-surface-hover transition-colors bg-red-50/30">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input className="rounded border-border-light text-navy-dark focus:ring-navy-dark" type="checkbox" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-16 bg-gray-200 rounded overflow-hidden flex-shrink-0 relative mr-4">
                        <div className="absolute inset-0 bg-navy-light/10 flex items-center justify-center">
                          <span className="material-symbols-outlined text-navy-dark text-lg">play_circle</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy-dark">Client Refi Options</div>
                        <div className="text-xs text-text-sub font-mono">ID: #VID-8821-BC</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-slate-200 flex-shrink-0 mr-3 flex items-center justify-center text-xs font-bold text-navy-dark">
                        JL
                      </div>
                      <div>
                        <div className="text-sm font-medium text-navy-dark">James Liu</div>
                        <div className="text-xs text-text-sub">NMLS #442109</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-sub">
                    Oct 23, 2023 <span className="text-xs ml-1 opacity-70">04:15 PM</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-danger h-2 rounded-full" style={{width: '85%'}}></div>
                      </div>
                      <span className="text-xs font-bold text-danger">High (85%)</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-1.5"></span>
                      Flagged
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-navy-dark hover:text-accent font-bold">Review</button>
                  </td>
                </tr>
                <tr className="hover:bg-surface-hover transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input className="rounded border-border-light text-navy-dark focus:ring-navy-dark" type="checkbox" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-16 bg-gray-200 rounded overflow-hidden flex-shrink-0 relative mr-4">
                        <div className="absolute inset-0 bg-navy-light/10 flex items-center justify-center">
                          <span className="material-symbols-outlined text-navy-dark text-lg">play_circle</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy-dark">Q4 Rate Predictions</div>
                        <div className="text-xs text-text-sub font-mono">ID: #VID-7734-XY</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-slate-200 flex-shrink-0 mr-3 overflow-hidden">
                        <div className="w-full h-full bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBCiAmWUIjyNLgaEmCfAdEt70kxaTXXInYxYyc5XLsJ6APTuasshztBB-oIWvxL0R767_PMqAqpbo8x4HnIZvenoYL5mpQHGuQq1ySF1bgSGz1k8o1x05S1h9pUW9rUDXeiHFjgpf8MEV_Jy_EbxQv7ABOKiI6DAhKQ_GvMvIEGrNlDLNQvkM7weiBECvmiFrXzFT6jVsXYIyC2cafmZl9bW0MKnZd8_cB9QiH8Vslt0zowYQxnC-AvQEjZ70tS4Kn01O9d1reJavc")'}}></div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-navy-dark">Elena Rodriguez</div>
                        <div className="text-xs text-text-sub">NMLS #998210</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-sub">
                    Oct 23, 2023 <span className="text-xs ml-1 opacity-70">02:30 PM</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-success h-2 rounded-full" style={{width: '5%'}}></div>
                      </div>
                      <span className="text-xs font-bold text-success">Low (5%)</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-1.5"></span>
                      In Queue
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-navy-dark hover:text-accent font-bold">Review</button>
                  </td>
                </tr>
                <tr className="hover:bg-surface-hover transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input className="rounded border-border-light text-navy-dark focus:ring-navy-dark" type="checkbox" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-16 bg-gray-200 rounded overflow-hidden flex-shrink-0 relative mr-4">
                        <div className="absolute inset-0 bg-navy-light/10 flex items-center justify-center">
                          <span className="material-symbols-outlined text-navy-dark text-lg">play_circle</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy-dark">Intro to FHA Loans</div>
                        <div className="text-xs text-text-sub font-mono">ID: #VID-6621-MM</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-slate-200 flex-shrink-0 mr-3 flex items-center justify-center text-xs font-bold text-navy-dark">
                        MR
                      </div>
                      <div>
                        <div className="text-sm font-medium text-navy-dark">Marcus Reed</div>
                        <div className="text-xs text-text-sub">NMLS #332190</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-sub">
                    Oct 23, 2023 <span className="text-xs ml-1 opacity-70">11:15 AM</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-warning h-2 rounded-full" style={{width: '45%'}}></div>
                      </div>
                      <span className="text-xs font-bold text-warning">Medium (45%)</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-1.5"></span>
                      In Queue
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-navy-dark hover:text-accent font-bold">Review</button>
                  </td>
                </tr>
                <tr className="hover:bg-surface-hover transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input className="rounded border-border-light text-navy-dark focus:ring-navy-dark" type="checkbox" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-16 bg-gray-200 rounded overflow-hidden flex-shrink-0 relative mr-4">
                        <div className="absolute inset-0 bg-navy-light/10 flex items-center justify-center">
                          <span className="material-symbols-outlined text-navy-dark text-lg">play_circle</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy-dark">VA Loan Benefits</div>
                        <div className="text-xs text-text-sub font-mono">ID: #VID-5511-VA</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-slate-200 flex-shrink-0 mr-3 flex items-center justify-center text-xs font-bold text-navy-dark">
                        SJ
                      </div>
                      <div>
                        <div className="text-sm font-medium text-navy-dark">Sarah Jenkins</div>
                        <div className="text-xs text-text-sub">NMLS #776543</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-sub">
                    Oct 23, 2023 <span className="text-xs ml-1 opacity-70">09:00 AM</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-success h-2 rounded-full" style={{width: '10%'}}></div>
                      </div>
                      <span className="text-xs font-bold text-success">Low (10%)</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-1.5"></span>
                      In Queue
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-navy-dark hover:text-accent font-bold">Review</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-border-light sm:px-6">
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-text-sub">
                  Showing <span className="font-bold text-navy-dark">1</span> to <span className="font-bold text-navy-dark">5</span> of <span className="font-bold text-navy-dark">24</span> results
                </p>
              </div>
              <div>
                <nav aria-label="Pagination" className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                  <a className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-border-light bg-white text-sm font-medium text-text-sub hover:bg-surface-light" href="#">
                    <span className="sr-only">Previous</span>
                    <span className="material-symbols-outlined text-lg">chevron_left</span>
                  </a>
                  <a aria-current="page" className="z-10 bg-navy-dark border-navy-dark text-white relative inline-flex items-center px-4 py-2 border text-sm font-bold" href="#">1</a>
                  <a className="bg-white border-border-light text-text-sub hover:bg-surface-light relative inline-flex items-center px-4 py-2 border text-sm font-medium" href="#">2</a>
                  <a className="bg-white border-border-light text-text-sub hover:bg-surface-light relative inline-flex items-center px-4 py-2 border text-sm font-medium" href="#">3</a>
                  <span className="relative inline-flex items-center px-4 py-2 border border-border-light bg-white text-sm font-medium text-text-sub">...</span>
                  <a className="bg-white border-border-light text-text-sub hover:bg-surface-light relative inline-flex items-center px-4 py-2 border text-sm font-medium" href="#">5</a>
                  <a className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-border-light bg-white text-sm font-medium text-text-sub hover:bg-surface-light" href="#">
                    <span className="sr-only">Next</span>
                    <span className="material-symbols-outlined text-lg">chevron_right</span>
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-between items-center text-xs text-text-sub">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm text-navy-dark">history</span> Last synced: 2 mins ago</span>
            <span className="h-3 w-px bg-border-light"></span>
            <a className="hover:text-navy-dark transition-colors" href="#">Download CSV Report</a>
          </div>
        </div>
      </main>
      <footer className="bg-white border-t border-border-light py-8 mt-auto">
        <div className="max-w-[1600px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="size-6 text-navy-dark flex items-center justify-center opacity-70">
              <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4L4 44H44L24 4Z" fill="currentColor" opacity="0.5"></path>
                <path d="M24 14L10 42H38L24 14Z" fill="currentColor"></path>
              </svg>
            </div>
            <p className="text-xs text-text-sub font-medium">© 2024 Premier Mortgage Compliance.</p>
          </div>
          <div className="flex gap-6 text-xs text-text-sub font-medium">
            <a className="hover:text-navy-dark" href="#">Help Center</a>
            <a className="hover:text-navy-dark" href="#">System Status</a>
            <a className="hover:text-navy-dark" href="#">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
