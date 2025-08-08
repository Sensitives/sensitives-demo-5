
import React, { useState, createContext, useContext } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Dynamite from './Dynamite';

const WalletContext = createContext();
export const useWallet = () => useContext(WalletContext);

function Header() {
  const { wallet, selectedCurrency, setSelectedCurrency } = useWallet();
  const currentBalance = wallet[selectedCurrency];

  return (
    <header className="bg-[#07172a] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-white/80 hover:text-white font-semibold tracking-wide">Brisk</Link>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-4 px-4 py-2 rounded-2xl container-glass">
            <label className="flex items-center gap-2 text-sm">
              Bet with:
              <select
                value={selectedCurrency}
                onChange={e => setSelectedCurrency(e.target.value)}
                className="bg-[#021526] border border-white/20 rounded px-2 py-1 text-white"
              >
                <option value="coins">Coins</option>
                <option value="cash">Cash</option>
              </select>
            </label>
            <div className="opacity-40">|</div>
            <div className="text-sm">
              {selectedCurrency === 'coins' ? 'Coins' : 'Cash'} Balance:&nbsp;
              <span className="font-mono font-bold">{currentBalance}</span>
            </div>
          </div>
        </div>
        <div className="w-16" />
      </div>
    </header>
  );
}

function Home() {
  const navigate = useNavigate();
  return (
    <main className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Brisk</h1>
      <div className="grid place-items-center">
        <button
          onClick={() => navigate('/dynamite')}
          className="container-glass rounded-2xl p-6 w-64 hover:bg-white/10 transition"
          aria-label="Play Dynamite"
        >
          <div className="text-5xl mb-3 text-center">🧨</div>
          <div className="text-center text-lg font-semibold">Dynamite</div>
          <p className="text-xs text-white/70 mt-2 text-center">
            Avoid blasts and reveal safe spots on a 5×5 grid.
          </p>
        </button>
      </div>
    </main>
  );
}

export default function App() {
  const [wallet, setWallet] = useState({ coins: 100, cash: 100 });
  const [selectedCurrency, setSelectedCurrency] = useState('coins');

  function updateWallet(amount) {
    setWallet(w => {
      const cur = w[selectedCurrency];
      let updated = cur + amount;
      if (updated < 0) updated = 0;
      return { ...w, [selectedCurrency]: updated };
    });
  }

  return (
    <WalletContext.Provider value={{ wallet, selectedCurrency, setSelectedCurrency, updateWallet }}>
      <div className="min-h-screen bg-darkblue text-white flex flex-col">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dynamite" element={<Dynamite />} />
        </Routes>
      </div>
    </WalletContext.Provider>
  );
}
