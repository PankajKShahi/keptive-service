import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setLoginModal } from '../../store/authSlice';
import Button from '../ui/Button';
import ServiceModal from './ServiceModal';
import { AiFillStar } from 'react-icons/ai';
import { GoDotFill } from 'react-icons/go';

const BarberCard = ({ barber, distance }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  const handleBookClick = () => {
    if (!user) {
      dispatch(setLoginModal(true));
    } else {
      setIsServiceModalOpen(true);
    }
  };

  return (
    <>
      <div className="bg-white p-4 rounded-3xl flex items-center gap-4 shadow-sm border border-gray-100">
        <img src={barber.image} className="w-16 h-16 rounded-2xl object-cover" alt={barber.name} />
        <div className="flex-1">
          <h3 className="font-bold text-gray-800">{barber.name}</h3>
          <div className="flex items-center text-xs text-gray-500 gap-2">
            <div className="flex items-center gap-0.5 bg-green-100 text-green-700 px-1.5 py-0.5 rounded-lg font-bold">
              <AiFillStar className="mb-0.5" />
              <span>{barber.rating}</span>
            </div>
            <GoDotFill size={8} className="text-gray-300 mx-0.5" />
            <span>{distance ? `${distance.toFixed(1)} km away` : 'Calculating...'}</span>
          </div>
        </div>
        <Button variant="secondary" className="px-4 py-1 text-sm" onClick={handleBookClick}>
          Book
        </Button>
      </div>

      {isServiceModalOpen && (
        <ServiceModal
          barber={barber}
          isOpen={isServiceModalOpen}
          onClose={() => setIsServiceModalOpen(false)}
        />
      )}
    </>
  );
};

export default BarberCard;