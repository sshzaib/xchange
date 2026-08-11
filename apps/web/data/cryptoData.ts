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

export const INITIAL_CRYPTO_PAIRS: CryptoPair[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 96420.50,
    change24h: 3.42,
    volume24h: '$38.2B',
    high24h: 97800.00,
    low24h: 93100.00,
    iconColor: '#F7931A',
    sparkline: [93200, 94100, 93800, 95200, 94900, 96100, 96420],
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3480.25,
    change24h: 1.85,
    volume24h: '$19.4B',
    high24h: 3550.00,
    low24h: 3390.00,
    iconColor: '#627EEA',
    sparkline: [3390, 3410, 3400, 3450, 3430, 3470, 3480],
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    price: 198.75,
    change24h: 6.12,
    volume24h: '$8.7B',
    high24h: 204.50,
    low24h: 185.00,
    iconColor: '#14F195',
    sparkline: [186, 189, 192, 188, 195, 197, 198.75],
  },
  {
    id: 'binancecoin',
    name: 'BNB',
    symbol: 'BNB',
    price: 642.10,
    change24h: -0.45,
    volume24h: '$2.1B',
    high24h: 652.00,
    low24h: 638.00,
    iconColor: '#F3BA2F',
    sparkline: [648, 650, 646, 642, 645, 640, 642.10],
  },
  {
    id: 'ripple',
    name: 'XRP',
    symbol: 'XRP',
    price: 2.34,
    change24h: 12.80,
    volume24h: '$6.8B',
    high24h: 2.45,
    low24h: 2.05,
    iconColor: '#23292F',
    sparkline: [2.05, 2.12, 2.18, 2.22, 2.28, 2.31, 2.34],
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.88,
    change24h: -1.20,
    volume24h: '$1.3B',
    high24h: 0.92,
    low24h: 0.86,
    iconColor: '#0033AD',
    sparkline: [0.90, 0.89, 0.91, 0.88, 0.87, 0.89, 0.88],
  }
];
