import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { downloadPWAAsZip } from '@/services/pwaDownload';
import { useState } from 'react';

export function PWADownloadButton() {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    setIsLoading(true);
    try {
      await downloadPWAAsZip();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.button
      onClick={handleDownload}
      disabled={isLoading}
      className="relative overflow-hidden group"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-teal-500 to-blue-500 rounded-xl" />

      {/* Animated shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />

      {/* Content */}
      <div className="relative px-6 py-3 flex items-center gap-2 text-white font-semibold">
        {isLoading ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <Download className="w-5 h-5" />
            </motion.div>
            <span>İndiriliyor...</span>
          </>
        ) : (
          <>
            <Download className="w-5 h-5" />
            <span>📱 ZIP Olarak İndir</span>
          </>
        )}
      </div>
    </motion.button>
  );
}
