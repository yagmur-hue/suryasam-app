import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X, CheckCircle2, Heart, MessageCircle, Trophy, Gift } from "lucide-react";

interface Notification {
  id: string;
  type: "level" | "like" | "comment" | "follow" | "reward" | "seed";
  title: string;
  message: string;
  avatar: string;
  timestamp: Date;
  isRead: boolean;
  actionUrl?: string;
}

const notificationsData: Notification[] = [
  {
    id: "1",
    type: "level",
    title: "🎉 Yeni Seviye!",
    message: "Seviye 6'ya ulaştın! Tebrikler!",
    avatar: "🎊",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    isRead: false,
  },
  {
    id: "2",
    type: "reward",
    title: "🏆 Gümüş Seviyesine Ulaştın",
    message: "250 Eco-Sync Coin ile Gümüş indirim seviyesini açtın!",
    avatar: "🎁",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    isRead: false,
  },
  {
    id: "3",
    type: "like",
    title: "❤️ Beğeni Aldın",
    message: "Ayşe Kaya senin geri dönüşüm paylaşımını beğendi",
    avatar: "👩‍🌾",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isRead: false,
  },
  {
    id: "4",
    type: "comment",
    title: "💬 Yorum Aldın",
    message: "Mehmet Yıldız: Harika! Ben de bunu yapıyorum",
    avatar: "👨‍💼",
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: "5",
    type: "follow",
    title: "👥 Takipçi Kazandın",
    message: "Fatma Demir seni takip etmeye başladı",
    avatar: "👩‍🏫",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: "6",
    type: "seed",
    title: "🌱 Seed Cup Büyüdü",
    message: "Senin Eternal Seed Cup 'Çiçek Açtı' aşamasına ulaştı!",
    avatar: "🌸",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    isRead: true,
  },
];

export default function Notifications() {
  const [notifications, setNotifications] = useState(notificationsData);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const filteredNotifications = notifications.filter(n =>
    filter === "unread" ? !n.isRead : true
  );

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "level":
        return "🎉";
      case "like":
        return "❤️";
      case "comment":
        return "💬";
      case "follow":
        return "👥";
      case "reward":
        return "🎁";
      case "seed":
        return "🌱";
      default:
        return "📢";
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Az önce";
    if (minutes < 60) return `${minutes}d önce`;
    if (hours < 24) return `${hours}s önce`;
    if (days < 7) return `${days}g önce`;
    return date.toLocaleDateString("tr-TR");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Bell className="w-8 h-8" />
            <h1 className="text-2xl font-bold">Bildirimler</h1>
          </div>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              {unreadCount}
            </span>
          )}
        </div>

        {/* Filter & Actions */}
        <div className="flex gap-2 items-center">
          <div className="flex gap-2">
            {(["all", "unread"] as const).map(f => (
              <motion.button
                key={f}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filter === f
                    ? "bg-white text-green-600"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                {f === "all" ? "Tümü" : "Okunmamış"}
              </motion.button>
            ))}
          </div>

          {unreadCount > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleMarkAllAsRead}
              className="ml-auto px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition text-sm"
            >
              Tümünü Oku
            </motion.button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 max-w-2xl mx-auto">
        {filteredNotifications.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-600 text-lg">Bildirim yok</p>
          </motion.div>
        ) : (
          <div className="space-y-2">
            <AnimatePresence>
              {filteredNotifications.map((notification, idx) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`p-4 rounded-lg flex items-start gap-4 transition ${
                    notification.isRead
                      ? "bg-white border border-gray-200"
                      : "bg-blue-50 border-2 border-blue-300 shadow-md"
                  }`}
                >
                  {/* Avatar */}
                  <div className="text-3xl flex-shrink-0">{notification.avatar}</div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800">{notification.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {formatTime(notification.timestamp)}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 flex-shrink-0">
                    {!notification.isRead && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleMarkAsRead(notification.id)}
                        className="p-2 hover:bg-blue-100 rounded-lg transition"
                        title="Okundu olarak işaretle"
                      >
                        <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      </motion.button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDelete(notification.id)}
                      className="p-2 hover:bg-red-100 rounded-lg transition"
                      title="Sil"
                    >
                      <X className="w-5 h-5 text-red-600" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
