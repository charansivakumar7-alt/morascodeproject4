import { Moon, Sun, Trash2 } from "lucide-react";
import avatarImage from "figma:asset/f80b6c9383b39d67f047dc00d71fcaa8ac45f47f.png";

interface ChatHeaderProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onClearChat: () => void;
}

export function ChatHeader({
  isDarkMode,
  onToggleTheme,
  onClearChat,
}: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between p-5 border-b border-white/10 min-h-[80px] backdrop-blur-xl">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-indigo-500 animate-breathing shadow-lg shadow-indigo-500/50">
            <img
              src={avatarImage}
              alt="AI Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 rounded-full border-2 border-gray-900 animate-pulse" />
        </div>

        {/* NAME */}
        <div className="flex flex-col justify-center">
          <h3 className="relative font-extrabold text-xl leading-tight tracking-wide">
            <span className="charan-gpt-text text-[rgb(235,209,209)]">
              CHARAN{" "}
            </span>
          </h3>

          <p className="text-green-400 text-sm flex items-center gap-1.5 mt-0.5">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Online
          </p>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="flex items-center gap-2">
        <button
          onClick={onClearChat}
          className="p-2.5 rounded-lg glassmorphism hover:bg-white/10 transition-all group"
          aria-label="Clear chat"
        >
          <Trash2 className="w-5 h-5 text-gray-400 group-hover:text-red-400 transition-colors" />
        </button>

        <button
          onClick={onToggleTheme}
          className="p-2.5 rounded-lg glassmorphism hover:bg-white/10 transition-all"
          aria-label="Toggle theme"
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 text-yellow-400" />
          ) : (
            <Moon className="w-5 h-5 text-indigo-400" />
          )}
        </button>
      </div>
    </div>
  );
}