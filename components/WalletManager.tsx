import React, { useState } from 'react';
import { CreditCard, Copy, CheckCircle, Landmark, AlertCircle } from 'lucide-react';

interface WalletManagerProps {
  balance: number;
  onDeposit: (amount: number) => void;
}

const WalletManager: React.FC<WalletManagerProps> = ({ balance, onDeposit }) => {
  const [amount, setAmount] = useState('');
  const [isDepositing, setIsDepositing] = useState(false);
  const [copied, setCopied] = useState(false);

  // Fictional IBAN for Basel Store
  const IBAN = "TR90 0006 4000 0011 2233 4455 66";
  const ACCOUNT_NAME = "BASEL STORE LTD";

  const handleCopyIBAN = () => {
    navigator.clipboard.writeText(IBAN);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!val || val <= 0) return;

    setIsDepositing(true);
    // Simulate bank processing time
    setTimeout(() => {
      onDeposit(val);
      setAmount('');
      setIsDepositing(false);
      alert("تم إضافة الرصيد بنجاح!");
    }, 1500);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 animate-fadeIn">
      <div className="text-center mb-8">
        <div className="bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Landmark className="w-8 h-8 text-primary-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">محفظتي</h2>
        <p className="text-gray-500">الرصيد الحالي المتاح للتحويل</p>
        <div className="mt-4 text-4xl font-black text-primary-700 font-mono">
          {balance.toLocaleString()} <span className="text-xl text-gray-400">TRY</span>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-6">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center">
          <CreditCard className="w-5 h-5 ml-2 text-primary-600" />
          شحن المحفظة عبر الإيبان
        </h3>
        
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-6">
          <p className="text-sm text-gray-500 mb-1">اسم المستفيد</p>
          <p className="font-bold text-gray-900 mb-3">{ACCOUNT_NAME}</p>
          
          <p className="text-sm text-gray-500 mb-1">رقم الإيبان (IBAN)</p>
          <div className="flex items-center justify-between bg-white p-3 rounded border border-gray-200">
            <code className="font-mono font-bold text-primary-800 text-sm sm:text-base break-all">{IBAN}</code>
            <button onClick={handleCopyIBAN} className="mr-2 text-gray-400 hover:text-primary-600 transition-colors">
              {copied ? <CheckCircle className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
          <div className="mt-3 flex items-start gap-2 text-xs text-amber-600 bg-amber-50 p-2 rounded">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <p>ملاحظة: عند التحويل البنكي، يرجى كتابة رقم هاتفك في خانة الشرح (Description) لضمان إضافة الرصيد فوراً.</p>
          </div>
        </div>

        <form onSubmit={handleDeposit}>
          <label className="block text-sm font-medium text-gray-700 mb-2">المبلغ الذي قمت بتحويله (تأكيد الإيداع)</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="مثال: 1000"
              className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
              min="1"
            />
            <button
              type="submit"
              disabled={isDepositing || !amount}
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 rounded-lg shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {isDepositing ? "جاري التأكيد..." : "إيداع الرصيد"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WalletManager;