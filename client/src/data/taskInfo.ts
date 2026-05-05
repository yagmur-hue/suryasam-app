/**
 * Görev Bilgi Notları - Her görev türü için detaylı bilgi ve tasarruf verileri
 */

export interface TaskInfo {
  id: string;
  title: string;
  category: "recycling" | "energy" | "water" | "transport";
  difficulty: "easy" | "medium" | "hard";
  description: string;
  info: string; // Neden önemli?
  impact: {
    co2Saved: string; // kg CO2
    waterSaved: string; // litre
    energySaved: string; // kWh
    wastePrevented: string; // kg
  };
  tips: string[];
  examples: string[];
  points: number;
  coins: number;
}

export const taskInfoDatabase: TaskInfo[] = [
  // Geri Dönüşüm Görevleri
  {
    id: "recycle-plastic",
    title: "Plastik Şişe Geri Dönüşümü",
    category: "recycling",
    difficulty: "easy",
    description: "Kullanılmış plastik şişeleri geri dönüşüm kutusuna atın",
    info: "Plastik şişeler 450 yıl doğada kalır. Geri dönüşüm yaparak yeni ürünlere dönüşmesini sağlayabilirsiniz. Her geri dönüştürülen plastik şişe, yeni şişe üretiminde kullanılan enerjiyi %60 oranında azaltır.",
    impact: {
      co2Saved: "0.15 kg",
      waterSaved: "0 L",
      energySaved: "0.5 kWh",
      wastePrevented: "0.05 kg"
    },
    tips: [
      "Şişeleri boşaltıp durulayın",
      "Kapağını çıkarın (kapaklar ayrı geri dönüştürülür)",
      "Ezilerek atabilirsiniz (daha az yer kaplar)"
    ],
    examples: [
      "Su şişeleri",
      "Meyve suyu şişeleri",
      "Deterjan şişeleri"
    ],
    points: 10,
    coins: 5
  },

  {
    id: "recycle-paper",
    title: "Kağıt Geri Dönüşümü",
    category: "recycling",
    difficulty: "easy",
    description: "Eski gazeteler, dergiler ve karton kutuları geri dönüşüm kutusuna atın",
    info: "Kağıt üretimi ormanlara zarar verir. Geri dönüştürülen kağıt, yeni kağıt üretiminde %75 daha az su ve %40 daha az enerji kullanır. Her ton geri dönüştürülen kağıt 17 ağacı kurtarır!",
    impact: {
      co2Saved: "0.3 kg",
      waterSaved: "10 L",
      energySaved: "1.2 kWh",
      wastePrevented: "1 kg"
    },
    tips: [
      "Kağıtları kuru tutun",
      "Plastik ve metal parçaları ayırın",
      "Çok ıslak kağıtları geri dönüştürmeyin"
    ],
    examples: [
      "Gazeteler",
      "Dergiler",
      "Karton kutular",
      "Yazı kağıtları"
    ],
    points: 15,
    coins: 8
  },

  {
    id: "recycle-glass",
    title: "Cam Geri Dönüşümü",
    category: "recycling",
    difficulty: "easy",
    description: "Cam şişe ve kavanozları geri dönüşüm merkezine taşıyın",
    info: "Cam sonsuz sayıda geri dönüştürülebilir ve kalitesini kaybetmez. Geri dönüştürülen cam, yeni cam üretiminde %30 enerji tasarrufu sağlar. Cam atıkları doğada 1 milyon yıl kalır!",
    impact: {
      co2Saved: "0.2 kg",
      waterSaved: "5 L",
      energySaved: "0.8 kWh",
      wastePrevented: "0.5 kg"
    },
    tips: [
      "Camları temizleyin",
      "Kırık camları dikkatli taşıyın",
      "Renklere göre ayırabilirsiniz (yeşil, kahverengi, şeffaf)"
    ],
    examples: [
      "Cam şişeler",
      "Cam kavanozlar",
      "Cam bardaklar"
    ],
    points: 12,
    coins: 6
  },

  {
    id: "recycle-metal",
    title: "Metal Geri Dönüşümü",
    category: "recycling",
    difficulty: "easy",
    description: "Alüminyum kutuları ve metal kapakları geri dönüşüm kutusuna atın",
    info: "Alüminyum geri dönüşümü çok ekonomik ve verimlidir. Geri dönüştürülen alüminyum, yeni alüminyum üretiminde %95 enerji tasarrufu sağlar. Bir alüminyum kutuyu geri dönüştürmek, onu yeniden kullanmak için gereken enerji ile eşdeğerdir.",
    impact: {
      co2Saved: "0.25 kg",
      waterSaved: "2 L",
      energySaved: "2 kWh",
      wastePrevented: "0.03 kg"
    },
    tips: [
      "Kutuları boşaltıp durulayın",
      "Ezilerek atabilirsiniz",
      "Mıknatısla çelik ve alüminyumu ayırabilirsiniz"
    ],
    examples: [
      "Alüminyum kutuları",
      "Metal kapaklar",
      "Teneke kutular"
    ],
    points: 14,
    coins: 7
  },

  // Enerji Tasarrufu Görevleri
  {
    id: "energy-lights-off",
    title: "Işıkları Kapatma Alışkanlığı",
    category: "energy",
    difficulty: "easy",
    description: "Bir gün boyunca gereksiz ışıkları kapatarak enerji tasarrufu yapın",
    info: "Işıklandırma, evlerdeki enerji tüketiminin %15-20'sini oluşturur. Gereksiz ışıkları kapatarak yılda 50-100 kg CO2 emisyonunu azaltabilirsiniz. LED ampuller kullanırsanız tasarruf %80'e kadar çıkabilir!",
    impact: {
      co2Saved: "0.5 kg",
      waterSaved: "0 L",
      energySaved: "2 kWh",
      wastePrevented: "0 kg"
    },
    tips: [
      "Gün ışığından yararlanın",
      "LED ampuller kullanın",
      "Hareket sensörlü ışıklar takın"
    ],
    examples: [
      "Boş odaların ışıklarını kapatmak",
      "Gece lambalarını azaltmak",
      "Sabah erken kalkıp doğal ışık kullanmak"
    ],
    points: 8,
    coins: 4
  },

  {
    id: "energy-standby",
    title: "Bekleme Modunda Enerji Tasarrufu",
    category: "energy",
    difficulty: "medium",
    description: "Kullanmadığınız cihazları tamamen kapatarak bekleme modunda enerji tüketimini azaltın",
    info: "Bekleme modu (phantom load), evlerdeki enerji tüketiminin %5-10'unu oluşturur. TV, bilgisayar ve diğer cihazlar kapalı olsa bile elektrik tüketir. Bir yılda ortalama 100 dolarlık elektrik boşa gider!",
    impact: {
      co2Saved: "1 kg",
      waterSaved: "0 L",
      energySaved: "4 kWh",
      wastePrevented: "0 kg"
    },
    tips: [
      "Çoklu prizleri kullanın",
      "Gece uyku moduna alın",
      "Şarj cihazlarını kullanmadığında çıkarın"
    ],
    examples: [
      "TV'yi tamamen kapatmak",
      "Bilgisayarı uyku moduna almak",
      "Şarj cihazlarını çıkarmak"
    ],
    points: 12,
    coins: 6
  },

  {
    id: "energy-temperature",
    title: "Isı Ayarı ile Enerji Tasarrufu",
    category: "energy",
    difficulty: "medium",
    description: "Kışın ısıyı 1-2 derece düşürerek veya yazın klimayı 1-2 derece yükselterek tasarruf yapın",
    info: "Isıtma ve soğutma, evlerdeki enerji tüketiminin %40-50'sini oluşturur. Her 1°C düşüş, enerji tüketimini %3-5 oranında azaltır. Yılda 200 kg CO2 emisyonu azaltılabilir!",
    impact: {
      co2Saved: "2 kg",
      waterSaved: "0 L",
      energySaved: "8 kWh",
      wastePrevented: "0 kg"
    },
    tips: [
      "Programlanabilir termostat kullanın",
      "Pencereleri kış aylarında sızdırmaz yapın",
      "Gece uyku sırasında ısıyı düşürün"
    ],
    examples: [
      "Kışın 20°C yerine 18°C ayarlamak",
      "Yazın 22°C yerine 24°C ayarlamak",
      "Gece 2 saat erken kapatmak"
    ],
    points: 15,
    coins: 8
  },

  // Su Tasarrufu Görevleri
  {
    id: "water-shower",
    title: "Kısa Duş Alarak Su Tasarrufu",
    category: "water",
    difficulty: "easy",
    description: "Duş süresini 5 dakikaya kısıtlayarak su tasarrufu yapın",
    info: "Ortalama duş 5 dakikada 75 litre su tüketir. Duş süresini 2 dakika kısaltmak, yılda 20.000 litre su tasarrufu sağlar. Bu, bir kişinin yıllık su ihtiyacından fazladır!",
    impact: {
      co2Saved: "0.1 kg",
      waterSaved: "30 L",
      energySaved: "0.5 kWh",
      wastePrevented: "0 kg"
    },
    tips: [
      "Duş başlığını düşük akışlı olana değiştirin",
      "Duş alırken sabunlanırken suyu kapatın",
      "Sabahları kısa duş alın"
    ],
    examples: [
      "Normal 10 dakika yerine 5 dakika duş",
      "Hafta sonları daha kısa duş",
      "Duş başlığını 6 litre/dakika olana değiştirmek"
    ],
    points: 10,
    coins: 5
  },

  {
    id: "water-tap",
    title: "Musluk Suyunu Kapatarak Tasarruf",
    category: "water",
    difficulty: "easy",
    description: "Diş fırçalarken, sabun köpüklerken suyu kapatın",
    info: "Açık bir musluk dakikada 6-8 litre su tüketir. Diş fırçalarken suyu kapatmak, yılda 1.400 litre su tasarrufu sağlar. Bu, 600 bardak içme suyu demektir!",
    impact: {
      co2Saved: "0.05 kg",
      waterSaved: "15 L",
      energySaved: "0.2 kWh",
      wastePrevented: "0 kg"
    },
    tips: [
      "Diş fırçalarken suyu kapatın",
      "Sabun köpüklerken suyu kapatın",
      "Yüz yıkarken suyu kapatın"
    ],
    examples: [
      "Diş fırçlama sırasında 3 litre tasarruf",
      "Sabunlanma sırasında 5 litre tasarruf",
      "Günde 3 kez yapıldığında 15 litre tasarruf"
    ],
    points: 8,
    coins: 4
  },

  // Ulaşım Görevleri
  {
    id: "transport-walk",
    title: "Yürüyerek Gitmek",
    category: "transport",
    difficulty: "easy",
    description: "Yakın mesafelerde yürüyerek gitmek yerine araç kullanmayın",
    info: "Araç kullanmak yerine yürümek, CO2 emisyonunu %100 azaltır. 1 km yürümek, 0.2 kg CO2 tasarrufu sağlar. Ayrıca sağlığınız da iyileşir!",
    impact: {
      co2Saved: "0.2 kg",
      waterSaved: "0 L",
      energySaved: "0 kWh",
      wastePrevented: "0 kg"
    },
    tips: [
      "2 km altı mesafelerde yürüyün",
      "Sabah egzersizi olarak düşünün",
      "Arkadaşlarla birlikte yürüyün"
    ],
    examples: [
      "Markete yürüyerek gitmek",
      "İşe yürüyerek gitmek",
      "Okula yürüyerek gitmek"
    ],
    points: 12,
    coins: 6
  },

  {
    id: "transport-public",
    title: "Toplu Taşıma Kullanmak",
    category: "transport",
    difficulty: "easy",
    description: "Araç yerine otobüs, metro veya tren kullanın",
    info: "Toplu taşıma, kişi başı CO2 emisyonunu %75 oranında azaltır. Bir otobüs, 40 araçtan daha az CO2 üretir. Haftada 2 gün toplu taşıma kullanmak, yılda 1 ton CO2 tasarrufu sağlar!",
    impact: {
      co2Saved: "0.5 kg",
      waterSaved: "0 L",
      energySaved: "0 kWh",
      wastePrevented: "0 kg"
    },
    tips: [
      "Haftalık geçiş satın alın",
      "Saatleri önceden kontrol edin",
      "Okuma veya müzik dinleme zamanı olarak kullanın"
    ],
    examples: [
      "İşe otobüsle gitmek",
      "Alışverişe metro ile gitmek",
      "Şehir dışına tren ile gitmek"
    ],
    points: 15,
    coins: 8
  },

  {
    id: "transport-bike",
    title: "Bisiklet Kullanmak",
    category: "transport",
    difficulty: "medium",
    description: "Yakın mesafelerde bisiklet kullanarak sıfır emisyon sağlayın",
    info: "Bisiklet kullanmak tamamen temiz ve sağlıklı bir ulaşım yöntemidir. Haftada 3 gün bisiklet kullanmak, yılda 1.5 ton CO2 tasarrufu sağlar. Ayrıca kalp sağlığını %20 oranında iyileştirir!",
    impact: {
      co2Saved: "0.3 kg",
      waterSaved: "0 L",
      energySaved: "0 kWh",
      wastePrevented: "0 kg"
    },
    tips: [
      "Bisiklet yollarını kullanın",
      "Emniyet ekipmanı takın",
      "Hava durumuna uygun kıyafet giyin"
    ],
    examples: [
      "Komşu mahalleye bisikletle gitmek",
      "Parkta bisiklet turları",
      "İşe bisikletle gitmek"
    ],
    points: 18,
    coins: 10
  },
];

export function getTaskInfo(taskId: string): TaskInfo | undefined {
  return taskInfoDatabase.find(t => t.id === taskId);
}

export function getTasksByCategory(category: string): TaskInfo[] {
  return taskInfoDatabase.filter(t => t.category === category);
}
