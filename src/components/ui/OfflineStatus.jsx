import { FiWifiOff, FiRefreshCw } from 'react-icons/fi';
import Button from './Button';

const OfflineStatus = () => {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-red-50 p-6 rounded-full mb-6 animate-pulse">
        <FiWifiOff size={48} className="text-red-500" />
      </div>
      
      <h1 className="text-2xl font-black text-gray-900 mb-2 uppercase italic tracking-tighter">
        Connection Lost
      </h1>
      
      <p className="text-gray-500 text-sm max-w-[250px] mb-8 leading-relaxed">
        Oops! It looks like you're not connected to the internet. Please check your settings.
      </p>

      <Button 
        onClick={handleRetry}
        className="flex items-center gap-2 px-8 py-4 shadow-xl shadow-blue-100"
      >
        <FiRefreshCw size={16} /> Try Again
      </Button>
      
      <p className="mt-8 text-[10px] font-bold text-gray-300 uppercase tracking-widest">
         The Keptive | Expert Services
      </p>
    </div>
  );
};

export default OfflineStatus;