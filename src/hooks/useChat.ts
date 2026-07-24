import { useEffect, useState } from "react";
import { ChatMessage } from "../types/chat";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
  {
    id: 1,
    sender: "bot",
    text: "🙏 வணக்கம்!\nWelcome to GMVKM Trust.\nநான் GMVKM AI உதவியாளர்.\nHow can I help you today?",
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
]);

  return {
    messages,
    setMessages,
  };
}