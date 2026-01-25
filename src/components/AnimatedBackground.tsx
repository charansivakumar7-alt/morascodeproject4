interface AnimatedBackgroundProps {
  isDarkMode: boolean;
}

export function AnimatedBackground({ isDarkMode }: AnimatedBackgroundProps) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient background */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          isDarkMode
            ? 'bg-gradient-to-br from-gray-900 via-indigo-950 to-purple-950'
            : 'bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100'
        } animate-gradient-shift`}
      ></div>

      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
      <div
        className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full mix-blend-multiply filter blur-3xl animate-float"
        style={{ animationDelay: '2s' }}
      ></div>
      <div
        className="absolute bottom-0 left-1/3 w-96 h-96 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full mix-blend-multiply filter blur-3xl animate-float"
        style={{ animationDelay: '4s' }}
      ></div>

      {/* Grid overlay */}
      <div
        className={`absolute inset-0 ${
          isDarkMode ? 'opacity-10' : 'opacity-5'
        }`}
        style={{
          backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.2) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(99, 102, 241, 0.2) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      ></div>
    </div>
  );
}
