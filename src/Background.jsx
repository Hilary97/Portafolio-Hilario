import { motion, useReducedMotion } from "motion/react";

export function Background() {
  const reduce = useReducedMotion();
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden bg-void"
      aria-hidden="true"
    >
      <div className="bg-grid absolute inset-0" />
      <motion.div
        className="absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-cyan/10 blur-[130px]"
        animate={reduce ? undefined : { x: [0, 70, 0], y: [0, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-40 -bottom-48 h-[30rem] w-[30rem] rounded-full bg-blue/10 blur-[140px]"
        animate={reduce ? undefined : { x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
