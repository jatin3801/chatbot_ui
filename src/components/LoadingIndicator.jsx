// LoadingIndicator.js
import { motion } from "framer-motion";
import styles from "./styles/LoadingIndicator.module.css"; // Import your styles

const LoadingIndicator = () => {
  const dotVariants = {
    animate: {
      opacity: [0, 1, 0], // Fade in and out
      transition: {
        duration: 0.8,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  return (
    <div className={styles.loadingContainer}>
      <motion.div
        className={styles.dot}
        variants={dotVariants}
        animate="animate"
      />
      <motion.div
        className={styles.dot}
        variants={dotVariants}
        animate="animate"
        style={{ animationDelay: "0.2s" }}
      />
      <motion.div
        className={styles.dot}
        variants={dotVariants}
        animate="animate"
        style={{ animationDelay: "0.4s" }}
      />
    </div>
  );
};

export default LoadingIndicator;
