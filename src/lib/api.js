const RAW_ASSETS = [
  {
    id: "USDC",
    name: "USD Coin",
    imageUrl: "https://coin-images.coingecko.com/coins/images/6319/large/usdc.png?1696506694",
    currentPrice: 85.41,
    balance: 0.0015339999999994802,
    averageBuyPrice: 1.5863185433764244,
    shortTerm: { volume: 0.0015339999999994802, gain: 0.12858552735441697 },
    longTerm: { volume: 0, gain: 0 }
  },
  {
    id: "WETH",
    name: "Wrapped Ether",
    imageUrl: "https://coin-images.coingecko.com/coins/images/2518/large/weth.png?1696503332",
    currentPrice: 211756,
    balance: 0.00023999998390319965,
    averageBuyPrice: 3599.856066001555,
    shortTerm: { volume: 0.00023999998390319965, gain: 49.957471193511736 },
    longTerm: { volume: 0, gain: 0 }
  },
  {
    id: "WPOL",
    name: "Wrapped POL",
    imageUrl: "https://coin-images.coingecko.com/coins/images/4713/large/matic.png?1696505286",
    currentPrice: 22.08,
    balance: 2.3172764293128694,
    averageBuyPrice: 0.5227311370876341,
    shortTerm: { volume: 1.3172764293128694, gain: 49.954151016387065 },
    longTerm: { volume: 1, gain: 20 }
  },
  {
    id: "MATIC",
    name: "Polygon",
    imageUrl: "https://coin-images.coingecko.com/coins/images/4713/large/matic.png?1696505286",
    currentPrice: 45.12,
    balance: 1500.5,
    averageBuyPrice: 52.30,
    shortTerm: { volume: 500, gain: -1200 },
    longTerm: { volume: 1000.5, gain: -2500 }
  },
  {
    id: "USDT",
    name: "Tether",
    imageUrl: "https://coin-images.coingecko.com/coins/images/325/large/tether.png?1696501628",
    currentPrice: 83.50,
    balance: 5000,
    averageBuyPrice: 83.45,
    shortTerm: { volume: 5000, gain: 250 },
    longTerm: { volume: 0, gain: 0 }
  }
];

const INITIAL_TAX_PROFILE = {
  shortTerm: {
    profits: 70200.88,
    losses: 1548.53
  },
  longTerm: {
    profits: 5020,
    losses: 3050
  }
};

export const fetchAssetHoldings = () => 
  new Promise((res) => setTimeout(() => res(structuredClone(RAW_ASSETS)), 350));

export const fetchInitialTaxProfile = () => 
  new Promise((res) => setTimeout(() => res(structuredClone(INITIAL_TAX_PROFILE)), 350));
