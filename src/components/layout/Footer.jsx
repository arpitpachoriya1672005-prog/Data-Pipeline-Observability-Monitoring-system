import React from 'react';

export const Footer = () => (
  <footer className="max-w-[1440px] mx-auto px-6 py-12 text-center mt-20 border-t border-white/5">
    <div className="flex flex-col items-center gap-2 text-zinc-500">
      <span className="font-bold text-lg text-zinc-400">TaxCanvas</span>
      <p className="text-sm">
        &copy; {new Date().getFullYear()} TaxCanvas Protocol. All rights reserved.
      </p>
    </div>
  </footer>
);
