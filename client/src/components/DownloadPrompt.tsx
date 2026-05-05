import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import JSZip from 'jszip';

interface DownloadPromptProps {
  onClose?: () => void;
}

export function DownloadPrompt({ onClose }: DownloadPromptProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Show prompt after 2 seconds of page load
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleDownload = async () => {
    setIsLoading(true);
    setProgress(0);

    try {
      // Dynamically import JSZip
      const { default: JSZip } = await import('jszip');
      const zip = new JSZip();

      // Add app information
      const appInfo = {
        name: 'Sürdürülebilir Yaşam Asistanı',
        version: '1.0.0',
        description: 'Çevre dostu yaşam için günlük görevler ve ödüller',
        downloadedAt: new Date().toISOString(),
        features: [
          'Günlük Görevler',
          'Rozet Sistemi',
          'Liderlik Tablosu',
          'Sosyal Feed',
          'Profil Yönetimi',
          'QR Kod İndirimleri',
        ],
      };

      setProgress(20);

      // Add README
      const readme = `# ${appInfo.name}

## Uygulama Bilgisi
- **Versiyon:** ${appInfo.version}
- **İndirme Tarihi:** ${appInfo.downloadedAt}
- **Açıklama:** ${appInfo.description}

## Özellikler
${appInfo.features.map((f) => `- ${f}`).join('\n')}

## Nasıl Kullanılır?
1. Web sitesine erişin: https://surdurulebiri-7k2f6kqy.manus.space
2. "Başla" butonuna tıklayın
3. Manus OAuth ile giriş yapın
4. Günlük görevleri tamamlayarak puan kazanın
5. Rozetler açın ve ödüller alın

## Sistem Gereksinimleri
- Modern web tarayıcı (Chrome, Firefox, Safari, Edge)
- İnternet bağlantısı
- JavaScript etkin

## İletişim
Sorularınız veya önerileriniz için lütfen bize ulaşın.

---
**Oluşturuldu:** ${new Date().toLocaleString('tr-TR')}
`;

      zip.file('README.txt', readme);
      setProgress(40);

      // Add app manifest
      const manifest = JSON.stringify(appInfo, null, 2);
      zip.file('app-info.json', manifest);
      setProgress(60);

      // Add installation guide
      const guide = `KURULUM KILAVUZU - Sürdürülebilir Yaşam Asistanı

1. TARAYICI ÜZERİNDEN KULLANMA
   - Web sitesine gidin: https://surdurulebiri-7k2f6kqy.manus.space
   - Uygulamayı kullanmaya başlayın

2. MOBİL CIHAZA YÜKLEME (PWA)
   - Chrome/Safari/Firefox açın
   - Siteyi ziyaret edin
   - "Uygulamayı Yükle" seçeneğine tıklayın
   - Ekranınıza eklenmesini onaylayın

3. ÇEVRIMDIŞI KULLANMA
   - Uygulama yüklendikten sonra internet olmadan kullanabilirsiniz
   - Verileriniz otomatik olarak senkronize edilir

4. SORUN GİDERME
   - Cache temizleyin: Ayarlar > Depolama > Verileri Temizle
   - Uygulamayı yeniden yükleyin
   - Tarayıcınızı güncelleyin

5. ÖZELLIKLER
   ✓ Günlük Görevler - Çevre dostu görevleri tamamla
   ✓ Rozet Sistemi - Başarılarını açıkla
   ✓ Liderlik Tablosu - Diğer kullanıcılarla yarış
   ✓ Sosyal Feed - Arkadaşlarınla paylaş
   ✓ QR Kod İndirimleri - Özel indirimler kazan

---
Sürüm: 1.0.0
Son Güncelleme: ${new Date().toLocaleString('tr-TR')}
`;

      zip.file('KURULUM_KILAVUZU.txt', guide);
      setProgress(80);

      // Generate ZIP file
      const blob = await zip.generateAsync({ type: 'blob' });
      setProgress(95);

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Surdurulebilir-Yasam-${new Date().toISOString().split('T')[0]}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setProgress(100);

      // Close prompt after download
      setTimeout(() => {
        setIsVisible(false);
        setIsLoading(false);
        onClose?.();
      }, 1000);
    } catch (error) {
      console.error('Download failed:', error);
      setIsLoading(false);
      alert('İndirme başarısız oldu. Lütfen tekrar deneyin.');
    }
  };

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-8 right-8 z-50 max-w-sm"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-green-200 overflow-hidden">
            {/* Header */}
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
                  onClick={handleClose}
                  className="hover:bg-white/20 p-1 rounded-lg transition"
                  disabled={isLoading}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <p className="text-gray-700 text-sm">
                Sürdürülebilir Yaşam Asistanı uygulamasını ZIP dosyası olarak indirin. Kurulum kılavuzu ve uygulama bilgileri dahil.
              </p>

              {/* Progress Bar */}
              {isLoading && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs text-gray-600">
                    <span>İndiriliyor...</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="bg-gradient-to-r from-green-500 to-teal-500 h-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              )}

              {/* Features List */}
              {!isLoading && (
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

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  onClick={handleDownload}
                  disabled={isLoading}
                  className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
                >
                  {isLoading ? 'İndiriliyor...' : 'Evet, İndir'}
                </Button>
                <Button
                  onClick={handleClose}
                  disabled={isLoading}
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
  );
}
