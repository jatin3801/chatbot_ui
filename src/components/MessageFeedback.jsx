import { useState } from "react";
import { MdOutlineThumbUp, MdOutlineThumbDown } from "react-icons/md";
import { motion } from "framer-motion";
import FeedbackModal from "./FeedbackModal";
import styles from "./styles/MessageFeedback.module.css";

const MessageFeedback = ({ onDislike }) => {
  const [likeClicked, setLikeClicked] = useState(false);
  const [dislikeClicked, setDislikeClicked] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLikeClick = () => {
    setLikeClicked(!likeClicked);
    if (dislikeClicked) {
      setDislikeClicked(false);
    }
  };

  const handleDislikeClick = () => {
    setDislikeClicked(!dislikeClicked);
    if (!dislikeClicked) {
      setIsModalOpen(true); // Open the feedback modal when disliked
    }
    if (likeClicked) {
      setLikeClicked(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false); // Close the feedback modal
  };

  return (
    <>
      <motion.div
        className={styles.feedbackContainer}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.3 }}
      >
        <MdOutlineThumbUp
          className={styles.feedbackIcon}
          size={20}
          onClick={handleLikeClick}
          color={likeClicked ? "#28a745" : "#ccc"} // Green if clicked
        />
        <MdOutlineThumbDown
          className={styles.feedbackIcon}
          size={20}
          onClick={handleDislikeClick}
          color={dislikeClicked ? "#dc3545" : "#ccc"} // Red if clicked
        />
      </motion.div>

      {isModalOpen && <FeedbackModal closeModal={closeModal} />}
    </>
  );
};

export default MessageFeedback;

// import { useState } from "react";
// import { MdOutlineThumbUp, MdOutlineThumbDown } from "react-icons/md";
// import { motion } from "framer-motion";
// import styles from "./styles/MessageFeedback.module.css";

// const MessageFeedback = ({ onDislike }) => {
//   const [likeClicked, setLikeClicked] = useState(false);
//   const [dislikeClicked, setDislikeClicked] = useState(false);

//   const handleLikeClick = () => {
//     setLikeClicked(!likeClicked);
//     if (dislikeClicked) {
//       setDislikeClicked(false);
//     }
//   };

//   const handleDislikeClick = () => {
//     setDislikeClicked(!dislikeClicked);
//     if (likeClicked) {
//       setLikeClicked(false);
//     }
//     if (!dislikeClicked) {
//       onDislike(); // trigger any action on dislike
//     }
//   };

//   return (
//     <motion.div
//       className={styles.feedbackContainer}
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: 10 }}
//       transition={{ duration: 0.3 }}
//     >
//       <MdOutlineThumbUp
//         className={styles.feedbackIcon}
//         size={20}
//         onClick={handleLikeClick}
//         color={likeClicked ? "#28a745" : "#ccc"} // Green if clicked
//       />
//       <MdOutlineThumbDown
//         className={styles.feedbackIcon}
//         size={20}
//         onClick={handleDislikeClick}
//         color={dislikeClicked ? "#dc3545" : "#ccc"} // Red if clicked
//       />
//     </motion.div>
//   );
// };

// export default MessageFeedback;
