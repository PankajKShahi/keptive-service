import { FiNavigation } from 'react-icons/fi';

const HeroBanner = () => (
  <div className="relative rounded-3xl overflow-hidden h-40 mb-6 shadow-lg bg-[#0052cc] flex items-center p-8">
    <div className="text-white z-10">
      <h1 className="text-2xl font-black uppercase leading-none">Find Experts</h1>
      <p className="text-xs opacity-80 mt-2">Verified professionals near you</p>
    </div>
    <FiNavigation className="absolute -bottom-4 -right-4 text-white/10 rotate-12" size={120} />
  </div>
);

export default HeroBanner;