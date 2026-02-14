import { useState, useEffect } from 'react';
import { MOCK_BARBERS } from '../data/mockBarber';

export const useProfessionals = () => {
  const [professionals, setProfessionals] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('registered_professionals') || '[]');
    const combined = [...MOCK_BARBERS, ...saved];
    const unique = Array.from(new Map(combined.map(p => [p.id, p])).values());
    setProfessionals(unique);
  }, []);

  const addProfessional = (newPro) => {
    setProfessionals(prev => [...prev, newPro]);
    const saved = JSON.parse(localStorage.getItem('registered_professionals') || '[]');

    const isDuplicate = saved.some(p => p.id === newPro.id);
    
    if (!isDuplicate) {
      localStorage.setItem('registered_professionals', JSON.stringify([...saved, newPro]));
    }
  };

  return { professionals, addProfessional };
};