import { useState, useMemo, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { FaRupeeSign, FaPlus, FaMinus, FaExclamationCircle } from 'react-icons/fa';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { IoClose } from 'react-icons/io5';

const SLOTS = ['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'];

const ServiceModal = ({ barber, onClose, isOpen }) => {
  const dispatch = useDispatch();
  
  const [selectedServices, setSelectedServices] = useState({});
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [error, setError] = useState('');

  const availableServices = useMemo(() => {
    if (barber.isLocal && barber.services) return barber.services;

    const baseServices = [
      { id: 1, name: 'Haircut & Styling', price: 499, duration: '45 min', for: 'Both' },
      { id: 2, name: 'Beard Trim', price: 199, duration: '20 min', for: 'Man' },
      { id: 3, name: 'Facial Cleanup', price: 899, duration: '60 min', for: 'Both' },
      { id: 4, name: 'Head Massage', price: 299, duration: '45 min', for: 'Both' },
      { id: 5, name: 'Hair Coloring', price: 799, duration: '90 min', for: 'Both' },
    ];

    return baseServices.filter(({ for: target }) => 
      target === 'Both' || target === barber.category
    );
  }, [barber]);

  const totalPrice = useMemo(() => {
    return availableServices.reduce((acc, { id, price }) => {
      return acc + (price * (selectedServices[id] || 0));
    }, 0);
  }, [selectedServices, availableServices]);

  const updateQuantity = useCallback((id, delta) => {
    setError('');
    setSelectedServices(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  }, []);

  const handleAddToCart = () => {
    const finalItems = availableServices
      .filter(s => selectedServices[s.id] > 0)
      .map(s => ({ ...s, quantity: selectedServices[s.id] }));

    if (!finalItems.length) return setError('Please select at least one service');
    if (!selectedSlot) return setError('Please select an available time slot');

    dispatch(addToCart({
      barberId: barber.id,
      barberName: barber.name,
      items: finalItems,
      totalPrice,
      slot: selectedSlot
    }));
    
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 p-2 hover:bg-gray-100 rounded-full transition-all z-10"
      >
        <IoClose size={24} />
      </button>
      <header className="mb-6 pr-8">
        <h2 className="text-xl font-black text-gray-800">Select Services</h2>
        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
          {barber.category} Services with {barber.name}
        </p>
      </header>

      <div className="space-y-3 mb-6 max-h-[40vh] overflow-y-auto no-scrollbar pr-1">
        {availableServices.map((service) => {
          const { id, name, price, duration } = service;
          const qty = selectedServices[id] || 0;
          const isSelected = qty > 0;

          return (
            <div 
              key={id}
              className={`p-4 rounded-2xl border-2 transition-all flex justify-between items-center ${
                isSelected ? 'border-[#0052cc] bg-blue-50/50' : 'border-gray-50 bg-gray-50'
              }`}
            >
              <div className="flex-1">
                <p className="font-bold text-gray-800">{name}</p>
                <div className="flex items-center text-[#0052cc] font-black text-sm">
                  <FaRupeeSign className="text-[10px]" />
                  <span>{price}</span>
                  <span className="mx-2 text-gray-300 font-normal">|</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase">{duration || '30 min'}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white px-2 py-1 rounded-xl shadow-sm border border-gray-100">
                <button 
                  onClick={() => updateQuantity(id, -1)}
                  className={`p-2 rounded-lg transition-colors ${isSelected ? 'text-red-500 hover:bg-red-50' : 'text-gray-300'}`}
                >
                  <FaMinus size={12} />
                </button>
                <span className="font-bold text-gray-800 min-w-[20px] text-center">{qty}</span>
                <button 
                  onClick={() => updateQuantity(id, 1)}
                  className="p-2 rounded-lg text-green-500 hover:bg-green-50 transition-colors"
                >
                  <FaPlus size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <section className="mb-6">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 px-1">Available Slots</p>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar snap-x">
          {SLOTS.map(slot => (
            <button
              key={slot}
              onClick={() => { setSelectedSlot(slot); setError(''); }}
              className={`px-4 py-2 rounded-xl border-2 font-bold text-xs transition-all whitespace-nowrap snap-start ${
                selectedSlot === slot 
                  ? 'bg-[#0052cc] text-white border-[#0052cc] shadow-md shadow-blue-100' 
                  : 'border-gray-100 text-gray-500 bg-white hover:border-gray-200'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </section>
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <FaExclamationCircle className="text-red-500 shrink-0" />
          <p className="text-red-600 text-[13px] font-bold">{error}</p>
        </div>
      )}
      <Button 
        className="w-full py-4 shadow-xl shadow-blue-100 active:scale-[0.98] transition-all flex items-center justify-center gap-2" 
        onClick={handleAddToCart}
      >
        <span>{totalPrice > 0 ? 'Add to Cart' : 'Select Service'}</span>
        {totalPrice > 0 && (
          <div className="flex items-center border-l border-white/30 pl-2 ml-1">
            <FaRupeeSign className="text-[10px]" />
            <span className="text-lg leading-none">{totalPrice}</span>
          </div>
        )}
      </Button>
    </Modal>
  );
};

export default ServiceModal;