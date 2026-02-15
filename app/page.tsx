import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-display text-text-light dark:text-text-dark antialiased transition-colors duration-200">
      <header className="sticky top-0 z-50 w-full border-b border-border-light dark:border-border-dark bg-white/90 dark:bg-background-dark/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded bg-primary text-white">
              <span className="material-symbols-outlined text-[20px]">play_arrow</span>
            </div>
            <h2 className="text-lg font-extrabold tracking-tight text-text-light dark:text-white">SocialScale AI</h2>
          </div>
          <nav className="hidden md:flex flex-1 justify-center gap-8">
            <a className="text-sm font-medium hover:text-primary transition-colors text-text-light dark:text-text-dark" href="#how-it-works">How it works</a>
            <a className="text-sm font-medium hover:text-primary transition-colors text-text-light dark:text-text-dark" href="#samples">Samples</a>
            <a className="text-sm font-medium hover:text-primary transition-colors text-text-light dark:text-text-dark" href="#pricing">Pricing</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden sm:flex h-9 items-center justify-center rounded-lg px-4 text-sm font-bold text-text-light dark:text-text-dark hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Log In
            </Link>
            <Link href="/onboarding" className="flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white shadow-sm hover:bg-primary-dark transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </header>
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="flex flex-col justify-center text-center lg:text-left">
              <div className="mb-4 inline-flex items-center self-center rounded-full bg-blue-50 dark:bg-blue-900/30 px-3 py-1 text-xs font-medium text-primary lg:self-start border border-blue-100 dark:border-blue-800">
                <span className="mr-1 material-symbols-outlined text-[14px]">insights</span>
                Now with Real-time Market Data
              </div>
              <h1 className="mb-6 text-4xl font-black leading-tight tracking-tight text-text-light dark:text-white sm:text-5xl lg:text-6xl">
                Approve Once.<br />
                <span className="text-primary">Stay Everywhere.</span>
              </h1>
              <p className="mb-8 text-lg text-subtext-light dark:text-subtext-dark sm:text-xl lg:max-w-lg">
                The only market-intelligence platform that automates compliant video for mortgage experts.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <button className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-base font-bold text-white shadow-lg shadow-blue-500/20 transition-transform hover:scale-105 hover:bg-primary-dark">
                  Start Free Trial
                </button>
                <Link href="/dashboard" className="inline-flex h-12 items-center justify-center rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-background-dark px-6 text-base font-bold text-text-light dark:text-text-dark transition-colors hover:bg-slate-50 dark:hover:bg-slate-800">
                  <span className="mr-2 material-symbols-outlined text-[20px]">play_circle</span>
                  View Demo
                </Link>
              </div>
              <div className="mt-8 flex items-center justify-center gap-4 text-sm text-subtext-light dark:text-subtext-dark lg:justify-start">
                <div className="flex -space-x-2">
                  <Image alt="User Avatar" width={32} height={32} className="inline-block size-8 rounded-full ring-2 ring-white dark:ring-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCvrDxhDFLaEpIp7cOQK2FHNcODBUgA4FShEXNTJXvQQ4ecJ4_2xOvf8ENVNIUA5pzUNAs7KKOQdv9VBYEAssMIaq4sXVN-sMlNXvcvIsSX45YPr8yMYE3E0jq-K15I0OD6pPyMEfD1cyNHFcPCkeUw5v94aj5PDPTw0CGfFKAn_rlLvGYJMrdMz_wpUA20X4sfOB0tHmM04-aa9EfI5HiZwZ632aJFPJqX7tp4ZX7mORcbGkNgqE5jGlMdRxZjeQVUCl1ZzV57Ic" />
                  <Image alt="User Avatar" width={32} height={32} className="inline-block size-8 rounded-full ring-2 ring-white dark:ring-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAE-DPi60dCVk7AMm_2UFRiT7LxM8TQyD4BhTyIU45LGJSaxi3zV6dG3KKuu_UP_x_Qfrv_wRt7xeIVX5ZyLBy2d2v41TYMbrxN5MCRM7zV1lDZjjYgLwaTxwbTyzeBw5QRpkxdekHAqI99Qap9H98_uvbATXVbutoLKZ6V7ycylSimWfmzOdPGAAUSTXOmKgSIKdzEmMikqhlEc4ULBAiX0lz8B6QwyEhr9rd0BFlCcsHre_lJ1utd1noC8q2paUZsLp0mL3mEvPQ" />
                  <Image alt="User Avatar" width={32} height={32} className="inline-block size-8 rounded-full ring-2 ring-white dark:ring-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1LOumWoBMB4rQMPtyjmkGu6ZYjTSi9EL5w5OgA-X2uWOdLVfZ_aqtRVPfTr_neHeWcCh0dppTGNnmXnZZbqLrkA1qB-VJaGcbnHgxjRFiSvMkAPml235xEGKRbhRprJFZ-00xHhT0Ahbmuxc56wyDOyCGptZQPqOFv9WTdgVmavj4mD7kKBcWD3bDq8M2fxOnUrIhMK4miIsQsOvYbf1mkfQLY1ZFNjDURbAxV19XGjTvPJDp6iVRUrYLUsHW2tBFl0CIaNwjeAI" />
                </div>
                <p>Trusted by 2,000+ LOs</p>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
              <div className="relative aspect-square w-full lg:aspect-[4/3] rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 shadow-2xl p-4 overflow-hidden border border-border-light dark:border-border-dark">
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <div className="h-[120%] w-[120%] bg-[radial-gradient(#137fec_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                </div>
                <div className="relative h-full w-full rounded-xl bg-white dark:bg-[#15202b] shadow-lg flex flex-col overflow-hidden">
                  <div className="flex items-center justify-between border-b border-border-light dark:border-border-dark px-4 py-3 bg-white dark:bg-[#15202b] z-10">
                    <div className="flex items-center gap-2">
                      <div className="size-3 rounded-full bg-red-400"></div>
                      <div className="size-3 rounded-full bg-yellow-400"></div>
                      <div className="size-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="h-2 w-24 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                  </div>
                  <div className="flex-1 relative group cursor-pointer bg-slate-900">
                    <Image
                      alt="Mortgage professional recording video"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover opacity-90 transition-opacity group-hover:opacity-75"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMGhPU-SqKpa04LThoKPNf5u0V7JmZ4S1bGBfb11adeO6JhowlP9A6lIYnhY7qyH4G6GOnEnzJQ-W1yuQSEWeTFKXL9YKnJ7d9KCG3e-_aECUs8Y4FW0ZZjFahT8VqAmu4VLyNb3t_jMZ051zzOiEFkDgH42hKnspsp2NqiuRhJweFFPMutQiexCxSw13vJk2uzxhNlz4bBfdykaM6XFEiri2tO4JogCVHlprNWYH30xfmmVw-3c2egOubrKK1KM2RHdM-baZy8EA"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex size-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform group-hover:scale-110">
                        <span className="material-symbols-outlined text-4xl text-white">play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute bottom-6 left-6 right-6 rounded-lg bg-white/95 dark:bg-slate-800/95 p-4 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-white/60">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-primary mb-1">MARKET ALERT #241</p>
                          <p className="font-bold text-text-light dark:text-white">&quot;Fed Rate Decision Analysis&quot;</p>
                        </div>
                        <div className="flex size-8 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                          <span className="material-symbols-outlined text-sm">trending_up</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 -z-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl"></div>
              <div className="absolute -top-6 -left-6 -z-10 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white dark:bg-[#0b1219] py-20" id="how-it-works">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-black tracking-tight text-text-light dark:text-white sm:text-4xl mb-4">
              From Intelligence to Influence
            </h2>
            <p className="text-lg text-subtext-light dark:text-subtext-dark">
              Automate your entire content pipeline. We monitor the market, create the content, and help you dominate your local feed.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-border-light dark:via-border-dark to-transparent hidden md:block -z-10"></div>
            <div className="group relative flex flex-col items-center text-center p-6 bg-background-light dark:bg-background-dark rounded-2xl border border-transparent hover:border-primary/20 transition-all hover:shadow-lg">
              <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">query_stats</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-text-light dark:text-white">1. AI Market Intelligence</h3>
              <p className="text-subtext-light dark:text-subtext-dark">We find the news. Our engine scans financial updates 24/7 to identify what matters most to your borrowers right now.</p>
            </div>
            <div className="group relative flex flex-col items-center text-center p-6 bg-background-light dark:bg-background-dark rounded-2xl border border-transparent hover:border-primary/20 transition-all hover:shadow-lg">
              <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-white dark:bg-slate-700 text-primary border border-primary/20 shadow-md group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">face</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-text-light dark:text-white">2. One-Tap Generation</h3>
              <p className="text-subtext-light dark:text-subtext-dark">We build your twin. Generate studio-quality videos of yourself explaining complex market trends in seconds.</p>
            </div>
            <div className="group relative flex flex-col items-center text-center p-6 bg-background-light dark:bg-background-dark rounded-2xl border border-transparent hover:border-primary/20 transition-all hover:shadow-lg">
              <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-white dark:bg-slate-700 text-primary border border-primary/20 shadow-md group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">share</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-text-light dark:text-white">3. Compliant Distribution</h3>
              <p className="text-subtext-light dark:text-subtext-dark">You close the deals. Automatically post approved, compliant content to all your channels and watch leads roll in.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-background-light dark:bg-background-dark overflow-hidden" id="samples">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-text-light dark:text-white sm:text-4xl mb-2">
                Real Results, Real People
              </h2>
              <p className="text-lg text-subtext-light dark:text-subtext-dark max-w-xl">
                Hyper-realistic AI avatars that look and sound just like you. No illustrations, just professional video.
              </p>
            </div>
            <div className="flex gap-2">
              <button className="flex size-10 items-center justify-center rounded-full border border-border-light dark:border-border-dark bg-white dark:bg-slate-800 text-text-light dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <button className="flex size-10 items-center justify-center rounded-full border border-border-light dark:border-border-dark bg-white dark:bg-slate-800 text-text-light dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
            {/* Sample Cards */}
            <div className="relative min-w-[280px] w-[280px] snap-center group cursor-pointer">
              <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-slate-900 shadow-xl ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-2">
                <Image
                  alt="Male financial advisor smiling"
                  fill
                  sizes="280px"
                  className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh-XJiomUHnDKxWwpJym-9Ong55h0HBFzPcUItSPjn_PsndXyHMqiVvl5hESgIMdsV4gyL_aIGo52tZ_QZNGzceN0mw2jX4kZZGna3bcQinA1V7rEgI-0rPEqbH28YRLox-r9HLF_RYa3XdzZiOP4niBTE3EvG5svSwy3MQ5ZJ2BRtnasB-dZdo84yWMb-C-8QtMT2IMMQyttrsbxBrEEHXNF2L1DYsjUnAx2mwOyOXybjoxlbxyTSfWXwn1XTnz3UeHrCtkvwC94"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex size-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-3xl text-white">play_arrow</span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="mb-2 inline-flex items-center rounded bg-primary/90 px-2 py-0.5 text-xs font-bold text-white backdrop-blur-sm">
                    TOP PERFORMER
                  </div>
                  <h3 className="text-lg font-bold text-white leading-tight mb-1">Rates Update</h3>
                  <p className="text-sm text-slate-300 line-clamp-2">Breaking down what the Fed&#39;s latest move means for you.</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-white/80">
                    <span className="material-symbols-outlined text-[16px]">visibility</span> 12.4k views
                  </div>
                </div>
              </div>
            </div>
            <div className="relative min-w-[280px] w-[280px] snap-center group cursor-pointer">
              <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-slate-900 shadow-xl ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-2">
                <Image
                  alt="Female loan officer explaining concept"
                  fill
                  sizes="280px"
                  className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6AfbJtXv4CBDGrB9o55cYrBu1AIhjb16v1aN_h3-Th-gP5xMTenPTw9NIjSetgaO8otSEOmQl4RwNBb9grITZktWOLnQDwfrxTRvcTnpxzmRCei5PuMn36nFLByaeS4YUNKbZ0MvFKWc_4KJSZVXhjOklHD6YwlTeL05vNs9gt19Hy2zryw0ocNbax2UUQfoMUe8rPvBuvw_4ZuwUh1_b4DLbzPSqL9e1GSE-LWtA91H6QuNJLJ9rZXSgpoownrngei_9JADDqZo"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex size-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-3xl text-white">play_arrow</span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-lg font-bold text-white leading-tight mb-1">First-Time Buyer Tips</h3>
                  <p className="text-sm text-slate-300 line-clamp-2">5 mistakes to avoid when buying your first home in 2024.</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-white/80">
                    <span className="material-symbols-outlined text-[16px]">visibility</span> 8.2k views
                  </div>
                </div>
              </div>
            </div>
            <div className="relative min-w-[280px] w-[280px] snap-center group cursor-pointer">
              <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-slate-900 shadow-xl ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-2">
                <Image
                  alt="Professional man in meeting"
                  fill
                  sizes="280px"
                  className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx6SMkeytQnRcrYvN8YANNW2BZ1e40BC-3lIpNAQxg6KSbecwyWxL7KM-1hfZvsUbCR4evqIoM8NnN2Ev7lq1ojWnJEo9FjE76aga6OnfHgzml4NxyhPTVWvMFn_Qpgd0bMQqCh_P41eWC5WDQSarVab5h9ksMuq64WOkf280XuuSOeMTc1JeG1TqwBQxl0oB_Eu1JJcEgMbHo4KMdF0MR2QrL97aHI2QNutW7XBxyPX3BxS08tvxAP5-4eVIbkWQS1Gb_DXuKE-I"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex size-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-3xl text-white">play_arrow</span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-lg font-bold text-white leading-tight mb-1">Refinance 101</h3>
                  <p className="text-sm text-slate-300 line-clamp-2">When does it actually make sense to refinance your mortgage?</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-white/80">
                    <span className="material-symbols-outlined text-[16px]">visibility</span> 5.1k views
                  </div>
                </div>
              </div>
            </div>
            <div className="relative min-w-[280px] w-[280px] snap-center group cursor-pointer">
              <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-slate-900 shadow-xl ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-2">
                <Image
                  alt="Woman smiling at laptop"
                  fill
                  sizes="280px"
                  className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWdNP6fenZK5wg0TzviN4IA5k3wcubB12cH-omDvcSQyndV4t7ySXy-3mYR2Gj0isQoM0b8Wyhy9bSqVqwIfpwn-RCnKnuwBchcdKC-KDcrQQxvxQbcZ24Jfp6EaYX1Np2Bro-j6uO9B1w-DL8X7sJlBNHj_zYF0i_Sr_lw8aF_2jDrV4wij2JPwBdc0MprRJ1fRRsVYgXjK4AnULDoIkNpQao7bQTduWGiUo591W6VIN6JRAp03PbRz_03TwGtlAhzxd99SozGGw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex size-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-3xl text-white">play_arrow</span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-lg font-bold text-white leading-tight mb-1">Market Update</h3>
                  <p className="text-sm text-slate-300 line-clamp-2">Weekly recap of housing inventory in the metro area.</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-white/80">
                    <span className="material-symbols-outlined text-[16px]">visibility</span> 3.9k views
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white dark:bg-[#0b1219]" id="pricing">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-black tracking-tight text-text-light dark:text-white sm:text-4xl mb-4">
              Simple Pricing for Loan Officers
            </h2>
            <p className="text-lg text-subtext-light dark:text-subtext-dark">
              Start scaling your personal brand today. Cancel anytime.
            </p>
          </div>
          <div className="mx-auto grid max-w-lg gap-8 lg:max-w-4xl lg:grid-cols-2">
            <div className="flex flex-col rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark p-8 shadow-sm transition-transform hover:scale-[1.02]">
              <h3 className="text-lg font-bold text-text-light dark:text-white">Starter Batch</h3>
              <p className="mt-2 text-sm text-subtext-light dark:text-subtext-dark">For individual LOs getting started.</p>
              <div className="my-6 flex items-baseline gap-1">
                <span className="text-4xl font-black text-text-light dark:text-white">$49</span>
                <span className="text-subtext-light dark:text-subtext-dark">/month</span>
              </div>
              <ul className="mb-8 space-y-4 text-sm text-subtext-light dark:text-subtext-dark">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-green-500">check</span>
                  5 AI Videos / month
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-green-500">check</span>
                  Basic Market News Feed
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-green-500">check</span>
                  Instagram &amp; LinkedIn Sync
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-green-500">check</span>
                  Basic Compliance Check
                </li>
              </ul>
              <button className="mt-auto w-full rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-slate-800 px-4 py-3 text-sm font-bold text-text-light dark:text-white transition-colors hover:bg-slate-50 dark:hover:bg-slate-700">
                Start Free Trial
              </button>
            </div>
            <div className="relative flex flex-col rounded-2xl border-2 border-primary bg-white dark:bg-[#15202b] p-8 shadow-2xl transition-transform hover:scale-[1.02]">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-white shadow-sm">
                MOST POPULAR
              </div>
              <h3 className="text-lg font-bold text-text-light dark:text-white">Pro Batch</h3>
              <p className="mt-2 text-sm text-subtext-light dark:text-subtext-dark">For top producers needing daily content.</p>
              <div className="my-6 flex items-baseline gap-1">
                <span className="text-4xl font-black text-text-light dark:text-white">$99</span>
                <span className="text-subtext-light dark:text-subtext-dark">/month</span>
              </div>
              <ul className="mb-8 space-y-4 text-sm text-text-light dark:text-text-dark font-medium">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  Unlimited AI Videos
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  Real-Time Market Intelligence
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  All Platforms (TikTok, Reels, YT)
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  Advanced Compliance Audit
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  Priority Support
                </li>
              </ul>
              <button className="mt-auto w-full rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition-colors hover:bg-primary-dark">
                Get Started with Pro
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-black tracking-tight text-text-light dark:text-white">
            Ready to scale your mortgage business?
          </h2>
          <p className="mb-8 text-lg text-subtext-light dark:text-subtext-dark">
            Join thousands of loan officers who are automating their social presence with market intelligence.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="h-12 w-full rounded-lg bg-primary px-8 text-base font-bold text-white shadow-lg hover:bg-primary-dark sm:w-auto">
              Get Started Now
            </button>
            <button className="h-12 w-full rounded-lg bg-transparent border border-border-light dark:border-border-dark px-8 text-base font-bold text-text-light dark:text-text-dark hover:bg-slate-100 dark:hover:bg-slate-800 sm:w-auto">
              Contact Sales
            </button>
          </div>
        </div>
      </section>
      <footer className="border-t border-border-light dark:border-border-dark bg-white dark:bg-[#0b1219] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex size-6 items-center justify-center rounded bg-primary text-white">
                <span className="material-symbols-outlined text-[14px]">play_arrow</span>
              </div>
              <span className="text-base font-bold text-text-light dark:text-white">SocialScale AI</span>
            </div>
            <div className="flex gap-8 text-sm text-subtext-light dark:text-subtext-dark">
              <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
              <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
              <a className="hover:text-primary transition-colors" href="#">Compliance</a>
            </div>
            <div className="flex gap-4">
              <a className="text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors" href="#">
                <span className="sr-only">Twitter</span>
                <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                </svg>
              </a>
              <a className="text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors" href="#">
                <span className="sr-only">LinkedIn</span>
                <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path clipRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" fillRule="evenodd"></path>
                </svg>
              </a>
            </div>
          </div>
          <div className="mt-8 text-center text-xs text-subtext-light dark:text-subtext-dark">
            <p>© 2024 SocialScale AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
