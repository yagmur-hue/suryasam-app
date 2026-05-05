import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingBag, Leaf, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

const REWARDS = [
  {
    id: 1,
    name: "Starbucks 50₺ Hediye Kartı",
    description: "Starbucks'ta kullanabileceğiniz hediye kartı",
    icon: "☕",
    cost: 100,
    category: "food",
  },
  {
    id: 2,
    name: "Reusable Su Şişesi",
    description: "Çevre dostu yeniden kullanılabilir şişe",
    icon: "🧴",
    cost: 150,
    category: "product",
  },
  {
    id: 3,
    name: "Ağaç Dikme Deneyimi",
    description: "Yerel bahçede ağaç dikme etkinliği",
    icon: "🌳",
    cost: 200,
    category: "experience",
  },
  {
    id: 4,
    name: "Organik Çay Seti",
    description: "6 çeşit organik çay koleksiyonu",
    icon: "🍵",
    cost: 80,
    category: "food",
  },
  {
    id: 5,
    name: "Bamboo Fırçası",
    description: "Doğal bamboo malzemeden yapılmış diş fırçası",
    icon: "🪥",
    cost: 50,
    category: "product",
  },
  {
    id: 6,
    name: "Çevre Temizliği Etkinliği",
    description: "Topluluk ile beraber çevre temizliği",
    icon: "🧹",
    cost: 120,
    category: "experience",
  },
];

const ETERNAL_SEEDS = [
  {
    id: 1,
    type: "Çiçek",
    emoji: "🌸",
    stages: ["Filiz Verdi", "Büyüyor", "Çiçek Açtı", "Olgunlaştı"],
    currentStage: 0,
    description: "Atıktan üretilen çiçek tohumundan yetişen güzel çiçek",
  },
  {
    id: 2,
    type: "Ağaç",
    emoji: "🌳",
    stages: ["Filiz Verdi", "Büyüyor", "Çiçek Açtı", "Olgunlaştı"],
    currentStage: 1,
    description: "Atıktan üretilen ağaç tohumundan yetişen güçlü ağaç",
  },
  {
    id: 3,
    type: "Bitki",
    emoji: "🌿",
    stages: ["Filiz Verdi", "Büyüyor", "Çiçek Açtı", "Olgunlaştı"],
    currentStage: 2,
    description: "Atıktan üretilen bitki tohumundan yetişen yeşil bitki",
  },
];

export default function Rewards() {
  const [selectedTab, setSelectedTab] = useState("rewards");
  
  // Use available tRPC queries
  const pointsQuery = trpc.points.getBalance.useQuery();
  
  const userCoins = pointsQuery.data?.ecoSyncCoins || 450;
  const rewards = REWARDS; // Use mock data for now

  const handleClaimReward = async (rewardId: number) => {
    try {
      // Claim reward logic - will be implemented when rewards router is available
      console.log("Claiming reward:", rewardId);
      // Invalidate points query to refresh
      trpc.useUtils().points.getBalance.invalidate();
    } catch (error) {
      console.error("Failed to claim reward:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 pb-20">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-purple-200 p-4"
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-700">🎁 Ödüller ve Seed Cup</h1>
          <p className="text-sm text-gray-600">Coin'lerini ödüllere çevir</p>
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Coin Balance */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8 p-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Mevcut Bakiye</p>
              {pointsQuery.isLoading ? (
                <Loader2 className="w-8 h-8 animate-spin text-purple-700" />
              ) : (
                <p className="text-3xl font-bold text-purple-700">{userCoins} 🪙</p>
              )}
            </div>
            <div className="text-6xl">🪙</div>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="rewards" className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Ödüller</span>
            </TabsTrigger>
            <TabsTrigger value="seeds" className="flex items-center gap-2">
              <Leaf className="w-4 h-4" />
              <span>Eternal Seed Cup</span>
            </TabsTrigger>
          </TabsList>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {REWARDS.map((reward, index) => (
                <motion.div
                  key={reward.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden h-full flex flex-col">
                    <div className="text-5xl mb-4">{reward.icon}</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {reward.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 flex-grow">
                      {reward.description}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-orange-600">
                          {reward.cost}
                        </span>
                        <span className="text-sm text-gray-600">coin</span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          reward.category === "food"
                            ? "bg-green-100 text-green-700"
                            : reward.category === "product"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        {reward.category === "food"
                          ? "Yiyecek"
                          : reward.category === "product"
                          ? "Ürün"
                          : "Deneyim"}
                      </span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={userCoins < reward.cost}
                      className={`w-full py-2 rounded-lg font-semibold transition-all ${
                        userCoins >= reward.cost
                          ? "bg-purple-600 text-white hover:bg-purple-700"
                          : "bg-gray-300 text-gray-600 cursor-not-allowed"
                      }`}
                    >
                      {userCoins >= reward.cost ? "Talep Et" : "Yetersiz Coin"}
                    </motion.button>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          {/* Eternal Seed Cup Tab */}
          <TabsContent value="seeds" className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {ETERNAL_SEEDS.map((seed, index) => (
                <motion.div
                  key={seed.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <Card className="p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="text-6xl">{seed.emoji}</div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-800">
                            {seed.type} - Eternal Seed Cup
                          </h3>
                          <p className="text-sm text-gray-600">
                            {seed.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Growth Stages */}
                    <div className="mb-6">
                      <p className="text-sm font-semibold text-gray-700 mb-3">
                        Büyüme Aşamaları
                      </p>
                      <div className="flex items-center gap-2">
                        {seed.stages.map((stage, stageIndex) => (
                          <motion.div
                            key={stageIndex}
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: stageIndex * 0.1 }}
                            className={`flex-1 p-3 rounded-lg text-center text-xs font-bold transition-all ${
                              stageIndex === seed.currentStage
                                ? "bg-green-500 text-white shadow-lg scale-105"
                                : stageIndex < seed.currentStage
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {stage}
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Current Stage Info */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 mb-4">
                      <p className="text-sm text-blue-700">
                        <strong>📍 Mevcut Aşama:</strong> {seed.stages[seed.currentStage]}
                      </p>
                    </div>

                    {/* Update Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2 px-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all"
                    >
                      Durum Güncelle
                    </motion.button>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* Info Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <Card className="p-6 rounded-xl shadow-md bg-blue-50 border border-blue-200">
            <h3 className="text-lg font-bold text-blue-700 mb-3">
              💡 Ödüller Hakkında
            </h3>
            <p className="text-sm text-blue-700">
              Görevleri tamamlayarak kazandığın Eco-Sync Coin'lerini ödüllere çevirebilirsin.
              Yiyecekler, ürünler ve deneyimler arasından seç!
            </p>
          </Card>

          <Card className="p-6 rounded-xl shadow-md bg-green-50 border border-green-200">
            <h3 className="text-lg font-bold text-green-700 mb-3">
              🌱 Eternal Seed Cup
            </h3>
            <p className="text-sm text-green-700">
              Atıktan üretilen tohumlardan yetişen bitkiler. Görevleri tamamlayarak
              Seed Cup'larının büyüyüp çiçek açmasını sağla!
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
