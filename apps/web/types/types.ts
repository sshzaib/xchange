export interface CryptoPair {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  volume24h: string;
  high24h: number;
  low24h: number;
  iconColor: string;
  sparkline: number[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  balanceUsdt: number;
  isLoggedIn: boolean;
}

export interface TradeOrder {
  pair: string;
  type: 'buy' | 'sell';
  amount: number;
  price: number;
  total: number;
}
