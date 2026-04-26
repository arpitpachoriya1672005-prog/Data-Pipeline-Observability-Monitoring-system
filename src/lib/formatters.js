export const formatCurrency = (value) => {
  if (value == null || Number.isNaN(value)) return '0.00';
  
  const absValue = Math.abs(value);
  if (absValue > 0 && absValue < 0.01) {
    if (absValue < 1e-6) return value > 0 ? '< 0.000001' : '> -0.000001';
    return new Intl.NumberFormat('en-IN', { minimumFractionDigits: 4, maximumFractionDigits: 6 }).format(value);
  }
  
  return new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
};

export const formatTokenAmount = (amount) => {
  if (amount == null || Number.isNaN(amount)) return '0.0000';
  
  const absAmount = Math.abs(amount);
  if (absAmount > 0 && absAmount < 1e-4) {
    if (absAmount < 1e-6) return '< 0.000001';
    return new Intl.NumberFormat('en-IN', { minimumFractionDigits: 4, maximumFractionDigits: 8 }).format(amount);
  }
  
  return new Intl.NumberFormat('en-IN', { minimumFractionDigits: 4, maximumFractionDigits: 4 }).format(amount);
};
