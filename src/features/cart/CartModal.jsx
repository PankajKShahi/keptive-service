import { useState, useMemo, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCartModal, confirmBooking } from '../../store/cartSlice';
import { FaRupeeSign, FaCheckCircle, FaMoneyBillWave, FaMobileAlt } from 'react-icons/fa';
import { IoClose, IoCheckmarkCircle } from 'react-icons/io5';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import PaymentOption from '../../components/ui/PaymentOption';

const CartModal = () => {
  const dispatch = useDispatch();
  const { items, isCartModalOpen } = useSelector(state => state.cart);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const totalBill = useMemo(() =>
    items.reduce((sum, booking) => sum + booking.totalPrice, 0),
    [items]);

  const handlePayment = useCallback(() => {
    setIsProcessing(true);
    setTimeout(() => {
      setPaymentSuccess(true);
      setIsProcessing(false);
      dispatch(confirmBooking());
    }, 1500);
  }, [dispatch]);

  const handleClose = useCallback(() => {
    setPaymentSuccess(false);
    dispatch(setCartModal(false));
  }, [dispatch]);

  return (
    <Modal isOpen={isCartModalOpen} onClose={handleClose}>
      <button
        onClick={handleClose}
        className="absolute top-5 right-5 text-gray-400 hover:text-black transition-all p-1 hover:bg-gray-100 rounded-full z-50"
      >
        <IoClose size={24} />
      </button>

      {!paymentSuccess ? (
        <div className="animate-in fade-in duration-300">
          <h2 className="text-xl font-black text-gray-800 mb-6">Checkout</h2>
          <div className="space-y-3 mb-6 max-h-[25vh] overflow-y-auto no-scrollbar pr-1">
            {items.length > 0 ? items.map((booking, idx) => (
              <div key={`${booking.barberId}-${idx}`} className="bg-gray-50/80 p-3 rounded-2xl border border-gray-100/50">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-[10px] font-bold text-[#0052cc] uppercase tracking-tighter">
                    {booking.barberName} • {booking.slot}
                  </p>
                </div>
                {booking.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-[13px] mb-1">
                    <span className="text-gray-500">{item.name} <small className="font-bold text-gray-400">x{item.quantity}</small></span>
                    <span className="font-bold text-gray-700 flex items-center">
                      <FaRupeeSign size={9} />{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            )) : (
              <div className="text-center py-8">
                <p className="text-gray-400 font-medium">Your cart is empty</p>
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 px-1">Payment Method</p>
                <div className="grid grid-cols-2 gap-3">
                  <PaymentOption
                    id="upi"
                    label="BHIM UPI"
                    icon={FaMobileAlt}
                    isSelected={paymentMethod === 'upi'}
                    onClick={setPaymentMethod}
                  />
                  <PaymentOption
                    id="cod"
                    label="Cash on Delivery"
                    icon={FaMoneyBillWave}
                    isSelected={paymentMethod === 'cod'}
                    onClick={setPaymentMethod}
                  />
                </div>
              </div>
              <div className="border-t border-gray-100 pt-5 mt-2">
                <div className="flex justify-between items-center mb-6 px-1">
                  <span className="font-bold text-gray-400 uppercase text-[10px] tracking-widest">Grand Total</span>
                  <span className="text-2xl font-black text-gray-900 flex items-center">
                    <FaRupeeSign size={18} className="mt-1" />{totalBill}
                  </span>
                </div>

                <Button
                  className={`w-full py-4 shadow-xl transition-all ${isProcessing ? 'opacity-80' : 'shadow-blue-100'}`}
                  onClick={handlePayment}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    paymentMethod === 'cod' ? 'Confirm Booking' : 'Pay Now'
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="py-8 text-center animate-in fade-in zoom-in-95 duration-500">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-20" />
            <div className="relative bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
              <FaCheckCircle className="text-green-500" size={40} />
            </div>
          </div>
          <h2 className="text-2xl font-black text-gray-800">Booking Success!</h2>
          <p className="text-gray-500 text-sm mt-3 mb-8 max-w-[240px] mx-auto">
            {paymentMethod === 'cod'
              ? 'Awesome! Please keep the exact change ready for your service.'
              : 'Transaction successful! Your service is officially scheduled.'}
          </p>
          <Button className="w-full py-4" onClick={handleClose}>Back to Dashboard</Button>
        </div>
      )}
    </Modal>
  );
};

export default CartModal;