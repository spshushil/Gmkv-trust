import { Bot, X } from "lucide-react";

interface Props {
  onClose: () => void;
}

export default function ChatHeader({ onClose }: Props) {
  return (
    <div className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 text-white p-4">

      <div className="flex justify-between items-center">

        <div className="flex items-center gap-3">

          <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">

            <Bot size={26} />

          </div>

          <div>

            <h2 className="font-bold text-lg">
              GMVKM AI
            </h2>

            <p className="text-xs opacity-90">
              🟢 Online • தமிழ் & English
            </p>

          </div>

        </div>

        <button
          onClick={onClose}
          className="hover:bg-white/20 rounded-full p-2 transition"
        >
          <X size={22} />
        </button>

      </div>

    </div>
  );
}