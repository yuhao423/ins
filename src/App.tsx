import { useState } from 'react';
import { TopBar } from '@/components/layout/TopBar';
import { BottomNav } from '@/components/layout/BottomNav';
import { Stories } from '@/components/stories/Stories';
import { Post } from '@/components/feed/Post';
import { MOCK_USERS, MOCK_POSTS } from '@/data/mockData';
import { Search, User, Grid, Video, Tag } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <Stories users={MOCK_USERS} />
            <div className="pb-20">
              {MOCK_POSTS.map((post) => (
                <Post key={post.id} post={post} />
              ))}
            </div>
          </>
        );
      case 'search':
        return (
          <div className="p-4 pb-20">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-gray-100 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
              />
            </div>
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 15 }).map((_, i) => (
                <div key={i} className="aspect-square bg-gray-200 relative overflow-hidden group">
                  <img
                    src={`https://picsum.photos/seed/explore${i}/300/300`}
                    alt="Explore"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="pb-20 bg-white min-h-screen">
            <div className="px-4 py-6">
              <div className="flex items-center justify-between mb-6">
                <div className="w-20 h-20 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600">
                  <div className="bg-white rounded-full p-[2px] w-full h-full">
                    <img
                      src="https://picsum.photos/seed/me/150/150"
                      alt="Profile"
                      className="w-full h-full rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="flex-1 ml-8 flex justify-around text-center">
                  <div>
                    <div className="font-bold text-lg">125</div>
                    <div className="text-xs text-gray-500">Posts</div>
                  </div>
                  <div>
                    <div className="font-bold text-lg">1.2k</div>
                    <div className="text-xs text-gray-500">Followers</div>
                  </div>
                  <div>
                    <div className="font-bold text-lg">450</div>
                    <div className="text-xs text-gray-500">Following</div>
                  </div>
                </div>
              </div>
              
              <div className="mb-4">
                <h1 className="font-bold text-lg">John Doe</h1>
                <p className="text-sm text-gray-600">Digital Creator 📸</p>
                <p className="text-sm text-gray-800">Capturing moments from around the world. 🌍✈️</p>
                <a href="#" className="text-sm text-blue-900 font-medium">www.johndoe.com</a>
              </div>

              <div className="flex space-x-2 mb-6">
                <button className="flex-1 bg-gray-100 text-sm font-semibold py-1.5 rounded-lg hover:bg-gray-200 transition-colors">
                  Edit Profile
                </button>
                <button className="flex-1 bg-gray-100 text-sm font-semibold py-1.5 rounded-lg hover:bg-gray-200 transition-colors">
                  Share Profile
                </button>
              </div>

              {/* Highlights */}
              <div className="flex space-x-4 overflow-x-auto pb-4 mb-2 scrollbar-hide">
                {['Travel', 'Food', 'Tech', 'Life'].map((highlight, i) => (
                  <div key={i} className="flex flex-col items-center space-y-1 min-w-[64px]">
                    <div className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200 p-1">
                      <div className="w-full h-full rounded-full bg-gray-200 overflow-hidden">
                         <img src={`https://picsum.photos/seed/highlight${i}/100/100`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    </div>
                    <span className="text-xs text-gray-800">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-t border-gray-200">
              <button className="flex-1 py-3 border-b-2 border-black flex justify-center">
                <Grid size={24} />
              </button>
              <button className="flex-1 py-3 flex justify-center text-gray-400">
                <Video size={24} />
              </button>
              <button className="flex-1 py-3 flex justify-center text-gray-400">
                <Tag size={24} />
              </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-3 gap-0.5">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="aspect-square bg-gray-100 relative group">
                  <img
                    src={`https://picsum.photos/seed/post${i}/300/300`}
                    alt="Post"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center h-screen pb-20">
            <div className="text-center">
              <div className="bg-gray-100 p-4 rounded-full inline-block mb-4">
                <User size={48} className="text-gray-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Coming Soon</h2>
              <p className="text-gray-500 mt-2">This feature is under development.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-900">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl relative overflow-hidden">
        {activeTab === 'home' && <TopBar />}
        
        <main className={`min-h-screen ${activeTab === 'home' ? 'pt-[60px]' : ''}`}>
          {renderContent()}
        </main>

        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
