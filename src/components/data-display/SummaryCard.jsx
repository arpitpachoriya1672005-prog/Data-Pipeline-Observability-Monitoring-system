import React from 'react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../lib/formatters';

const TermRow = ({ label, profits, losses, net, isPrimary }) => {
  const isNegative = net < 0;
  return (
    <div className={`p-5 rounded-xl border ${isPrimary ? 'bg-blue-600/20 border-blue-500/30' : 'bg-zinc-900/50 border-white/5'}`}>
      <h4 className={`text-xs font-semibold mb-4 uppercase tracking-wider ${isPrimary ? 'text-blue-200' : 'text-zinc-400'}`}>
        {label} Position
      </h4>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-zinc-400">Gains</span>
          <span className="text-emerald-400 font-medium">₹{formatCurrency(profits)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-400">Losses</span>
          <span className="text-red-400 font-medium">₹{formatCurrency(losses)}</span>
        </div>
        <div className={`h-px w-full ${isPrimary ? 'bg-blue-500/20' : 'bg-white/5'} my-2`} />
        <div className="flex justify-between items-center font-bold">
          <span className={isPrimary ? 'text-blue-100' : 'text-zinc-200'}>Net Value</span>
          <span className={isNegative ? 'text-red-400' : 'text-emerald-400'}>
            ₹{formatCurrency(net)}
          </span>
        </div>
      </div>
    </div>
  );
};

export const SummaryCard = ({ title, totalTaxable, shortTerm, longTerm, isHighlight, loading }) => {
  if (loading) {
    return (
      <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/5 h-[380px] animate-pulse flex flex-col gap-6">
        <div className="h-6 w-1/3 bg-white/5 rounded-lg"></div>
        <div className="h-12 w-1/2 bg-white/5 rounded-xl"></div>
        <div className="grid grid-cols-2 gap-4 flex-1">
          <div className="bg-white/5 rounded-xl"></div>
          <div className="bg-white/5 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-8 rounded-3xl border ${
        isHighlight 
          ? 'bg-gradient-to-br from-blue-900/40 to-blue-600/10 border-blue-500/30 shadow-[0_0_40px_rgba(37,99,235,0.15)]' 
          : 'bg-zinc-950 border-white/10 shadow-xl'
      }`}
    >
      <div className="mb-8">
        <h3 className={`text-sm font-semibold uppercase tracking-widest mb-3 ${isHighlight ? 'text-blue-300' : 'text-zinc-500'}`}>
          {title}
        </h3>
        <div className="flex items-baseline gap-3">
          <span className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            ₹{formatCurrency(totalTaxable)}
          </span>
          <span className="text-xs font-semibold text-zinc-500 uppercase">Estimated Taxable</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TermRow label="Short-Term" {...shortTerm} isPrimary={isHighlight} />
        <TermRow label="Long-Term" {...longTerm} isPrimary={isHighlight} />
      </div>
    </motion.div>
  );
};
