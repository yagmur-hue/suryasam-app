import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle, Search } from "lucide-react";

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: Date;
  isOwn: boolean;
}

interface Conversation {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  messages: Message[];
}

const conversationsData: Conversation[] = [
  {
    id: "1",
    userId: "u1",
    userName: "Ayşe Kaya",
    avatar: "👩‍🌾",
    lastMessage: "Harika! Bende de aynı şeyi yapıyorum",
    lastMessageTime: new Date(Date.now() - 5 * 60 * 1000),
    unreadCount: 2,
    messages: [
      {
        id: "m1",
        senderId: "me",
        senderName: "Sen",
        senderAvatar: "👨‍🌾",
        content: "Merhaba! Geri dönüşüm konusunda nasılsın?",
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        isOwn: true,
      },
      {
        id: "m2",
        senderId: "u1",
        senderName: "Ayşe Kaya",
        senderAvatar: "👩‍🌾",
        content: "Merhaba! Çok iyi, haftada 3 gün geri dönüşüm yapıyorum",
        timestamp: new Date(Date.now() - 25 * 60 * 1000),
        isOwn: false,
      },
      {
        id: "m3",
        senderId: "me",
        senderName: "Sen",
        senderAvatar: "👨‍🌾",
        content: "Harika! Bende de aynı şeyi yapıyorum",
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        isOwn: true,
      },
    ],
  },
  {
    id: "2",
    userId: "u2",
    userName: "Mehmet Yıldız",
    avatar: "👨‍💼",
    lastMessage: "Enerji tasarrufu konusunda bir soru sorabilir miyim?",
    lastMessageTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
    unreadCount: 1,
    messages: [],
  },
  {
    id: "3",
    userId: "u3",
    userName: "Fatma Demir",
    avatar: "👩‍🏫",
    lastMessage: "Teşekkürler, seni takip ettim!",
    lastMessageTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    unreadCount: 0,
    messages: [],
  },
];

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    conversationsData[0]
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [conversations, setConversations] = useState(conversationsData);

  const filteredConversations = conversations.filter(c =>
    c.userName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const newMessage: Message = {
      id: `m${Date.now()}`,
      senderId: "me",
      senderName: "Sen",
      senderAvatar: "👨‍🌾",
      content: messageInput,
      timestamp: new Date(),
      isOwn: true,
    };

    setConversations(
      conversations.map(c =>
        c.id === selectedConversation.id
          ? {
              ...c,
              messages: [...c.messages, newMessage],
              lastMessage: messageInput,
              lastMessageTime: new Date(),
            }
          : c
      )
    );

    setSelectedConversation({
      ...selectedConversation,
      messages: [...selectedConversation.messages, newMessage],
    });

    setMessageInput("");
  };

  const totalUnread = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 pb-24 flex">
      {/* Conversations List */}
      <div className="w-full md:w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-4 sticky top-0 z-10">
          <div className="flex items-center gap-2 mb-4">
            <MessageCircle className="w-6 h-6" />
            <h1 className="text-xl font-bold">Mesajlar</h1>
            {totalUnread > 0 && (
              <span className="ml-auto bg-red-500 px-2 py-1 rounded-full text-xs font-bold">
                {totalUnread}
              </span>
            )}
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-white/60" />
            <input
              type="text"
              placeholder="Ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/20 text-white placeholder-white/60 rounded-lg focus:outline-none focus:bg-white/30"
            />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conversation) => (
            <motion.button
              key={conversation.id}
              whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
              onClick={() => setSelectedConversation(conversation)}
              className={`w-full p-4 border-b border-gray-100 text-left transition ${
                selectedConversation?.id === conversation.id
                  ? "bg-green-50 border-l-4 border-l-green-500"
                  : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl flex-shrink-0">{conversation.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-gray-800">{conversation.userName}</h3>
                    {conversation.unreadCount > 0 && (
                      <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                        {conversation.unreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 truncate mt-1">
                    {conversation.lastMessage}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {conversation.lastMessageTime.toLocaleTimeString("tr-TR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {selectedConversation ? (
        <div className="hidden md:flex flex-1 flex-col bg-white">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-4 border-b">
            <div className="flex items-center gap-3">
              <div className="text-3xl">{selectedConversation.avatar}</div>
              <div>
                <h2 className="font-bold">{selectedConversation.userName}</h2>
                <p className="text-sm text-white/80">Çevrimiçi</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {selectedConversation.messages.map((message, idx) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.isOwn
                      ? "bg-green-500 text-white rounded-br-none"
                      : "bg-gray-200 text-gray-800 rounded-bl-none"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.isOwn ? "text-white/70" : "text-gray-600"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString("tr-TR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Mesaj yaz..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSendMessage}
                className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-2 rounded-lg hover:shadow-lg transition"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center">
          <p className="text-gray-500">Bir sohbet seç</p>
        </div>
      )}
    </div>
  );
}
