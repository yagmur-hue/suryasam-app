import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, Lock, Unlock } from "lucide-react";

interface Badge {
  id: string;
  name: string;
  emoji: string;
  description: string;
  requirement: string;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  unlockedAt?: Date;
  color: string;
}

const badges: Badge[] = [
  {
    id: "scooter-lover",
    name: "🛴 Scooter Meraklısı",
    emoji: "🛴",
    description: "10 scooter sürüşü tamamla",
    requirement: "10 sürüş",
    progress: 7,
    maxProgress: 10,
    unlocked: false,
    color: "from-orange-400 to-red-500",
  },
  {
    id: "green-traveler",
    name: "🌍 Yeşil Gezgin",
    emoji: "🌍",
    description: "50 scooter sürüşü tamamla",
    requirement: "50 sürüş",
    progress: 23,
    maxProgress: 50,
    unlocked: false,
    color: "from-green-400 to-emerald-600",
  },
  {
    id: "recycling-master",
    name: "♻️ Geri Dönüşüm Ustası",
    emoji: "♻️",
    description: "50 geri dönüşüm görevi tamamla",
    requirement: "50 görev",
    progress: 45,
    maxProgress: 50,
    unlocked: false,
    color: "from-green-500 to-teal-600",
  },
  {
    id: "energy-champion",
    name: "⚡ Enerji Tasarrufu Şampiyonu",
    emoji: "⚡",
    description: "30 enerji görevi tamamla",
    requirement: "30 görev",
    progress: 30,
    maxProgress: 30,
    unlocked: true,
    unlockedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    color: "from-yellow-400 to-orange-500",
  },
  {
    id: "water-protector",
    name: "💧 Su Koruyucu",
    emoji: "💧",
    description: "30 su tasarrufu görevi tamamla",
    requirement: "30 görev",
    progress: 18,
    maxProgress: 30,
    unlocked: false,
    color: "from-blue-400 to-cyan-600",
  },
  {
    id: "transport-advocate",
    name: "🚌 Toplu Taşıma Savunucusu",
    emoji: "🚌",
    description: "30 toplu taşıma görevi tamamla",
    requirement: "30 görev",
    progress: 12,
    maxProgress: 30,
    unlocked: false,
    color: "from-teal-400 to-green-600",
  },
  {
    id: "leader",
    name: "🏆 Lider",
    emoji: "🏆",
    description: "Leaderboard'da ilk 10'a gir",
    requirement: "Top 10",
    progress: 0,
    maxProgress: 1,
    unlocked: false,
    color: "from-yellow-500 to-amber-600",
  },
  {
    id: "seed-collector",
    name: "🌱 Seed Collector",
    emoji: "🌱",
    description: "10 Eternal Seed Cup topla",
    requirement: "10 Seed",
    progress: 3,
    maxProgress: 10,
    unlocked: false,
    color: "from-green-400 to-lime-500",
  },
];

export default function Badges() {
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-2">
          <Award className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Rozetler</h1>
        </div>
        <p className="text-white/90">
          {unlockedCount} / {badges.length} rozet kilit açıldı
        </p>
        <div className="mt-3 bg-white/20 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(unlockedCount / badges.length) * 100}%` }}
            transition={{ duration: 1 }}
            className="h-full bg-white"
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {badges.map((badge, idx) => (
            <motion.button
              key={badge.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedBadge(badge)}
              className={`relative p-4 rounded-lg transition ${
                badge.unlocked
                  ? `bg-gradient-to-br ${badge.color} text-white shadow-lg`
                  : "bg-white border-2 border-gray-300 text-gray-700"
              }`}
            >
              {/* Lock/Unlock Icon */}
              <div className="absolute top-2 right-2">
                {(badge as any).unlocked ? (
                  <Unlock className="w-4 h-4 text-white" />
                ) : (
                  <Lock className="w-4 h-4 text-gray-400" />
                )}
              </div>

              {/* Badge Content */}
              <div className="text-center">
                <div className="text-4xl mb-2">{(badge as any).emoji}</div>
                <h3 className="font-bold text-sm mb-1">{((badge as any).name || "").split(" ")[1]}</h3>

                {!(badge as any).unlocked && (
                  <div className="mt-2">
                    <div className="text-xs mb-1">
                      {(badge as any).progress || 0} / {(badge as any).maxProgress || 1}
                    </div>
                    <div className="bg-gray-300 rounded-full h-1 overflow-hidden">
                      <div
                        className="h-full bg-green-500 transition-all"
                        style={{
                          width: `${(((badge as any).progress || 0) / ((badge as any).maxProgress || 1)) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {(badge as any).unlocked && (
                  <div className="text-xs text-white/80 mt-2">
                    Kilit Açıldı ✓
                  </div>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedBadge && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedBadge(null)}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={e => e.stopPropagation()}
            className={`bg-gradient-to-br ${(selectedBadge as any).color || 'from-yellow-400 to-orange-500'} text-white rounded-2xl p-8 max-w-sm w-full shadow-2xl`}
          >
            <div className="text-6xl mb-4 text-center">{(selectedBadge as any).emoji}</div>
            <h2 className="text-2xl font-bold mb-2">{(selectedBadge as any).name}</h2>
            <p className="text-white/90 mb-4">{(selectedBadge as any).description}</p>

            {!(selectedBadge as any).unlocked ? (
              <div className="bg-white/20 rounded-lg p-4 mb-4">
                <p className="text-sm mb-2">İlerleme</p>
                <div className="text-2xl font-bold mb-2">
                  {(selectedBadge as any).progress || 0} / {(selectedBadge as any).maxProgress || 1}
                </div>
                <div className="bg-white/30 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${(((selectedBadge as any).progress || 0) / ((selectedBadge as any).maxProgress || 1)) * 100}%`,
                    }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-white"
                  />
                </div>
                <p className="text-xs mt-2 text-white/80">
                  {((selectedBadge as any).maxProgress || 1) - ((selectedBadge as any).progress || 0)} daha gerekli
                </p>
              </div>
            ) : (
              <div className="bg-white/20 rounded-lg p-4 mb-4">
                <p className="text-sm mb-2">Kilit Açılma Tarihi</p>
                <p className="text-lg font-bold">
                  {(selectedBadge as any).unlockedAt ? new Date((selectedBadge as any).unlockedAt).toLocaleDateString("tr-TR") : "Bilinmiyor"}
                </p>
              </div>
            )}

            <button
              onClick={() => setSelectedBadge(null)}
              className="w-full bg-white text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Kapat
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
