import { useEffect, useState } from 'react';

interface MessageProps {
  text: string;
  isUser: boolean;
  timestamp: string;
  delay?: number;
}

export function Message({ text, isUser, timestamp, delay = 0 }: MessageProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  // Highlight keywords in user messages
  const highlightKeywords = (text: string) => {
    const keywords = ['help', 'clear', 'exams', 'semester', 'important', 'urgent', 'question'];
    let highlightedText = text;
    
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b(${keyword})\\b`, 'gi');
      highlightedText = highlightedText.replace(
        regex,
        '<span class="text-cyan-300 font-semibold">$1</span>'
      );
    });
    
    return highlightedText;
  };

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} ${
        isVisible
          ? isUser
            ? 'animate-slide-in-right'
            : 'animate-slide-in-left'
          : 'opacity-0'
      }`}
    >
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-lg ${
          isUser
            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 rounded-tr-sm'
            : 'glassmorphism rounded-tl-sm'
        }`}
      >
        <p
          className="text-white text-sm leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: isUser ? highlightKeywords(text) : text,
          }}
        />
        <p className="text-xs text-gray-400 mt-1">{timestamp}</p>
      </div>
    </div>
  );
}
