import { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Medal, TrendingUp, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

interface LeaderboardUser {
  rank: number;
  id: string;
  name: string;
  avatar: string;
  points: number;
  coins: number;
  level: number;
  isCurrentUser: boolean;
}

const leaderboardData: LeaderboardUser[] = [
  {
    rank: 1,
    id: "1",
    name: "Ayşe Kaya",
    avatar: "👩‍🌾",
    points: 5420,
    coins: 1250,
    level: 8,
    isCurrentUser: false,
  },
  {
    rank: 2,
    id: "2",
    name: "Mehmet Yıldız",
    avatar: "👨‍💼",
    points: 4890,
    coins: 980,
    level: 7,
    isCurrentUser: false,
  },
  {
    rank: 3,
    id: "3",
    name: "Fatma Demir",
    avatar: "👩‍🏫",
    points: 4650,
    coins: 920,
    level: 7,
    isCurrentUser: false,
  },
  {
    rank: 4,
    id: "4",
    name: "Ali Çetin",
    avatar: "👨‍🎓",
    points: 4320,
    coins: 850,
    level: 6,
    isCurrentUser: false,
  },
  {
    rank: 5,
    id: "5",
    name: "Zeynep Aydın",
    avatar: "👩‍💻",
    points: 4100,
    coins: 780,
    level: 6,
    isCurrentUser: false,
  },
  {
    rank: 6,
    id: "6",
    name: "Ahmet Yılmaz",
    avatar: "👨‍🌾",
    points: 3850,
    coins: 720,
    level: 6,
    isCurrentUser: true,
  },
  {
    rank: 7,
    id: "7",
    name: "Sinem Koç",
    avatar: "👩‍⚕️",
    points: 3620,
    coins: 650,
    level: 5,
    isCurrentUser: false,
  },
  {
    rank: 8,
    id: "8",
    name: "Emre Kaya",
    avatar: "👨‍🎨",
    points: 3400,
    coins: 600,
    level: 5,
    isCurrentUser: false,
  },
  {
    rank: 9,
    id: "9",
    name: "Gül Yaman",
    avatar: "👩‍🌱",
    points: 3200,
    coins: 550,
    level: 5,
    isCurrentUser: false,
  },
  {
    rank: 10,
    id: "10",
    name: "Can Demir",
    avatar: "👨‍🚀",
    points: 3050,
    coins: 500,
    level: 4,
    isCurrentUser: false,
  },
];

export default function Leaderboard() {
  const [timeframe, setTimeframe] = useState<"weekly" | "monthly" | "yearly">(
    "weekly"
  );
  
  // Map timeframe to API format
  const apiTimeframe = timeframe === "weekly" ? "weekly" : timeframe === "monthly" ? "monthly" : "all";
  const leaderboardQuery = trpc.points.getLeaderboard.useQuery({
    timeframe: apiTimeframe as any,
    limit: 10,
  });

  const getRankMedal = (rank: number) => {
    switch (rank) {
      case 1:
        return "🥇";
      case 2:
        return "🥈";
      case 3:
        return "🥉";
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Liderlik Tablosu</h1>
        </div>

        {/* Timeframe Tabs */}
        <div className="flex gap-2">
          {(["weekly", "monthly", "yearly"] as const).map(tf => (
            <motion.button
              key={tf}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTimeframe(tf)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                timeframe === tf
                  ? "bg-white text-green-600"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              {tf === "weekly"
                ? "Haftalık"
                : tf === "monthly"
                  ? "Aylık"
                  : "Yıllık"}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 max-w-2xl mx-auto">
        {/* Loading State */}
        {leaderboardQuery.isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-4xl mb-4">⏳</div>
            <p className="text-gray-600">Liderlik tablosu yükleniyor...</p>
          </motion.div>
        )}

        {/* Top 3 Highlight */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {(leaderboardQuery.data || leaderboardData).slice(0, 3).map((user: any, idx: number) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-lg p-4 text-center text-white ${
                idx === 0
                  ? "bg-gradient-to-br from-yellow-400 to-amber-600 col-span-1 md:col-span-1"
                  : idx === 1
                    ? "bg-gradient-to-br from-gray-400 to-gray-600"
                    : "bg-gradient-to-br from-orange-400 to-orange-600"
              }`}
            >
              <div className="text-4xl mb-2">{getRankMedal(user.rank)}</div>
              <div className="text-2xl font-bold mb-1">#{user.rank}</div>
              <div className="text-sm font-semibold mb-2">{user.name}</div>
              <div className="text-lg font-bold">{user.points.toLocaleString()} puan</div>
            </motion.div>
          ))}
        </div>

        {/* Full Leaderboard */}
        <div className="space-y-2">
          {(leaderboardQuery.data || leaderboardData).map((user: any, idx: number) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.02 }}
              className={`p-4 rounded-lg flex items-center gap-4 transition ${
                (user as any).isCurrentUser || (user as any).isCurrent
                  ? "bg-gradient-to-r from-green-100 to-teal-100 border-2 border-green-500 shadow-lg"
                  : "bg-white border border-gray-200 hover:shadow-md"
              }`}
            >
              {/* Rank */}
              <div className="text-center min-w-12">
                {getRankMedal(user.rank) ? (
                  <div className="text-2xl">{getRankMedal(user.rank)}</div>
                ) : (
                  <div className="text-lg font-bold text-gray-600">#{user.rank}</div>
                )}
              </div>

              {/* Avatar & Name */}
              <div className="flex-1 flex items-center gap-3">
                <div className="text-4xl">{(user as any).avatar || "👤"}</div>
                <div>
                  <h3 className="font-bold text-gray-800">
                    {(user as any).name || "Kullanıcı"}
                    {((user as any).isCurrentUser || (user as any).isCurrent) && (
                      <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                        Sen
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-gray-600">Seviye {(user as any).level || 0}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="text-right">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="font-bold text-gray-800">
                    {((user as any).points || 0).toLocaleString()}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  💰 {((user as any).coins || 0).toLocaleString()} Coin
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Current User Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg p-6 text-center"
        >
          <p className="text-sm mb-2">Senin Sıralamanız</p>
          <div className="text-4xl font-bold mb-2">#6</div>
          <p className="text-sm text-white/90">
            5. sıradaki Zeynep Aydın'a 250 puan kaldı
          </p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden"
          >
            <div className="h-full bg-white" style={{ width: "77%" }} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
