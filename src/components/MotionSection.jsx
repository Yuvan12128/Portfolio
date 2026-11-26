import { motion } from 'framer-motion';

const easeApple = [0.22, 1, 0.36, 1];

export function MotionSection({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.28, delay, ease: easeApple }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
