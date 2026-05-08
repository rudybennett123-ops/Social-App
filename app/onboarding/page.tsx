import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function OnboardingPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display">
      {/* Top Navigation */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-surface-dark px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="size-8 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">real_estate_agent</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-xl font-bold tracking-tight">MortgageAI Portal</h2>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center justify-center size-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="flex items-center justify-center size-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400">
            <span className="material-symbols-outlined">help</span>
          </button>
          <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700 mx-1"></div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">Christy M.</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">NMLS #839210</p>
            </div>
            <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-white dark:border-slate-600 shadow-sm">
              {/* ⚡ Bolt Performance Optimization:
                  Replacing raw <img> with Next.js <Image /> to prevent unoptimized image loading.
                  This reduces bundle size, enables automatic format negotiation (e.g., WebP),
                  and fixes the @next/next/no-img-element lint warning.
              */}
              <Image
                alt="Profile"
                className="w-full h-full object-cover"
                data-alt="Professional woman portrait"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwq55_M-1fXnLji8MpBSzbeb_AUzHRt33XFp4eyw1aiVn4WCiYQndOLUETT6gB8MNRu5R0LInAUeC85HJ8kdE5XRRYZB2GQwyRtxa6wBTgDV26wpAt4BKM_hOZtXSRyi7uGGsomLn2NYtxWGAuGO_qZLLxo-waOKlD_n8wIbQtOMY5yj2_67igzb2tTsUjv1GXLXSCmuXykzyO1OnTvI-FxFNZNl2xQrHG6Fdmw89K5ouPq0Yq5CcwiBRH9-4TW8b8Yc_3JTrWrLg"
                width={40}
                height={40}
              />
            </div>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto p-4 md:p-8 lg:p-12">
        {/* Welcome Header */}
        <div className="mb-10 max-w-4xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
            Welcome, Christy. <br className="hidden md:block" />Let&#39;s launch your first campaign.
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            Just 3 steps to your first 10 leads. Our AI handles the scripts, compliance, and studio background automatically.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Setup Steps */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Step 1: Headshot */}
            <section className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-800 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-slate-200 dark:bg-slate-700 group-hover:bg-primary transition-colors"></div>
              <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center size-12 rounded-full bg-primary/10 text-primary font-bold text-xl">1</div>
                </div>
                <div className="flex-1 w-full">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Upload your professional headshot</h2>
                  <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm">
                    We use this to generate your AI avatar. Ensure good lighting and a plain background if possible.
                  </p>
                  <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors p-8 flex flex-col items-center justify-center text-center cursor-pointer group/upload">
                    <div className="size-16 rounded-full bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center mb-4 group-hover/upload:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-3xl text-primary">cloud_upload</span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white">Click to upload or drag and drop</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-500">
                    <span className="material-symbols-outlined text-sm">lock</span>
                    <span>Bank-level encryption ensures your likeness is secure.</span>
                  </div>
                </div>
              </div>
            </section>
            {/* Step 2: Goal Selection */}
            <section className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-800 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-slate-200 dark:bg-slate-700 group-hover:bg-primary transition-colors"></div>
              <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center size-12 rounded-full bg-primary/10 text-primary font-bold text-xl">2</div>
                </div>
                <div className="flex-1 w-full">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Pick your revenue goal</h2>
                  <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm">
                    This helps our AI select the highest converting scripts for your market.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Option 1 */}
                    <label className="relative cursor-pointer group/card">
                      <input className="peer sr-only" name="goal" type="radio" defaultChecked />
                      <div className="h-full p-5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 peer-checked:border-primary peer-checked:bg-primary/5 transition-all flex flex-col gap-3">
                        <div className="size-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-primary flex items-center justify-center">
                          <span className="material-symbols-outlined">trending_up</span>
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 dark:text-white">10 New HELOC Leads</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Focus on equity access.</p>
                        </div>
                        <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                          <span className="material-symbols-outlined">check_circle</span>
                        </div>
                      </div>
                    </label>
                    {/* Option 2 */}
                    <label className="relative cursor-pointer group/card">
                      <input className="peer sr-only" name="goal" type="radio" />
                      <div className="h-full p-5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 peer-checked:border-primary peer-checked:bg-primary/5 transition-all flex flex-col gap-3">
                        <div className="size-10 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center">
                          <span className="material-symbols-outlined">handshake</span>
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 dark:text-white">5 Refinance Deals</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Target rate reducers.</p>
                        </div>
                        <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                          <span className="material-symbols-outlined">check_circle</span>
                        </div>
                      </div>
                    </label>
                    {/* Option 3 */}
                    <label className="relative cursor-pointer group/card">
                      <input className="peer sr-only" name="goal" type="radio" />
                      <div className="h-full p-5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 peer-checked:border-primary peer-checked:bg-primary/5 transition-all flex flex-col gap-3">
                        <div className="size-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center">
                          <span className="material-symbols-outlined">campaign</span>
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 dark:text-white">Brand Awareness</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Grow your local authority.</p>
                        </div>
                        <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                          <span className="material-symbols-outlined">check_circle</span>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </section>
            {/* Step 3: Launch */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start px-2">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center size-12 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xl shadow-lg">3</div>
              </div>
              <div className="flex-1 w-full pt-1">
                <button className="w-full bg-primary hover:bg-blue-600 text-white text-lg font-bold py-4 px-8 rounded-xl shadow-lg shadow-primary/30 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3">
                  <span className="material-symbols-outlined">auto_awesome</span>
                  Generate My First 10 Videos
                </button>
                <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-4">
                  By clicking generate, you agree to our <Link className="underline hover:text-primary" href="#">terms of service</Link>. AI will process background, script &amp; compliance.
                </p>
              </div>
            </div>
          </div>
          {/* Right Column: ROI Calculator Sticky Widget */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">monitoring</span>
                  Projected Results
                </h3>
                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">Live Est.</span>
              </div>
              <div className="relative">
                {/* Connecting Line */}
                <div className="absolute left-[19px] top-8 bottom-8 w-[2px] bg-slate-200 dark:bg-slate-700"></div>
                {/* Item 1 */}
                <div className="relative flex gap-4 mb-6">
                  <div className="z-10 size-10 rounded-full bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-slate-400 text-sm">movie</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Videos Created</p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">10</p>
                  </div>
                </div>
                {/* Item 2 */}
                <div className="relative flex gap-4 mb-6">
                  <div className="z-10 size-10 rounded-full bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-slate-400 text-sm">visibility</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Est. Views</p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">2,500+</p>
                  </div>
                </div>
                {/* Item 3 */}
                <div className="relative flex gap-4 mb-6">
                  <div className="z-10 size-10 rounded-full bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-slate-400 text-sm">groups</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Projected Leads</p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">15-20</p>
                  </div>
                </div>
              </div>
              {/* Highlighted Result */}
              <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-5 border border-primary/20 mt-2">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Potential Commission</p>
                <p className="text-3xl font-extrabold text-primary">$100,000+</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 italic">
                  *Based on average market performance for HELOC campaigns.
                </p>
              </div>
              {/* Trust Badge */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-2 opacity-70">
                <span className="material-symbols-outlined text-slate-400 text-lg">verified_user</span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">SOC2 Compliant Platform</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
