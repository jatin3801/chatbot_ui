import ChatBox from "./components/ChatBox"
import { WidgetProvider } from "./context/WidgetContext"

function App() {

  return (
    <WidgetProvider>
      <ChatBox />
    </WidgetProvider>
  )
}

export default App
