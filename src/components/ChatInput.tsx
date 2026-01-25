import { useState, useRef, useEffect } from 'react';
import { Send, Smile, Mic } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
}

export function ChatInput({ onSendMessage }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 border-t border-white/10">
      <div
        className={`flex items-center gap-3 p-3 rounded-2xl glassmorphism transition-all ${
          isFocused ? 'ring-2 ring-indigo-500/50 shadow-lg shadow-indigo-500/20' : ''
        }`}
      >
        {/* Emoji button */}
        <button
          className="flex-shrink-0 p-2 rounded-lg hover:bg-white/10 transition-all group"
          aria-label="Add emoji"
        >
          <Smile className="w-5 h-5 text-gray-400 group-hover:text-yellow-400 transition-colors" />
        </button>

        {/* Input field */}
        <input
          ref={inputRef}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Type your message..."
          className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none text-sm"
        />

        {/* Voice input button */}
        <button
          className="flex-shrink-0 p-2 rounded-lg hover:bg-white/10 transition-all group"
          aria-label="Voice input"
        >
          <Mic className="w-5 h-5 text-gray-400 group-hover:text-green-400 transition-colors" />
        </button>

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={!message.trim()}
          className={`flex-shrink-0 p-2.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 transition-all ${
            message.trim()
              ? 'hover:scale-110 hover:shadow-lg hover:shadow-indigo-500/50 active:scale-95'
              : 'opacity-50 cursor-not-allowed'
          }`}
          aria-label="Send message"
        >
          <Send className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}
