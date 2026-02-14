import Button from '../ui/Button';

const FilterTabs = ({ activeGender, setGender }) => (
  <div className="flex bg-gray-200/50 p-1 rounded-2xl mb-8 backdrop-blur-sm">
    <Button 
      variant="tab" 
      onClick={() => setGender('Man')} 
      className={activeGender === 'Man' ? 'bg-white text-[#0052cc] shadow-md' : 'text-gray-500'}
    >
      Man
    </Button>
    <Button 
      variant="tab" 
      onClick={() => setGender('Woman')} 
      className={activeGender === 'Woman' ? 'bg-white text-[#0052cc] shadow-md' : 'text-gray-500'}
    >
      Woman
    </Button>
  </div>
);

export default FilterTabs;