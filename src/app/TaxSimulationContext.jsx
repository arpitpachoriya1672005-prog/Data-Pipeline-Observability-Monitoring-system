import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import toast from 'react-hot-toast';
import { fetchAssetHoldings, fetchInitialTaxProfile } from '../lib/api';
import { computeNetPosition, sumTaxBurden, projectTaxImpact } from '../lib/calculators';

const SimulationContext = createContext();

export const TaxSimulationProvider = ({ children }) => {
  const [assetHoldings, setAssetHoldings] = useState([]);
  const [initialTaxBurden, setInitialTaxBurden] = useState(null);
  const [selectedAssetIds, setSelectedAssetIds] = useState(() => {
    try {
      const saved = localStorage.getItem('taxcanvas_selected_assets');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [loadingState, setLoadingState] = useState({ isInitializing: true, errorMessage: null });

  useEffect(() => {
    localStorage.setItem('taxcanvas_selected_assets', JSON.stringify(selectedAssetIds));
  }, [selectedAssetIds]);

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [holdings, taxProfile] = await Promise.all([
          fetchAssetHoldings(),
          fetchInitialTaxProfile()
        ]);
        setAssetHoldings(holdings);
        setInitialTaxBurden(taxProfile);
        setLoadingState({ isInitializing: false, errorMessage: null });
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
        setLoadingState({ isInitializing: false, errorMessage: 'Failed to sync with provider. Please try again.' });
      }
    };
    loadInitialData();
  }, []);

  const handleSelectionToggle = useCallback((id) => {
    setSelectedAssetIds((prev) => {
      if (prev.includes(id)) {
        toast.error(`Removed ${id} from strategy`, { id: 'toggle' });
        return prev.filter(a => a !== id);
      }
      toast.success(`Added ${id} to strategy`, { id: 'toggle' });
      return [...prev, id];
    });
  }, []);

  const selectAllCandidates = useCallback(() => {
    setSelectedAssetIds(assetHoldings.map(a => a.id));
    toast.success('All assets selected');
  }, [assetHoldings]);

  const clearSelection = useCallback(() => {
    setSelectedAssetIds([]);
    toast.success('Strategy cleared');
  }, []);

  const applySmartOptimization = useCallback(() => {
    const optimal = assetHoldings
      .filter(a => (a.shortTerm?.gain < 0 || a.longTerm?.gain < 0))
      .filter(a => ((a.shortTerm?.gain || 0) + (a.longTerm?.gain || 0)) <= 0)
      .sort((a, b) => {
        const aLoss = Math.min(a.shortTerm?.gain || 0, 0) + Math.min(a.longTerm?.gain || 0, 0);
        const bLoss = Math.min(b.shortTerm?.gain || 0, 0) + Math.min(b.longTerm?.gain || 0, 0);
        return aLoss - bLoss;
      });
    
    setSelectedAssetIds(optimal.map(a => a.id));
    toast.success('Smart optimization applied!', { icon: '✨' });
  }, [assetHoldings]);

  const simulationResults = useMemo(() => {
    if (!assetHoldings.length || !initialTaxBurden) return null;

    const selectedHoldings = assetHoldings.filter(a => selectedAssetIds.includes(a.id));

    const initialStNet = computeNetPosition(initialTaxBurden.shortTerm.profits, initialTaxBurden.shortTerm.losses);
    const initialLtNet = computeNetPosition(initialTaxBurden.longTerm.profits, initialTaxBurden.longTerm.losses);
    const initialTotal = sumTaxBurden(initialStNet, initialLtNet);

    const projectedProfile = projectTaxImpact(initialTaxBurden, selectedHoldings);
    const projectedStNet = computeNetPosition(projectedProfile.shortTerm.profits, projectedProfile.shortTerm.losses);
    const projectedLtNet = computeNetPosition(projectedProfile.longTerm.profits, projectedProfile.longTerm.losses);
    const projectedTotal = sumTaxBurden(projectedStNet, projectedLtNet);

    return {
      current: {
        totalTaxable: initialTotal,
        shortTerm: { ...initialTaxBurden.shortTerm, net: initialStNet },
        longTerm: { ...initialTaxBurden.longTerm, net: initialLtNet }
      },
      projected: {
        totalTaxable: projectedTotal,
        shortTerm: { ...projectedProfile.shortTerm, net: projectedStNet },
        longTerm: { ...projectedProfile.longTerm, net: projectedLtNet }
      },
      estimatedTaxSavings: (initialTotal - projectedTotal) * 0.30
    };
  }, [assetHoldings, initialTaxBurden, selectedAssetIds]);

  const lastSavings = useRef(0);
  useEffect(() => {
    if (simulationResults && simulationResults.estimatedTaxSavings !== lastSavings.current) {
      if (simulationResults.estimatedTaxSavings > lastSavings.current && simulationResults.estimatedTaxSavings > 0 && selectedAssetIds.length > 0) {
        toast.success(`Tax savings increased: ₹${simulationResults.estimatedTaxSavings.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, { icon: '💰' });
      }
      lastSavings.current = simulationResults.estimatedTaxSavings;
    }
  }, [simulationResults, selectedAssetIds]);

  return (
    <SimulationContext.Provider value={{
      assetHoldings,
      initialTaxBurden,
      selectedAssetIds,
      isInitializing: loadingState.isInitializing,
      errorMessage: loadingState.errorMessage,
      simulationResults,
      handleSelectionToggle,
      selectAllCandidates,
      clearSelection,
      applySmartOptimization
    }}>
      {children}
    </SimulationContext.Provider>
  );
};

export const useTaxSimulation = () => useContext(SimulationContext);
