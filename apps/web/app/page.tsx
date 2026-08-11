"use client"
import React, { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { MarketTable } from '../components/MarketTable';
import { TradeModal } from '../components/TradeModal';
import { Footer } from '../components/Footer';
import { INITIAL_CRYPTO_PAIRS } from '../data/cryptoData';
import { UserProfile, CryptoPair } from '../types/types';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { GOOGLE_AUTH_URL, clearTokens, consumeAuthCallback, restoreSession } from '../lib/auth';

const LOGGED_OUT_USER: UserProfile = {
  id: '',
  name: '',
  email: '',
  avatarUrl: '',
  balanceUsdt: 0,
  isLoggedIn: false,
};

export default function Home() {
  const [cryptoPairs] = useState<CryptoPair[]>(INITIAL_CRYPTO_PAIRS);
  const [user, setUser] = useState<UserProfile>(LOGGED_OUT_USER);

  const [selectedTradePair, setSelectedTradePair] = useState<CryptoPair | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    const loggedInUser = consumeAuthCallback() ?? restoreSession();
    if (loggedInUser) {
      setUser(loggedInUser);
      showToast(`Signed in successfully as ${loggedInUser.email} via Google!`);
    }
  }, []);

  const handleOpenAuth = () => {
    window.location.href = GOOGLE_AUTH_URL;
  };

  const handleLogout = () => {
    clearTokens();
    setUser(LOGGED_OUT_USER);
    showToast('Signed out of Google session.', 'info');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Toast Banner */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-slate-900 border border-slate-700 px-4 py-3 shadow-2xl text-xs font-semibold animate-in slide-in-from-bottom-5 duration-300">
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-teal-400 shrink-0" />
          )}
          <span className="text-slate-200">{toast.message}</span>
        </div>
      )}

      {/* Navigation Header */}
      <Navbar
        user={user}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
      />

      {/* Main Single Page Content */}
      <main className="flex-1">
        {/* Short & Simple Hero Banner */}
        <HeroSection
          user={user}
          cryptoPairs={cryptoPairs}
          onOpenAuth={handleOpenAuth}
          onTradeExecuted={(msg) => showToast(msg)}
        />

        {/* Live Crypto Spot Markets */}
        <MarketTable
          cryptoPairs={cryptoPairs}
          onSelectPair={(pair) => setSelectedTradePair(pair)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Trade Execution Modal */}
      <TradeModal
        pair={selectedTradePair}
        user={user}
        onClose={() => setSelectedTradePair(null)}
        onOpenAuth={handleOpenAuth}
        onTradeSuccess={(msg) => showToast(msg)}
      />
    </div>
  );
}
