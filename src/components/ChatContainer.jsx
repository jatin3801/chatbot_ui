import ChatInput from "./ChatInput";
import ChatMessages from "./ChatMessages";
import { useEffect, useState } from "react";
import { useWidget } from "../context/WidgetContext";
import { v4 as uuidv4 } from "uuid";
import { chatCompeletions } from "../api/api";
import PoweredBy from "./ui/PoweredBy";

const TYPING_SPEED = 2;

const ChatContainer = () => {
  const [loading, setLoading] = useState(false);

  const { messages, setMessages, setFollowUpQuestions, followUpQuestions } =
    useWidget();

  const scrollToBottom = () => {
    const messagesContainer = document.getElementById("chat-message-ai");
    if (messagesContainer) {
      messagesContainer.scrollTo({
        top: messagesContainer.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  const handleUserMessage = async (userInput) => {
    setFollowUpQuestions([]);
    const newMessage = { role: "user", content: userInput };
    setMessages((prev) => [...prev, newMessage]);
    scrollToBottom();
    await fetchAIResponse(userInput);
  };

  const fetchAIResponse = async (input) => {
    setLoading(true);

    const body = {
      bot_id: "7338aa95-8eac-4920-8e89-6bbbb7965697",
      query: input,
      session_id: uuidv4(),
      bot_conversation_log_id: uuidv4(),
    };
    const response = await chatCompeletions(body);
    setLoading(false);
    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let typingMessage = { role: "assistant", content: "" };

    setMessages((prev) => [...prev, typingMessage]);

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });

      // Check for JSON part and follow-up data
      if (chunk.includes("JSON")) {
        const JSONPart = chunk.split("JSON")[1];
        const parsedJson = JSON.parse(JSONPart);
        setFollowUpQuestions(parsedJson?.followUpData?.follow_up_questions);
        break;
      }

      await typeMessage(typingMessage, chunk);
    }
  };

  const typeMessage = async (typingMessage, chunk) => {
    for (let i = 0; i < chunk.length; i++) {
      typingMessage.content += chunk[i];
      setMessages((prev) => {
        const updatedMessages = [...prev];
        updatedMessages[updatedMessages.length - 1] = typingMessage;
        return updatedMessages;
      });

      scrollToBottom();
      await new Promise((resolve) => {
        requestAnimationFrame(() => {
          setTimeout(resolve, TYPING_SPEED);
        });
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (followUpQuestions?.length > 0) {
      scrollToBottom();
    }
  }, [followUpQuestions]);

  return (
    <>
      <ChatMessages
        messages={messages}
        followUpQuestions={followUpQuestions}
        loading={loading}
        handleUserMessage={handleUserMessage}
      />
      <ChatInput onSend={handleUserMessage} />
      <PoweredBy
        companyName={"Complere"}
        companyLogo={
          "https://i.pinimg.com/564x/d0/93/c0/d093c0602772099e9a3d92813b639101.jpg"
        }
        companyWebsite={"https://complereinfosystem.com"}
      />
    </>
  );
};

export default ChatContainer;
