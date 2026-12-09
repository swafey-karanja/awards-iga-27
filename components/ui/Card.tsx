"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3 },
  },
};

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hover = true,
}) => (
  <motion.div
    variants={scaleIn}
    whileHover={hover ? { y: -1, scale: 1 } : {}}
    className={` bg-neutral-950 backdrop-blur-sm border border-gold-700/40 rounded-2xl p-8 transition-all duration-300 shadow-sm ${
      hover
        ? " hover:border-gold-500/60 hover:shadow-sm hover:shadow-gold-500/20"
        : ""
    } ${className}`}
  >
    {children}
  </motion.div>
);

export default Card;
