import { motion } from "motion/react";
import { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "outline";
    size?: "sm" | "md" | "lg";
    className?: string;
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
}

const Button = ({
    children,
    onClick,
    variant = "primary",
    size = "md",
    className = "",
    disabled = false,
    type = "button",
}: ButtonProps) => {
    const baseStyles = "font-semibold rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-brand-terracotta text-white shadow-lg hover:shadow-xl hover:opacity-90",
        secondary: "bg-brand-cream text-brand-brown border border-brand-terracotta hover:bg-brand-terracotta/5",
        outline: "border-2 border-brand-terracotta text-brand-terracotta hover:bg-brand-terracotta/5",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-8 py-4 text-base",
        lg: "px-12 py-5 text-lg",
    };

    return (
        <motion.button
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        >
            {children}
        </motion.button>
    );
};

export default Button;
