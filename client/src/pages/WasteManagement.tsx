import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, MapPin, Lightbulb } from "lucide-react";

const WASTE_CATEGORIES = [
  {
    id: "organic",
    name: "Organik Atık",
    emoji: "🍂",
    color: "from-amber-400 to-orange-600",
    description: "Gıda artıkları, bahçe atıkları",
    tips: ["Kompost kutusu kullan", "Gıda atıklarını ayrı tut"],
  },
  {
    id: "plastic",
    name: "Plastik Atık",
    emoji: "♻️",
    color: "from-blue-400 to-cyan-600",
    description: "Plastik şişeler, poşetler, ambalajlar",
    tips: ["Plastikleri yıka", "Etiketleri çıkar", "Sıkıştır"],
  },
  {
    id: "paper",
    name: "Kağıt Atık",
    emoji: "📄",
    color: "from-green-400 to-emerald-600",
    description: "Gazete, karton, defter",
    tips: ["Nemli kağıtları ayır", "Plastik kaplamalı kağıtları çıkar"],
  },
  {
    id: "metal",
    name: "Metal Atık",
    emoji: "🔧",
    color: "from-slate-400 to-gray-600",
    description: "Teneke kutular, alüminyum",
    tips: ["Kutuları yıka", "Etiketleri çıkar"],
  },
  {
    id: "glass",
    name: "Cam Atık",
    emoji: "🍾",
    color: "from-green-300 to-teal-600",
    description: "Cam şişeler, kavanozlar",
    tips: ["Cam kırılmış mı kontrol et", "Yıka ve kurulan"],
  },
  {
    id: "electronic",
    name: "Elektronik Atık",
    emoji: "🔌",
    color: "from-purple-400 to-indigo-600",
    description: "Eski telefon, bilgisayar, pil",
    tips: ["Özel merkezlere gönder", "Veri sil"],
  },
];

const RECYCLING_CENTERS = [
  {
    name: "Merkez Geri Dönüşüm Merkezi",
    address: "Ankara, Çankaya",
    distance: "2.3 km",
    types: ["Plastik", "Kağıt", "Metal", "Cam"],
    hours: "09:00 - 18:00",
  },
  {
    name: "Yeşil Yaşam Merkezi",
    address: "Ankara, Keçiören",
    distance: "5.1 km",
    types: ["Organik", "Elektronik", "Tehlikeli"],
    hours: "08:00 - 20:00",
  },
  {
    name: "Çevre Dostu Atık Yönetimi",
    address: "Ankara, Mamak",
    distance: "3.8 km",
    types: ["Tüm Türler"],
    hours: "07:00 - 19:00",
  },
];

const WASTE_TIPS = [
  {
    title: "Plastik Şişeleri Nasıl Hazırlanır?",
    description: "Plastik şişeleri geri dönüşüm için hazırlarken önce içini boşalt, iyice yıka ve etiketini çıkar. Daha sonra sıkıştırarak yer tasarrufu sağla.",
    icon: "♻️",
  },
  {
    title: "Organik Atıklar Nasıl Kompost Yapılır?",
    description: "Gıda artıklarını ve bahçe atıklarını kompost kutusunda biriktir. 3-6 ay içinde doğal gübre haline dönüşür ve bitkilerin beslemesinde kullan.",
    icon: "🌱",
  },
  {
    title: "Elektronik Atıklar Neden Önemli?",
    description: "Elektronik atıklar tehlikeli kimyasallar içerir. Özel merkezlere göndererek çevre kirliliğini önle ve değerli metallerin geri kazanılmasını sağla.",
    icon: "🔌",
  },
  {
    title: "Cam Atıkları Güvenli Şekilde Geri Dönüştür",
    description: "Cam kırılmış mı kontrol et, yıka ve kurulan. Cam 100% geri dönüştürülebilir ve sınırsız kez yeniden kullanılabilir.",
    icon: "🍾",
  },
];

export default function WasteManagement() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [wasteLog, setWasteLog] = useState<
    Array<{ id: number; category: string; date: string; amount: string }>
  >([
    { id: 1, category: "Plastik Atık", date: "Bugün", amount: "2.5 kg" },
    { id: 2, category: "Kağıt Atık", date: "Dün", amount: "1.2 kg" },
    { id: 3, category: "Cam Atık", date: "2 gün önce", amount: "3 şişe" },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-teal-50 pb-20">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-green-200 p-4"
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-green-700">♻️ Atık Yönetimi</h1>
          <p className="text-sm text-gray-600">Atıkları doğru şekilde yönet ve çevre koru</p>
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Waste Statistics */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: "Bu Ay Atık", value: "12.5 kg", icon: "♻️", color: "from-green-400 to-emerald-600" },
            { label: "Tasarruf Edilen", value: "45 ₺", icon: "💰", color: "from-blue-400 to-cyan-600" },
            { label: "CO₂ Azaltma", value: "8.2 kg", icon: "🌍", color: "from-teal-400 to-green-600" },
            { label: "Puan Kazanılan", value: "250", icon: "⭐", color: "from-yellow-400 to-orange-600" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`bg-gradient-to-br ${stat.color} text-white p-4 rounded-xl shadow-lg`}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <p className="text-xs text-white/80">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="categories" className="mb-8">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="categories" className="flex items-center gap-2">
              <Trash2 className="w-4 h-4" />
              <span>Kategoriler</span>
            </TabsTrigger>
            <TabsTrigger value="centers" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Merkezler</span>
            </TabsTrigger>
            <TabsTrigger value="tips" className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              <span>İpuçları</span>
            </TabsTrigger>
          </TabsList>

          {/* Categories Tab */}
          <TabsContent value="categories" className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {WASTE_CATEGORIES.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className="cursor-pointer"
                >
                  <Card
                    className={`p-6 rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden h-full ${
                      selectedCategory === category.id
                        ? "ring-2 ring-green-500 bg-green-50"
                        : ""
                    }`}
                  >
                    <div className={`bg-gradient-to-br ${category.color} text-white p-4 rounded-lg mb-4`}>
                      <div className="text-5xl">{category.emoji}</div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {category.description}
                    </p>

                    {selectedCategory === category.id && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="border-t border-gray-200 pt-4 mt-4"
                      >
                        <p className="text-xs font-semibold text-gray-700 mb-2">
                          Hazırlama İpuçları:
                        </p>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {category.tips.map((tip, i) => (
                            <li key={i}>✓ {tip}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full mt-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all"
                    >
                      Kaydet
                    </motion.button>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Waste Log */}
            <Card className="p-6 rounded-xl shadow-md mt-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                📊 Atık Geçmişi
              </h3>
              <div className="space-y-3">
                {wasteLog.map((log) => (
                  <motion.div
                    key={log.id}
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">
                        {log.category}
                      </p>
                      <p className="text-sm text-gray-600">{log.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{log.amount}</p>
                      <p className="text-xs text-gray-600">+25 puan</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Recycling Centers Tab */}
          <TabsContent value="centers" className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {RECYCLING_CENTERS.map((center, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <Card className="p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-1">
                          {center.name}
                        </h3>
                        <p className="text-sm text-gray-600 flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {center.address}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-600">
                          {center.distance}
                        </p>
                        <p className="text-xs text-gray-600">Mesafe</p>
                      </div>
                    </div>

                    <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-xs font-semibold text-green-700 mb-2">
                        Kabul Edilen Atık Türleri:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {center.types.map((type, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-green-200 text-green-800 text-xs font-semibold rounded-full"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600">
                        ⏰ {center.hours}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all"
                      >
                        Haritada Aç
                      </motion.button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          {/* Tips Tab */}
          <TabsContent value="tips" className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {WASTE_TIPS.map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{tip.icon}</div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-800 mb-2">
                          {tip.title}
                        </h3>
                        <p className="text-gray-700 text-sm leading-relaxed">
                          {tip.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
