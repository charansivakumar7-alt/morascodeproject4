import { useState } from "react";
import { Mic, Send } from "lucide-react";
import { TypingIndicator } from "./TypingIndicator";

export function ChatInterface() {
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  const handleSend = () => {
    if (message.trim()) {
      console.log("Sending message:", message);
      setMessage("");
      setIsTyping(true);
      setTimeout(() => setIsTyping(false), 3000);
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 z-20 h-1/2">
      <div className="h-full bg-white/10 backdrop-blur-2xl border-t-2 border-white/30 rounded-t-3xl shadow-2xl p-6 flex flex-col">
        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto mb-4 space-y-4">
          {/* Wife's message bubble */}
          <div className="flex justify-start">
            <div className="max-w-[80%] bg-white/25 backdrop-blur-md border border-white/30 rounded-2xl rounded-tl-sm px-4 py-3 shadow-lg">
              <p className="text-white text-sm">
                Welcome to CHARAN GPT how can i assit you?
              </p>
            </div>
          </div>

          {/* User's message bubble */}
          <div className="flex justify-end">
            <div className="max-w-[80%] bg-gradient-to-r from-pink-400/40 to-purple-500/40 backdrop-blur-md border border-white/40 rounded-2xl rounded-tr-sm px-4 py-3 shadow-lg">
              <p className="text-white text-sm">
                I Need your help to clear my semester exams
              </p>
            </div>
          </div>

          {/* Wife typing indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white/25 backdrop-blur-md border border-white/30 rounded-2xl rounded-tl-sm px-4 py-3 shadow-lg">
                <TypingIndicator />
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="flex items-center gap-3">
          <button className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform active:scale-95">
            <span className="text-white text-2xl font-bold">
              +
            </span>
          </button>

          <div className="flex-1 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-5 py-3 shadow-lg">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && handleSend()
              }
              placeholder="Type your message..."
              className="w-full bg-transparent text-white placeholder-white/60 outline-none text-sm"
            />
          </div>

          <button
            onClick={handleSend}
            className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform active:scale-95"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}