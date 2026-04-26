import React from 'react';
import { TaxSimulationProvider } from './app/TaxSimulationContext';
import { MainDashboard } from './views/MainDashboard';
import { Toaster } from 'react-hot-toast';

export const AppRoot = () => {
  return (
    <TaxSimulationProvider>
      <MainDashboard />
      <Toaster position="top-center" toastOptions={{
        style: {
          background: '#18181b',
          color: '#fff',
          border: '1px solid #27272a',
        }
      }} />
    </TaxSimulationProvider>
  );
};

export default AppRoot;
