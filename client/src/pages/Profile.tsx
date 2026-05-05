import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { Share2, Settings } from "lucide-react";

const BADGES = [
  { emoji: "🛴", label: "Scooter Meraklısı", description: "50 scooter sürüşü" },
  { emoji: "🌍", label: "Yeşil Gezgin", description: "100 görev tamamlama" },
  { emoji: "♻️", label: "Geri Dönüşüm Ustası", description: "50 geri dönüşüm" },
  { emoji: "⚡", label: "Enerji Tasarrufu", description: "30 enerji görevi" },
  { emoji: "💧", label: "Su Koruyucu", description: "30 su görevi" },
  { emoji: "🏆", label: "Lider", description: "Leaderboard'da 1. sıra" },
];

const USER_SEEDS = [
  { emoji: "🌸", type: "Çiçek", stage: "Çiçek Açtı", progress: 100 },
  { emoji: "🌳", type: "Ağaç", stage: "Büyüyor", progress: 60 },
  { emoji: "🌿", type: "Bitki", stage: "Filiz Verdi", progress: 30 },
];

export default function Profile() {
  const { user } = useAuth();
  const [isFollowing, setIsFollowing] = useState(false);

  const profileQuery = trpc.social.getProfile.useQuery({});
  const followMutation = trpc.social.follow.useMutation({});
  // Badges query - will be added when badges router is available
  const badgesQuery = { data: undefined, isLoading: false }; // Fallback

  const handleFollow = async () => {
    try {
      if (user?.id) {
        await followMutation.mutateAsync({ userId: 2 }); // Follow sample user
        setIsFollowing(!isFollowing);
        // Invalidate profile query to refresh
        trpc.useUtils().social.getProfile.invalidate();
      }
    } catch (error) {
      console.error("Failed to follow:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-20">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-blue-200 p-4"
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">👤 Profil</h1>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Settings className="w-6 h-6 text-gray-600" />
          </motion.button>
        </div>
      </motion.div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <Card className="p-8 rounded-2xl shadow-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white">
            <div className="flex items-center gap-6 mb-6">
              <div className="text-8xl">👨‍💼</div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-2">{user?.name}</h2>
                <p className="text-blue-100">@{user?.name?.toLowerCase().replace(" ", "")}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                <p className="text-blue-100 text-xs mb-1">Toplam Puan</p>
                <p className="text-3xl font-bold">{profileQuery.data?.totalPoints || 0}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                <p className="text-blue-100 text-xs mb-1">Takipçi</p>
                <p className="text-3xl font-bold">{profileQuery.data?.followerCount || 0}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                <p className="text-blue-100 text-xs mb-1">Takip Edilen</p>
                <p className="text-3xl font-bold">{profileQuery.data?.followingCount || 0}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                <p className="text-blue-100 text-xs mb-1">Rozetler</p>
                <p className="text-3xl font-bold">{(badgesQuery.data || []).filter((b: any) => b.unlocked).length}</p>
              </div>
            </div>

            {/* Bio */}
            <p className="text-blue-100 mb-6">
              {profileQuery.data?.bio || "🌱 Çevre dostu yaşama inanıyorum | 🚴 Spor tutkunuyum | 🎯 Hedeflerime odaklanmış"}
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleFollow}
                className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                  isFollowing
                    ? "bg-white/20 text-white border-2 border-white"
                    : "bg-white text-blue-600 hover:bg-blue-50"
                }`}
              >
                {isFollowing ? "Takip Ediliyor ✓" : "Takip Et"}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="py-2 px-4 rounded-lg font-semibold bg-white/20 text-white border-2 border-white hover:bg-white/30 transition-all flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Paylaş
              </motion.button>
            </div>
          </Card>
        </motion.div>

        {/* Badges Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card className="p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">🏆 Rozetler</h3>
            {badgesQuery.isLoading ? (
              <div className="text-center py-8">
                <p className="text-gray-600">Rozetler yükleniyor...</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {(badgesQuery.data || BADGES).map((badge: any, i: number) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`text-center p-4 rounded-xl ${
                    (badge as any).unlocked || badge.emoji
                      ? "bg-gradient-to-br from-yellow-100 to-orange-100"
                      : "bg-gradient-to-br from-gray-100 to-gray-200 opacity-50"
                  }`}
                >
                  <div className="text-4xl mb-2">{(badge as any).emoji || badge.emoji}</div>
                  <p className="text-xs font-bold text-gray-800">{(badge as any).label || badge.label}</p>
                  <p className="text-xs text-gray-600 mt-1">{(badge as any).description || badge.description}</p>
                </motion.div>
              ))}
              </div>
            )}
          </Card>
        </motion.div>

        {/* Eternal Seed Cup Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <Card className="p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">🌱 Eternal Seed Cup Koleksiyonum</h3>
            <div className="space-y-4">
              {USER_SEEDS.map((seed, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 5 }}
                  className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{seed.emoji}</div>
                      <div>
                        <p className="font-bold text-gray-800">{seed.type}</p>
                        <p className="text-sm text-gray-600">{seed.stage}</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-green-400 to-emerald-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${seed.progress}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Activity Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Son Aktiviteler</h3>
            <div className="space-y-3">
              {[
                { icon: "✓", text: "Plastik Şişe Geri Dönüşümü Tamamlandı", time: "2 saat önce" },
                { icon: "🏆", text: "Geri Dönüşüm Ustası Rozetini Açtı", time: "5 saat önce" },
                { icon: "🌸", text: "Eternal Seed Cup Çiçek Açtı", time: "1 gün önce" },
                { icon: "⚡", text: "LED Ampul Kullanımı Tamamlandı", time: "2 gün önce" },
              ].map((activity, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <span className="text-2xl">{activity.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{activity.text}</p>
                    <p className="text-xs text-gray-600">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
