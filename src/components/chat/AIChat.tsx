import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import QuickActions from "./QuickActions";
import { useChat } from "../../hooks/useChat";
import { useNavigate } from "react-router-dom";
import type { TeamMember } from "../../data/team";
import { findBestReply } from "../../utils/chatbotEngine";

export default function AIChat() {

  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const navigate = useNavigate();

  const { messages, setMessages } = useChat();

  const currentTime = () =>
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  const initialMessage = {
  id: 1,
  sender: "bot" as const,
  text: "🙏 வணக்கம்!\nWelcome to GMVKM Trust.\nநான் GMVKM AI உதவியாளர்.\nHow can I help you today?",
  time: currentTime(),
};
  const resetChat = () => {
  setMessages([initialMessage]);
  setOpen(true);
};

  const botReply = (question: string) => {

    setTyping(true);

    setTimeout(() => {

      const lower = question.toLowerCase();

     const result = findBestReply(question);

if (result?.type === "member") {

    const m = result.data as TeamMember;

    const tamil = /[\u0B80-\u0BFF]/.test(question);

    const reply = tamil
        ? `👤 ${m.name.ta}
        🎖️ ${m.role.ta}
        📞 ${m.phone}
        📝 ${m.description.ta}`
        : `👤 ${m.name.en}
        🎖️ ${m.role.en}
        📞 ${m.phone}
        📝 ${m.description.en}`;

    setMessages(prev => [
        ...prev,
        {
            id: Date.now(),
            sender: "bot",
            text: reply,
            time: currentTime(),
        }
    ]);

    setTyping(false);

    return;
}
      const tamil = /[\u0B80-\u0BFF]/.test(question);

if (result?.type === "faq") {

    const faq = result.data;

    setMessages(prev => [
        ...prev,
        {
            id: Date.now(),
            sender: "bot",
            text: tamil ? faq.answerTa : faq.answerEn,
            time: currentTime(),
        }
    ]);

    if (faq.route) {
        setTimeout(() => navigate(faq.route), 1000);
    }

    setTyping(false);
    return;
}

// Unknown Question
setMessages(prev => [
    ...prev,
    {
        id: Date.now(),
        sender: "bot",
        text: tamil
            ? "மன்னிக்கவும், இந்த கேள்விக்கான தகவல் என்னிடம் இல்லை."
            : "Sorry, I don't have information about that yet.",
        time: currentTime(),
    }
]);

setTyping(false);

    }, 1000);
  };

  const sendMessage = (text: string) => {

    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        sender: "user",
        text,
        time: currentTime(),
      },
    ]);

    botReply(text);
  };

  return (
    <>

      {/* Floating Button */}

      <motion.button

        whileHover={{ scale: 1.1 }}

        whileTap={{ scale: 0.95 }}

       onClick={resetChat}

        className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-2xl flex items-center justify-center"

      >

        <div className="relative">
          <MessageCircle size={30}/>
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-green-400 border-2 border-white"/>
        </div>

      </motion.button>

      <AnimatePresence>

        {open && (

          <motion.div

            initial={{
              opacity: 0,
              y: 40,
              scale: .9,
            }}

            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}

            exit={{
              opacity: 0,
              y: 30,
              scale: .9,
            }}

            transition={{
              duration: .25,
            }}

            className="fixed bottom-24 right-5 z-50

            w-[calc(100vw-2rem)]
            max-w-[420px]

            h-[75vh]

            rounded-3xl

            overflow-hidden

            shadow-2xl

            border

            bg-white

            flex

            flex-col"

          >

            <ChatHeader
              onClose={() => setOpen(false)}
            />

            <div className="p-3 border-b">

              <QuickActions
                onClick={sendMessage}
              />

            </div>
            

            <ChatMessages
              messages={messages}
              typing={typing}
            />

            <ChatInput
              onSend={sendMessage}
            />

          </motion.div>

        )}

      </AnimatePresence>

    </>
  );

}