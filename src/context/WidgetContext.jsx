import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const WidgetContext = createContext();

export const useWidget = () => useContext(WidgetContext);

export const DEFAULT_MESSAGES = [
  { role: "assistant", content: "Hello! How can I assist you?" },
];

const URL =
  "https://qjsx061m3k.execute-api.ap-south-1.amazonaws.com/serverless_lambda_stage_dev/suggestions?bot_id=7338aa95-8eac-4920-8e89-6bbbb7965697";

export const WidgetProvider = ({ children }) => {
  const [primaryColor, setPrimaryColor] = useState("#007bff");
  const [suggestedQuestions, setSuggestedQuestions] = useState([]);
  const [messages, setMessages] = useState(DEFAULT_MESSAGES);
  const [isChatWidgetOpen, setIsChatWidgetOpen] = useState(false);
  const [followUpQuestions, setFollowUpQuestions] = useState([]);

  useEffect(() => {
    async function fetchAppInfo() {
      try {
        const res = await axios.get(URL);
        setPrimaryColor(res.data?.message[0]?.color_schema);
        setSuggestedQuestions(res.data?.message[0]?.suggested_questions);
      } catch (error) {
        console.log(error);
      }
    }
    fetchAppInfo();
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--widget-primary-color",
      primaryColor
    );
  }, [primaryColor]);

  return (
    <WidgetContext.Provider
      value={{
        primaryColor,
        suggestedQuestions,
        setMessages,
        messages,
        setIsChatWidgetOpen,
        isChatWidgetOpen,
        setFollowUpQuestions,
        followUpQuestions,
      }}
    >
      {children}
    </WidgetContext.Provider>
  );
};
