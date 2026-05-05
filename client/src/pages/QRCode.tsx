import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { Copy, Share2, Zap } from "lucide-react";

const DISCOUNT_LEVELS = [
  { level: "bronze", coins: 100, percentage: 10, minutes: 10, color: "from-amber-600 to-amber-700" },
  { level: "silver", coins: 250, percentage: 25, minutes: 25, color: "from-gray-400 to-gray-600" },
  { level: "gold", coins: 500, percentage: 50, minutes: 50, color: "from-yellow-400 to-yellow-600" },
  { level: "platinum", coins: 1000, percentage: 100, minutes: 999, color: "from-purple-500 to-purple-700" },
];

const SCOOTER_SERVICES = [
  { name: "Martı", icon: "🛴", color: "bg-blue-500" },
  { name: "Voi", icon: "🛴", color: "bg-yellow-500" },
  { name: "Lime", icon: "🛴", color: "bg-green-500" },
];

export default function QRCode() {
  const { user } = useAuth();
  const [timeRemaining, setTimeRemaining] = useState(48);
  const [selectedService, setSelectedService] = useState("Martı");
  const [showQR, setShowQR] = useState(false);

  const qrQuery = trpc.qrCode.getDiscountLevel.useQuery();
  const generateQRMutation = trpc.qrCode.generateQRCode.useMutation();

  useEffect(() => {
    if (!showQR) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setShowQR(false);
          return 48;
        }
        return prev - 1;
      });
    }, 3600000); // 1 hour

    return () => clearInterval(timer);
  }, [showQR]);

  const currentLevel = qrQuery.data?.level;
  const levelInfo = DISCOUNT_LEVELS.find((l) => l.level === currentLevel);
  const nextLevel = DISCOUNT_LEVELS.find((l) => l.coins > (qrQuery.data?.coins || 0));

  const handleGenerateQR = async () => {
    try {
      await generateQRMutation.mutateAsync({ scooterService: selectedService });
      setShowQR(true);
      setTimeRemaining(48);
    } catch (error) {
      console.error("Failed to generate QR code:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 pb-20">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-orange-200 p-4"
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-orange-700">🛴 Scooter İndirim Sistemi</h1>
          <p className="text-sm text-gray-600">Eco-Sync Coin'lerini indirime çevir</p>
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Current Level Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <Card className={`bg-gradient-to-br ${levelInfo?.color || "from-gray-400 to-gray-600"} text-white p-8 rounded-2xl shadow-lg`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-white/80 text-sm mb-2">Mevcut İndirim Seviyesi</p>
                <h2 className="text-4xl font-bold capitalize">
                  {currentLevel || "Başlangıç"}
                </h2>
              </div>
              <div className="text-6xl">
                {currentLevel === "bronze"
                  ? "🥉"
                  : currentLevel === "silver"
                  ? "🥈"
                  : currentLevel === "gold"
                  ? "🥇"
                  : currentLevel === "platinum"
                  ? "💎"
                  : "🎯"}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <p className="text-white/80 text-xs mb-1">İndirim</p>
                <p className="text-3xl font-bold">{levelInfo?.percentage || 0}%</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <p className="text-white/80 text-xs mb-1">Ücretsiz Dakika</p>
                <p className="text-3xl font-bold">{levelInfo?.minutes || 0}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <p className="text-white/80 text-xs mb-1">Coin Bakiyesi</p>
                <p className="text-3xl font-bold">{qrQuery.data?.coins || 0}</p>
              </div>
            </div>

            {/* Progress to Next Level */}
            {nextLevel && (
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-white/80">
                    Sonraki Seviye: {nextLevel.level.toUpperCase()}
                  </span>
                  <span className="text-sm text-white/80">
                    {nextLevel.coins - (qrQuery.data?.coins || 0)} coin kaldı
                  </span>
                </div>
                <motion.div
                  className="w-full bg-white/20 rounded-full h-3 overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.div
                    className="h-full bg-white rounded-full"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${
                        ((qrQuery.data?.coins || 0) / nextLevel.coins) * 100
                      }%`,
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </motion.div>
              </div>
            )}
          </Card>
        </motion.div>

        {/* QR Code Display */}
        {showQR && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-8"
          >
            <Card className="p-8 rounded-2xl shadow-lg text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                QR Kodunuz Hazır ✓
              </h3>

              {/* QR Code Placeholder */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-8 mb-6 inline-block"
              >
                <div className="w-64 h-64 bg-white rounded-lg flex items-center justify-center border-4 border-gray-300">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📱</div>
                    <p className="text-sm text-gray-600 font-mono">
                      SYA-{user?.id}-{currentLevel?.toUpperCase()}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Timer */}
              <div className="mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-orange-500" />
                  <span className="text-lg font-bold text-orange-600">
                    {timeRemaining} saat geçerli
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  QR kod 48 saat sonra geçersiz olacaktır
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                >
                  <Copy className="w-4 h-4" />
                  Kopyala
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
                >
                  <Share2 className="w-4 h-4" />
                  Paylaş
                </motion.button>
              </div>

              {/* Discount Info */}
              <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                <p className="text-sm text-orange-700">
                  <strong>💡 İpucu:</strong> QR kodunu {selectedService} uygulamasında
                  taratarak {levelInfo?.percentage}% indirim alabilirsiniz!
                </p>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Service Selection */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Hangi hizmette kullanacaksın?
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {SCOOTER_SERVICES.map((service) => (
              <motion.button
                key={service.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedService(service.name)}
                className={`p-6 rounded-xl font-semibold transition-all ${
                  selectedService === service.name
                    ? `${service.color} text-white shadow-lg`
                    : "bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="text-3xl mb-2">{service.icon}</div>
                <div className="text-sm">{service.name}</div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Generate QR Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGenerateQR}
            disabled={!currentLevel || generateQRMutation.isPending}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all ${
              !currentLevel
                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                : "bg-gradient-to-r from-orange-500 to-red-600 text-white hover:shadow-lg"
            }`}
          >
            {generateQRMutation.isPending ? "Oluşturuluyor..." : "QR Kod Oluştur"}
          </motion.button>
        </motion.div>

        {/* Discount Levels Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              İndirim Seviyeleri
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {DISCOUNT_LEVELS.map((level) => (
                <div
                  key={level.level}
                  className={`p-4 rounded-lg border-2 ${
                    currentLevel === level.level
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div className="text-2xl mb-2">
                    {level.level === "bronze"
                      ? "🥉"
                      : level.level === "silver"
                      ? "🥈"
                      : level.level === "gold"
                      ? "🥇"
                      : "💎"}
                  </div>
                  <p className="font-bold text-gray-800 capitalize mb-2">
                    {level.level}
                  </p>
                  <p className="text-xs text-gray-600 mb-2">
                    {level.coins} coin
                  </p>
                  <p className="text-sm font-bold text-orange-600">
                    {level.percentage}% indirim
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
