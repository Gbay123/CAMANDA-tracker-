import React, { useState, useMemo } from 'react';
import { Payment } from '../types';
import { FileText, Inbox, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

interface PaymentListProps {
  payments: Payment[];
}

type SortKey = 'studentName' | 'date' | 'method' | 'amount';

interface SortConfig {
  key: SortKey;
  direction: 'asc' | 'desc';
}

const PaymentList: React.FC<PaymentListProps> = ({ payments }) => {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  // Sort payments based on configuration
  const sortedPayments = useMemo(() => {
    const sortablePayments = [...payments];
    if (sortConfig !== null) {
      sortablePayments.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortablePayments;
  }, [payments, sortConfig]);

  const requestSort = (key: SortKey) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnKey: SortKey) => {
    if (sortConfig?.key === columnKey) {
      return sortConfig.direction === 'asc' ? (
        <ArrowUp size={16} className="text-blue-600" />
      ) : (
        <ArrowDown size={16} className="text-blue-600" />
      );
    }
    return <ArrowUpDown size={16} className="text-gray-300" />;
  };

  if (payments.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center justify-center h-full min-h-[400px]">
        <div className="bg-gray-50 p-4 rounded-full mb-4">
          <Inbox size={48} className="text-gray-300" />
        </div>
        <h3 className="text-lg font-medium text-gray-900">No payments yet</h3>
        <p className="text-gray-500 max-w-xs mx-auto mt-2">
          Use the form to record the first student payment.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
            <FileText size={20} />
          </div>
          <h2 className="text-xl font-semibold text-gray-800">Payment History</h2>
        </div>
        <span className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
          {payments.length} records
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
              <th 
                className="p-4 font-medium border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors select-none group"
                onClick={() => requestSort('studentName')}
              >
                <div className="flex items-center gap-1">
                  Student
                  {getSortIcon('studentName')}
                </div>
              </th>
              <th 
                className="p-4 font-medium border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors select-none group"
                onClick={() => requestSort('date')}
              >
                <div className="flex items-center gap-1">
                  Date
                  {getSortIcon('date')}
                </div>
              </th>
              <th 
                className="p-4 font-medium border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors select-none group"
                onClick={() => requestSort('method')}
              >
                <div className="flex items-center gap-1">
                  Method
                  {getSortIcon('method')}
                </div>
              </th>
              <th 
                className="p-4 font-medium border-b border-gray-100 text-right cursor-pointer hover:bg-gray-50 transition-colors select-none group"
                onClick={() => requestSort('amount')}
              >
                <div className="flex items-center justify-end gap-1">
                  Amount
                  {getSortIcon('amount')}
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {sortedPayments.map((payment) => (
              <tr key={payment.id} className="hover:bg-blue-50/50 transition-colors">
                <td className="p-4 text-gray-900 font-medium">{payment.studentName}</td>
                <td className="p-4 text-gray-500 text-sm">
                  {new Date(payment.date).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border
                    ${payment.method === 'Cash' ? 'bg-green-100 text-green-700 border-green-200' : 
                      payment.method === 'Card' ? 'bg-purple-100 text-purple-700 border-purple-200' : 
                      'bg-orange-100 text-orange-700 border-orange-200'}`}>
                    {payment.method}
                  </span>
                </td>
                <td className="p-4 text-gray-900 font-medium text-right">
                  ${payment.amount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentList;