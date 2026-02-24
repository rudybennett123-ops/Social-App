import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

/**
 * Performance Optimization:
 * Replaced standard <img> tags and background images with Next.js <Image /> component.
 * This provides:
 * - Automatic image resizing and optimization (WebP/AVIF).
 * - Lazy loading by default (except for priority images).
 * - Prevention of Cumulative Layout Shift (CLS) by reserving space.
 */
export default function BrandManagerPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0d141b] dark:text-white font-display overflow-hidden h-screen flex">
      {/* Sidebar */}
      <div className="hidden lg:flex w-[280px] flex-col border-r border-[#e7edf3] dark:border-gray-800 bg-slate-50 dark:bg-[#15202b] shrink-0">
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex flex-col gap-4">
            <div className="flex gap-3 items-center mb-4">
              {/* Optimized: Replaced background image with <Image fill /> for better performance and responsiveness */}
              <div className="relative rounded-full size-12 shadow-sm border border-white overflow-hidden" data-alt="Company logo abstract">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7D2NMBPmPKVg2CtKWix4IDFjgqgddJL-mO91TiVP2cmLSeDQfGMVQyIajWSV2fxs0YYNvN48r8MAkFbYuZnBZcz_qhIIy4ZHQItNMaG_BciE7EYZqWfpPbLc0Nih9J_Be2G6fJ3ck8oTgwS8cCK9J4Mp88pIE-U6QhI4e3x-qxxZrdwF60CKxI_hXI0Qba3RpgX47AWw6cTubWSVmpDbL6hAjoYejSWQLdl1D2MZ5fbFwqq9LesaaC71C3GVQKLrL4fjs7jz4Q9k"
                  alt="Company logo abstract"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <h1 className="text-base font-bold leading-normal">Brokerage Admin</h1>
                <p className="text-[#4c739a] text-xs font-medium uppercase tracking-wider">Global Settings</p>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group" href="/command-hub">
                <span className="material-symbols-outlined text-[#4c739a] group-hover:text-primary transition-colors">dashboard</span>
                <p className="text-sm font-medium leading-normal text-[#4c739a] group-hover:text-[#0d141b] dark:group-hover:text-white transition-colors">Dashboard</p>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group" href="/video-hub">
                <span className="material-symbols-outlined text-[#4c739a] group-hover:text-primary transition-colors">groups</span>
                <p className="text-sm font-medium leading-normal text-[#4c739a] group-hover:text-[#0d141b] dark:group-hover:text-white transition-colors">Loan Officers</p>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary" href="/brand-manager">
                <span className="material-symbols-outlined text-primary fill-1">verified_user</span>
                <p className="text-sm font-bold leading-normal">Brand &amp; Compliance</p>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group" href="#">
                <span className="material-symbols-outlined text-[#4c739a] group-hover:text-primary transition-colors">settings</span>
                <p className="text-sm font-medium leading-normal text-[#4c739a] group-hover:text-[#0d141b] dark:group-hover:text-white transition-colors">Settings</p>
              </Link>
            </div>
          </div>
          <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 text-[#4c739a] hover:text-red-600 transition-colors" href="/login">
            <span className="material-symbols-outlined">logout</span>
            <p className="text-sm font-medium leading-normal">Logout</p>
          </Link>
        </div>
      </div>
      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark relative">
        {/* Header */}
        <header className="h-20 px-8 flex items-center justify-between border-b border-[#e7edf3] dark:border-gray-800 bg-white dark:bg-[#15202b] shrink-0 z-10">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0d141b] dark:text-white">Global Brand Manager</h2>
            <p className="text-sm text-[#4c739a] dark:text-gray-400">Manage visual identity and compliance for all 42 LO portals.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-6 h-10 rounded-full border border-gray-200 dark:border-gray-700 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              Discard
            </button>
            <button className="px-6 h-10 rounded-full bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">save</span>
              Save Changes
            </button>
          </div>
        </header>
        {/* Content Body */}
        <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
          {/* Left Column: Settings */}
          <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
            <div className="max-w-2xl mx-auto flex flex-col gap-8 pb-20">
              {/* Logo Section */}
              <section className="bg-white dark:bg-[#1e293b] rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Global Firm Logo</h3>
                    <p className="text-sm text-[#4c739a] mt-1">This logo appears on the header of every landing page.</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-bold rounded-full">Live</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-6 items-center">
                  <div className="w-full sm:w-1/3 aspect-video bg-[#f8fafc] dark:bg-slate-800 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center p-4 cursor-pointer hover:border-primary transition-colors group">
                    <div className="bg-white p-2 rounded-lg shadow-sm mb-3">
                      {/* Optimized: Using Next.js Image for automatic format selection and resizing */}
                      <Image
                        alt="Current Logo"
                        className="h-8 w-auto object-contain"
                        data-alt="Abstract colorful logo icon"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcOmBwuhn3n2hHP0RHnCTdzxjkhUxUhleTbk1uv-Glnn_4dqyv2GeZsixMyY-AD0PmDsV00s4jpXq9I1sWplBpVNt-0ggcmB0HyMVPN7amxuvU5cCDKVzvPCFyCjFy76_hTq2gfEecpiwjgxIuQp_uqDIozrBOz9h-Z8AMVbWSL9VfVgpCW5ssoKjNCE53DPRdokTtUVcjD-vozyW-w221wUXko8QGcaNdzH39kdL_4pGDlm9Qir5Z1JlzsfRzThJsctWYjRxT3VE"
                        width={200}
                        height={60}
                      />
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-primary font-medium">Click to replace</span>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-gray-400">info</span>
                      <span className="text-xs text-gray-500">Recommended size: 200x60px. Max 2MB. <br />Formats: PNG, SVG, JPG.</span>
                    </div>
                    <button className="w-full sm:w-auto px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">upload_file</span>
                      Upload New File
                    </button>
                  </div>
                </div>
              </section>
              {/* Colors Section */}
              <section className="bg-white dark:bg-[#1e293b] rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Brand Primary Color</h3>
                    <p className="text-sm text-[#4c739a] mt-1">Updates buttons, links, and accents across the fleet.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Color Picker</label>
                    <div className="flex items-center gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-2xl bg-gray-50 dark:bg-slate-800/50">
                      <input className="h-10 w-10 rounded-lg cursor-pointer border-0 p-0 overflow-hidden shadow-sm" id="brandColor" type="color" defaultValue="#0f61b3" />
                      <div className="flex-1">
                        <input className="w-full bg-transparent border-none text-sm font-mono font-medium focus:ring-0 p-0 text-[#0d141b] dark:text-white" spellCheck="false" type="text" defaultValue="#0F61B3" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Preset Themes</label>
                    <div className="flex gap-3">
                      <button className="w-10 h-10 rounded-full bg-[#0f61b3] ring-2 ring-offset-2 ring-[#0f61b3] dark:ring-offset-[#1e293b]"></button>
                      <button className="w-10 h-10 rounded-full bg-[#10b981] hover:ring-2 hover:ring-offset-2 hover:ring-[#10b981] dark:ring-offset-[#1e293b] transition-all"></button>
                      <button className="w-10 h-10 rounded-full bg-[#f59e0b] hover:ring-2 hover:ring-offset-2 hover:ring-[#f59e0b] dark:ring-offset-[#1e293b] transition-all"></button>
                      <button className="w-10 h-10 rounded-full bg-[#ef4444] hover:ring-2 hover:ring-offset-2 hover:ring-[#ef4444] dark:ring-offset-[#1e293b] transition-all"></button>
                    </div>
                  </div>
                </div>
              </section>
              {/* Legal Footer Section */}
              <section className="bg-white dark:bg-[#1e293b] rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Global Legal Footer</h3>
                    <p className="text-sm text-[#4c739a] mt-1">Appended to the bottom of all 42 portals. Supports Markdown.</p>
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-shadow">
                  {/* Toolbar */}
                  <div className="flex items-center gap-1 p-2 border-b border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-slate-800">
                    <button className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300">
                      <span className="material-symbols-outlined text-[20px]">format_bold</span>
                    </button>
                    <button className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300">
                      <span className="material-symbols-outlined text-[20px]">format_italic</span>
                    </button>
                    <button className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300">
                      <span className="material-symbols-outlined text-[20px]">link</span>
                    </button>
                    <div className="w-px h-4 bg-gray-300 dark:bg-gray-600 mx-2"></div>
                    <span className="text-xs font-semibold text-gray-400 px-2 uppercase">Insert Variable:</span>
                    <button className="px-2 py-1 rounded bg-white dark:bg-slate-700 border border-gray-200 dark:border-gray-600 text-xs font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-600">
                      &#123;Year&#125;
                    </button>
                    <button className="px-2 py-1 rounded bg-white dark:bg-slate-700 border border-gray-200 dark:border-gray-600 text-xs font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-600">
                      &#123;Company_Name&#125;
                    </button>
                    <button className="px-2 py-1 rounded bg-white dark:bg-slate-700 border border-gray-200 dark:border-gray-600 text-xs font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-600">
                      &#123;NMLS_ID&#125;
                    </button>
                  </div>
                  {/* Text Area */}
                  <textarea className="w-full h-40 p-4 bg-transparent border-none resize-none focus:ring-0 text-sm leading-relaxed dark:text-gray-300" placeholder="Enter legal disclaimer here..." defaultValue="© {Year} {Company_Name}. All rights reserved. NMLS ID #12345.&#10;&#10;This site is not authorized by the New York State Department of Financial Services. No mortgage loan applications for properties located in the state of New York will be accepted through this site. Equal Housing Lender."></textarea>
                </div>
              </section>
            </div>
          </div>
          {/* Right Column: Interactive Preview */}
          <div className="w-full lg:w-[480px] xl:w-[560px] bg-slate-100 dark:bg-[#0b1116] border-l border-[#e7edf3] dark:border-gray-800 flex flex-col relative shrink-0">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
            {/* Preview Header */}
            <div className="p-4 flex justify-between items-center">
              <h3 className="text-sm font-bold text-[#0d141b] dark:text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Live Preview
              </h3>
              <div className="flex bg-white dark:bg-[#15202b] rounded-lg p-1 border border-gray-200 dark:border-gray-700">
                <button className="p-1.5 rounded bg-gray-100 dark:bg-slate-700 text-primary shadow-sm">
                  <span className="material-symbols-outlined text-[18px]">desktop_mac</span>
                </button>
                <button className="p-1.5 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                  <span className="material-symbols-outlined text-[18px]">smartphone</span>
                </button>
              </div>
            </div>
            {/* Preview Window Frame */}
            <div className="flex-1 px-6 pb-6 overflow-hidden">
              <div className="w-full h-full bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col border border-gray-200/50 dark:border-gray-700">
                {/* Fake Browser Bar */}
                <div className="h-8 bg-gray-50 border-b border-gray-100 flex items-center px-3 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 mx-4 bg-white h-5 rounded border border-gray-200 text-[10px] text-gray-400 flex items-center px-2">
                    example-brokerage.com/lo/john-doe
                  </div>
                </div>
                {/* Preview Content (Iframe simulation) */}
                <div className="flex-1 overflow-y-auto preview-scroll relative">
                  {/* Hero Section Preview */}
                  <div className="relative h-64 bg-[#0f61b3] text-white p-8 flex flex-col justify-center items-center text-center" style={{backgroundColor: '#0f61b3'}}>
                    {/* User Logo Injection */}
                    <div className="absolute top-4 left-6 flex items-center gap-2">
                      <div className="bg-white p-1 rounded">
                        {/* Optimized: Replaced <img> with <Image /> to reduce CLS and serve modern formats */}
                        <Image
                          className="h-6 w-auto object-contain"
                          data-alt="Small preview logo"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_QUQRxNqdnd3XDw4NLccXl9ihSObdANBaM0ce1Pw_M8lICBRcqGb-xqnuL2CvDtfdP-h2gaKmmEYK9WHxSYkE3cUscUXMEeioD7-NX-PSom7WZlnurQOPwdcZRx_LQqfaFR5VypYNa0HP-1s7pSLjvLFgvLVhL2DF7Q71rprDL55DU88-ftxp2jbJP2xtqKA2zDgnfluvfz_fEUm9_L7Avkfeu1h94d_a3CoKIpEQaap-dCMvcACZNHzllIWkhXgqsm6kqxz2Cuc"
                          width={100}
                          height={30}
                          alt="Small preview logo"
                        />
                      </div>
                    </div>
                    <div className="absolute top-4 right-6 text-sm font-medium opacity-80">
                      NMLS #88392
                    </div>
                    <h1 className="text-3xl font-bold mb-2">Mortgages Made Simple</h1>
                    <p className="text-white/80 max-w-xs text-sm mb-6">Experience the difference with John Doe, your local lending expert.</p>
                    <button className="bg-white text-[#0f61b3] px-6 py-2 rounded-full font-bold text-sm shadow-lg hover:scale-105 transition-transform">
                      Get Started
                    </button>
                  </div>
                  {/* LO Content Section */}
                  <div className="p-8 max-w-md mx-auto">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden shrink-0 border-2 border-white shadow-md">
                        {/* Optimized: Using <Image /> ensures the portrait is loaded efficiently */}
                        <Image
                          className="w-full h-full object-cover"
                          data-alt="Portrait of loan officer"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZTj5tWJK_Yh3eWXK8oU38TBAIajj208rkU0q2KXImPqeC_sGb0cx2YHf4rIji-dmTw7FDDDSjXyN5XBIjpOMt-WfleciMtuVBM2FeCWdS4yTzzOfyQxQ9fU4KmODZpWfde3FhyWx5QzYUeKBYdjTC8duOyANo6SWAgPeTQXXM1IHvsrbQJIEKsN6fEjNQ3pidPGEMTICr43MXfdRsw-BpsXq17Ce0z0K06VSnFMO1-x3UTYk6v5dVZhHFMtIgTSEDTA13OBlR5BE"
                          width={64}
                          height={64}
                          alt="Portrait of loan officer"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">John Doe</h4>
                        <p className="text-xs text-gray-500">Senior Loan Officer</p>
                        <div className="flex gap-1 mt-1">
                          <span className="material-symbols-outlined text-[14px] text-yellow-400">star</span>
                          <span className="material-symbols-outlined text-[14px] text-yellow-400">star</span>
                          <span className="material-symbols-outlined text-[14px] text-yellow-400">star</span>
                          <span className="material-symbols-outlined text-[14px] text-yellow-400">star</span>
                          <span className="material-symbols-outlined text-[14px] text-yellow-400">star</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-2 bg-gray-100 rounded w-full"></div>
                      <div className="h-2 bg-gray-100 rounded w-5/6"></div>
                      <div className="h-2 bg-gray-100 rounded w-4/6"></div>
                    </div>
                    <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-100">
                      <h5 className="font-bold text-sm mb-2">Contact Me</h5>
                      <button className="w-full py-2 bg-[#0f61b3] text-white rounded-lg text-sm font-semibold mb-2">Call Now</button>
                      <button className="w-full py-2 border border-gray-300 bg-white text-gray-700 rounded-lg text-sm font-semibold">Email Me</button>
                    </div>
                  </div>
                  {/* Dynamic Footer Preview */}
                  <div className="bg-gray-900 text-gray-400 p-8 text-[10px] leading-relaxed text-center">
                    <div className="flex justify-center gap-4 mb-4 opacity-50">
                      <div className="w-4 h-4 bg-gray-700 rounded-full"></div>
                      <div className="w-4 h-4 bg-gray-700 rounded-full"></div>
                      <div className="w-4 h-4 bg-gray-700 rounded-full"></div>
                    </div>
                    <p>© 2024 Example Brokerage. All rights reserved. NMLS ID #12345.</p>
                    <p className="mt-2">This site is not authorized by the New York State Department of Financial Services. No mortgage loan applications for properties located in the state of New York will be accepted through this site. Equal Housing Lender.</p>
                  </div>
                </div>
                {/* Preview Overlay Tooltip */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-xs font-medium shadow-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                  Updating in real-time...
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-[#e7edf3] dark:border-gray-800 bg-white dark:bg-[#15202b]">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="material-symbols-outlined text-[16px]">info</span>
                <span>Previewing standard &quot;Lead Capture&quot; template.</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
