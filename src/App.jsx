import { useState, useMemo, Suspense, lazy } from 'react';
import { useSelector } from 'react-redux';
import { selectTotalCartQuantity } from "./store/cartSlice";
import { useLocation } from './hooks/useLocation';
import { useProfessionals } from './hooks/useProfessional';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import Navbar from './components/layout/Navbar';
import HeroBanner from './components/home/HeroBanner';
import FilterTabs from './components/home/FilterTabs';
import BarberCard from "./components/shared/BarberCard";
import EmptyState from './components/shared/EmptyState';
import Button from './components/ui/Button';
import ProfessionalRegisterModal from './features/auth/ProfessionalRegisterModal';
import { FaCheckCircle } from 'react-icons/fa';
import OfflineStatus from './components/ui/OfflineStatus';

const LoginModal = lazy(() => import('./features/auth/LoginModal'));
const CartModal = lazy(() => import('./features/cart/CartModal'));

const App = () => {
  const isOnline = useOnlineStatus();
  const [gender, setGender] = useState('Man');
  const [showAll, setShowAll] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const { professionals, addProfessional } = useProfessionals();
  const { coords, calculateDistance, requestLocation } = useLocation();
  const cartCount = useSelector(selectTotalCartQuantity);

  const filteredBarbers = useMemo(() => {
    return professionals.filter(barber => {
      if (barber.category !== gender) return false;
      if (showAll || !coords) return true;
      const distance = calculateDistance(coords.lat, coords.lng, barber.lat, barber.lng);
      return distance < 15;
    });
  }, [gender, coords, showAll, calculateDistance, professionals]);

  const handleNewRegistration = (newPro) => {
    addProfessional(newPro);
    setIsRegisterOpen(false);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 2500);
  };

  if (!isOnline) {
    return <OfflineStatus />;
  }

  return (
    <div className="bg-[#f4f7f9] min-h-screen pb-20 font-sans relative">
      <Navbar cartCount={cartCount} requestLocation={requestLocation} />

      {showSuccessToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[200] w-[90%] max-w-sm animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-green-600 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3">
            <FaCheckCircle className="text-2xl" />
            <div>
              <p className="font-black text-sm">Congratulations!</p>
              <p className="text-[10px] opacity-90">Registration successful.</p>
            </div>
          </div>
        </div>
      )}

      <div className="p-4 max-w-2xl mx-auto">
        <HeroBanner />
        <div className="mb-6 bg-gradient-to-r from-[#0052cc] to-[#9803fc] p-5 rounded-3xl shadow-lg flex justify-between items-center text-white">
          <div className="pr-4">
            <h3 className="font-black text-lg uppercase leading-tight">Are you an Expert?</h3>
            <p className="text-xs opacity-80 italic">Join our team and grow your business.</p>
          </div>
          <Button
            className="bg-[#9803fc] text-[#0052cc] border-none px-6 py-2 text-xs font-black rounded-xl hover:scale-105 transition-transform"
            onClick={() => setIsRegisterOpen(true)}
          >
            JOIN NOW
          </Button>
        </div>

        <FilterTabs activeGender={gender} setGender={setGender} />

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-black text-gray-800">Available Professionals</h2>
            {showAll && (
              <button onClick={() => setShowAll(false)} className="text-xs font-bold text-[#0052cc] underline underline-offset-4">
                Back to Nearby
              </button>
            )}
          </div>

          {filteredBarbers.length > 0 ? (
            filteredBarbers.map(barber => (
              <BarberCard
                key={barber.id}
                barber={barber}
                distance={coords ? calculateDistance(coords.lat, coords.lng, barber.lat, barber.lng) : null}
              />
            ))
          ) : (
            <EmptyState gender={gender} setShowAll={setShowAll} />
          )}
        </div>
      </div>

      <ProfessionalRegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onRegister={handleNewRegistration}
      />

      <Suspense fallback={null}>
        <LoginModal />
        <CartModal />
      </Suspense>
    </div>
  );
};

export default App;