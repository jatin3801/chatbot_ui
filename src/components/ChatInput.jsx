import { FaPaperPlane } from "react-icons/fa";
import styles from "./styles/ChatInput.module.css";
import { useEffect, useRef, useState } from "react";

const ChatInput = ({ onSend, placeholder = "Type a message..." }) => {
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef(null);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSend(inputValue);
      setInputValue("");
    }
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef.current]);

  return (
    <div className={styles.inputContainer}>
      <form onSubmit={handleSend} style={{ display: "flex", flex: 1 }}>
        <input
          ref={inputRef}
          type="text"
          className={styles.input}
          placeholder={placeholder}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className={styles.sendButton}>
          <FaPaperPlane size={20} />
        </button>
      </form>
    </div>
  );
};

export default ChatInput;
