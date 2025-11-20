import React from 'react';
import { Clock, ArrowUpRight } from 'lucide-react';
import { Transaction } from '../types';

interface HistoryProps {
  transactions: Transaction[];
}

const History: React.FC<HistoryProps> = ({ transactions }) => {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-500 bg-white rounded-2xl shadow-md">
        <Clock className="w-12 h-12 mb-4 opacity-20" />
        <p>لا يوجد سجل تحويلات حتى الآن</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">سجل العمليات السابقة</h2>
      {transactions.slice().reverse().map((tx) => (
        <div key={tx.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center ml-4 shrink-0">
                <ArrowUpRight className="w-5 h-5 text-primary-600" />
            </div>
            <div>
                <h3 className="font-bold text-gray-800 text-sm">{tx.receiverName}</h3>
                <p className="text-xs text-gray-500">{new Date(tx.date).toLocaleDateString('ar-EG')}</p>
            </div>
          </div>
          <div className="text-left">
             <span className="block font-bold text-gray-900 text-sm">-{tx.amountSent} TRY</span>
             <span className="block text-xs text-green-600 font-medium">+{tx.amountReceived.toLocaleString()} {tx.currencyReceived}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default History;