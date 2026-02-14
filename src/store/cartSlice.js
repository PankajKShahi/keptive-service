import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { 
    items: [],
    bookings: [],
    isCartModalOpen: false
  },
  reducers: {
    addToCart: (state, action) => { state.items.push(action.payload); 
    },
    setCartModal : (state, action) => { state.isCartModalOpen = action.payload; },
    clearCart : (state) =>  { state.items = []; },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    confirmBooking: (state) => {
      state.bookings = [...state.bookings, ...state.items];
      state.items = [];
    },
  },
});

export const selectTotalCartQuantity = (state) => 
  (state.cart.items || []).reduce((total, booking) => {
    const bookingQty = (booking.items || []).reduce((sum, service) => sum + service.quantity, 0);
    return total + bookingQty;
  }, 0);

export const { addToCart, removeFromCart, setCartModal, clearCart,confirmBooking } = cartSlice.actions;
export default cartSlice.reducer;