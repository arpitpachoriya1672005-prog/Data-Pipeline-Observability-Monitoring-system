import React from 'react';

export const Header = () => (
  <header className="border-b border-white/5 bg-zinc-950/90 backdrop-blur-md sticky top-0 z-50">
    <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-4 cursor-pointer group">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span className="text-2xl font-bold tracking-tight text-white">Tax<span className="text-zinc-400">Canvas</span></span>
      </div>
      <button className="px-6 py-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-semibold text-white transition-colors border border-white/10">
        Connect Broker
      </button>
    </div>
  </header>
);
