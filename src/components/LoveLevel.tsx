interface LoveLevelProps {
  level: number;
}

export function LoveLevel({ level }: LoveLevelProps) {
  return (
    <div className="absolute top-6 left-6 z-20">
      <div className="bg-white/20 backdrop-blur-md rounded-full px-4 py-2 border border-white/30 shadow-lg">
        <div className="flex items-center gap-3">
          {/* C Logo */}
          <div className="w-6 h-6 rounded-full bg-pink-400 flex items-center justify-center text-white font-bold text-sm shadow animate-bounce">
            C
          </div>

          {/* Animated Name */}
          <span className="text-white text-sm font-semibold tracking-wide animate-charan">
            CHARAN GPT
          </span>
        </div>
      </div>

      {/* Custom Animation */}
      <style>
        {`
        .animate-charan {
          animation: glowFloat 2s ease-in-out infinite;
        }

        @keyframes glowFloat {
          0% {
            transform: translateY(0);
            text-shadow: 0 0 5px #f472b6;
          }
          50% {
            transform: translateY(-4px);
            text-shadow: 0 0 15px #ec4899;
          }
          100% {
            transform: translateY(0);
            text-shadow: 0 0 5px #f472b6;
          }
        }
        `}
      </style>
    </div>
  );
}