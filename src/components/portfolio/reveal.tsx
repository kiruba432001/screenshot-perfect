import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const shouldReduceMotion = reducedMotion !== false;

  return (
    <motion.div
      {...(className !== undefined ? { className } : {})}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      {...(shouldReduceMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.42, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}