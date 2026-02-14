import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setLocation } from '../store/authSlice';
import { calculateDistance } from '../utils/geoUtils';

export const useLocation = () => {
  const [coords, setCoords] = useState(null);
  const dispatch = useDispatch();

  const requestLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setCoords({ lat: latitude, lng: longitude });
          dispatch(setLocation(`Nearby: ${latitude.toFixed(2)}, ${longitude.toFixed(2)}`));
        },
        () => dispatch(setLocation("Location Denied"))
      );
    }
  };

  useEffect(() => {
    requestLocation();
  }, []);

  return { coords, calculateDistance, requestLocation };
};