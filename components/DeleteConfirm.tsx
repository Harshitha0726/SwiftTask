
import React from 'react';

interface DeleteConfirmProps {
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirm: React.FC<DeleteConfirmProps> = ({ onConfirm, onCancel }) => {
  return (
    <div className="max-w-md mx-auto animate-in zoom-in-95 duration-300">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-8 text-center">
        <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center text-rose-600 mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Delete Task?</h2>
        <p className="text-slate-500 mb-8 leading-relaxed">
          This action cannot be undone. All information associated with this task will be permanently removed.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            onClick={onCancel}
            className="flex-1 px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-colors order-2 sm:order-1"
          >
            No, keep it
          </button>
          <button 
            onClick={onConfirm}
            className="flex-1 px-6 py-3 bg-rose-600 text-white font-semibold rounded-xl shadow-lg shadow-rose-100 hover:bg-rose-700 transition-all active:scale-95 order-1 sm:order-2"
          >
            Yes, delete task
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirm;
