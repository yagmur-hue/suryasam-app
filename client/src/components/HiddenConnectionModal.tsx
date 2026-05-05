import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Zap } from "lucide-react";
import { HiddenConnection } from "../services/hiddenConnectionService";

interface HiddenConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  connection: HiddenConnection;
}

export default function HiddenConnectionModal({
  isOpen,
  onClose,
  connection,
}: HiddenConnectionModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  🔗 Görünmez Bağlantılar
                </h2>
                <p className="text-gray-600">
                  Tasarrufunun çok daha geniş etkisini keşfet
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Achievement */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-green-50 to-teal-50 border-2 border-green-200 rounded-xl p-6 mb-8"
            >
              <p className="text-lg font-bold text-gray-800 mb-3">
                🎉 Tebrikler!
              </p>
              <p className="text-2xl font-bold text-green-600 mb-2">
                {connection.primaryAmount} {connection.primaryUnit}{" "}
                {connection.primaryResource}
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                {connection.environmentalImpact}
              </p>
            </motion.div>

            {/* Connections Grid */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Bağlantılı Tasarruflar
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {connection.connections.map((conn, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{conn.emoji}</span>
                      <div className="flex-1">
                        <p className="font-bold text-gray-800">
                          {conn.resource}
                        </p>
                        <p className="text-2xl font-bold text-blue-600 my-1">
                          {conn.amount} {conn.unit}
                        </p>
                        <p className="text-sm text-gray-600">
                          {conn.explanation}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Total CO2 Impact */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 rounded-xl p-6 mb-8"
            >
              <p className="text-gray-700 font-semibold mb-2">
                🌍 Toplam Karbon Ayak İzi Tasarrufu
              </p>
              <p className="text-4xl font-bold text-orange-600">
                {connection.totalCO2Saved} kg CO₂
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Bu, bir ağacın 1 yılda absorbe ettiği CO₂ miktarına eşittir
              </p>
            </motion.div>

            {/* Educational Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <p className="text-sm font-semibold text-blue-900 mb-3">
                💡 Bilgi: Görünmez Bağlantılar Nedir?
              </p>
              <p className="text-sm text-blue-800 leading-relaxed">
                Her tasarrufun sadece birincil kaynağı değil, birçok gizli
                etkisi vardır. Örneğin, elektrik tasarrufu aynı zamanda su
                tasarrufu demektir çünkü elektrik üretimi için su gereklidir.
                Görünmez bağlantıları anlamak, çevre korumaya yönelik
                kararlarımızı daha bilinçli almamıza yardımcı olur.
              </p>
            </div>

            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition"
            >
              Harika! Devam Edelim
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
