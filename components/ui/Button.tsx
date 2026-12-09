"use client";

// Types and Interfaces
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const baseStyles =
    "px-6 py-3 rounded-full font-semibold transition-all duration-300";
  const variants: Record<string, string> = {
    primary:
      "text-white bg-gold-600 hover:bg-gold-700 cursor-pointer",
    secondary:
      "border-2 border-gray-600/40 text-gray-200 hover:bg-gray-700/30 hover:border-gray-500/60 cursor-pointer",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
