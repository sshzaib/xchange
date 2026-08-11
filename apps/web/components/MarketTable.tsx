import React, { useState } from 'react';
import { Search, TrendingUp, TrendingDown, ArrowUpDown } from 'lucide-react';
import { CryptoPair } from '../data/cryptoData';

interface MarketTableProps {
  cryptoPairs: CryptoPair[];
  onSelectPair: (pair: CryptoPair) => void;
}

export const MarketTable: React.FC<MarketTableProps> = ({ cryptoPairs, onSelectPair }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<'price' | 'change24h' | 'name'>('change24h');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredPairs = cryptoPairs
    .filter(
      (pair) =>
        pair.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pair.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let multiplier = sortOrder === 'desc' ? -1 : 1;
      if (sortField === 'price') return (a.price - b.price) * multiplier;
      if (sortField === 'change24h') return (a.change24h - b.change24h) * multiplier;
      return a.name.localeCompare(b.name) * multiplier;
    });

  const toggleSort = (field: 'price' | 'change24h' | 'name') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  return (
    <section className="py-8 bg-slate-950 border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Table Top Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Top Markets</h2>
            <p className="text-xs text-slate-400 mt-0.5">Real-time spot price indexes and 24h trends</p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search coin or ticker..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto rounded-2xl border border-slate-800/80 bg-slate-900/50 shadow-xl">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-[11px] font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4 cursor-pointer hover:text-white" onClick={() => toggleSort('name')}>
                  <div className="flex items-center gap-1">
                    <span>Asset</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th className="py-3.5 px-4 text-right cursor-pointer hover:text-white" onClick={() => toggleSort('price')}>
                  <div className="flex items-center justify-end gap-1">
                    <span>Price (USDT)</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th className="py-3.5 px-4 text-right cursor-pointer hover:text-white" onClick={() => toggleSort('change24h')}>
                  <div className="flex items-center justify-end gap-1">
                    <span>24h Change</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th className="py-3.5 px-4 text-right hidden md:table-cell">24h Volume</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800/60 font-mono">
              {filteredPairs.map((coin) => {
                const isPositive = coin.change24h >= 0;
                return (
                  <tr key={coin.id} className="hover:bg-slate-800/40 transition-colors group">
                    {/* Coin Name & Symbol */}
                    <td className="py-4 px-4 font-sans">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-md shrink-0"
                          style={{ backgroundColor: coin.iconColor }}
                        >
                          {coin.symbol.slice(0, 3)}
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm group-hover:text-emerald-400 transition-colors">
                            {coin.name}
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono">{coin.symbol}/USDT</div>
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="py-4 px-4 text-right font-bold text-white text-sm">
                      ${coin.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                    </td>

                    {/* 24h Change */}
                    <td className="py-4 px-4 text-right font-semibold">
                      <div
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs ${
                          isPositive ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'
                        }`}
                      >
                        {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        <span>
                          {isPositive ? '+' : ''}
                          {coin.change24h.toFixed(2)}%
                        </span>
                      </div>
                    </td>

                    {/* 24h Volume */}
                    <td className="py-4 px-4 text-right text-slate-400 hidden md:table-cell">
                      {coin.volume24h}
                    </td>

                    {/* Quick Trade Button */}
                    <td className="py-4 px-4 text-right font-sans">
                      <button
                        onClick={() => onSelectPair(coin)}
                        className="rounded-lg bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 text-xs font-bold transition-all active:scale-95"
                      >
                        Trade
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
