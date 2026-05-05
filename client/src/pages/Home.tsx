import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Leaf, Award, TrendingUp, Download, X } from "lucide-react";
import JSZip from 'jszip';
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
// Confetti component removed - using CSS animation instead

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [displayPoints, setDisplayPoints] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [leveledUp, setLeveledUp] = useState(false);
  const [showDownloadPrompt, setShowDownloadPrompt] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const pointsQuery = trpc.points.getBalance.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Show download prompt after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDownloadPrompt(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleDownload = async () => {
    setIsDownloading(true);
    setDownloadProgress(0);
    try {
      const zip = new JSZip();
      setDownloadProgress(20);

      // Add app info
      const appInfo = `Sürdürülebilir Yaşam Asistanı
Sürüm: 1.0.0
Tarih: ${new Date().toLocaleString('tr-TR')}

Uygulama Özellikleri:
✓ Günlük Görevler
✓ Rozet Sistemi
✓ Liderlik Tablosu
✓ Sosyal Feed
✓ QR Kod İndirimleri`;
      zip.file('APP_INFO.txt', appInfo);
      setDownloadProgress(40);

      // Add setup guide
      const guide = `KURULUM KILAVUZU

1. ZIP'İ AÇIN
   - Dosyayı indirdikten sonra sağ tıkla > Aç
   - Tüm dosyaları bir klasöre çıkar

2. UYGULAMAYA ERIŞIN
   - https://surdurulebiri-7k2f6kqy.manus.space
   - Veya QR kodunu tara

3. ÇEVRIMDIŞI KULLANMA
   - Uygulama yüklendikten sonra internet olmadan kullanabilirsiniz
   - Verileriniz otomatik olarak senkronize edilir

4. SORUN GİDERME
   - Cache temizleyin: Ayarlar > Depolama > Verileri Temizle
   - Uygulamayı yeniden yükleyin
   - Tarayıcınızı güncelleyin`;
      zip.file('KURULUM_KILAVUZU.txt', guide);
      setDownloadProgress(60);

      const blob = await zip.generateAsync({ type: 'blob' });
      setDownloadProgress(80);

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Surdurulebilir-Yasam-${new Date().toISOString().split('T')[0]}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setDownloadProgress(100);
      setTimeout(() => {
        setShowDownloadPrompt(false);
        setIsDownloading(false);
      }, 1000);
    } catch (error) {
      console.error('Download failed:', error);
      setIsDownloading(false);
      alert('İndirme başarısız oldu. Lütfen tekrar deneyin.');
    }
  };

  // Animate points counter
  useEffect(() => {
    if (!pointsQuery.data) return;

    const targetPoints = pointsQuery.data.totalPoints;
    const duration = 2000;
    const steps = 60;
    const increment = targetPoints / steps;
    let current = 0;

    const interval = setInterval(() => {
      current += increment;
      if (current >= targetPoints) {
        setDisplayPoints(targetPoints);
        clearInterval(interval);
      } else {
        setDisplayPoints(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, [pointsQuery.data?.totalPoints]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">🌱</div>
          <h1 className="text-4xl font-bold text-green-700 mb-2">Sürdürülebilir Yaşam Asistanı</h1>
          <p className="text-gray-600 mb-8 max-w-md">
            Günlük görevleri tamamla, puan kazan, ödüller al ve çevre dostu bir yaşam başla!
          </p>
          <Button
            onClick={() => window.location.href = getLoginUrl()}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Başla
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 pb-20">

      
      {/* Confetti animation handled via CSS */}

      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-teal-200 p-4"
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🌱</span>
            <h1 className="text-2xl font-bold text-green-700">Sürdürülebilir Yaşam</h1>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Hoş geldin, {user?.name}</p>
          </div>
        </div>
      </motion.div>

      {/* Hero Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-6xl mx-auto px-4 pt-8"
      >
        <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-8 rounded-2xl shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16" />

          <div className="relative z-10">
            {/* Points Counter */}
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="mb-8"
            >
              <p className="text-green-100 text-sm mb-2">Toplam Puanın</p>
              <motion.div
                className="text-6xl font-bold"
                key={displayPoints}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {displayPoints.toLocaleString()}
              </motion.div>
            </motion.div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {/* Streak */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Flame className="w-5 h-5" />
                  <span className="text-sm text-green-100">Seri Gün</span>
                </div>
                <p className="text-3xl font-bold">12</p>
              </motion.div>

              {/* Level */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5" />
                  <span className="text-sm text-green-100">Seviye</span>
                </div>
                <p className="text-3xl font-bold">5</p>
              </motion.div>

              {/* Coins */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Leaf className="w-5 h-5" />
                  <span className="text-sm text-green-100">Eco Coins</span>
                </div>
                <p className="text-3xl font-bold">{pointsQuery.data?.ecoSyncCoins || 0}</p>
              </motion.div>
            </div>

            {/* Level Progress */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-green-100">Seviye 5 → 6</span>
                <span className="text-sm text-green-100">750 / 1000 puan</span>
              </div>
              <motion.div
                className="w-full bg-white/20 rounded-full h-3 overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </motion.div>
            </div>

            {/* Motivational Message */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-green-100 italic text-sm"
            >
              ✨ Harika gidiyorsun! Bugün 2 görev daha tamamla ve yeni bir rozet aç!
            </motion.p>
          </div>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="max-w-6xl mx-auto px-4 mt-8"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[
            { icon: "✓", label: "Görevler", color: "bg-blue-500", onClick: () => setLocation("/tasks") },
            { icon: "🎁", label: "Ödüller", color: "bg-purple-500", onClick: () => setLocation("/rewards") },
            { icon: "👥", label: "Sosyal", color: "bg-pink-500", onClick: () => setLocation("/feed") },
            { icon: "🛴", label: "QR İndirim", color: "bg-orange-500", onClick: () => setLocation("/qr-code") },
            { icon: "🌍", label: "Demo", color: "bg-teal-500", onClick: () => setLocation("/demo") },
          ].map((action, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={action.onClick}
              className={`${action.color} text-white rounded-xl p-4 font-semibold shadow-lg hover:shadow-xl transition-shadow`}
            >
              <div className="text-3xl mb-2">{action.icon}</div>
              <div className="text-sm">{action.label}</div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Daily Tasks Summary */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="max-w-6xl mx-auto px-4 mt-8"
      >
        <Card className="p-6 rounded-xl shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h2 className="text-xl font-bold text-gray-800">Günlük Görevler</h2>
          </div>
          <div className="space-y-3">
            {[
              { icon: "♻️", title: "Plastik Şişe Geri Dönüşümü", status: "✓", color: "text-green-600" },
              { icon: "⚡", title: "LED Ampul Kullanımı", status: "+", color: "text-yellow-600" },
              { icon: "💧", title: "Kısa Duş Almak", status: "✓", color: "text-green-600" },
              { icon: "🚌", title: "Toplu Taşıma Kullanımı", status: "+", color: "text-yellow-600" },
            ].map((task, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 5 }}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{task.icon}</span>
                  <span className="font-medium text-gray-700">{task.title}</span>
                </div>
                <span className={`text-lg font-bold ${task.color}`}>{task.status}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-green-50 rounded-lg text-sm text-green-700">
            📊 Bugün 2/4 görev tamamlandı (%50)
          </div>
        </Card>
      </motion.div>

      {/* Share Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="max-w-6xl mx-auto px-4 mt-8"
      >
        <Card className="bg-gradient-to-r from-green-100 to-blue-100 p-6 rounded-xl shadow-md border-2 border-green-300">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">🔗 Arkadaşlarınla Paylaş</h2>
              <p className="text-gray-600 text-sm">Bu linki arkadaşlarınla paylaş ve birlikte çevre dostu yaşayın</p>
            </div>
            <motion.button
              onClick={() => {
                const url = window.location.origin;
                const text = `Sürdürülebilir Yaşam Asistanı'na katıl! 🌱 Çevre dostu alışkanlıklar kazanarak puan kazan ve ödüller al: ${url}`;
                if (navigator.share) {
                  navigator.share({
                    title: 'Sürdürülebilir Yaşam Asistanı',
                    text: text,
                    url: url,
                  }).catch(() => {
                    navigator.clipboard.writeText(url);
                    alert('Link kopyalandı!');
                  });
                } else {
                  navigator.clipboard.writeText(url);
                  alert('Link kopyalandı! Arkadaşlarınla paylaşabilirsiniz.');
                }
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative overflow-hidden group px-6 py-3 bg-gradient-to-r from-green-500 via-teal-500 to-blue-500 text-white font-semibold rounded-xl hover:shadow-lg transition-shadow"
            >
              <span>🔗 Linki Paylaş</span>
            </motion.button>
          </div>
        </Card>
      </motion.div>

      {/* Achievements Preview */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="max-w-6xl mx-auto px-4 mt-8 pb-8"
      >
        <Card className="p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Son Rozetler</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              { emoji: "🛴", label: "Scooter Meraklısı" },
              { emoji: "🌍", label: "Yeşil Gezgin" },
              { emoji: "♻️", label: "Geri Dönüşüm Ustası" },
              { emoji: "🏆", label: "Lider" },
            ].map((badge, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="text-center p-4 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-xl"
              >
                <div className="text-4xl mb-2">{badge.emoji}</div>
                <p className="text-xs font-semibold text-gray-700">{badge.label}</p>
              </motion.div>
            ))}
          </div>
         </Card>
      </motion.div>

      {/* Download Prompt Modal */}
      <AnimatePresence>
        {showDownloadPrompt && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-8 right-8 z-50 max-w-sm"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-green-200 overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-teal-500 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Download className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold text-lg">Uygulamayı İndir</h3>
                      <p className="text-sm text-green-100">ZIP dosyası olarak</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowDownloadPrompt(false)}
                    className="hover:bg-white/20 p-1 rounded-lg transition"
                    disabled={isDownloading}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-gray-700 text-sm">
                  Sürdürülebilir Yaşam Asistanı uygulamasını ZIP dosyası olarak indirin. Kurulum kılavuzu ve uygulama bilgileri dahil.
                </p>

                {isDownloading && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs text-gray-600">
                      <span>İndiriliyor...</span>
                      <span>{downloadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className="bg-gradient-to-r from-green-500 to-teal-500 h-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${downloadProgress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                )}

                {!isDownloading && (
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Kurulum kılavuzu dahil</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Uygulama bilgileri</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Çevrimdışı kullanım rehberi</span>
                    </li>
                  </ul>
                )}

                <div className="flex gap-3 pt-2">
                  <Button
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
                  >
                    {isDownloading ? 'İndiriliyor...' : 'Evet, İndir'}
                  </Button>
                  <Button
                    onClick={() => setShowDownloadPrompt(false)}
                    disabled={isDownloading}
                    variant="outline"
                    className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-2 rounded-lg transition disabled:opacity-50"
                  >
                    Hayır
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
