import { useState } from 'react';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { FaClock } from 'react-icons/fa';
import { IoClose } from "react-icons/io5";

const AVAILABLE_SERVICES = [
    { id: 1, name: 'Haircut & Styling', price: 499, defaultDuration: '45' },
    { id: 2, name: 'Beard Trim', price: 199, defaultDuration: '20' },
    { id: 3, name: 'Facial Cleanup', price: 899, defaultDuration: '60' },
    { id: 4, name: 'Head Massage', price: 299, defaultDuration: '30' },
    { id: 5, name: 'Leg Waxing', price: 399, defaultDuration: '45' },
    { id: 6, name: 'Bridal Makeup', price: 6999, defaultDuration: '120' }
];

const ProfessionalRegisterModal = ({ isOpen, onClose, onRegister }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        selectedServices: [],
    });
    const [error, setError] = useState('');

    const toggleService = (service) => {
        setFormData(prev => {
            const isSelected = prev.selectedServices.find(s => s.id === service.id);
            if (isSelected) {
                return {
                    ...prev,
                    selectedServices: prev.selectedServices.filter(s => s.id !== service.id)
                };
            } else {
                return {
                    ...prev,
                    selectedServices: [
                        ...prev.selectedServices,
                        { ...service, duration: `${service.defaultDuration} min` }
                    ]
                };
            }
        });
    };

    const updateServiceDuration = (serviceId, newTime) => {
        const timeValue = parseInt(newTime, 10);
        const validTime = isNaN(timeValue) || timeValue < 0 ? 0 : timeValue;
        setFormData(prev => ({
            ...prev,
            selectedServices: prev.selectedServices.map(s =>
                s.id === serviceId ? { ...s, duration: `${validTime} min` } : s
            )
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            return setError("Business Name is required.");
        }
        if (formData.name.trim().length < 3) {
            return setError("Business name must be at least 3 characters.");
        }
        if (!formData.category) {
            return setError("Please select a Service Category.");
        }
        if (formData.selectedServices.length === 0) {
            return setError("Please select at least one service.");
        }

        const newProfessional = {
            id: Date.now(),
            ...formData,
            services: formData.selectedServices,
            rating: 5.0,
            image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=200',
            lat: 28.6139,
            lng: 77.2090,
            isLocal: true
        };

        const existing = JSON.parse(localStorage.getItem('registered_professionals') || '[]');
        localStorage.setItem('registered_professionals', JSON.stringify([...existing, newProfessional]));

        onRegister(newProfessional);
        setFormData({ name: '', category: '', selectedServices: [] });
        setError('');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
            <button
                onClick={onClose}
                className="absolute top-5 right-5 text-gray-400 hover:text-black transition-all p-1 hover:bg-gray-100 rounded-full z-50"
                aria-label="Close"
            >
                <IoClose size={24} />
            </button>
            <h2 className="text-2xl font-black mb-1">Register Expert</h2>
            <p className="text-gray-500 text-sm mb-6">Create your professional profile</p>
            {error && (
                <div className="bg-red-50 text-red-600 text-[11px] font-bold p-3 rounded-xl mb-4 border border-red-100 animate-in fade-in zoom-in duration-200">
                    {error}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Business Name</label>
                    <input
                        className="w-full border-b-2 py-2 outline-none border-gray-100 focus:border-blue-500"
                        placeholder="e.g. Sharp Cuts"
                        value={formData.name}
                        onChange={e => {
                            setError('');
                            setFormData({ ...formData, name: e.target.value });
                        }}
                    />
                </div>

                <div>
                    <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Service Category</label>
                    <select
                        className="w-full border-b-2 py-2 outline-none border-gray-100"
                        value={formData.category}
                        onChange={e => {
                            setError('');
                            setFormData({ ...formData, category: e.target.value });
                        }}
                    >
                        <option value="">Choose...</option>
                        <option value="Man">Man</option>
                        <option value="Woman">Woman</option>
                    </select>
                </div>

                <div>
                    <label className="text-[10px] font-bold uppercase text-gray-400 block mb-2">
                        Select Services & Set Time
                    </label>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto no-scrollbar pr-1">
                        {AVAILABLE_SERVICES.map(service => {
                            const selected = formData.selectedServices.find(s => s.id === service.id);
                            return (
                                <div
                                    key={service.id}
                                    className={`p-3 rounded-2xl border-2 transition-all ${selected ? 'border-blue-500 bg-blue-50' : 'border-gray-50 bg-gray-50'
                                        }`}
                                >
                                    <div className="flex justify-between items-center">
                                        <button
                                            type="button"
                                            onClick={() => toggleService(service)}
                                            className="text-left flex-1"
                                        >
                                            <p className="font-bold text-sm">{service.name}</p>
                                            <p className="text-xs text-blue-600 font-black">₹{service.price}</p>
                                        </button>

                                        {selected && (
                                            <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-blue-200">
                                                <FaClock className="text-blue-400 text-[10px]" />
                                                <input
                                                    type="number"
                                                    className="w-10 text-xs font-bold outline-none bg-transparent"
                                                    value={selected.duration.replace(' min', '')}
                                                    onChange={(e) => updateServiceDuration(service.id, e.target.value)}
                                                />
                                                <span className="text-[10px] font-bold text-gray-400 pr-1">min</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <Button type="submit" className="w-full py-4 shadow-lg shadow-blue-200">
                    Complete Registration
                </Button>
            </form>
        </Modal>
    );
};

export default ProfessionalRegisterModal;