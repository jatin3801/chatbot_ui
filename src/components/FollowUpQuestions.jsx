import React from "react";
import { motion } from "framer-motion";
import styles from "./styles/FollowUpQuestions.module.css"; // Create a CSS module for styles

const followUpVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const FollowUpQuestions = ({ questions, onFollowUpClick }) => {
  return (
    <div className={styles.followUpContainer}>
      <motion.div
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={followUpVariants}
        transition={{ duration: 0.5 }}
      >
        {questions.map((question, index) => (
          <motion.div
            key={index}
            className={styles.followUpButton}
            onClick={() => onFollowUpClick(question.question)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {question.keyword}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default FollowUpQuestions;
