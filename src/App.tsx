import { useState, useEffect, useRef } from 'react';
import { ChatHeader } from './components/ChatHeader';
import { Message } from './components/Message';
import { ChatInput } from './components/ChatInput';
import { QuickReplies } from './components/QuickReplies';
import { TypingIndicator } from './components/TypingIndicator';
import { AnimatedBackground } from './components/AnimatedBackground';

interface MessageType {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: string;
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [messages, setMessages] = useState<MessageType[]>([
    {
      id: 1,
      text: 'Welcome to CHARAN GPT! How can I assist you today?',
      isUser: false,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
    {
      id: 2,
      text: 'I need your help to clear my semester exams',
      isUser: true,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    const newMessage: MessageType = {
      id: messages.length + 1,
      text,
      isUser: true,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponses = [
        "I'd be happy to help you prepare for your exams! What subject would you like to focus on first?",
        "Let's work together to ace those exams! Which topics are you finding most challenging?",
        "Great! I can help you study effectively. Would you like me to create a study plan or explain specific concepts?",
      ];
      const randomResponse =
        botResponses[Math.floor(Math.random() * botResponses.length)];

      const botMessage: MessageType = {
        id: messages.length + 2,
        text: randomResponse,
        isUser: false,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 1,
        text: 'Chat cleared! How can I help you?',
        isUser: false,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ]);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div
      className={`relative w-full h-screen overflow-hidden transition-all duration-500 ${
        isDarkMode ? 'bg-gray-900' : 'bg-gray-50'
      }`}
    >
      {/* Animated Background */}
      <AnimatedBackground isDarkMode={isDarkMode} />

      {/* Main Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-4 md:p-6">
        {/* Floating Chatbot Card */}
        <div
          className={`w-full max-w-4xl h-[95vh] max-h-[900px] rounded-3xl shadow-2xl overflow-hidden flex flex-col ${
            isDarkMode ? 'glassmorphism-dark' : 'bg-white/80 backdrop-blur-2xl'
          } border-2 ${
            isDarkMode
              ? 'border-indigo-500/30'
              : 'border-indigo-300/50'
          } animate-pulse-glow`}
        >
          {/* Header */}
          <ChatHeader
            isDarkMode={isDarkMode}
            onToggleTheme={toggleTheme}
            onClearChat={handleClearChat}
          />

          {/* Chat Area */}
          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto px-6 py-4 space-y-4 scrollbar-hide"
          >
            {messages.map((message, index) => (
              <Message
                key={message.id}
                text={message.text}
                isUser={message.isUser}
                timestamp={message.timestamp}
                delay={index * 100}
              />
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start animate-slide-in-left">
                <div className="glassmorphism rounded-2xl rounded-tl-sm px-4 py-3 shadow-lg">
                  <TypingIndicator />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-6 py-2">
            <QuickReplies onSelectReply={handleQuickReply} />
          </div>

          {/* Input Area */}
          <ChatInput onSendMessage={handleSendMessage} />
        </div>
      </div>

      {/* Ripple effect overlay (for button interactions) */}
      <style>
        {`
          @keyframes ripple-effect {
            0% {
              transform: scale(0);
              opacity: 1;
            }
            100% {
              transform: scale(4);
              opacity: 0;
            }
          }

          .btn-ripple {
            position: relative;
            overflow: hidden;
          }

          .btn-ripple::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: translate(-50%, -50%);
            transition: width 0.6s, height 0.6s;
          }

          .btn-ripple:active::after {
            width: 300px;
            height: 300px;
            animation: ripple-effect 0.6s ease-out;
          }
        `}
      </style>
    </div>
  );
}
