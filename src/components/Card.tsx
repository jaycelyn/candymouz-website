import { motion } from "motion/react";
import { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    delay?: number;
}

const Card = ({ children, className = "", hover = true, delay = 0 }: CardProps) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className={`
      bg-white rounded-[32px] p-6 shadow-sm
      ${hover ? "hover:shadow-md transition-shadow" : ""}
      border border-black/5
      ${className}
    `}
    >
        {children}
    </motion.div>
);

export default Card;
