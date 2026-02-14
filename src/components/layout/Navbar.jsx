import { useState, useRef, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FiUser, FiMapPin, FiShoppingCart } from 'react-icons/fi';
import { setLoginModal, logout } from '../../store/authSlice';
import { setCartModal } from "../../store/cartSlice";
import ProfileDropdown from './ProfileDropdown';

const Navbar = ({ requestLocation }) => {
  const dispatch = useDispatch();
  const menuRef = useRef();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { location, user } = useSelector(state => state.auth);
  const { bookings, items } = useSelector(state => state.cart);
  const cartCount = items.reduce((total, item) => {
    const itemQty = item.quantity || (item.items ? item.items.reduce((s, i) => s + i.quantity, 0) : 0);
    return total + itemQty;
  }, 0);

  const handleLogout = useCallback(() => {
    dispatch(logout());
    setShowProfileMenu(false);
  }, [dispatch]);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="bg-white sticky top-0 px-6 py-3 flex justify-between items-center z-40 shadow-sm border-b border-gray-100">
      <div className="flex flex-col">
        <div className="text-[#0052cc] font-black text-2xl tracking-tighter italic uppercase leading-none">
          The Keptive
        </div>
        <button onClick={requestLocation} className="flex items-center text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1 hover:text-[#0052cc]">
          <FiMapPin className="mr-1" /> {location || "Select Location"}
        </button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => user ? setShowProfileMenu(!showProfileMenu) : dispatch(setLoginModal(true))}
            className="flex items-center gap-2 hover:bg-gray-50 px-3 py-2 rounded-xl transition-all"
          >
            <FiUser size={20} className={user ? "text-[#0052cc]" : "text-gray-700"} />
            <span className="text-xs font-black text-gray-700 uppercase">{user?.name || 'Login'}</span>
          </button>

          {showProfileMenu && user && (
            <ProfileDropdown bookings={bookings} onLogout={handleLogout} />
          )}
        </div>

        <div className="w-[1px] h-6 bg-gray-200 mx-1" />
        <button
          onClick={() => dispatch(setCartModal(true))}
          className="flex items-center gap-2 hover:bg-gray-50 px-3 py-2 rounded-xl transition-all relative"
        >
          <div className="relative">
            <FiShoppingCart size={20} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#ffc107] text-[10px] h-4 w-4 flex items-center justify-center rounded-full font-bold border-2 border-white">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-xs font-black text-gray-700 uppercase">Cart</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;