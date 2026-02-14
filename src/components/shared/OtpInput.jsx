import { useRef, useEffect } from 'react';

const OtpInput = ({ length = 4, value, onChange, error }) => {
  const inputRefs = useRef([]);
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index, e) => {
    const val = e.target.value.replace(/\D/g, '');
    if (!val) return;
    const newValue = [...value];
    newValue[index] = val.substring(val.length - 1);
    onChange(newValue);
    if (index < length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!value[index] && index > 0) {
        const newValue = [...value];
        newValue[index - 1] = '';
        onChange(newValue);
        inputRefs.current[index - 1].focus();
      } else {
        const newValue = [...value];
        newValue[index] = '';
        onChange(newValue);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex justify-center gap-2 flex-wrap">
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            ref={(el) => (inputRefs.current[i] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value[i] || ''}
            onChange={(e) => handleChange(i, e)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className={`w-12 h-14 border-2 rounded-xl text-center text-xl font-bold outline-none transition-all
              ${error ? 'border-red-500 animate-shake' : 'focus:border-[#0052cc] focus:ring-1 focus:ring-[#0052cc] border-gray-100'}
              ${value[i] ? 'bg-blue-50/50' : 'bg-white'}
            `}
          />
        ))}
      </div>
      {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
    </div>
  );
};

export default OtpInput;