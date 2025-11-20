import React, { useEffect } from 'react';
import { CheckCircle, Download, Home, Wallet, Phone, Instagram } from 'lucide-react';
import { Transaction } from '../types';
import { APP_NAME, CONTACT_WHATSAPP_DISPLAY, CONTACT_INSTAGRAM } from '../constants';

interface ReceiptProps {
  transaction: Transaction;
  onReset: () => void;
}

const Receipt: React.FC<ReceiptProps> = ({ transaction, onReset }) => {
  
  useEffect(() => {
    // Update document title for "Save as PDF" filename
    const originalTitle = document.title;
    document.title = `فاتورة_${APP_NAME.replace(' ', '_')}_${transaction.id}`;
    
    return () => {
      document.title = originalTitle;
    };
  }, [transaction.id]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      id="receipt-container" 
      className="bg-white rounded-2xl shadow-xl p-8 text-center animate-scaleIn relative overflow-hidden"
    >
      {/* Watermark or Branding for Print */}
      <div className="flex flex-col items-center justify-center mb-6 border-b border-gray-100 pb-4">
         <div className="flex items-center gap-2 text-primary-700 mb-1">
             <Wallet className="w-6 h-6" />
             <h1 className="text-2xl font-black tracking-wide">{APP_NAME}</h1>
         </div>
         <p className="text-xs text-gray-400">خدمات تحويل الأموال الموثوقة</p>
      </div>

      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-green-600" />
      </div>
      
      <h2 className="text-3xl font-bold text-gray-800 mb-2">إيصال تحويل</h2>
      <p className="text-gray-500 mb-8 text-sm">
        رقم المعاملة: <span className="font-mono font-bold text-gray-700 bg-gray-100 px-2 py-1 rounded">{transaction.id}</span>
      </p>

      <div className="bg-gray-50 rounded-xl p-6 text-right space-y-4 mb-8 border border-gray-200 border-dashed">
        <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500">التاريخ</span>
            <span className="font-bold text-gray-900">{new Date(transaction.date).toLocaleDateString('ar-EG')} {new Date(transaction.date).toLocaleTimeString('ar-EG', {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
        <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500">المبلغ المرسل</span>
            <span className="font-bold text-gray-900">{transaction.amountSent.toLocaleString()} {transaction.currencySent}</span>
        </div>
        <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500">المبلغ المستلم</span>
            <span className="font-bold text-green-600 text-lg">{transaction.amountReceived.toLocaleString()} {transaction.currencyReceived}</span>
        </div>
        <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500">المستلم</span>
            <span className="font-bold text-gray-900">{transaction.receiverName}</span>
        </div>
        <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500">رقم الهاتف</span>
            <span className="font-bold text-gray-900" style={{direction: 'ltr'}}>{transaction.receiverPhone}</span>
        </div>
        <div className="flex justify-between">
            <span className="text-gray-500">المدينة</span>
            <span className="font-bold text-gray-900">{transaction.receiverCity}</span>
        </div>
      </div>

      {/* Contact Info on Receipt */}
      <div className="mt-6 border-t border-gray-100 pt-4">
         <p className="text-xs text-gray-400 mb-2 font-bold uppercase tracking-wider">للتواصل والاستفسار</p>
         <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-1 text-gray-600 bg-gray-50 px-2 py-1 rounded">
                <Phone className="w-3 h-3" />
                <span dir="ltr" className="font-mono">{CONTACT_WHATSAPP_DISPLAY}</span>
            </div>
             <div className="flex items-center gap-1 text-gray-600 bg-gray-50 px-2 py-1 rounded">
                <Instagram className="w-3 h-3" />
                <span dir="ltr">@{CONTACT_INSTAGRAM}</span>
            </div>
         </div>
      </div>

      <div id="receipt-footer" className="text-center mt-6 hidden print:block">
          <p className="text-sm text-gray-500 font-bold">شكراً لاستخدامكم {APP_NAME}</p>
          <p className="text-xs text-gray-400 mt-1">يرجى الاحتفاظ بهذا الإيصال للمراجعة</p>
      </div>

      <div id="receipt-actions" className="flex flex-col gap-3 mt-8">
        <button 
            onClick={handlePrint}
            className="w-full bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center shadow-lg"
        >
            <Download className="w-5 h-5 ml-2" />
            حفظ الإيصال (PDF/طباعة)
        </button>
        
        <button 
            onClick={onReset}
            className="w-full bg-primary-50 hover:bg-primary-100 text-primary-700 font-bold py-3 rounded-xl transition-colors flex items-center justify-center border border-primary-200"
        >
            <Home className="w-5 h-5 ml-2" />
            العودة للرئيسية
        </button>
      </div>
      
      <p id="receipt-note" className="mt-6 text-xs text-gray-400 print:hidden">
        يرجى الاحتفاظ برقم المعاملة. سيتم التواصل معكم عبر واتساب لتأكيد الإيداع.
      </p>
    </div>
  );
};

export default Receipt;