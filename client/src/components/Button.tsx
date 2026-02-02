import React from "react";

type ButtonProps = {
  title: string;
  onClick?: () => void;
  disabled?: boolean;
};

const Button: React.FC<ButtonProps> = ({ title, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-2 bg-gradient-to-r from-[#000000] to-[#f013ac] text-white  px-4 py-1.5 rounded-full hover:from-[#f013ac] hover:to-[#000000] transition-all duration-300 shadow-md ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      <span>{title}</span>
      <img
        src="/image/button-img.png"
        alt="arrow"
        className="w-4 h-3 object-contain"
      />
    </button>
  );
};

export default Button;
