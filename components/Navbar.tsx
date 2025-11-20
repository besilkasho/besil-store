import React from 'react';
import { Menu, Wallet, CreditCard } from 'lucide-react';
import { APP_NAME } from '../constants';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  walletBalance: number;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, walletBalance }) => {
  return (
    <nav className="bg-primary-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="bg-white/10 p-2 rounded-full ml-3">
                <Wallet className="h-6 w-6 text-accent-500" />
            </div>
            <div className="flex flex-col">
                <span className="font-bold text-lg md:text-xl tracking-wide leading-tight">{APP_NAME}</span>
                <span className="text-[10px] text-primary-200">لتحويل الأموال</span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4 space-x-reverse">
             {/* Wallet Display Badge */}
             <div className="bg-primary-800 px-4 py-1.5 rounded-full border border-primary-700 flex items-center gap-2 ml-4">
                <span className="text-xs text-primary-300">رصيد المحفظة:</span>
                <span className="font-bold text-accent-500 font-mono text-lg">{walletBalance.toLocaleString()} TRY</span>
             </div>

            <button
              onClick={() => setActiveTab('wallet')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                activeTab === 'wallet' ? 'bg-primary-700 text-white' : 'text-primary-100 hover:bg-primary-700'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              إدارة المحفظة
            </button>

            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'home' ? 'bg-primary-700 text-white' : 'text-primary-100 hover:bg-primary-700'
              }`}
            >
              الرئيسية
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'history' ? 'bg-primary-700 text-white' : 'text-primary-100 hover:bg-primary-700'
              }`}
            >
              السجل
            </button>
          </div>
          
          {/* Mobile Menu Button & Balance */}
          <div className="flex items-center md:hidden gap-2">
            <div className="bg-primary-800 px-3 py-1 rounded-lg border border-primary-700 flex flex-col items-end">
                <span className="text-[10px] text-primary-300">الرصيد</span>
                <span className="font-bold text-accent-500 font-mono text-sm">{walletBalance.toLocaleString()} ₺</span>
            </div>
            <button
              onClick={() => setActiveTab(activeTab === 'wallet' ? 'home' : 'wallet')}
              className="bg-primary-800 inline-flex items-center justify-center p-2 rounded-md text-primary-100 hover:text-white hover:bg-primary-700 focus:outline-none"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;