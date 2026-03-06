import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 right-0 bottom-0 w-1.5 bg-gradient-to-b from-accent via-cta to-accent origin-top z-[60]"
      style={{ scaleY }}
    />
  );
};

export default ScrollProgress;
