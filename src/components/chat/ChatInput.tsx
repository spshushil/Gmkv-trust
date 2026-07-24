import { Send } from "lucide-react";
import { useState } from "react";

interface Props {
  onSend: (message: string) => void;
}

export default function ChatInput({
  onSend,
}: Props) {

  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;

    onSend(text);
    setText("");
  };

  return (
    <div className="border-t p-3 bg-white">

      <div className="flex gap-2">

        <input
          className="flex-1 border rounded-full px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
          placeholder="Ask in Tamil or English..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
        />

        <button
          onClick={send}
          className="bg-teal-600 text-white rounded-full w-12 h-12 flex items-center justify-center hover:bg-teal-700 transition"
        >
          <Send size={20} />
        </button>

      </div>

    </div>
  );
}