import React, { useState } from 'react';
import { ArrowDownUp, Zap, Shield, Sparkles, Check } from 'lucide-react';
import { UserProfile } from '../types/types';
import { CryptoPair } from '../data/cryptoData';

interface HeroSectionProps {
  user: UserProfile;
  cryptoPairs: CryptoPair[];
  onOpenAuth: () => void;
  onTradeExecuted: (summary: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  user,
  cryptoPairs,
  onOpenAuth,
  onTradeExecuted,
}) => {
  const [payAmount, setPayAmount] = useState('1000');
  const [selectedCoin, setSelectedCoin] = useState<CryptoPair>(cryptoPairs[0] || {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 96420.50,
    change24h: 3.42,
    volume24h: '$38.2B',
    high24h: 97800,
    low24h: 93100,
    iconColor: '#F7931A',
    sparkline: [],
  });

  const numPay = parseFloat(payAmount) || 0;
  const receiveAmount = (numPay / selectedCoin.price).toFixed(6);

  const handleQuickSwap = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.isLoggedIn) {
      onOpenAuth();
      return;
    }
    onTradeExecuted(`Swapped $${numPay} USDT for ${receiveAmount} ${selectedCoin.symbol}`);
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-10 sm:pt-12 sm:pb-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Gen Crypto Exchange</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Trade Crypto <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">Instantly</span> & Securely
            </h1>

            <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
              Experience zero-fee trades, real-time market order matching, and institutional grade custody. Log in with Google to start trading in under 10 seconds.
            </p>

            {/* Quick Benefits Pills */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-300 pt-1">
              <div className="flex items-center gap-1.5 bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-lg">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>Sub-second Execution</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-lg">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Full Asset Protection</span>
              </div>
            </div>

            {/* Google Sign-in CTA Banner if not logged in */}
            {!user.isLoggedIn ? (
              <div className="pt-2">
                <button
                  onClick={onOpenAuth}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 px-6 py-3.5 text-sm font-bold shadow-xl shadow-slate-950/50 transition-all border border-slate-200 active:scale-[0.98]"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>
                <p className="text-[11px] text-slate-500 mt-2">
                  No password required. Instant login via your Google Account.
                </p>
              </div>
            ) : (
              <div className="pt-1 flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl max-w-md">
                <div className="h-8 w-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-emerald-300">Connected with Google</div>
                  <div className="text-[11px] text-slate-400">Signed in as {user.email}</div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Instant Swap Widget */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleQuickSwap}
              className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-2xl backdrop-blur-md space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <ArrowDownUp className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-bold text-white">Instant Swap</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                  0% Fee
                </span>
              </div>

              {/* Pay Input */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-slate-400 flex justify-between">
                  <span>You Pay</span>
                  <span>Balance: ${user.isLoggedIn ? user.balanceUsdt.toLocaleString() : '0.00'} USDT</span>
                </label>
                <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
                  <input
                    type="number"
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="w-full bg-transparent text-lg font-bold text-white focus:outline-none"
                    placeholder="0.00"
                  />
                  <div className="flex items-center gap-1.5 bg-slate-800 px-2.5 py-1 rounded-lg text-xs font-bold text-slate-200">
                    <span>USDT</span>
                  </div>
                </div>
              </div>

              {/* Receive Input */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-slate-400 flex justify-between">
                  <span>You Receive (Est.)</span>
                  <span>1 {selectedCoin.symbol} ≈ ${selectedCoin.price.toLocaleString()}</span>
                </label>
                <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
                  <input
                    type="text"
                    readOnly
                    value={receiveAmount}
                    className="w-full bg-transparent text-lg font-bold text-emerald-400 focus:outline-none"
                  />
                  <select
                    value={selectedCoin.id}
                    onChange={(e) => {
                      const coin = cryptoPairs.find((c) => c.id === e.target.value);
                      if (coin) setSelectedCoin(coin);
                    }}
                    className="bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold rounded-lg px-2.5 py-1 focus:outline-none cursor-pointer"
                  >
                    {cryptoPairs.map((pair) => (
                      <option key={pair.id} value={pair.id}>
                        {pair.symbol}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Swap Action Button */}
              {user.isLoggedIn ? (
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-lg shadow-emerald-500/20 transition-all active:scale-[0.98]"
                >
                  Execute Instant Swap
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 py-3 text-xs font-bold text-slate-900 shadow-lg transition-all active:scale-[0.98]"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Login with Google to Trade</span>
                </button>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
