import { Heart, MessageCircle, PlusSquare } from 'lucide-react';

export function TopBar() {
  return (
    <div className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-2 z-50 flex justify-between items-center h-[60px] max-w-md mx-auto w-full">
      <div className="font-serif text-2xl font-bold tracking-tight">InstaClone</div>
      <div className="flex items-center space-x-5">
        <button className="relative">
          <Heart size={26} className="text-black hover:text-gray-600 transition-colors" strokeWidth={2} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
            3
          </span>
        </button>
        <button className="relative">
          <MessageCircle size={26} className="text-black hover:text-gray-600 transition-colors -rotate-6" strokeWidth={2} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
            5
          </span>
        </button>
      </div>
    </div>
  );
}
