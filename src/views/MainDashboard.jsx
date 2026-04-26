import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { SummaryCard } from '../components/data-display/SummaryCard';
import { OptimizationChart } from '../components/charts/OptimizationChart';
import { AssetTable } from '../components/data-display/AssetTable';
import { useTaxSimulation } from '../app/TaxSimulationContext';
import { formatCurrency } from '../lib/formatters';

export const MainDashboard = () => {
  const { 
    isInitializing, 
    errorMessage, 
    simulationResults, 
    applySmartOptimization,
    clearSelection,
    selectedAssetIds
  } = useTaxSimulation();

  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-blue-500/30">
      <Header />

      <main className="max-w-[1440px] mx-auto px-6 py-12 lg:py-20">
        {errorMessage && (
          <div className="mb-8 p-6 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Connection Error</h3>
                <p className="text-red-200/80">{errorMessage}</p>
              </div>
            </div>
            <button onClick={() => window.location.reload()} className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-colors">
              Retry
            </button>
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="space-y-4 max-w-2xl">
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white">
              Intelligent Tax <span className="text-blue-500">Harvesting</span>
            </h1>
            <p className="text-xl text-zinc-400">
              Optimize your portfolio's tax efficiency by strategically offsetting capital gains with losses.
            </p>
          </div>
          
          {!isInitializing && simulationResults?.estimatedTaxSavings > 0 && (
            <div className="bg-blue-600/10 border border-blue-500/20 px-8 py-6 rounded-3xl shadow-lg backdrop-blur-sm">
              <div className="text-blue-400 text-sm font-bold uppercase tracking-wider mb-2">Estimated Tax Saved</div>
              <div className="text-4xl lg:text-5xl font-black text-white">
                ₹{formatCurrency(simulationResults.estimatedTaxSavings)}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-12">
          <SummaryCard 
            title="Current Tax Burden" 
            totalTaxable={simulationResults?.current.totalTaxable || 0}
            shortTerm={simulationResults?.current.shortTerm || { profits: 0, losses: 0, net: 0 }}
            longTerm={simulationResults?.current.longTerm || { profits: 0, losses: 0, net: 0 }}
            loading={isInitializing}
          />
          <SummaryCard 
            title="Simulated Outcome" 
            totalTaxable={simulationResults?.projected.totalTaxable || 0}
            shortTerm={simulationResults?.projected.shortTerm || { profits: 0, losses: 0, net: 0 }}
            longTerm={simulationResults?.projected.longTerm || { profits: 0, losses: 0, net: 0 }}
            isHighlight={true}
            loading={isInitializing}
          />
        </div>

        {!isInitializing && simulationResults && (
          <OptimizationChart />
        )}

        <div className="mt-20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Holdings</h2>
              <p className="text-zinc-500">Select underperforming assets to harvest losses.</p>
            </div>
            
            <div className="flex gap-4">
              {selectedAssetIds.length > 0 && (
                <button 
                  onClick={clearSelection}
                  className="px-6 py-2.5 rounded-xl font-semibold text-zinc-400 hover:text-white transition-colors"
                >
                  Clear
                </button>
              )}
              <button 
                onClick={applySmartOptimization}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Auto-Optimize
              </button>
            </div>
          </div>
          
          <AssetTable />
        </div>
      </main>

      <Footer />
    </div>
  );
};
