import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./styles/FeedbackModal.module.css";

const FeedbackModal = ({ closeModal }) => {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can handle the feedback submission here (e.g., send it to an API)
    console.log("User feedback:", feedback);
    closeModal(); // Close the modal after submission
  };

  return (
    <motion.div
      className={styles.modalOverlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className={styles.modalContent}
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        exit={{ y: 50 }}
        transition={{ duration: 0.3 }}
      >
        <h3 className={styles.modalTitle}>We value your feedback</h3>
        <form onSubmit={handleSubmit}>
          <textarea
            className={styles.textarea}
            placeholder="Tell us what went wrong..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          ></textarea>
          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.submitButton}>
              Submit Feedback
            </button>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={closeModal}
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default FeedbackModal;
