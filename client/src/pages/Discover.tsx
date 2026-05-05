import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Heart, MessageCircle, UserPlus, Zap } from "lucide-react";

interface DiscoverUser {
  id: string;
  name: string;
  avatar: string;
  level: number;
  points: number;
  interests: string[];
  isFollowing: boolean;
}

interface Post {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  content: string;
  image: string;
  likes: number;
  comments: number;
  timestamp: Date;
  liked: boolean;
}

const discoverUsers: DiscoverUser[] = [
  {
    id: "1",
    name: "Ayşe Kaya",
    avatar: "👩‍🌾",
    level: 8,
    points: 5420,
    interests: ["♻️ Geri Dönüşüm", "🌱 Bahçecilik"],
    isFollowing: false,
  },
  {
    id: "2",
    name: "Mehmet Yıldız",
    avatar: "👨‍💼",
    level: 7,
    points: 4890,
    interests: ["⚡ Enerji Tasarrufu", "🚌 Toplu Taşıma"],
    isFollowing: false,
  },
  {
    id: "3",
    name: "Fatma Demir",
    avatar: "👩‍🏫",
    level: 7,
    points: 4650,
    interests: ["💧 Su Tasarrufu", "🌍 İklim Değişikliği"],
    isFollowing: false,
  },
];

const popularPosts: Post[] = [
  {
    id: "1",
    userId: "u1",
    userName: "Ayşe Kaya",
    avatar: "👩‍🌾",
    content: "Bugün 50 plastik şişe geri dönüştürdüm! 🌱",
    image: "♻️",
    likes: 234,
    comments: 18,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    liked: false,
  },
  {
    id: "2",
    userId: "u2",
    userName: "Mehmet Yıldız",
    avatar: "👨‍💼",
    content: "Bu ay elektrik faturasını 30% azalttım! 💡",
    image: "⚡",
    likes: 189,
    comments: 12,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    liked: false,
  },
  {
    id: "3",
    userId: "u3",
    userName: "Fatma Demir",
    avatar: "👩‍🏫",
    content: "Eternal Seed Cup'ım çiçek açtı! 🌸",
    image: "🌸",
    likes: 456,
    comments: 34,
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    liked: false,
  },
];

export default function Discover() {
  const [users, setUsers] = useState(discoverUsers);
  const [posts, setPosts] = useState(popularPosts);
  const [selectedTab, setSelectedTab] = useState<"users" | "posts">("users");

  const handleFollowUser = (userId: string) => {
    setUsers(users.map(u =>
      u.id === userId ? { ...u, isFollowing: !u.isFollowing } : u
    ));
  };

  const handleLikePost = (postId: string) => {
    setPosts(posts.map(p =>
      p.id === postId
        ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
        : p
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <Compass className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Keşfet</h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {(["users", "posts"] as const).map(tab => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedTab(tab)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                selectedTab === tab
                  ? "bg-white text-green-600"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              {tab === "users" ? "Kullanıcılar" : "Popüler Paylaşımlar"}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 max-w-2xl mx-auto">
        {selectedTab === "users" ? (
          // Users Grid
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {users.map((user, idx) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition"
              >
                {/* User Header */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">{user.avatar}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-800">{user.name}</h3>
                    <p className="text-sm text-gray-600">Seviye {user.level}</p>
                    <p className="text-sm font-semibold text-green-600">
                      {user.points.toLocaleString()} puan
                    </p>
                  </div>
                </div>

                {/* Interests */}
                <div className="mb-4">
                  <p className="text-xs text-gray-600 mb-2">İlgi Alanları</p>
                  <div className="flex flex-wrap gap-2">
                    {user.interests.map(interest => (
                      <span
                        key={interest}
                        className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleFollowUser(user.id)}
                    className={`flex-1 py-2 rounded-lg font-semibold transition ${
                      user.isFollowing
                        ? "bg-gray-200 text-gray-800 hover:bg-gray-300"
                        : "bg-gradient-to-r from-green-500 to-teal-600 text-white hover:shadow-lg"
                    }`}
                  >
                    <UserPlus className="w-4 h-4 inline mr-2" />
                    {user.isFollowing ? "Takipten Çık" : "Takip Et"}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          // Posts Feed
          <div className="space-y-4">
            {posts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
              >
                {/* Post Header */}
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{post.avatar}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{post.userName}</h3>
                      <p className="text-xs text-gray-500">
                        {post.timestamp.toLocaleTimeString("tr-TR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-4">
                  <p className="text-gray-800 mb-3">{post.content}</p>
                  <div className="text-6xl text-center mb-4">{post.image}</div>
                </div>

                {/* Post Stats */}
                <div className="px-4 py-2 bg-gray-50 border-t border-b border-gray-200 flex gap-4 text-sm text-gray-600">
                  <span>❤️ {post.likes} beğeni</span>
                  <span>💬 {post.comments} yorum</span>
                </div>

                {/* Post Actions */}
                <div className="p-4 flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleLikePost(post.id)}
                    className={`flex-1 py-2 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
                      post.liked
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <Heart
                      className="w-5 h-5"
                      fill={post.liked ? "currentColor" : "none"}
                    />
                    Beğen
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition font-semibold flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Yorum
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
