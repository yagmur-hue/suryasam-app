import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Leaf, Droplets, Zap, Wind } from 'lucide-react';

interface EcoMotivationProps {
  type?: 'achievement' | 'reminder' | 'celebration' | 'warning';
  title?: string;
  message?: string;
  autoClose?: number;
  onClose?: () => void;
}

const motivations = {
  achievement: [
    {
      emoji: '🌱',
      title: 'Harika! Çevre Dostun! 🌍',
      message: 'Bugün 1 kg CO₂ tasarrufu yaptın. Bir ağacın 1 günde absorbe ettiği kadar!',
      color: 'from-green-400 to-emerald-500',
    },
    {
      emoji: '💧',
      title: 'Su Tasarrufu Ustası! 💙',
      message: '100 litre su kurtardın. Bu, bir kişinin 2 günlük su ihtiyacına eşit!',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      emoji: '⚡',
      title: 'Enerji Kahramanı! ⚡',
      message: '50 kWh elektrik tasarrufu yaptın. Bir TV\'nin 1 ayda tükettiği kadar!',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      emoji: '♻️',
      title: 'Geri Dönüşüm Şampiyonu! 🏆',
      message: '5 kg plastik geri dönüştürdün. 500 plastik şişeye eşit!',
      color: 'from-purple-400 to-pink-500',
    },
  ],
  reminder: [
    {
      emoji: '🚌',
      title: 'Toplu Taşıma Hatırlatması',
      message: 'Bugün toplu taşıma kullanmayı unuttun mu? 🚌 Araba yerine otobüs kullan!',
      color: 'from-indigo-400 to-blue-500',
    },
    {
      emoji: '🌿',
      title: 'Günlük Görev Bekliyor',
      message: 'Bugünün görevini tamamlamadın. Hadi başlayalım! 💪',
      color: 'from-green-400 to-teal-500',
    },
  ],
  celebration: [
    {
      emoji: '🎉',
      title: 'Yeni Rozet Kazandın! 🏅',
      message: 'Tebrikler! "Yeşil Gezgin" rozetini açtın!',
      color: 'from-pink-400 to-rose-500',
    },
    {
      emoji: '🌳',
      title: 'Seed Cup Büyüyor! 🌱',
      message: 'Senin Eternal Seed Cup\'ın çiçek açtı! Harika iş çıkardın!',
      color: 'from-green-300 to-lime-500',
    },
  ],
  warning: [
    {
      emoji: '⚠️',
      title: 'Dikkat! Plastik Kullanımı',
      message: 'Bu ay plastik kullanımın arttı. Geri dönüştürülebilir ürünleri tercih et! ♻️',
      color: 'from-red-400 to-orange-500',
    },
  ],
};

export function EcoMotivation({
  type = 'achievement',
  title,
  message,
  autoClose = 5000,
  onClose,
}: EcoMotivationProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [motivation, setMotivation] = useState(
    motivations[type][Math.floor(Math.random() * motivations[type].length)]
  );

  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, autoClose);
      return () => clearTimeout(timer);
    }
  }, [autoClose, onClose]);

  const displayTitle = title || motivation.title;
  const displayMessage = message || motivation.message;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ scale: 0, y: -50, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0, y: -50, opacity: 0 }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
          }}
          className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full mx-4`}
        >
          <div
            className={`bg-gradient-to-r ${motivation.color} rounded-2xl shadow-2xl p-6 text-white overflow-hidden`}
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)',
              }}
            />

            {/* Content */}
            <div className="relative z-10">
              {/* Emoji with animation */}
              <motion.div
                className="text-5xl mb-3"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              >
                {motivation.emoji}
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-2">{displayTitle}</h3>

              {/* Message */}
              <p className="text-sm opacity-95 mb-4">{displayMessage}</p>

              {/* Sparkles animation */}
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [1, 0.5, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.2,
                      repeat: Infinity,
                    }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Close button */}
            <motion.button
              onClick={() => setIsVisible(false)}
              className="absolute top-3 right-3 text-white opacity-70 hover:opacity-100"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              ✕
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Hook for easy usage
export function useEcoMotivation() {
  const [motivation, setMotivation] = useState<EcoMotivationProps | null>(null);

  const show = (props: EcoMotivationProps) => {
    setMotivation(props);
  };

  const hide = () => {
    setMotivation(null);
  };

  return { motivation, show, hide };
}
