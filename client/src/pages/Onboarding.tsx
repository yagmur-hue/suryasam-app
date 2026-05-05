import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Leaf, CheckCircle2 } from "lucide-react";

const interestOptions = [
  { id: "recycling", label: "♻️ Geri Dönüşüm", emoji: "♻️" },
  { id: "energy", label: "⚡ Enerji Tasarrufu", emoji: "⚡" },
  { id: "water", label: "💧 Su Tasarrufu", emoji: "💧" },
  { id: "transport", label: "🚌 Sürdürülebilir Ulaşım", emoji: "🚌" },
  { id: "food", label: "🥗 Vejetaryen Beslenme", emoji: "🥗" },
  { id: "fashion", label: "👕 Sürdürülebilir Moda", emoji: "👕" },
  { id: "community", label: "🤝 Toplum Projesi", emoji: "🤝" },
  { id: "gardening", label: "🌱 Bahçecilik", emoji: "🌱" },
];

const motivationOptions = [
  { id: "environment", label: "🌍 Çevreyi Korumak", emoji: "🌍" },
  { id: "health", label: "❤️ Sağlığım", emoji: "❤️" },
  { id: "money", label: "💰 Para Tasarrufu", emoji: "💰" },
  { id: "community", label: "👥 Toplumsal Sorumluluk", emoji: "👥" },
  { id: "future", label: "👶 Gelecek Nesil", emoji: "👶" },
  { id: "challenge", label: "🎯 Kendimi Zorlama", emoji: "🎯" },
];

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    interests: [] as string[],
    sustainabilityLevel: "" as "beginner" | "intermediate" | "advanced" | "",
    motivations: [] as string[],
  });

  const submitSurvey = trpc.onboarding.submitSurvey.useMutation({
    onSuccess: () => {
      setLocation("/");
    },
  });

  const handleInterestToggle = (id: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter(i => i !== id)
        : [...prev.interests, id]
    }));
  };

  const handleMotivationToggle = (id: string) => {
    setFormData(prev => ({
      ...prev,
      motivations: prev.motivations.includes(id)
        ? prev.motivations.filter(m => m !== id)
        : [...prev.motivations, id]
    }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    if (formData.sustainabilityLevel && formData.interests.length > 0 && formData.motivations.length > 0) {
      await submitSurvey.mutateAsync({
        interests: formData.interests,
        sustainabilityLevel: formData.sustainabilityLevel,
        motivations: formData.motivations,
        bio: formData.bio,
      });
    }
  };

  const isStep1Valid = formData.name.trim().length > 0;
  const isStep2Valid = formData.interests.length > 0;
  const isStep3Valid = formData.sustainabilityLevel !== "";
  const isStep4Valid = formData.motivations.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 pt-8"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf className="w-8 h-8 text-green-600" />
            <h1 className="text-3xl font-bold text-gray-800">Sürdürülebilir Yaşam Asistanı</h1>
          </div>
          <p className="text-gray-600">Seni tanıyalım ve sana uygun görevleri sunalyım</p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {[1, 2, 3, 4].map(s => (
              <div
                key={s}
                className={`h-2 flex-1 mx-1 rounded-full transition ${
                  s <= step ? "bg-green-500" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600 text-center">Adım {step} / 4</p>
        </div>

        {/* Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          {/* Step 1: Kişisel Bilgiler */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">👋 Merhaba!</h2>
                <p className="text-gray-600">Adını ve kısa bir bio yazabilir misin?</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Adın</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Örn: Ahmet Yılmaz"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Bio (İsteğe Bağlı)</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Örn: Doğa severim, aktif yaşamayı seviyorum..."
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 2: İlgi Alanları */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">🎯 İlgi Alanlarını Seç</h2>
                <p className="text-gray-600">Hangi konularda görevler almak istersin? (En az 1 seç)</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {interestOptions.map(option => (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleInterestToggle(option.id)}
                    className={`p-4 rounded-lg border-2 transition font-semibold ${
                      formData.interests.includes(option.id)
                        ? "border-green-500 bg-green-50 text-green-700"
                        : "border-gray-300 bg-white text-gray-700 hover:border-green-300"
                    }`}
                  >
                    {option.label}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Sürdürülebilirlik Seviyesi */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">📊 Deneyim Seviyesi</h2>
                <p className="text-gray-600">Sürdürülebilir yaşam konusunda ne kadar deneyimli misin?</p>
              </div>

              <div className="space-y-3">
                {[
                  { value: "beginner", label: "🌱 Başlangıç", desc: "Yeni başlıyorum, çok şey öğrenmek istiyorum" },
                  { value: "intermediate", label: "🌿 Orta Seviye", desc: "Zaten bazı alışkanlıklarım var" },
                  { value: "advanced", label: "🌳 İleri Seviye", desc: "Çevre konusunda oldukça bilinçliyim" },
                ].map(level => (
                  <motion.button
                    key={level.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFormData({ ...formData, sustainabilityLevel: level.value as any })}
                    className={`w-full p-4 rounded-lg border-2 transition text-left ${
                      formData.sustainabilityLevel === level.value
                        ? "border-green-500 bg-green-50"
                        : "border-gray-300 bg-white hover:border-green-300"
                    }`}
                  >
                    <div className="font-semibold text-gray-800">{level.label}</div>
                    <div className="text-sm text-gray-600 mt-1">{level.desc}</div>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Motivasyon */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">💪 Seni Motive Eden Şeyler</h2>
                <p className="text-gray-600">Hangi motivasyonlar seni harekete geçiriyor? (En az 1 seç)</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {motivationOptions.map(option => (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleMotivationToggle(option.id)}
                    className={`p-4 rounded-lg border-2 transition font-semibold ${
                      formData.motivations.includes(option.id)
                        ? "border-green-500 bg-green-50 text-green-700"
                        : "border-gray-300 bg-white text-gray-700 hover:border-green-300"
                    }`}
                  >
                    {option.label}
                  </motion.button>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Buttons */}
        <div className="flex gap-4">
          {step > 1 && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleBack}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition"
            >
              Geri
            </motion.button>
          )}

          {step < 4 ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNext}
              disabled={
                (step === 1 && !isStep1Valid) ||
                (step === 2 && !isStep2Valid) ||
                (step === 3 && !isStep3Valid)
              }
              className={`flex-1 px-6 py-3 font-bold rounded-lg transition ${
                (step === 1 && !isStep1Valid) ||
                (step === 2 && !isStep2Valid) ||
                (step === 3 && !isStep3Valid)
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-green-500 to-teal-600 text-white hover:shadow-lg"
              }`}
            >
              Devam Et
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={!isStep4Valid || submitSurvey.isPending}
              className={`flex-1 px-6 py-3 font-bold rounded-lg transition flex items-center justify-center gap-2 ${
                !isStep4Valid || submitSurvey.isPending
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-green-500 to-teal-600 text-white hover:shadow-lg"
              }`}
            >
              <CheckCircle2 className="w-5 h-5" />
              {submitSurvey.isPending ? "Kaydediliyor..." : "Başla"}
            </motion.button>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Bilgileriniz gizli tutulacak ve sadece sana uygun görevler sunmak için kullanılacak.
        </p>
      </div>
    </div>
  );
}
