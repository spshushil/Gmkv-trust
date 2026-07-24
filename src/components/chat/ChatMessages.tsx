import { useEffect, useRef } from "react";
import ChatBubble from "./ChatBubble";
import TypingIndicator from "./TypingIndicator";
import { ChatMessage } from "../../types/chat";

interface Props {
  messages: ChatMessage[];
  typing: boolean;
}

export default function ChatMessages({
  messages,
  typing,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, typing]);

  return (
    <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">

      {messages.map((message) => (
        <ChatBubble
          key={message.id}
          sender={message.sender}
          text={message.text}
          time={message.time}
        />
      ))}

      {typing && <TypingIndicator />}

      <div ref={bottomRef} />

    </div>
  );
}