import React, { useState } from 'react';
import { ArrowRight, User, MapPin, Phone, Loader2 } from 'lucide-react';
import { Currency, Transaction } from '../types';
import { CITIES } from '../constants';

interface TransferFormProps {
  amount: number;
  targetCurrency: Currency;
  rate: number;
  onBack: () => void;
  onComplete: (transaction: Transaction) => void;
}

const TransferForm: React.FC<TransferFormProps> = ({
  amount,
  targetCurrency,
  rate,
  onBack,
  onComplete,
}) => {
  const [receiverName, setReceiverName] = useState('');
  const [receiverCity, setReceiverCity] = useState(CITIES[0]);
  const [receiverPhone, setReceiverPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const convertedAmount = amount * rate;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API delay
    setTimeout(() => {
      const newTransaction: Transaction = {
        id: `TRX-${Math.floor(Math.random() * 1000000)}`,
        amountSent: amount,
        currencySent: Currency.TRY,
        amountReceived: convertedAmount,
        currencyReceived: targetCurrency,
        receiverName,
        receiverCity,
        receiverPhone,
        date: new Date().toISOString(),
        status: 'completed', // Auto complete for demo since we deducted wallet
      };
      onComplete(newTransaction);
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 animate-fadeIn">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors ml-2">
            <ArrowRight className="w-6 h-6 text-gray-600" />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">بيانات المستلم</h2>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6 flex items-center justify-between">
        <span className="text-blue-800 font-medium">المبلغ المراد استلامه:</span>
        <span className="text-xl font-bold text-blue-900">
            {convertedAmount.toLocaleString()} {targetCurrency}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الاسم الكامل للمستلم</label>
            <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    required
                    type="text"
                    value={receiverName}
                    onChange={(e) => setReceiverName(e.target.value)}
                    className="block w-full pr-10 pl-3 py-3 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 shadow-sm transition-all"
                    placeholder="مثال: محمد أحمد"
                />
            </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">المدينة</label>
            <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <select
                    value={receiverCity}
                    onChange={(e) => setReceiverCity(e.target.value)}
                    className="block w-full pr-10 pl-3 py-3 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 shadow-sm bg-white"
                >
                    {CITIES.map(city => (
                        <option key={city} value={city}>{city}</option>
                    ))}
                </select>
            </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
            <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    required
                    type="tel"
                    value={receiverPhone}
                    onChange={(e) => setReceiverPhone(e.target.value)}
                    className="block w-full pr-10 pl-3 py-3 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 shadow-sm transition-all"
                    placeholder="09XX XXX XXX"
                    style={{ direction: 'ltr', textAlign: 'right' }}
                />
            </div>
        </div>

        <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
        >
            {isSubmitting ? (
                <>
                    <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                    جاري المعالجة...
                </>
            ) : (
                "تأكيد الدفع والإرسال"
            )}
        </button>
      </form>
    </div>
  );
};

export default TransferForm;