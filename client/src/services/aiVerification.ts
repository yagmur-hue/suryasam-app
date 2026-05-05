/**
 * AI Doğrulama Servisi
 * Kullanıcı tarafından yüklenen fotoğrafları analiz ederek görev tamamlanmasını doğrular
 */

export interface VerificationResult {
  isValid: boolean;
  confidence: number; // 0-100
  category: string;
  message: string;
  estimatedCO2Saved?: number;
  estimatedWaterSaved?: number;
  estimatedEnergySaved?: number;
  tips?: string[];
}

export interface VerificationRequest {
  imageUrl: string;
  taskType: "recycling" | "energy" | "water" | "transport";
  userId: string;
}

/**
 * Mock AI Verification - Gerçek API yerine demo amaçlı
 * Üretim ortamında gerçek AI modeli kullanılmalı
 */
export async function verifyTaskWithAI(
  request: VerificationRequest
): Promise<VerificationResult> {
  // Simüle edilmiş API çağrısı
  return new Promise((resolve) => {
    setTimeout(() => {
      const results: Record<string, VerificationResult> = {
        recycling: {
          isValid: Math.random() > 0.2,
          confidence: Math.floor(Math.random() * 30 + 70),
          category: "Geri Dönüşüm",
          message:
            "Plastik şişe başarıyla tanındı! Geri dönüşüm kutusu içinde olduğu doğrulandı.",
          estimatedCO2Saved: 0.5,
          estimatedWaterSaved: 0,
          tips: [
            "Şişeleri ezmeyi unutmayın - daha fazla yer tasarrufu sağlar",
            "Etiketleri çıkarmayı unutmayın",
            "Kapakları ayrı olarak geri dönüştürün",
          ],
        },
        energy: {
          isValid: Math.random() > 0.15,
          confidence: Math.floor(Math.random() * 25 + 75),
          category: "Enerji Tasarrufu",
          message:
            "LED ampul başarıyla tanındı! Enerji tasarrufu doğrulandı.",
          estimatedEnergySaved: 15,
          estimatedCO2Saved: 2.3,
          tips: [
            "LED ampuller geleneksel ampullerden 80% daha verimli",
            "Gün ışığından maksimum faydalanın",
            "Kullanılmayan cihazları kapatın",
          ],
        },
        water: {
          isValid: Math.random() > 0.2,
          confidence: Math.floor(Math.random() * 30 + 70),
          category: "Su Tasarrufu",
          message:
            "Kısa duş alındığı tespit edildi! Su tasarrufu başarıyla doğrulandı.",
          estimatedWaterSaved: 50,
          estimatedCO2Saved: 0.3,
          tips: [
            "Duş süresi 5 dakikadan kısa tutun",
            "Su tasarruflu duş başlığı kullanın",
            "Diş fırçlarken suyu kapatın",
          ],
        },
        transport: {
          isValid: Math.random() > 0.1,
          confidence: Math.floor(Math.random() * 20 + 80),
          category: "Toplu Taşıma",
          message: "Toplu taşıma kullanımı başarıyla doğrulandı!",
          estimatedCO2Saved: 5.2,
          tips: [
            "Toplu taşıma araçları özel araçlardan 5x daha verimli",
            "Bisiklet kullanmayı da düşünün",
            "Yürüyüş sağlığınız için de iyi",
          ],
        },
      };

      resolve(results[request.taskType]);
    }, 2000); // 2 saniye simüle edilmiş işlem süresi
  });
}

/**
 * Fotoğraf yükleme ve doğrulama
 */
export async function uploadAndVerifyImage(
  file: File,
  taskType: "recycling" | "energy" | "water" | "transport",
  userId: string
): Promise<VerificationResult> {
  try {
    // Fotoğraf boyutunu kontrol et
    if (file.size > 5 * 1024 * 1024) {
      throw new Error("Fotoğraf 5MB'dan küçük olmalıdır");
    }

    // Fotoğraf formatını kontrol et
    const validFormats = ["image/jpeg", "image/png", "image/webp"];
    if (!validFormats.includes(file.type)) {
      throw new Error("Geçerli fotoğraf formatı: JPEG, PNG, WebP");
    }

    // Fotoğrafı base64'e dönüştür (mock için)
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      reader.onload = async () => {
        try {
          const imageUrl = reader.result as string;
          const result = await verifyTaskWithAI({
            imageUrl,
            taskType,
            userId,
          });
          resolve(result);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = () => {
        reject(new Error("Fotoğraf okunamadı"));
      };
      reader.readAsDataURL(file);
    });
  } catch (error) {
    throw error;
  }
}

/**
 * Doğrulama istatistikleri
 */
export interface VerificationStats {
  totalVerifications: number;
  successfulVerifications: number;
  successRate: number;
  totalCO2Saved: number;
  totalWaterSaved: number;
  totalEnergySaved: number;
}

export function calculateStats(
  verifications: VerificationResult[]
): VerificationStats {
  const successful = verifications.filter(v => v.isValid).length;

  return {
    totalVerifications: verifications.length,
    successfulVerifications: successful,
    successRate: (successful / verifications.length) * 100,
    totalCO2Saved: verifications.reduce(
      (sum, v) => sum + (v.estimatedCO2Saved || 0),
      0
    ),
    totalWaterSaved: verifications.reduce(
      (sum, v) => sum + (v.estimatedWaterSaved || 0),
      0
    ),
    totalEnergySaved: verifications.reduce(
      (sum, v) => sum + (v.estimatedEnergySaved || 0),
      0
    ),
  };
}
