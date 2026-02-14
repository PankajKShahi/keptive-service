import React from 'react';
import { FiLogOut, FiCalendar } from 'react-icons/fi';

const ProfileDropdown = ({ bookings, onLogout }) => {
  return (
    <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 animate-in fade-in slide-in-from-top-2 z-[60]">
      <div className="mb-4">
        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-3">
          Today's Bookings
        </p>
        {bookings.length > 0 ? (
          <div className="space-y-4">
            <p className="text-[11px] text-green-600 font-bold bg-green-50 p-2 rounded-lg text-center">
              You have {bookings.length} active {bookings.length === 1 ? 'order' : 'orders'} 
            </p>
            <div className="max-h-[300px] overflow-y-auto no-scrollbar space-y-4 pr-1">
              {bookings.map((booking, i) => (
                <div key={i} className="flex items-start gap-3 border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                  <div className="bg-blue-50 p-2 rounded-lg shrink-0">
                    <FiCalendar className="text-[#0052cc]" size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[12px] font-black text-gray-800 leading-tight mb-1">
                      {booking.items.map(item => item.name).join(", ")}
                    </p>
                    <p className="text-[11px] text-gray-500 font-medium">
                      with <span className="text-gray-700 font-bold">{booking.barberName}</span> at <span className="text-[#0052cc] font-bold">{booking.slot}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-4">
            <p className="text-xs text-gray-400 italic">No active bookings yet.</p>
          </div>
        )}
      </div>

      <div className="border-t border-gray-100 pt-3">
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 w-full text-red-500 hover:bg-red-50 p-2.5 rounded-xl transition-colors text-xs font-bold"
        >
          <FiLogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
};

export default React.memo(ProfileDropdown);