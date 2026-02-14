import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, setLoginModal } from '../../store/authSlice';
import { useOtpTimer } from '../../hooks/useOtpTimer';
import OtpInput from '../../components/shared/OtpInput';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { IoClose } from "react-icons/io5";
import { HiArrowLeft } from "react-icons/hi2";

const LoginModal = () => {
  const OTP_LENGTH = 4;
  const dispatch = useDispatch();
  const isLoginModalOpen = useSelector((state) => state.auth.isLoginModalOpen);
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [error, setError] = useState('');

  const { timer, canResend, resetTimer } = useOtpTimer(30);

  const closeModal = () => {
    dispatch(setLoginModal(false));
    setTimeout(() => {
      setStep(1);
      setMobile('');
      setOtp(['', '', '', '']);
      setError('');
    }, 300);
  };

  const handleContinue = () => {
    if (mobile.length !== 10) return setError('Enter 10-digit number');
    setError('');
    setStep(2);
  };

  const handleVerify = () => {
    if (otp.join('').length < OTP_LENGTH) return setError('Enter full OTP');
    dispatch(login({ name: 'User', mobile }));
    closeModal();
  };

  return (
    <Modal isOpen={isLoginModalOpen} onClose={closeModal} maxWidth="max-w-sm">
      <button
        onClick={closeModal}
        className="absolute top-5 right-5 text-gray-400 hover:text-black transition-all p-1 hover:bg-gray-100 rounded-full z-50"
        aria-label="Close"
      >
        <IoClose size={24} />
      </button>
      {step === 2 && (
        <button
          onClick={() => setStep(1)}
          className="absolute top-6 left-6 text-gray-400 hover:text-black transition-colors"
        >
          <HiArrowLeft size={20} />
        </button>
      )}
      <div className={step === 2 ? "mt-4" : ""}>
        <h2 className="text-2xl font-black">{step === 1 ? 'Login' : 'Verify'}</h2>
        <p className="text-gray-500 mb-8 text-sm">Experience the best home services</p>
      </div>
      {step === 1 ? (
        <div className="space-y-6">
          <div className={`border-b-2 py-2 flex items-center transition-colors ${error ? 'border-red-500' : 'border-gray-100 focus-within:border-[#0052cc]'}`}>
            <span className="font-bold mr-3 text-gray-400">+91</span>
            <input
              type="tel"
              autoFocus
              maxLength={10}
              value={mobile}
              onChange={(e) => {
                setError('');
                setMobile(e.target.value.replace(/\D/g, ''));
              }}
              className="outline-none w-full text-lg font-bold bg-transparent"
              placeholder="00000 00000"
            />
          </div>
          {error && <p className="text-red-500 text-xs font-bold animate-in fade-in slide-in-from-top-1">{error}</p>}
          <Button className="w-full py-4" onClick={handleContinue}>Get OTP</Button>
        </div>
      ) : (
        <div className="space-y-6 text-center">
          <div className="space-y-2">
            <OtpInput length={OTP_LENGTH} value={otp} onChange={setOtp} error={error} />
            <p className="text-[10px] text-gray-400 font-bold uppercase">Sending OTP to +91 {mobile}</p>
          </div>
          <Button className="w-full py-4" onClick={handleVerify}>Verify</Button>
          <div className="text-sm">
            {canResend ? (
              <button onClick={resetTimer} className="text-[#0052cc] font-bold hover:underline">Resend OTP</button>
            ) : (
              <p className="text-gray-400">Resend in <span className="text-gray-700 font-bold">00:{timer.toString().padStart(2, '0')}</span></p>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
};
export default LoginModal;