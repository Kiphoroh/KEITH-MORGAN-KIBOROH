
import React, { useState, useEffect } from 'react';

interface MessageModalProps {
  message: string;
  type: 'info' | 'success' | 'error';
}

const MessageModal: React.FC<MessageModalProps> = ({ message, type }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const baseClasses = 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-5 rounded-lg shadow-xl z-50 text-center font-medium transition-all duration-300 ease-out';
  
  const typeClasses = {
    info: 'border-2 border-blue-500 text-blue-700',
    success: 'border-2 border-green-500 text-green-700',
    error: 'border-2 border-red-500 text-red-700',
  };

  const visibilityClasses = visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90';

  return (
    <div className={`${baseClasses} ${typeClasses[type]} ${visibilityClasses}`}>
      {message}
    </div>
  );
};

export default MessageModal;
