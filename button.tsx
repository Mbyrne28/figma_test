interface ButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function Button({ children = "Button", onClick, className = "" }: ButtonProps) {
  return (
    <button 
      onClick={onClick}
      className={`bg-black flex items-center justify-center px-[32px] py-[8px] rounded-bl-[16px] rounded-tr-[16px] ${className}`}
    >
      <span className="font-['Inter',sans-serif] font-semibold text-[16px] text-white whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}
