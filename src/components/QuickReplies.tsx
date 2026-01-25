interface QuickRepliesProps {
  onSelectReply: (reply: string) => void;
}

export function QuickReplies({ onSelectReply }: QuickRepliesProps) {
  const quickReplies = [
    "Tell me a joke",
    "Explain AI to me",
    "Help with coding",
    "Project ideas",
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {quickReplies.map((reply, index) => (
        <button
          key={index}
          onClick={() => onSelectReply(reply)}
          className="flex-shrink-0 px-4 py-2 rounded-full glassmorphism text-sm text-white hover:bg-white/15 transition-all hover:scale-105 border border-white/20 hover:border-indigo-400/50"
        >
          {reply}
        </button>
      ))}
    </div>
  );
}
