import React, { useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className={`fixed bottom-6 right-6 flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg transform transition-all duration-300 animate-in slide-in-from-bottom-5 border
      ${toast.type === 'success' ? 'bg-white border-green-100' : 'bg-white border-red-100'}`}>
      
      {toast.type === 'success' ? (
        <CheckCircle className="text-green-500" size={24} />
      ) : (
        <XCircle className="text-red-500" size={24} />
      )}
      
      <div>
        <h4 className={`font-semibold ${toast.type === 'success' ? 'text-green-800' : 'text-red-800'}`}>
          {toast.type === 'success' ? 'Success' : 'Error'}
        </h4>
        <p className="text-sm text-gray-600">{toast.message}</p>
      </div>
    </div>
  );
};

export default Toast;