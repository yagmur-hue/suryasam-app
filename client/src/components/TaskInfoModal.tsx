import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Leaf, Droplets, Zap, Trash2 } from "lucide-react";
import { TaskInfo } from "../data/taskInfo";

interface TaskInfoModalProps {
  task: TaskInfo | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function TaskInfoModal({ task, isOpen, onClose }: TaskInfoModalProps) {
  if (!task) return null;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "recycling":
        return <Trash2 className="w-6 h-6" />;
      case "energy":
        return <Zap className="w-6 h-6" />;
      case "water":
        return <Droplets className="w-6 h-6" />;
      case "transport":
        return <Leaf className="w-6 h-6" />;
      default:
        return null;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "recycling":
        return "from-green-400 to-emerald-600";
      case "energy":
        return "from-yellow-400 to-orange-600";
      case "water":
        return "from-blue-400 to-cyan-600";
      case "transport":
        return "from-teal-400 to-green-600";
      default:
        return "from-gray-400 to-gray-600";
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className={`bg-gradient-to-r ${getCategoryColor(task.category)} p-6 text-white relative`}>
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="flex items-center gap-3 mb-2">
                  {getCategoryIcon(task.category)}
                  <h2 className="text-2xl font-bold">{task.title}</h2>
                </div>
                <p className="text-white/90 text-sm">
                  Zorluk: <span className="font-semibold capitalize">{task.difficulty}</span> • 
                  Puan: <span className="font-semibold">{task.points}</span> • 
                  Coin: <span className="font-semibold">{task.coins}</span>
                </p>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Açıklama */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">📝 Görev</h3>
                  <p className="text-gray-700">{task.description}</p>
                </div>

                {/* Neden Önemli */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <h3 className="text-lg font-bold text-blue-900 mb-2">💡 Neden Önemli?</h3>
                  <p className="text-blue-800">{task.info}</p>
                </div>

                {/* Tasarruf Verileri */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="text-sm text-gray-600 mb-1">CO₂ Tasarrufu</p>
                    <p className="text-2xl font-bold text-green-600">{task.impact.co2Saved}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-gray-600 mb-1">Su Tasarrufu</p>
                    <p className="text-2xl font-bold text-blue-600">{task.impact.waterSaved}</p>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <p className="text-sm text-gray-600 mb-1">Enerji Tasarrufu</p>
                    <p className="text-2xl font-bold text-yellow-600">{task.impact.energySaved}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <p className="text-sm text-gray-600 mb-1">Atık Önleme</p>
                    <p className="text-2xl font-bold text-purple-600">{task.impact.wastePrevented}</p>
                  </div>
                </div>

                {/* İpuçları */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3">🎯 İpuçları</h3>
                  <ul className="space-y-2">
                    {task.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-green-500 font-bold mt-1">✓</span>
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Örnekler */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3">📌 Örnekler</h3>
                  <ul className="space-y-2">
                    {task.examples.map((example, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-teal-500 font-bold mt-1">•</span>
                        <span className="text-gray-700">{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Kapanış Butonu */}
                <button
                  onClick={onClose}
                  className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition"
                >
                  Anladım, Göreve Başla
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
