import { FiMapPin } from 'react-icons/fi';
import Button from '../ui/Button';

const EmptyState = ({ gender, setShowAll }) => (
  <div className="text-center py-12 bg-white rounded-3xl border-2 border-dashed border-gray-200 px-6">
    <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
      <FiMapPin size={24} className="text-gray-300" />
    </div>
    <p className="text-gray-600 font-bold">No {gender} professionals within 15km</p>
    <p className="text-gray-400 text-sm mb-6">Try expanding your search to see all professionals.</p>
    <Button onClick={() => setShowAll(true)} className="mx-auto">
      Show All Professionals
    </Button>
  </div>
);

export default EmptyState;