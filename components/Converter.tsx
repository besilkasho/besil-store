import React, { useState, useMemo } from 'react';
import { ArrowDown, Send, TrendingUp, AlertTriangle, Wallet } from 'lucide-react';
import { Currency } from '../types';
import { INITIAL_RATES } from '../constants';

interface ConverterProps {
  onStartTransfer: (amount: number, targetCurrency: Currency, rate: number) => void;
  walletBalance: number;
  onRequestDeposit: () => void;
}

const Converter: React.FC<ConverterProps> = ({ onStartTransfer, walletBalance, onRequestDeposit }) => {
  const [amount, setAmount] = useState<string>('1000');
  const [targetCurrency, setTargetCurrency] = useState<Currency>(Currency.SYP);

  const currentRate = useMemo(() => {
    return INITIAL_RATES.find(r => r.to === targetCurrency)?.rate || 1;
  }, [targetCurrency]);

  const numericAmount = parseFloat(amount) || 0;
  const convertedAmount = numericAmount * currentRate;
  const hasInsufficientFunds = numericAmount > walletBalance;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (/^\d*\.?\d*$/.test(val)) {
      setAmount(val);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">محول العملات</h2>
        <div className="flex items-center text-emerald-600 text-sm bg-emerald-50 px-3 py-1 rounded-full">
            <TrendingUp className="w-4 h-4 ml-1" />
            <span>سعر مباشر</span>
        </div>
      </div>

      {/* Wallet Status Warning */}
      {hasInsufficientFunds && (
        <div className="mb-4 bg-red-50 border border-red-100 rounded-lg p-3 flex items-start gap-2 animate-pulse">
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div>
                <p className="text-sm font-bold text-red-800">رصيد المحفظة غير كافٍ</p>
                <p className="text-xs text-red-600 mt-1">
                    رصيدك الحالي {walletBalance.toLocaleString()} TRY. يرجى شحن المحفظة للمتابعة.
                </p>
            </div>
        </div>
      )}

      {/* Input Section */}
      <div className="space-y-4 relative">
        
        {/* Sender Amount */}
        <div className={`bg-gray-50 p-4 rounded-xl border transition-all ${hasInsufficientFunds ? 'border-red-300 ring-1 ring-red-200' : 'border-gray-200 focus-within:ring-2 focus-within:ring-primary-500'}`}>
            <label className="block text-xs font-medium text-gray-500 mb-1">أنت ترسل (من المحفظة)</label>
            <div className="flex items-center">
                <input
                    type="text"
                    value={amount}
                    onChange={handleAmountChange}
                    className="w-full bg-transparent text-3xl font-bold text-gray-900 outline-none placeholder-gray-300"
                    placeholder="0"
                />
                <div className="flex items-center gap-2 mr-2">
                    <img src="https://flagcdn.com/w40/tr.png" alt="Turkey" className="w-6 h-auto rounded-sm shadow-sm" />
                    <span className="font-bold text-gray-600">TRY</span>
                </div>
            </div>
        </div>

        {/* Divider with Swap Icon */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[45%] z-10">
             <div className="bg-white p-2 rounded-full shadow-md border border-gray-100">
                 <ArrowDown className="w-5 h-5 text-primary-600" />
             </div>
        </div>

        {/* Receiver Amount */}
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
            <label className="block text-xs font-medium text-gray-500 mb-1">المستلم يحصل على</label>
            <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-primary-700 break-all">
                    {convertedAmount.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </span>
                <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-lg shadow-sm border border-gray-200">
                    <select 
                        value={targetCurrency}
                        onChange={(e) => setTargetCurrency(e.target.value as Currency)}
                        className="bg-transparent font-bold text-gray-700 outline-none cursor-pointer appearance-none pl-4"
                        style={{ direction: 'ltr' }}
                    >
                        <option value={Currency.SYP}>SYP</option>
                        <option value={Currency.USD}>USD</option>
                    </select>
                    {targetCurrency === Currency.SYP ? (
                         <img src="https://flagcdn.com/w40/sy.png" alt="Syria" className="w-6 h-auto rounded-sm shadow-sm" />
                    ) : (
                         <img src="https://flagcdn.com/w40/us.png" alt="USA" className="w-6 h-auto rounded-sm shadow-sm" />
                    )}
                </div>
            </div>
        </div>

      </div>

      {/* Rate Info */}
      <div className="mt-4 flex items-center justify-between text-sm text-gray-500 px-2">
          <span>سعر الصرف الحالي:</span>
          <span className="font-mono font-bold">1 TRY = {currentRate.toFixed(2)} {targetCurrency}</span>
      </div>

      {/* Action Buttons */}
      {hasInsufficientFunds ? (
        <button
            onClick={onRequestDeposit}
            className="mt-8 w-full bg-gray-800 hover:bg-gray-900 text-white text-lg font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center"
        >
            <span>شحن المحفظة الآن</span>
            <Wallet className="mr-2 w-5 h-5" />
        </button>
      ) : (
        <button
            onClick={() => onStartTransfer(numericAmount, targetCurrency, currentRate)}
            className="mt-8 w-full bg-primary-600 hover:bg-primary-700 text-white text-lg font-bold py-4 rounded-xl shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center group"
        >
            <span>متابعة التحويل</span>
            <Send className="mr-2 w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        </button>
      )}
    </div>
  );
};

export default Converter;