import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, Plus, Zap, TrendingUp } from "lucide-react";

interface ClanMember {
  id: string;
  name: string;
  avatar: string;
  level: number;
  points: number;
  role: "leader" | "member";
}

interface Clan {
  id: string;
  name: string;
  emoji: string;
  description: string;
  members: ClanMember[];
  totalPoints: number;
  weeklyPoints: number;
  joinedDate: Date;
  isMember: boolean;
}

const clansData: Clan[] = [
  {
    id: "1",
    name: "Yeşil Savaşçılar",
    emoji: "🌱",
    description: "Geri dönüşüme ve çevre korumaya odaklı klan",
    members: [
      {
        id: "m1",
        name: "Ayşe Kaya",
        avatar: "👩‍🌾",
        level: 8,
        points: 5420,
        role: "leader",
      },
      {
        id: "m2",
        name: "Mehmet Yıldız",
        avatar: "👨‍💼",
        level: 7,
        points: 4890,
        role: "member",
      },
      {
        id: "m3",
        name: "Fatma Demir",
        avatar: "👩‍🏫",
        level: 7,
        points: 4650,
        role: "member",
      },
    ],
    totalPoints: 14960,
    weeklyPoints: 2450,
    joinedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    isMember: true,
  },
  {
    id: "2",
    name: "Enerji Tasarrufu Takımı",
    emoji: "⚡",
    description: "Enerji tasarrufu ve sürdürülebilir yaşam",
    members: [
      {
        id: "m4",
        name: "Ali Çetin",
        avatar: "👨‍🎓",
        level: 6,
        points: 4320,
        role: "leader",
      },
      {
        id: "m5",
        name: "Zeynep Aydın",
        avatar: "👩‍💻",
        level: 6,
        points: 4100,
        role: "member",
      },
    ],
    totalPoints: 8420,
    weeklyPoints: 1850,
    joinedDate: new Date(),
    isMember: false,
  },
  {
    id: "3",
    name: "Su Koruyucuları",
    emoji: "💧",
    description: "Su tasarrufu ve su kaynakları koruması",
    members: [
      {
        id: "m6",
        name: "Sinem Koç",
        avatar: "👩‍⚕️",
        level: 5,
        points: 3620,
        role: "leader",
      },
      {
        id: "m7",
        name: "Emre Kaya",
        avatar: "👨‍🎨",
        level: 5,
        points: 3400,
        role: "member",
      },
      {
        id: "m8",
        name: "Gül Yaman",
        avatar: "👩‍🌱",
        level: 5,
        points: 3200,
        role: "member",
      },
    ],
    totalPoints: 10220,
    weeklyPoints: 1920,
    joinedDate: new Date(),
    isMember: false,
  },
];

export default function Clans() {
  const [clans, setClans] = useState(clansData);
  const [selectedClan, setSelectedClan] = useState<Clan | null>(clans[0]);

  const handleJoinClan = (clanId: string) => {
    setClans(clans.map(c =>
      c.id === clanId ? { ...c, isMember: true } : c
    ));
    const updatedClan = clans.find(c => c.id === clanId);
    if (updatedClan) {
      setSelectedClan({ ...updatedClan, isMember: true });
    }
  };

  const handleLeaveClan = (clanId: string) => {
    setClans(clans.map(c =>
      c.id === clanId ? { ...c, isMember: false } : c
    ));
    if (selectedClan?.id === clanId) {
      setSelectedClan(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Klanlar</h1>
        </div>
        <p className="text-white/90">
          {clans.filter(c => c.isMember).length} klana üyesin
        </p>
      </div>

      {/* Content */}
      <div className="p-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Clans List */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Tüm Klanlar</h2>
            <div className="space-y-3">
              {clans.map((clan) => (
                <motion.button
                  key={clan.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedClan(clan)}
                  className={`w-full p-4 rounded-lg text-left transition ${
                    selectedClan?.id === clan.id
                      ? "bg-gradient-to-r from-green-500 to-teal-600 text-white shadow-lg"
                      : "bg-white border border-gray-200 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{clan.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold truncate">{clan.name}</h3>
                      <p className={`text-sm ${
                        selectedClan?.id === clan.id
                          ? "text-white/80"
                          : "text-gray-600"
                      }`}>
                        {clan.members.length} üye
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Create Clan Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-4 bg-gradient-to-r from-green-500 to-teal-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Yeni Klan Oluştur
            </motion.button>
          </div>

          {/* Clan Details */}
          {selectedClan && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Clan Header */}
              <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-5xl mb-2">{selectedClan.emoji}</div>
                    <h2 className="text-3xl font-bold">{selectedClan.name}</h2>
                    <p className="text-white/90 mt-2">{selectedClan.description}</p>
                  </div>
                  {!selectedClan.isMember ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleJoinClan(selectedClan.id)}
                      className="bg-white text-green-600 px-6 py-2 rounded-lg font-bold hover:shadow-lg transition"
                    >
                      Katıl
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleLeaveClan(selectedClan.id)}
                      className="bg-red-500 text-white px-6 py-2 rounded-lg font-bold hover:shadow-lg transition"
                    >
                      Ayrıl
                    </motion.button>
                  )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
                  <div>
                    <p className="text-white/80 text-sm">Toplam Puan</p>
                    <p className="text-2xl font-bold">
                      {selectedClan.totalPoints.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-white/80 text-sm">Haftalık Puan</p>
                    <p className="text-2xl font-bold">
                      {selectedClan.weeklyPoints.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-white/80 text-sm">Üye Sayısı</p>
                    <p className="text-2xl font-bold">{selectedClan.members.length}</p>
                  </div>
                </div>
              </div>

              {/* Members */}
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">Üyeler</h3>
                <div className="space-y-3">
                  {selectedClan.members.map((member) => (
                    <motion.div
                      key={member.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-white rounded-lg p-4 border border-gray-200 flex items-center gap-4"
                    >
                      <div className="text-3xl">{member.avatar}</div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">
                          {member.name}
                          {member.role === "leader" && (
                            <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                              Lider
                            </span>
                          )}
                        </h4>
                        <p className="text-sm text-gray-600">Seviye {member.level}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">
                          {member.points.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-500">puan</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Clan Challenges */}
              {selectedClan.isMember && (
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">
                    Klan Görevleri
                  </h3>
                  <div className="space-y-3">
                    {[
                      {
                        title: "100 Geri Dönüşüm Görevi Tamamla",
                        progress: 67,
                        reward: "500 Puan",
                      },
                      {
                        title: "Toplam 1000 Eco-Sync Coin Topla",
                        progress: 45,
                        reward: "1000 Puan",
                      },
                      {
                        title: "Tüm Üyeler Seviye 5'e Ulaş",
                        progress: 80,
                        reward: "2000 Puan",
                      },
                    ].map((challenge, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-lg p-4 border border-gray-200"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-gray-800">
                            {challenge.title}
                          </h4>
                          <span className="text-sm font-semibold text-green-600">
                            {challenge.reward}
                          </span>
                        </div>
                        <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${challenge.progress}%` }}
                            transition={{ duration: 0.5 }}
                            className="h-full bg-gradient-to-r from-green-500 to-teal-600"
                          />
                        </div>
                        <p className="text-xs text-gray-600 mt-2">
                          {challenge.progress}% tamamlandı
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
