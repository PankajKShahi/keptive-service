const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "px-6 py-2.5 rounded-lg font-bold transition-all active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-[#630C0C] text-white hover:bg-blue-700 shadow-md",
    secondary: "bg-white text-ymBlue border border-ymBlue hover:bg-blue-50",
    tab: "flex-1 py-2 rounded-lg font-bold transition-all duration-200"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;