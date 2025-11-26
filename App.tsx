import React, { useState } from 'react';
import { GraduationCap, Wallet } from 'lucide-react';
import PaymentForm from './components/PaymentForm';
import PaymentList from './components/PaymentList';
import Toast from './components/Toast';
import { Payment, ToastMessage, PaymentMethod } from './types';

// Helper to generate past dates
const getPastDate = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

// 20 Sample payments totaling exactly $2000
const SAMPLE_PAYMENTS: Payment[] = [
  { id: '1', studentName: 'Emma Wilson', amount: 150, date: getPastDate(1), method: PaymentMethod.ONLINE },
  { id: '2', studentName: 'James Rodriguez', amount: 50, date: getPastDate(1), method: PaymentMethod.CASH },
  { id: '3', studentName: 'Sophia Chen', amount: 200, date: getPastDate(2), method: PaymentMethod.CARD },
  { id: '4', studentName: 'Lucas Thompson', amount: 75, date: getPastDate(2), method: PaymentMethod.ONLINE },
  { id: '5', studentName: 'Ava Patel', amount: 125, date: getPastDate(3), method: PaymentMethod.CARD },
  { id: '6', studentName: 'Mason Kim', amount: 100, date: getPastDate(3), method: PaymentMethod.CASH },
  { id: '7', studentName: 'Isabella Martinez', amount: 100, date: getPastDate(4), method: PaymentMethod.ONLINE },
  { id: '8', studentName: 'Ethan Wright', amount: 100, date: getPastDate(5), method: PaymentMethod.CARD },
  { id: '9', studentName: 'Mia Johnson', amount: 100, date: getPastDate(6), method: PaymentMethod.ONLINE },
  { id: '10', studentName: 'Alexander Lee', amount: 50, date: getPastDate(7), method: PaymentMethod.CASH },
  { id: '11', studentName: 'Charlotte Brown', amount: 50, date: getPastDate(8), method: PaymentMethod.CASH },
  { id: '12', studentName: 'William Davis', amount: 100, date: getPastDate(9), method: PaymentMethod.ONLINE },
  { id: '13', studentName: 'Amelia Miller', amount: 100, date: getPastDate(10), method: PaymentMethod.CARD },
  { id: '14', studentName: 'Benjamin Taylor', amount: 100, date: getPastDate(11), method: PaymentMethod.ONLINE },
  { id: '15', studentName: 'Harper Anderson', amount: 100, date: getPastDate(12), method: PaymentMethod.CASH },
  { id: '16', studentName: 'Michael Thomas', amount: 200, date: getPastDate(13), method: PaymentMethod.CARD },
  { id: '17', studentName: 'Evelyn Moore', amount: 50, date: getPastDate(14), method: PaymentMethod.ONLINE },
  { id: '18', studentName: 'Daniel Jackson', amount: 50, date: getPastDate(15), method: PaymentMethod.CASH },
  { id: '19', studentName: 'Sofia Martin', amount: 100, date: getPastDate(16), method: PaymentMethod.CARD },
  { id: '20', studentName: 'Henry White', amount: 100, date: getPastDate(17), method: PaymentMethod.ONLINE },
];

const App: React.FC = () => {
  // State for storing payments in memory, initialized with sample data
  const [payments, setPayments] = useState<Payment[]>(SAMPLE_PAYMENTS);
  
  // State for showing toast notifications
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const handleAddPayment = (newPaymentData: Omit<Payment, 'id'>) => {
    const newPayment: Payment = {
      ...newPaymentData,
      id: Date.now().toString(), // Simple unique ID using timestamp
    };

    setPayments((prev) => [newPayment, ...prev]);
    
    setToast({
      message: `Payment of $${newPayment.amount.toFixed(2)} recorded for ${newPayment.studentName}!`,
      type: 'success',
    });
  };

  const totalCollected = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <GraduationCap className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">CAMANDA Career</h1>
          </div>
          
          <div className="flex items-center gap-4 bg-gray-50 px-4 py-1.5 rounded-full border border-gray-200">
             <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                <Wallet size={16} />
                <span>Total Collected:</span>
             </div>
             <span className="text-lg font-bold text-gray-900">
                ${totalCollected.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
             </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-1">
             <PaymentForm onAddPayment={handleAddPayment} />
             
             {/* Instructions Box */}
             <div className="mt-6 bg-blue-50 rounded-xl p-5 border border-blue-100 text-sm text-blue-800">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  Quick Tips
                </h4>
                <ul className="space-y-1.5 opacity-80 pl-3 list-disc">
                  <li>Data is stored in-memory and will reset on refresh.</li>
                  <li>Payments are sorted new-to-old automatically.</li>
                  <li>Use the exact student name for consistency.</li>
                </ul>
             </div>
          </div>

          {/* Right Column: List */}
          <div className="lg:col-span-2 min-h-[500px]">
            <PaymentList payments={payments} />
          </div>

        </div>
      </main>

      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default App;