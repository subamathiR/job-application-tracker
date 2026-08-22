import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Toast = () => {
  const { toast } = useAuth();

  if (!toast) return null;

  const { message, type } = toast;

  const isSuccess = type === 'success';
  const isError = type === 'error';

  return (
    <div className="toast-container">
      <div className={`toast ${isSuccess ? 'toast-success' : isError ? 'toast-error' : 'toast-success'}`}>
        {isSuccess && <CheckCircle2 size={18} />}
        {isError && <AlertCircle size={18} />}
        {!isSuccess && !isError && <Info size={18} />}
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Toast;
