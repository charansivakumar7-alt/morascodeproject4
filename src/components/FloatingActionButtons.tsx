import { Hand, Gift, Heart } from 'lucide-react';

interface FloatingActionButtonsProps {
  onAction: (action: string) => void;
}

export function FloatingActionButtons({ onAction }: FloatingActionButtonsProps) {
  const buttons = [
    { 
      icon: Hand, 
      label: 'Head Pat', 
      gradient: 'from-pink-400 to-rose-500',
      position: 'top-1/3'
    },
    { 
      icon: Gift, 
      label: 'Gift', 
      gradient: 'from-purple-400 to-indigo-500',
      position: 'top-1/2'
    },
    { 
      icon: Heart, 
      label: 'Date Mode', 
      gradient: 'from-cyan-400 to-blue-500',
      position: 'top-2/3'
    },
  ];

  return (
    <div className="absolute right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-4">
      {buttons.map((button, index) => (
        <button
          key={button.label}
          onClick={() => onAction(button.label)}
          className={`group relative w-14 h-14 bg-gradient-to-br ${button.gradient} rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center justify-center border-2 border-white/40`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <button.icon className="w-6 h-6 text-white" />
          
          {/* Tooltip */}
          <div className="absolute right-16 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
            {button.label}
          </div>
        </button>
      ))}
    </div>
  );
}
