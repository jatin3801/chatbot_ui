import { DEFAULT_MESSAGES, useWidget } from "../context/WidgetContext";
import styles from "./styles/ChatHeader.module.css";
import { IoClose, IoMailOutline } from "react-icons/io5"; // Close and contact icons
import { MdRefresh } from "react-icons/md"; // Refresh (reset) icon

const ChatHeader = ({ ToggleFeedbackForm }) => {
  const { setIsChatWidgetOpen, setMessages, setFollowUpQuestions } =
    useWidget();

  const handleCloseChatWidget = () => {
    setIsChatWidgetOpen(false);
  };

  const handleResetChat = () => {
    setMessages(DEFAULT_MESSAGES);
    setFollowUpQuestions([]);
  };

  const handleContact = () => {
    ToggleFeedbackForm();
  };

  return (
    <div className={styles.container}>
      <div className={styles.header_image}>
        <img src="https://i.pinimg.com/564x/d0/93/c0/d093c0602772099e9a3d92813b639101.jpg" />
      </div>
      <p className={styles.header_title}>Complere Infosystem</p>
      <div className={styles.icon_container}>
        <MdRefresh
          className={styles.icon}
          onClick={handleResetChat}
          title="Reset Chat"
        />
        <IoMailOutline
          className={styles.icon}
          onClick={handleContact}
          title="Contact Us"
        />
        <IoClose
          className={styles.icon}
          onClick={handleCloseChatWidget}
          title="Close Chat"
        />
      </div>
    </div>
  );
};

export default ChatHeader;

// import { useWidget } from "../context/WidgetContext";
// import styles from "./styles/ChatHeader.module.css";
// import { IoClose } from "react-icons/io5";
// const ChatHeader = () => {
//   const { suggestedQuestions, setIsChatWidgetOpen } = useWidget();

//   const handleCloseChatWidget = () => {
//     setIsChatWidgetOpen(false);
//   };

//   return (
//     <div className={styles.container}>
//       <div className={styles.header_image}>
//         <img src="https://plus.unsplash.com/premium_photo-1683121366070-5ceb7e007a97?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
//       </div>
//       <p className={styles.header_title}>Complere Infosystem</p>
//     </div>
//   );
// };

// export default ChatHeader;
