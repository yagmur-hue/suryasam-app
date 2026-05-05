import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Flame, Leaf, Award, TrendingUp, Zap, Heart, MessageCircle, Share2, Trophy, Star, Gift, Users } from 'lucide-react';

export function Demo() {
  const [activeTab, setActiveTab] = useState('overview');
  const [demoPoints, setDemoPoints] = useState(0);
  const [demoLevel, setDemoLevel] = useState(5);
  const [completedTasks, setCompletedTasks] = useState(0);
  const [unlockedBadges, setUnlockedBadges] = useState(3);
  const [followers, setFollowers] = useState(1250);
  const [isAnimating, setIsAnimating] = useState(false);

  // Animasyon: Puan kazanma
  const handleEarnPoints = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    const points = Math.floor(Math.random() * 100) + 50;
    setDemoPoints(prev => prev + points);
    
    if (demoPoints + points >= 1000) {
      setDemoLevel(prev => prev + 1);
      setDemoPoints(0);
    }
    
    setTimeout(() => setIsAnimating(false), 1000);
  };

  // Animasyon: Görev tamamlama
  const handleCompleteTask = () => {
    setCompletedTasks(prev => prev + 1);
    handleEarnPoints();
  };

  // Animasyon: Rozet açılması
  const handleUnlockBadge = () => {
    setUnlockedBadges(prev => prev + 1);
  };

  // Animasyon: Takipçi kazanma
  const handleGainFollower = () => {
    setFollowers(prev => prev + 1);
  };

  const tabs = [
    { id: 'overview', label: '📊 Genel Bakış', icon: '📊' },
    { id: 'tasks', label: '✓ Görevler', icon: '✓' },
    { id: 'badges', label: '🏆 Rozetler', icon: '🏆' },
    { id: 'social', label: '👥 Sosyal', icon: '👥' },
    { id: 'leaderboard', label: '🥇 Lider', icon: '🥇' },
    { id: 'rewards', label: '🎁 Ödüller', icon: '🎁' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-teal-50 pb-24">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-6 sticky top-0 z-40 shadow-lg"
      >
        <h1 className="text-3xl font-bold mb-2">🌱 Interaktif Demo</h1>
        <p className="text-green-100">Sürdürülebilir Yaşam Asistanı'nın tüm özelliklerini keşfet</p>
      </motion.div>

      {/* Tab Navigation */}
      <div className="max-w-6xl mx-auto px-4 mt-6">
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-green-500'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Overview Tab */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Total Points */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-700 font-semibold">Toplam Puan</h3>
                    <TrendingUp className="w-6 h-6 text-green-500" />
                  </div>
                  <motion.div
                    key={demoPoints}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-4xl font-bold text-green-600"
                  >
                    {demoPoints}
                  </motion.div>
                  <p className="text-sm text-gray-500 mt-2">Seviye {demoLevel}</p>
                </motion.div>

                {/* Completed Tasks */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-700 font-semibold">Tamamlanan Görevler</h3>
                    <Award className="w-6 h-6 text-blue-500" />
                  </div>
                  <motion.div
                    key={completedTasks}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-4xl font-bold text-blue-600"
                  >
                    {completedTasks}
                  </motion.div>
                  <p className="text-sm text-gray-500 mt-2">Bu haftada</p>
                </motion.div>

                {/* Unlocked Badges */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border-2 border-yellow-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-700 font-semibold">Açılmış Rozetler</h3>
                    <Star className="w-6 h-6 text-yellow-500" />
                  </div>
                  <motion.div
                    key={unlockedBadges}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-4xl font-bold text-yellow-600"
                  >
                    {unlockedBadges}
                  </motion.div>
                  <p className="text-sm text-gray-500 mt-2">/ 12 toplam</p>
                </motion.div>

                {/* Followers */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border-2 border-pink-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-700 font-semibold">Takipçiler</h3>
                    <Users className="w-6 h-6 text-pink-500" />
                  </div>
                  <motion.div
                    key={followers}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-4xl font-bold text-pink-600"
                  >
                    {followers.toLocaleString()}
                  </motion.div>
                  <p className="text-sm text-gray-500 mt-2">Sosyal ağda</p>
                </motion.div>
              </div>

              {/* Action Buttons */}
              <Card className="p-6 bg-gradient-to-r from-green-100 to-teal-100 border-2 border-green-300">
                <h3 className="text-xl font-bold text-gray-800 mb-4">🎮 Etkileşimli Özellikler</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleEarnPoints}
                    disabled={isAnimating}
                    className="bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition disabled:opacity-50"
                  >
                    ⭐ Puan Kazan
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCompleteTask}
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition"
                  >
                    ✓ Görev Tamamla
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleUnlockBadge}
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition"
                  >
                    🏆 Rozet Aç
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleGainFollower}
                    className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition"
                  >
                    👥 Takipçi Kazan
                  </motion.button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Tasks Tab */}
          {activeTab === 'tasks' && (
            <motion.div
              key="tasks"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Günlük Görevler</h2>
              {[
                { icon: '♻️', title: 'Plastik Şişe Geri Dönüşümü', points: 50, difficulty: 'Kolay' },
                { icon: '⚡', title: 'LED Ampul Kullanımı', points: 75, difficulty: 'Orta' },
                { icon: '💧', title: 'Kısa Duş Almak', points: 50, difficulty: 'Kolay' },
                { icon: '🚌', title: 'Toplu Taşıma Kullanımı', points: 100, difficulty: 'Zor' },
              ].map((task, i) => (
                <motion.div
                  key={i}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="bg-white rounded-xl p-4 shadow-md border-l-4 border-green-500 hover:shadow-lg transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{task.icon}</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">{task.title}</h4>
                        <p className="text-sm text-gray-500">{task.difficulty}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">+{task.points}</p>
                      <p className="text-xs text-gray-500">puan</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Badges Tab */}
          {activeTab === 'badges' && (
            <motion.div
              key="badges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Rozetler Koleksiyonu</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  { emoji: '🛴', label: 'Scooter Meraklısı', unlocked: true },
                  { emoji: '🌍', label: 'Yeşil Gezgin', unlocked: true },
                  { emoji: '♻️', label: 'Geri Dönüşüm Ustası', unlocked: true },
                  { emoji: '⚡', label: 'Enerji Şampiyonu', unlocked: false },
                  { emoji: '💧', label: 'Su Koruyucu', unlocked: false },
                  { emoji: '🚌', label: 'Toplu Taşıma Savunucusu', unlocked: false },
                  { emoji: '🏆', label: 'Lider', unlocked: false },
                  { emoji: '🌱', label: 'Seed Collector', unlocked: false },
                ].map((badge, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`p-4 rounded-xl text-center transition ${
                      badge.unlocked
                        ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border-2 border-yellow-400'
                        : 'bg-gray-100 border-2 border-gray-300 opacity-50'
                    }`}
                  >
                    <div className="text-4xl mb-2">{badge.emoji}</div>
                    <p className="text-xs font-semibold text-gray-700">{badge.label}</p>
                    {badge.unlocked && <p className="text-xs text-yellow-600 mt-1">✓ Açıldı</p>}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Social Tab */}
          {activeTab === 'social' && (
            <motion.div
              key="social"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Sosyal Feed</h2>
              {[
                { author: 'Yağmur Akdemir', action: 'Plastik Şişe Geri Dönüşümü görevini tamamladı', likes: 234, comments: 12 },
                { author: 'Ahmet Yılmaz', action: 'Yeşil Gezgin rozetini açtı', likes: 567, comments: 34 },
                { author: 'Fatma Kaya', action: 'Liderlik tablosunda ilk sıraya çıktı', likes: 890, comments: 56 },
              ].map((post, i) => (
                <motion.div
                  key={i}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-teal-400" />
                    <div>
                      <p className="font-semibold text-gray-800">{post.author}</p>
                      <p className="text-sm text-gray-600">{post.action}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 text-gray-600">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="flex items-center gap-2 hover:text-red-500 transition"
                    >
                      <Heart className="w-5 h-5" />
                      <span className="text-sm">{post.likes}</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="flex items-center gap-2 hover:text-blue-500 transition"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm">{post.comments}</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="flex items-center gap-2 hover:text-green-500 transition"
                    >
                      <Share2 className="w-5 h-5" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Leaderboard Tab */}
          {activeTab === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Liderlik Tablosu</h2>
              {[
                { rank: 1, name: 'Ayşe Demir', points: 5420, medal: '🥇' },
                { rank: 2, name: 'Mehmet Çelik', points: 5180, medal: '🥈' },
                { rank: 3, name: 'Zeynep Kaya', points: 4950, medal: '🥉' },
                { rank: 4, name: 'Yağmur Akdemir', points: 4720, medal: '4️⃣' },
                { rank: 5, name: 'Ali Yıldız', points: 4580, medal: '5️⃣' },
              ].map((user, i) => (
                <motion.div
                  key={i}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className={`p-4 rounded-xl flex items-center justify-between transition ${
                    i < 3
                      ? 'bg-gradient-to-r from-yellow-100 to-orange-100 border-2 border-yellow-400'
                      : 'bg-white border-2 border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{user.medal}</span>
                    <div>
                      <p className="font-semibold text-gray-800">{user.name}</p>
                      <p className="text-sm text-gray-500">Sıra #{user.rank}</p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-green-600">{user.points}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Rewards Tab */}
          {activeTab === 'rewards' && (
            <motion.div
              key="rewards"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Ödüller Mağazası</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { icon: '☕', name: 'Starbucks Kuponu', coins: 500, desc: '1 Kahve Ücretsiz' },
                  { icon: '🎬', name: 'Sinema Bileti', coins: 750, desc: '2 Bilet' },
                  { icon: '🍕', name: 'Pizza Kuponları', coins: 400, desc: '2 Pizza' },
                  { icon: '📚', name: 'Kitap', coins: 600, desc: 'Seçili Kitap' },
                  { icon: '🎮', name: 'Oyun Kuponu', coins: 800, desc: 'Steam Kodu' },
                  { icon: '🏋️', name: 'Spor Üyeliği', coins: 1500, desc: '1 Ay' },
                ].map((reward, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white rounded-xl p-4 shadow-md border-2 border-green-200 hover:shadow-lg transition"
                  >
                    <div className="text-4xl mb-3">{reward.icon}</div>
                    <h4 className="font-semibold text-gray-800 mb-1">{reward.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{reward.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-green-600">{reward.coins} 💰</span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-3 py-1 rounded-lg text-sm font-semibold hover:shadow-md transition"
                      >
                        Talep Et
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
