import { IoCheckmarkCircle } from 'react-icons/io5';
const PaymentOption = ({ id, isSelected, onClick, icon: Icon, label }) => {
  return (
    <button
      type="button"
      onClick={() => onClick(id)}
      className={`relative flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-200 w-full ${
        isSelected 
          ? 'border-[#0052cc] bg-blue-50/50 shadow-sm' 
          : 'border-gray-100 bg-white hover:border-gray-200'
      }`}
    >
      {isSelected && (
        <IoCheckmarkCircle 
          className="absolute top-2 right-2 text-[#0052cc] animate-in zoom-in duration-200" 
          size={16} 
        />
      )}
      <Icon 
        className={`transition-colors duration-200 ${isSelected ? 'text-[#0052cc]' : 'text-gray-400'}`} 
        size={22} 
      />
      
      <span className={`text-[11px] font-bold transition-colors duration-200 uppercase tracking-tighter ${
        isSelected ? 'text-[#0052cc]' : 'text-gray-600'
      }`}>
        {label}
      </span>
    </button>
  );
};

export default PaymentOption;