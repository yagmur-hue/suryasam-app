import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Share2, Leaf, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

const SAMPLE_FEED = [
  {
    id: 1,
    userId: 1,
    userName: "Ahmet Yılmaz",
    userAvatar: "👨‍💼",
    postType: "task_completion",
    title: "Plastik Şişe Geri Dönüşümü Tamamlandı!",
    description: "Bugün 5 plastik şişeyi geri dönüşüm kutusuna attım. Çevre için bir adım daha! 🌍",
    imageUrl: "♻️",
    timestamp: "2 saat önce",
    likes: 42,
    comments: 8,
    isLiked: false,
  },
  {
    id: 2,
    userId: 2,
    userName: "Zeynep Kaya",
    userAvatar: "👩‍🎓",
    postType: "badge_unlock",
    title: "🌍 Yeşil Gezgin Rozetini Açtım!",
    description: "50 scooter sürüşü tamamladım! Şehirde daha çevre dostu bir şekilde dolaşmaya devam edeceğim.",
    imageUrl: "🌍",
    timestamp: "4 saat önce",
    likes: 87,
    comments: 15,
    isLiked: true,
  },
  {
    id: 3,
    userId: 3,
    userName: "Mert Demir",
    userAvatar: "👨‍🌾",
    postType: "seed_update",
    title: "Eternal Seed Cup'ım Çiçek Açtı! 🌸",
    description: "Atıktan üretilen tohumdan yetişen çiçeğim sonunda açmış! Doğanın gücü inanılmaz.",
    imageUrl: "🌸",
    timestamp: "6 saat önce",
    likes: 156,
    comments: 32,
    isLiked: false,
  },
  {
    id: 4,
    userId: 4,
    userName: "Ayşe Şahin",
    userAvatar: "👩‍💼",
    postType: "task_completion",
    title: "LED Ampul Değişimi Tamamlandı",
    description: "Evde 10 eski ampulu LED ampulle değiştirdim. Elektrik faturasında azalış bekliyorum! ⚡",
    imageUrl: "⚡",
    timestamp: "8 saat önce",
    likes: 63,
    comments: 12,
    isLiked: false,
  },
];

export default function Feed() {
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [commentText, setCommentText] = useState("");
  const [activeCommentId, setActiveCommentId] = useState<number | null>(null);

  const feedQuery = trpc.social.getFeed.useQuery({ limit: 20, offset: 0 });
  const likePostMutation = trpc.social.likePost.useMutation();
  const addCommentMutation = trpc.social.addComment.useMutation();

  const handleLike = async (postId: number) => {
    try {
      await likePostMutation.mutateAsync({ postId });
      if (likedPosts.includes(postId)) {
        setLikedPosts(likedPosts.filter((id) => id !== postId));
      } else {
        setLikedPosts([...likedPosts, postId]);
      }
    } catch (error) {
      console.error("Failed to like post:", error);
    }
  };

  const handleComment = async (postId: number) => {
    if (!commentText.trim()) return;

    try {
      await addCommentMutation.mutateAsync({
        postId,
        content: commentText,
      });
      setCommentText("");
      setActiveCommentId(null);
      // Invalidate feed query to refresh
      trpc.useUtils().social.getFeed.invalidate();
    } catch (error) {
      console.error("Failed to add comment:", error);
    }
  };

  // Use real feed data or fallback to sample data for display
  const feedData = feedQuery.data && feedQuery.data.length > 0 ? feedQuery.data : SAMPLE_FEED;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-20">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-pink-200 p-4"
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-pink-700">📱 Sosyal Feed</h1>
          <p className="text-sm text-gray-600">Takip ettiklerinin başarılarını gör</p>
        </div>
      </motion.div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Loading State */}
        {feedQuery.isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-4xl mb-4">⏳</div>
            <p className="text-gray-600">Feed yükleniyor...</p>
          </motion.div>
        )}

        {/* Feed Posts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {feedData.map((post, index) => {
            // Handle both real and sample data structures
            const timestamp = (post as any).timestamp || ((post as any).createdAt ? new Date((post as any).createdAt).toLocaleString('tr-TR') : 'Bilinmiyor');
            const likes = (post as any).likes !== undefined ? (post as any).likes : 0;
            const comments = (post as any).comments !== undefined ? (post as any).comments : 0;
            const userName = (post as any).userName || "Kullanıcı";
            const userAvatar = (post as any).userAvatar || "👤";
            const imageUrl = (post as any).imageUrl || "📸";

            return (
              <motion.div
                key={post.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                  {/* Post Header */}
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{userAvatar}</div>
                        <div>
                          <p className="font-bold text-gray-800">{userName}</p>
                          <p className="text-xs text-gray-600">{timestamp}</p>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        ⋯
                      </motion.button>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-700 mb-4">{post.description}</p>

                    {/* Post Image/Icon */}
                    <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-12 text-center mb-4">
                      <div className="text-6xl">{imageUrl}</div>
                    </div>

                    {/* Post Stats */}
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                        {likes} beğeni
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        {comments} yorum
                      </span>
                    </div>
                  </div>

                  {/* Post Actions */}
                  <div className="border-t border-gray-100 p-4">
                    <div className="flex gap-4 mb-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleLike(post.id)}
                        disabled={likePostMutation.isPending}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-semibold transition-all ${
                          likedPosts.includes(post.id)
                            ? "bg-red-100 text-red-600"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        } disabled:opacity-50`}
                      >
                        {likePostMutation.isPending ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <>
                            <Heart
                              className={`w-5 h-5 ${
                                likedPosts.includes(post.id) ? "fill-current" : ""
                              }`}
                            />
                            <span>🌱 Beğen</span>
                          </>
                        )}
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          setActiveCommentId(
                            activeCommentId === post.id ? null : post.id
                          )
                        }
                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Yorum
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
                      >
                        <Share2 className="w-5 h-5" />
                        Paylaş
                      </motion.button>
                    </div>

                    {/* Comment Section */}
                    {activeCommentId === post.id && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="border-t border-gray-100 pt-4"
                      >
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Yorum yaz..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                          />
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleComment(post.id)}
                            disabled={addCommentMutation.isPending}
                            className="px-4 py-2 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition-all disabled:opacity-50"
                          >
                            Gönder
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Empty State */}
        {!feedQuery.isLoading && feedData.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-600">Henüz gönderi yok</p>
            <p className="text-sm text-gray-500">
              Takip ettiğin kişilerin görevlerini tamamlayıp paylaşmasını bekle!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
