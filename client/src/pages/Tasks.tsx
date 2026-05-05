import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { CheckCircle2, Upload, Loader2 } from "lucide-react";

const CATEGORIES = [
  { id: "recycling", icon: "♻️", label: "Geri Dönüşüm", color: "from-green-400 to-emerald-600" },
  { id: "energy", icon: "⚡", label: "Enerji", color: "from-yellow-400 to-orange-600" },
  { id: "water", icon: "💧", label: "Su", color: "from-blue-400 to-cyan-600" },
  { id: "transport", icon: "🚌", label: "Ulaşım", color: "from-purple-400 to-indigo-600" },
];

const SAMPLE_TASKS = [
  {
    id: 1,
    title: "Plastik Şişe Geri Dönüşümü",
    description: "Bir plastik şişeyi geri dönüşüm kutusuna atın",
    category: "recycling",
    difficulty: "easy",
    points: 10,
    coinReward: 5,
  },
  {
    id: 2,
    title: "LED Ampul Kullanımı",
    description: "Bir eski ampulu LED ampul ile değiştirin",
    category: "energy",
    difficulty: "medium",
    points: 20,
    coinReward: 10,
  },
  {
    id: 3,
    title: "Kısa Duş Almak",
    description: "5 dakikadan kısa bir duş alın",
    category: "water",
    difficulty: "easy",
    points: 15,
    coinReward: 8,
  },
  {
    id: 4,
    title: "Toplu Taşıma Kullanımı",
    description: "Bugün toplu taşıma ile bir yere gidin",
    category: "transport",
    difficulty: "easy",
    points: 25,
    coinReward: 12,
  },
];

export default function Tasks() {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("recycling");
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);
  const [uploadingImage, setUploadingImage] = useState<number | null>(null);

  const tasksQuery = trpc.tasks.list.useQuery({ category: selectedCategory as any });
  const completeTaskMutation = trpc.tasks.complete.useMutation();

  const handleCompleteTask = async (taskId: number) => {
    try {
      await completeTaskMutation.mutateAsync({
        taskId,
        imageUrl: undefined,
      });
      // Invalidate tasks query to refresh the list
      trpc.useUtils().tasks.list.invalidate();
    } catch (error) {
      console.error("Failed to complete task:", error);
    }
  };

  // Use real data from tRPC query, fallback to empty array if loading
  const filteredTasks = tasksQuery.data || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50 pb-20">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-green-200 p-4"
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-green-700">Günlük Görevler</h1>
          <p className="text-sm text-gray-600">Görevleri tamamla ve puan kazan</p>
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Category Tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {CATEGORIES.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-4 rounded-xl font-semibold transition-all ${
                selectedCategory === category.id
                  ? `bg-gradient-to-br ${category.color} text-white shadow-lg`
                  : "bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <div className="text-sm">{category.label}</div>
            </motion.button>
          ))}
        </motion.div>

        {/* Loading State */}
        {tasksQuery.isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-4xl mb-4">⏳</div>
            <p className="text-gray-600">Görevler yükleniyor...</p>
          </motion.div>
        )}

        {/* Tasks Grid */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {filteredTasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 5 }}
            >
              <Card className="p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden relative">
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${
                    CATEGORIES.find((c) => c.id === task.category)?.color
                  } opacity-5`}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl">
                          {CATEGORIES.find((c) => c.id === task.category)?.icon}
                        </span>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">
                            {task.title}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {task.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {completedTasks.includes(task.id) && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="text-green-500"
                      >
                        <CheckCircle2 className="w-8 h-8" />
                      </motion.div>
                    )}
                  </div>

                  {/* Difficulty and Rewards */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-gray-600">
                        Zorluk:
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          task.difficulty === "easy"
                            ? "bg-green-100 text-green-700"
                            : task.difficulty === "medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {task.difficulty === "easy"
                          ? "Kolay"
                          : task.difficulty === "medium"
                          ? "Orta"
                          : "Zor"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-green-600">
                        +{task.points} puan
                      </span>
                      <span className="text-sm font-bold text-orange-600">
                        +{task.coinReward} coin
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCompleteTask(task.id)}
                      disabled={task.status === "completed" || task.status === "verified" || completeTaskMutation.isPending}
                      className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                        task.status === "completed" || task.status === "verified"
                          ? "bg-green-100 text-green-700 cursor-not-allowed"
                          : "bg-green-600 text-white hover:bg-green-700"
                      }`}
                    >
                      {completeTaskMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin inline mr-2" />
                      ) : task.status === "completed" || task.status === "verified" ? (
                        "Tamamlandı ✓"
                      ) : (
                        "Tamamla"
                      )}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setUploadingImage(task.id)}
                      className="py-2 px-4 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      <span className="hidden sm:inline">Fotoğraf</span>
                    </motion.button>
                  </div>

                  {/* AI Verification Info */}
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-blue-700 border border-blue-200">
                    🤖 <strong>AI Doğrulama:</strong> Fotoğraf yüklerseniz yapay zeka
                    görevinizi otomatik olarak doğrular.
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredTasks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">😴</div>
            <p className="text-gray-600">Bu kategoride görev yok</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
