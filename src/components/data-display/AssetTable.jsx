import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTaxSimulation } from '../../app/TaxSimulationContext';
import { formatCurrency, formatTokenAmount } from '../../lib/formatters';

const SkeletonRow = () => (
  <tr className="border-b border-white/5 animate-pulse">
    <td className="p-6"><div className="w-5 h-5 bg-zinc-800 rounded"></div></td>
    <td className="p-6">
      <div className="flex gap-4 items-center">
        <div className="w-10 h-10 bg-zinc-800 rounded-full"></div>
        <div className="space-y-2">
          <div className="w-24 h-4 bg-zinc-800 rounded"></div>
          <div className="w-12 h-3 bg-zinc-800 rounded"></div>
        </div>
      </div>
    </td>
    <td className="p-6"><div className="w-20 h-4 bg-zinc-800 rounded ml-auto"></div></td>
    <td className="p-6"><div className="w-20 h-4 bg-zinc-800 rounded ml-auto"></div></td>
    <td className="p-6"><div className="w-24 h-4 bg-zinc-800 rounded ml-auto"></div></td>
    <td className="p-6"><div className="w-24 h-4 bg-zinc-800 rounded ml-auto"></div></td>
  </tr>
);

export const AssetTable = () => {
  const { 
    assetHoldings, 
    selectedAssetIds, 
    handleSelectionToggle, 
    selectAllCandidates, 
    clearSelection, 
    isInitializing 
  } = useTaxSimulation();

  const [filterText, setFilterText] = useState('');
  const [viewLimit, setViewLimit] = useState(5);

  const displayedAssets = useMemo(() => {
    let filtered = assetHoldings;
    if (filterText) {
      const lower = filterText.toLowerCase();
      filtered = filtered.filter(a => a.name.toLowerCase().includes(lower) || a.id.toLowerCase().includes(lower));
    }
    return filtered;
  }, [assetHoldings, filterText]);

  const isAllChecked = displayedAssets.length > 0 && selectedAssetIds.length >= displayedAssets.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative max-w-md w-full">
          <input 
            type="text" 
            placeholder="Search holdings..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-4 py-3 pl-11 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <svg className="w-5 h-5 absolute left-4 top-3.5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead className="bg-zinc-900/50">
              <tr>
                <th className="p-6 w-16">
                  <input 
                    type="checkbox"
                    checked={isAllChecked}
                    onChange={isAllChecked ? clearSelection : selectAllCandidates}
                    disabled={isInitializing || displayedAssets.length === 0}
                    className="w-5 h-5 rounded border-zinc-700 bg-zinc-800 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                </th>
                <th className="p-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Asset</th>
                <th className="p-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">Balance</th>
                <th className="p-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">Market Price</th>
                <th className="p-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">STCG (Net)</th>
                <th className="p-6 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">LTCG (Net)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isInitializing ? (
                Array.from({ length: 4 }).map((_, i) => <SkeletonRow key={i} />)
              ) : displayedAssets.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-12 text-center text-zinc-500 font-medium">
                    No holdings match your search.
                  </td>
                </tr>
              ) : (
                <AnimatePresence>
                  {displayedAssets.slice(0, viewLimit).map(asset => {
                    const isSelected = selectedAssetIds.includes(asset.id);
                    const stLoss = (asset.shortTerm?.gain || 0) < 0;
                    const ltLoss = (asset.longTerm?.gain || 0) < 0;
                    const isGoodCandidate = stLoss || ltLoss;

                    return (
                      <motion.tr 
                        key={asset.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => handleSelectionToggle(asset.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-blue-600/10' : 'hover:bg-zinc-900'
                        }`}
                      >
                        <td className="p-6">
                          <input 
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className="w-5 h-5 rounded border-zinc-700 bg-zinc-800 text-blue-600 focus:ring-blue-500 pointer-events-none"
                          />
                        </td>
                        <td className="p-6">
                          <div className="flex items-center gap-4">
                            <img src={asset.imageUrl} alt={asset.name} className="w-10 h-10 rounded-full bg-zinc-800" onError={(e) => e.target.src = 'https://via.placeholder.com/40?text=' + asset.id[0]} />
                            <div>
                              <div className="font-bold text-white flex items-center gap-2">
                                {asset.name}
                                {isGoodCandidate && !isSelected && (
                                  <span className="w-2 h-2 rounded-full bg-emerald-500" title="Loss candidate" />
                                )}
                              </div>
                              <div className="text-xs text-zinc-500">{asset.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-6 text-right">
                          <div className="font-medium text-white">{formatTokenAmount(asset.balance)}</div>
                          <div className="text-xs text-zinc-500">Avg ₹{formatCurrency(asset.averageBuyPrice)}</div>
                        </td>
                        <td className="p-6 text-right font-medium text-white">
                          ₹{formatCurrency(asset.currentPrice)}
                        </td>
                        <td className="p-6 text-right">
                          <div className={`font-medium ${asset.shortTerm?.gain > 0 ? 'text-emerald-400' : asset.shortTerm?.gain < 0 ? 'text-red-400' : 'text-zinc-400'}`}>
                            {asset.shortTerm?.gain > 0 ? '+' : ''}₹{formatCurrency(asset.shortTerm?.gain || 0)}
                          </div>
                        </td>
                        <td className="p-6 text-right">
                          <div className={`font-medium ${asset.longTerm?.gain > 0 ? 'text-emerald-400' : asset.longTerm?.gain < 0 ? 'text-red-400' : 'text-zinc-400'}`}>
                            {asset.longTerm?.gain > 0 ? '+' : ''}₹{formatCurrency(asset.longTerm?.gain || 0)}
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              )}
            </tbody>
          </table>
        </div>
        {!isInitializing && displayedAssets.length > viewLimit && (
          <div className="p-4 border-t border-white/5 bg-zinc-900/30 text-center">
            <button 
              onClick={() => setViewLimit(prev => prev + 10)}
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              Load More ({displayedAssets.length - viewLimit} remaining)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
