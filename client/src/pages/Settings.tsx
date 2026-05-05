import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Moon, Sun, Bell, Lock, Info, Download, LogOut, ChevronRight } from 'lucide-react';
import { downloadPWAAsZip } from '@/services/pwaDownload';

type SettingItem = 
  | { label: string; type: 'toggle'; value: boolean; onChange: () => void; icon?: React.ReactNode; description: string }
  | { label: string; type: 'select'; value: string; options: string[]; onChange: () => void; description: string }
  | { label: string; type: 'button'; onClick: () => void; icon?: React.ReactNode; description: string }
  | { label: string; type: 'info'; value?: string; description: string }
  | { label: string; type: 'link'; href: string; description: string };

export default function Settings() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [dataCollection, setDataCollection] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const handleDownloadPWA = async () => {
    await downloadPWAAsZip();
  };

  const settingsSections: Array<{ id: string; title: string; description: string; items: SettingItem[] }> = [
    {
      id: 'theme',
      title: '🎨 Görünüm',
      description: 'Tema ve görünüm ayarları',
      items: [
        {
          label: 'Tema',
          type: 'toggle',
          value: theme === 'dark',
          onChange: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
          icon: theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />,
          description: theme === 'dark' ? 'Koyu mod açık' : 'Açık mod açık',
        },
        {
          label: 'Animasyonlar',
          type: 'toggle',
          value: true,
          onChange: () => {},
          description: 'Sayfada animasyonları göster',
        },
        {
          label: 'Yazı Boyutu',
          type: 'select',
          value: 'medium',
          options: ['Küçük', 'Orta', 'Büyük'],
          onChange: () => {},
          description: 'Metin boyutunu ayarla',
        },
      ],
    },
    {
      id: 'notifications',
      title: '🔔 Bildirimler',
      description: 'Bildirim tercihleri',
      items: [
        {
          label: 'Tüm Bildirimler',
          type: 'toggle',
          value: notifications,
          onChange: () => setNotifications(!notifications),
          icon: <Bell className="w-5 h-5" />,
          description: 'Tüm bildirimleri aç/kapat',
        },
        {
          label: 'Görev Hatırlatmaları',
          type: 'toggle',
          value: true,
          onChange: () => {},
          description: 'Günlük görev hatırlatmalarını al',
        },
        {
          label: 'Sosyal Bildirimler',
          type: 'toggle',
          value: true,
          onChange: () => {},
          description: 'Takipçi, beğeni ve yorum bildirimlerini al',
        },
        {
          label: 'Ses Efektleri',
          type: 'toggle',
          value: soundEnabled,
          onChange: () => setSoundEnabled(!soundEnabled),
          description: 'Bildirim sesini aç/kapat',
        },
      ],
    },
    {
      id: 'privacy',
      title: '🔐 Gizlilik & Güvenlik',
      description: 'Kişisel veri ayarları',
      items: [
        {
          label: 'Konum Verisi',
          type: 'toggle',
          value: false,
          onChange: () => {},
          icon: <Lock className="w-5 h-5" />,
          description: 'Konum tabanlı görevler için izin ver',
        },
        {
          label: 'Veri Toplama',
          type: 'toggle',
          value: dataCollection,
          onChange: () => setDataCollection(!dataCollection),
          description: 'Uygulamayı iyileştirmek için veri paylaş',
        },
        {
          label: 'Profil Gizliliği',
          type: 'select',
          value: 'public',
          options: ['Herkese Açık', 'Arkadaşlara Açık', 'Özel'],
          onChange: () => {},
          description: 'Profilini kimin görebileceğini belirle',
        },
      ],
    },
    {
      id: 'app',
      title: '📱 Uygulama',
      description: 'Uygulama ayarları ve seçenekleri',
      items: [
        {
          label: 'PWA Olarak İndir',
          type: 'button',
          onClick: handleDownloadPWA,
          icon: <Download className="w-5 h-5" />,
          description: 'Uygulamayı ZIP olarak indir ve yükle',
        },
        {
          label: 'Sürüm',
          type: 'info',
          value: '1.0.0',
          description: 'Mevcut uygulama sürümü',
        },
        {
          label: 'Depolama Kullanımı',
          type: 'info',
          value: '45.2 MB',
          description: 'Uygulama tarafından kullanılan depolama',
        },
      ],
    },
    {
      id: 'about',
      title: 'ℹ️ Hakkında',
      description: 'Uygulama bilgileri',
      items: [
        {
          label: 'Hakkında',
          type: 'info',
          description: 'Sürdürülebilir Yaşam Asistanı - Çevre dostu alışkanlıklar kazanmak için oyunlaştırılmış platform',
        },
        {
          label: 'Gizlilik Politikası',
          type: 'link',
          href: '#',
          description: 'Kişisel veri kullanımı hakkında bilgi',
        },
        {
          label: 'Kullanım Şartları',
          type: 'link',
          href: '#',
          description: 'Hizmet kullanım şartları',
        },
        {
          label: 'İletişim',
          type: 'link',
          href: 'mailto:info@example.com',
          description: 'Bize ulaş: info@example.com',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 pb-32">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-6 sticky top-0 z-40"
      >
        <div className="flex items-center gap-3 mb-2">
          <SettingsIcon className="w-8 h-8" />
          <h1 className="text-3xl font-bold">Ayarlar</h1>
        </div>
        <p className="text-green-100">Uygulamayı kişiselleştir</p>
      </motion.div>

      {/* Settings Sections */}
      <div className="max-w-2xl mx-auto p-4 space-y-4">
        {settingsSections.map((section, index) => (
          <motion.div
            key={section.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Section Header */}
            <button
              onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="text-left">
                <h2 className="text-xl font-bold text-gray-800">{section.title}</h2>
                <p className="text-sm text-gray-500">{section.description}</p>
              </div>
              <motion.div
                animate={{ rotate: expandedSection === section.id ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronRight className="w-6 h-6 text-gray-400" />
              </motion.div>
            </button>

            {/* Section Items */}
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: expandedSection === section.id ? 'auto' : 0,
                opacity: expandedSection === section.id ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-gray-200"
            >
              <div className="divide-y divide-gray-200">
                {section.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: itemIndex * 0.05 }}
                    className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      {'icon' in item && item.icon && <div className="text-green-600">{item.icon}</div>}
                      <div>
                        <p className="font-semibold text-gray-800">{item.label}</p>
                        <p className="text-sm text-gray-500">{item.description}</p>
                      </div>
                    </div>

                    {/* Toggle */}
                    {item.type === 'toggle' && (
                      <motion.button
                        onClick={item.onChange}
                        className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                          item.value ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <motion.div
                          className="inline-block h-6 w-6 transform rounded-full bg-white shadow-lg"
                          animate={{ x: item.value ? 28 : 4 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                        />
                      </motion.button>
                    )}

                    {/* Select */}
                    {item.type === 'select' && (
                      <select
                        value={item.value}
                        onChange={(e) => item.onChange()}
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        {item.options?.map((opt) => (
                          <option key={opt} value={opt.toLowerCase()}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    )}

                    {/* Button */}
                    {item.type === 'button' && (
                      <motion.button
                        onClick={item.onClick}
                        className="px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {item.icon}
                        <span className="hidden sm:inline">İndir</span>
                      </motion.button>
                    )}

                    {/* Info */}
                    {item.type === 'info' && (
                      <span className="text-sm font-semibold text-gray-600">{item.value}</span>
                    )}

                    {/* Link */}
                    {item.type === 'link' && (
                      <a
                        href={item.href}
                        className="text-green-600 font-semibold hover:text-green-700 transition-colors"
                      >
                        →
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ))}

        {/* Logout Button */}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full p-4 bg-red-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-colors shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <LogOut className="w-5 h-5" />
          Çıkış Yap
        </motion.button>
      </div>
    </div>
  );
}
