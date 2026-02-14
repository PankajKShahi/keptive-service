import React, { useEffect } from 'react';

const Modal = ({ isOpen, onClose, children, maxWidth = 'max-w-md' }) => {
    
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => (document.body.style.overflow = 'unset');
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className={`bg-white w-full ${maxWidth} rounded-3xl p-6 shadow-2xl relative z-10 animate-in zoom-in-95 slide-in-from-bottom-4 duration-300`}>
        {children}
      </div>
    </div>
  );
};

export default Modal;