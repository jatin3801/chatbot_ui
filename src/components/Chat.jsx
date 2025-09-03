import styles from "./styles/Chat.module.css";
import ChatHeader from "./ChatHeader";
import { motion } from "framer-motion";
import ChatContainer from "./ChatContainer";
import FeedbackForm from "./FeedbackForm";
import { useState } from "react";

const chatVariants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
  close: {
    opacity: 0,
    y: 10,
  },
  transition: {
    duration: 5,
    ease: "easeInOut",
  },
};

const Chat = () => {
  const [isFeedbackFormOpen, setIsFeedbackFormOpen] = useState(false);

  const ToggleFeedbackForm = () => {
    setIsFeedbackFormOpen(!isFeedbackFormOpen);
  };
  return (
    <motion.div
      variants={chatVariants}
      initial="hidden"
      animate="visible"
      exit="close"
      transition="transition"
      layout
      className={styles.container}
    >
      <ChatHeader ToggleFeedbackForm={ToggleFeedbackForm} />
      {!isFeedbackFormOpen && <ChatContainer />}
      {isFeedbackFormOpen && <FeedbackForm onClose={ToggleFeedbackForm} />}
    </motion.div>
  );
};

export default Chat;
