import { motion } from 'motion/react';
import { User } from '@/data/mockData';
import { Plus } from 'lucide-react';

interface StoriesProps {
  users: User[];
}

export function Stories({ users }: StoriesProps) {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide py-3 px-4 border-b border-gray-100 bg-white sticky top-[60px] z-30">
      <div className="flex space-x-4 min-w-max">
        {/* My Story */}
        <div className="flex flex-col items-center space-y-1 cursor-pointer">
          <div className="relative w-[68px] h-[68px]">
            <div className="w-full h-full rounded-full p-[3px] bg-transparent">
              <img
                src="https://picsum.photos/seed/me/150/150"
                alt="Your Story"
                className="w-full h-full rounded-full object-cover border border-gray-200"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-0.5 border-2 border-white flex items-center justify-center">
              <Plus size={14} className="text-white" strokeWidth={3} />
            </div>
          </div>
          <span className="text-xs text-gray-500 font-medium truncate w-16 text-center">Your Story</span>
        </div>

        {/* Other Users */}
        {users.map((user) => (
          <motion.div
            key={user.id}
            className="flex flex-col items-center space-y-1 cursor-pointer"
            whileTap={{ scale: 0.95 }}
          >
            <div className={`w-[68px] h-[68px] rounded-full p-[3px] ${user.isStoryActive ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600' : 'bg-gray-200'}`}>
              <div className="bg-white rounded-full p-[2px] w-full h-full">
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-full h-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <span className="text-xs text-gray-800 font-medium truncate w-16 text-center">{user.username}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
