import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Post as PostType } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface PostProps {
  post: PostType;
}

export function Post({ post }: PostProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);

  const handleLike = () => {
    if (!isLiked) {
      setLikesCount((prev) => prev + 1);
      setShowHeartOverlay(true);
      setTimeout(() => setShowHeartOverlay(false), 1000);
    } else {
      setLikesCount((prev) => prev - 1);
    }
    setIsLiked(!isLiked);
  };

  const handleDoubleTap = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikesCount((prev) => prev + 1);
    }
    setShowHeartOverlay(true);
    setTimeout(() => setShowHeartOverlay(false), 1000);
  };

  return (
    <article className="bg-white border-b border-gray-100 pb-4 mb-2">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3">
        <div className="flex items-center space-x-3">
          <div className={`w-9 h-9 rounded-full p-[2px] ${post.user.isStoryActive ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600' : 'bg-transparent'}`}>
             <div className="bg-white rounded-full p-[1.5px] w-full h-full">
                <img
                    src={post.user.avatar}
                    alt={post.user.username}
                    className="w-full h-full rounded-full object-cover"
                    referrerPolicy="no-referrer"
                />
             </div>
          </div>
          <div>
            <span className="text-sm font-semibold text-gray-900 block leading-tight">{post.user.username}</span>
            {post.user.isStoryActive && <span className="text-[10px] text-gray-500 leading-tight">Original Audio</span>}
          </div>
        </div>
        <button className="text-gray-600">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Image */}
      <div className="relative w-full aspect-square bg-gray-100 overflow-hidden" onDoubleClick={handleDoubleTap}>
        <img
          src={post.image}
          alt="Post content"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <AnimatePresence>
          {showHeartOverlay && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <Heart size={100} className="fill-white text-white drop-shadow-lg" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="px-3 pt-3 pb-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={handleLike}
              className="focus:outline-none"
            >
              <Heart
                size={26}
                className={cn(
                  'transition-colors duration-200',
                  isLiked ? 'fill-red-500 text-red-500' : 'text-black hover:text-gray-600'
                )}
                strokeWidth={isLiked ? 0 : 2}
              />
            </motion.button>
            <button className="focus:outline-none transform active:scale-90 transition-transform">
              <MessageCircle size={26} className="text-black hover:text-gray-600 -rotate-90" strokeWidth={2} />
            </button>
            <button className="focus:outline-none transform active:scale-90 transition-transform">
              <Send size={26} className="text-black hover:text-gray-600 rotate-12 mb-1" strokeWidth={2} />
            </button>
          </div>
          <button
            onClick={() => setIsSaved(!isSaved)}
            className="focus:outline-none transform active:scale-90 transition-transform"
          >
            <Bookmark
              size={26}
              className={cn(
                'transition-colors duration-200',
                isSaved ? 'fill-black text-black' : 'text-black hover:text-gray-600'
              )}
              strokeWidth={2}
            />
          </button>
        </div>

        {/* Likes */}
        <div className="mb-1">
          <span className="text-sm font-semibold text-gray-900">{likesCount.toLocaleString()} likes</span>
        </div>

        {/* Caption */}
        <div className="mb-1">
          <span className="text-sm text-gray-900">
            <span className="font-semibold mr-2">{post.user.username}</span>
            {post.caption}
          </span>
        </div>

        {/* Comments Link */}
        <button className="text-sm text-gray-500 font-medium mb-1">
          View all {post.comments} comments
        </button>

        {/* Timestamp */}
        <span className="text-[10px] text-gray-400 uppercase tracking-wide">{post.timestamp}</span>
      </div>
    </article>
  );
}
