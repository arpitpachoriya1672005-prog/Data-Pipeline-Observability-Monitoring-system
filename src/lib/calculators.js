export const computeNetPosition = (gains, losses) => gains - losses;

export const sumTaxBurden = (shortTermNet, longTermNet) => shortTermNet + longTermNet;

export const projectTaxImpact = (initialState, selectedHoldings) => {
  return selectedHoldings.reduce((acc, holding) => {
    const nextState = { ...acc };

    if (holding.shortTerm) {
      nextState.shortTerm = { ...nextState.shortTerm };
      if (holding.shortTerm.gain > 0) {
        nextState.shortTerm.profits += holding.shortTerm.gain;
      } else {
        nextState.shortTerm.losses += Math.abs(holding.shortTerm.gain);
      }
    }

    if (holding.longTerm) {
      nextState.longTerm = { ...nextState.longTerm };
      if (holding.longTerm.gain > 0) {
        nextState.longTerm.profits += holding.longTerm.gain;
      } else {
        nextState.longTerm.losses += Math.abs(holding.longTerm.gain);
      }
    }

    return nextState;
  }, JSON.parse(JSON.stringify(initialState)));
};
