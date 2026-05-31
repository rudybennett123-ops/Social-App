import React from 'react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="bg-white font-display text-slate-800 antialiased h-screen flex flex-col md:flex-row overflow-hidden selection:bg-navy-dark selection:text-white">
      <div className="hidden md:block w-1/2 h-full relative overflow-hidden bg-slate-100">
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] hover:scale-105" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCE3stcZUGvn0Jr5iuXy6tnq_4tMIsgkG1MzrQf-pOJO0_RTuGPwCIGAHSXymDjv-yE949bqpMkCUxV3qqlo99a11s2LeE0NaCxTx_PEN-IWT9OcyR8bNIq6YgrCTZ1VnHVRQNZMM4R_kxQxtPcHUo5FhCSSZos5sr3llYJzGOlKBfsaQNdH3kK6rsmiUvqb0hcfOR-BNsv-ai9X2OLuEiGtWJK-dUsvmKSNblKN5-jsqCSD7MzBrEIDhv6wnz4ytnsRT9o1Kc6DG4')"}}>
        </div>
        <div className="absolute inset-0 bg-navy-dark/10 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-12 w-full text-white z-10">
          <div className="mb-6">
            <div className="size-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 22H22L12 2Z" fill="currentColor" opacity="0.3"></path>
                <path d="M12 7L5 21H19L12 7Z" fill="#cba660"></path>
              </svg>
            </div>
            <h2 className="text-4xl font-serif font-medium mb-3">Elevate Your Presence</h2>
            <p className="text-slate-200 text-lg font-light max-w-md leading-relaxed">
              AI-driven video content strategies tailored for top-tier mortgage professionals. Consistency meets excellence.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="h-1 w-12 bg-white rounded-full"></div>
            <div className="h-1 w-3 bg-white/30 rounded-full"></div>
            <div className="h-1 w-3 bg-white/30 rounded-full"></div>
          </div>
        </div>
      </div>
      <div className="w-full md:w-1/2 h-full flex flex-col bg-white overflow-y-auto relative">
        <div className="p-6 md:hidden flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="size-8 bg-navy-dark flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 22H22L12 2Z" fill="currentColor" opacity="0.3"></path>
                <path d="M12 7L5 21H19L12 7Z" fill="#cba660"></path>
              </svg>
            </div>
            <span className="font-serif font-bold text-navy-dark tracking-tight">SocialScale</span>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center p-6 sm:p-12 lg:p-24">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center md:text-left">
              <div className="hidden md:flex items-center gap-3 mb-12">
                <div className="size-10 bg-navy-dark flex items-center justify-center shadow-md">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 22H22L12 2Z" fill="currentColor" opacity="0.3"></path>
                    <path d="M12 7L5 21H19L12 7Z" fill="#cba660"></path>
                  </svg>
                </div>
                <span className="font-serif font-bold text-navy-dark text-xl tracking-tight">SocialScale</span>
              </div>
              <h1 className="text-3xl lg:text-4xl font-serif font-semibold text-navy-dark tracking-tight mb-2">Welcome Back</h1>
              <p className="text-slate-500">Enter your credentials to access your dashboard.</p>
            </div>
            <form className="space-y-6 mt-8">
              <div className="space-y-5">
                <div className="group">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2" htmlFor="email">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">mail</span>
                    </div>
                    <input className="block w-full pl-10 rounded border-slate-200 bg-white text-navy-dark placeholder:text-slate-300 focus:border-navy-dark focus:ring-1 focus:ring-navy-dark shadow-input h-12 transition-all font-medium sm:text-sm" id="email" placeholder="name@company.com" type="email" />
                  </div>
                </div>
                <div className="group">
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest" htmlFor="password">Password</label>
                    <a className="text-xs font-semibold text-accent hover:text-accent-hover transition-colors" href="#">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">lock</span>
                    </div>
                    <input className="block w-full pl-10 rounded border-slate-200 bg-white text-navy-dark placeholder:text-slate-300 focus:border-navy-dark focus:ring-1 focus:ring-navy-dark shadow-input h-12 transition-all font-medium sm:text-sm" id="password" placeholder="••••••••" type="password" />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-slate-400 hover:text-navy-dark transition-colors">
                      <span className="material-symbols-outlined text-[20px]">visibility</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <input className="h-4 w-4 rounded border-slate-300 text-navy-dark focus:ring-navy-dark" id="remember-me" name="remember-me" type="checkbox" />
                <label className="ml-2 block text-sm text-slate-600" htmlFor="remember-me">Remember me for 30 days</label>
              </div>
              <Link href="/dashboard" className="group w-full flex items-center justify-center gap-2 bg-navy-dark hover:bg-navy-light text-white h-12 rounded shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                <span className="text-sm font-bold tracking-widest uppercase">Sign In</span>
                <span className="material-symbols-outlined text-accent text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
              </Link>
              <button className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 h-12 rounded shadow-sm hover:shadow transition-all duration-300" type="button">
                <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.0003 20.45c-5.0645 0-8.293-3.6705-8.293-8.45 0-4.725 3.1605-8.4 8.293-8.4 2.2905 0 4.2255.8055 5.6265 2.115l-1.9965 1.917c-.8295-.7905-1.956-1.332-3.63-1.332-3.111 0-5.631 2.583-5.631 5.6985 0 3.117 2.52 5.7015 5.631 5.7015 2.1225 0 3.486-1.1295 4.1955-2.6145H12.0003v-2.73h7.032c.1185.603.1785 1.2015.1785 1.83 0 4.29-2.88 8.715-7.2105 8.715z"></path></svg>
                <span className="text-sm font-semibold">Sign in with Google</span>
              </button>
            </form>
            <div className="pt-6 text-center">
              <p className="text-sm text-slate-500">
                Don&apos;t have an account? <a className="font-bold text-navy-dark hover:text-accent transition-colors" href="#">Request Access</a>
              </p>
            </div>
          </div>
        </div>
        <div className="p-6 md:p-10 border-t border-slate-100 bg-slate-50/50">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
            <span>© 2024 Premier Mortgage Group.</span>
            <div className="flex gap-6">
              <a className="hover:text-navy-dark transition-colors" href="#">Privacy</a>
              <a className="hover:text-navy-dark transition-colors" href="#">Terms</a>
              <a className="hover:text-navy-dark transition-colors" href="#">Support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
