import ChatButton from "./ChatButton";
import Chat from "./Chat";
import { AnimatePresence } from "framer-motion";
import { useWidget } from "../context/WidgetContext";

const ChatBox = () => {
  const { setIsChatWidgetOpen, isChatWidgetOpen } = useWidget();

  const handleIconClick = () => {
    setIsChatWidgetOpen(!isChatWidgetOpen);
  };

  return (
    <>
      <AnimatePresence>{isChatWidgetOpen && <Chat />}</AnimatePresence>
      <ChatButton
        isOpen={isChatWidgetOpen}
        handleToggleChat={handleIconClick}
      />
    </>
  );
};

export default ChatBox;
