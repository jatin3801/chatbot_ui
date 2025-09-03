import { SiChatbot } from "react-icons/si";
import { IoClose } from "react-icons/io5";
import styles from "./styles/ChatButton.module.css";
import { motion } from "framer-motion";

const chatButtonVariants = {
  hidden: {
    opacity: 0,
    y: "100%",
    scale: 0,
  },
  visible: {
    y: "0",
    scale: 1,
    opacity: 1,
    transition: {
      y: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        duration: 0.4,
        delay: 2,
      },

      opacity: {
        duration: 0.4,
      },
      scale: {
        duration: 0.2,
      },
    },
  },
  whileTap: {
    scale: 0.9,
  },
  whileHover: {
    scale: 1.1,
    transition: {
      duration: 0.2,
    },
  },
};

const ChatButton = ({ isOpen, handleToggleChat }) => {
  return (
    <motion.div
      variants={chatButtonVariants}
      whileTap="whileTap"
      whileHover="whileHover"
      initial="hidden"
      animate="visible"
      className={styles.container}
      onClick={handleToggleChat}
    >
      {isOpen ? (
        <IoClose className="open-button" size={28} color="white" />
      ) : (
        <SiChatbot className="close-button" size={28} color="white" />
      )}
    </motion.div>
  );
};

export default ChatButton;
