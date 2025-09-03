import styles from "./styles/ChatMessages.module.css";
import { FaRobot } from "react-icons/fa";
import LoadingIndicator from "./LoadingIndicator";
import React from "react";
import FollowUpQuestions from "./FollowUpQuestions";
import MessageFeedback from "./MessageFeedback"; // Import the MessageFeedback component

const ChatMessages = (props) => {
  const { messages, loading, followUpQuestions, handleUserMessage } = props;

  const handleFollowUpClick = (question) => {
    handleUserMessage(question);
  };

  const handleDislike = () => {
    // Logic when a user clicks thumbs down (e.g., show a feedback form)
    alert("We'll collect more feedback from you.");
  };

  return (
    <div id="chat-message-ai" className={styles.messagesContainer}>
      {messages?.map((msg, index) => (
        <div
          key={index}
          className={
            msg.role === "user" ? styles.messageRowUser : styles.messageRow
          }
        >
          {msg.role === "assistant" && (
            <div className={styles.aiIcon}>
              <FaRobot size={24} />
            </div>
          )}
          <div
            className={
              msg.role === "user"
                ? styles.messageBubbleUser
                : styles.messageBubble
            }
          >
            {msg.content}
          </div>

          {/* Conditionally render the MessageFeedback component for assistant messages */}
          {msg.role === "assistant" && (
            <MessageFeedback onDislike={handleDislike} />
          )}
        </div>
      ))}

      {followUpQuestions?.length > 0 && (
        <FollowUpQuestions
          questions={followUpQuestions}
          onFollowUpClick={handleFollowUpClick}
        />
      )}
      {loading && <LoadingIndicator />}
    </div>
  );
};

export default ChatMessages;

// import styles from "./styles/ChatMessages.module.css";
// import { FaRobot } from "react-icons/fa";
// import LoadingIndicator from "./LoadingIndicator";
// import React from "react";
// import FollowUpQuestions from "./FollowUpQuestions";

// const ChatMessages = React.forwardRef((props, ref) => {
//   const { messages, loading, followUpQuestions, handleUserMessage } = props;

//   const handleFollowUpClick = (question) => {
//     handleUserMessage(question);
//   };

//   const handleDislike = () => {
//     // Logic when a user clicks thumbs down (e.g., show a feedback form)
//     alert("We'll collect more feedback from you.");
//   };

//   return (
//     <div className={styles.messagesContainer}>
//       {messages?.map((msg, index) => (
//         <div
//           key={index}
//           className={
//             msg.role === "user" ? styles.messageRowUser : styles.messageRow
//           }
//         >
//           {msg.role === "assistant" && (
//             <div className={styles.aiIcon}>
//               <FaRobot size={24} />
//             </div>
//           )}
//           <div
//             className={
//               msg.role === "user"
//                 ? styles.messageBubbleUser
//                 : styles.messageBubble
//             }
//           >
//             {msg.content}
//           </div>
//         </div>
//       ))}
//       {followUpQuestions?.length > 0 && (
//         <FollowUpQuestions
//           questions={followUpQuestions}
//           onFollowUpClick={handleFollowUpClick}
//         />
//       )}
//       <div ref={ref} />
//       {loading && <LoadingIndicator />}
//     </div>
//   );
// });

// export default ChatMessages;
