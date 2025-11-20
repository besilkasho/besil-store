import React, { useState, useEffect } from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Converter from './components/Converter';
import TransferForm from './components/TransferForm';
import Receipt from './components/Receipt';
import History from './components/History';
import WalletManager from './components/WalletManager';
import { Currency, Transaction } from './types';
import { CONTACT_WHATSAPP, CONTACT_INSTAGRAM, CONTACT_WHATSAPP_DISPLAY } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'history' | 'wallet'
  const [step, setStep] = useState<'converter' | 'details' | 'receipt'>('converter');
  
  // Wallet State
  const [walletBalance, setWalletBalance] = useState(0);

  // Transaction State
  const [currentAmount, setCurrentAmount] = useState(0);
  const [currentTargetCurrency, setCurrentTargetCurrency] = useState<Currency>(Currency.SYP);
  const [currentRate, setCurrentRate] = useState(1);
  const [currentTransaction, setCurrentTransaction] = useState<Transaction | null>(null);
  
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Load history and wallet from local storage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('basel_store_history');
    if (savedHistory) {
      try {
        setTransactions(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to load history");
      }
    }
    
    const savedBalance = localStorage.getItem('basel_store_balance');
    if (savedBalance) {
        setWalletBalance(parseFloat(savedBalance) || 0);
    }
  }, []);

  const updateBalance = (newBalance: number) => {
      setWalletBalance(newBalance);
      localStorage.setItem('basel_store_balance', newBalance.toString());
  }

  const handleDeposit = (amount: number) => {
      updateBalance(walletBalance + amount);
  }

  const handleStartTransfer = (amount: number, targetCurrency: Currency, rate: number) => {
    if (amount <= 0) {
        alert("يرجى إدخال مبلغ صحيح");
        return;
    }
    if (amount > walletBalance) {
        alert("رصيد المحفظة غير كافٍ. يرجى شحن المحفظة.");
        setActiveTab('wallet');
        return;
    }

    setCurrentAmount(amount);
    setCurrentTargetCurrency(targetCurrency);
    setCurrentRate(rate);
    setStep('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteTransfer = (transaction: Transaction) => {
    // Deduct from wallet
    updateBalance(walletBalance - transaction.amountSent);

    setCurrentTransaction(transaction);
    const updatedHistory = [...transactions, transaction];
    setTransactions(updatedHistory);
    localStorage.setItem('basel_store_history', JSON.stringify(updatedHistory));
    setStep('receipt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setStep('converter');
    setCurrentAmount(0);
    setCurrentTransaction(null);
  };

  const renderContent = () => {
    if (activeTab === 'history') {
        return <History transactions={transactions} />;
    }

    if (activeTab === 'wallet') {
        return <WalletManager balance={walletBalance} onDeposit={handleDeposit} />;
    }

    switch (step) {
        case 'converter':
            return (
                <Converter 
                    onStartTransfer={handleStartTransfer} 
                    walletBalance={walletBalance}
                    onRequestDeposit={() => setActiveTab('wallet')}
                />
            );
        case 'details':
            return (
                <TransferForm 
                    amount={currentAmount}
                    targetCurrency={currentTargetCurrency}
                    rate={currentRate}
                    onBack={() => setStep('converter')}
                    onComplete={handleCompleteTransfer}
                />
            );
        case 'receipt':
            return currentTransaction ? (
                <Receipt transaction={currentTransaction} onReset={handleReset} />
            ) : null;
        default:
            return <Converter onStartTransfer={handleStartTransfer} walletBalance={walletBalance} onRequestDeposit={() => setActiveTab('wallet')} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-12">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} walletBalance={walletBalance} />
      
      <main className="max-w-lg mx-auto px-4 pt-8">
        {activeTab === 'home' && step === 'converter' && (
             <div className="text-center mb-8">
                <h1 className="text-3xl font-black text-primary-900 mb-2">بأسل ستور</h1>
                <p className="text-gray-600 text-lg">محفظتك الآمنة للتحويل إلى سوريا</p>
            </div>
        )}
       
        {renderContent()}

        {/* Footer Info & Contact - Show only on Home/Converter step */}
        {activeTab === 'home' && step === 'converter' && (
            <>
                <div className="mt-8 grid grid-cols-2 gap-4 text-center">
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="text-2xl font-bold text-primary-600 mb-1">+5K</div>
                        <div className="text-xs text-gray-500">عميل يثق بنا</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="text-2xl font-bold text-primary-600 mb-1">100%</div>
                        <div className="text-xs text-gray-500">أمان وسرعة</div>
                    </div>
                </div>

                <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
                    <h3 className="text-center text-gray-800 font-bold mb-4">تواصل معنا</h3>
                    <div className="flex flex-col gap-3">
                        <a 
                            href={`https://wa.me/${CONTACT_WHATSAPP}`} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="flex items-center justify-center gap-2 bg-green-50 text-green-700 py-3 rounded-lg hover:bg-green-100 transition-colors border border-green-100"
                        >
                             <MessageCircle className="w-5 h-5" />
                             <span className="font-bold" dir="ltr">{CONTACT_WHATSAPP_DISPLAY}</span>
                        </a>
                        <a 
                            href={`https://instagram.com/${CONTACT_INSTAGRAM}`} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="flex items-center justify-center gap-2 bg-pink-50 text-pink-700 py-3 rounded-lg hover:bg-pink-100 transition-colors border border-pink-100"
                        >
                             <Instagram className="w-5 h-5" />
                             <span className="font-bold" dir="ltr">@{CONTACT_INSTAGRAM}</span>
                        </a>
                    </div>
                </div>
            </>
        )}
      </main>
    </div>
  );
};

export default App;