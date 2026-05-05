/**
 * Görünmez Bağlantı Sistemi (Hidden Connection)
 * Her tasarrufun diğer kaynaklar üzerindeki etkisini gösterir
 * 
 * Örnek: 50 kWh elektrik tasarrufu = 200 litre görünmez su tasarrufu
 */

export interface HiddenConnection {
  primaryResource: string; // Birincil kaynak (enerji, su, geri dönüşüm)
  primaryAmount: number;
  primaryUnit: string;
  connections: {
    resource: string; // Bağlantılı kaynak
    amount: number;
    unit: string;
    emoji: string;
    explanation: string;
  }[];
  totalCO2Saved: number;
  environmentalImpact: string;
}

/**
 * Enerji Tasarrufu Çarpanları
 * 1 kWh elektrik tasarrufu = ?
 */
export const energyMultipliers = {
  water: 1.9, // litre (elektrik üretimi için gerekli su)
  co2: 0.5, // kg CO2 (elektrik üretimindeki karbon ayak izi)
  trees: 0.00015, // ağaç (CO2 absorpsiyonu için gereken ağaç sayısı)
  coal: 0.0004, // kg kömür (elektrik üretiminde kullanılan kömür)
};

/**
 * Su Tasarrufu Çarpanları
 * 1 litre su tasarrufu = ?
 */
export const waterMultipliers = {
  energy: 0.003, // kWh (su işleme ve taşınması için gereken enerji)
  co2: 0.0003, // kg CO2 (su işleme süreci)
  trees: 0.000000045, // ağaç
};

/**
 * Geri Dönüşüm Çarpanları
 * 1 kg plastik geri dönüşüm = ?
 */
export const recyclingMultipliers = {
  energy: 2.5, // kWh (yeni plastik üretiminde kullanılan enerji tasarrufu)
  water: 15, // litre (yeni plastik üretiminde kullanılan su tasarrufu)
  co2: 3.0, // kg CO2 (üretim süreci)
  oil: 1.5, // litre (petrol tasarrufu)
  trees: 0.0005, // ağaç
};

/**
 * Toplu Taşıma Çarpanları
 * 1 km toplu taşıma = ?
 */
export const transportMultipliers = {
  co2: 0.089, // kg CO2 (özel araçla karşılaştırıldığında tasarruf)
  energy: 0.15, // kWh
  water: 0.5, // litre
  oil: 0.04, // litre
};

/**
 * Enerji Tasarrufu için Görünmez Bağlantıları hesapla
 */
export function calculateEnergyConnections(
  kwh: number
): HiddenConnection {
  return {
    primaryResource: "Elektrik",
    primaryAmount: kwh,
    primaryUnit: "kWh",
    connections: [
      {
        resource: "Görünmez Su",
        amount: Math.round(kwh * energyMultipliers.water * 10) / 10,
        unit: "litre",
        emoji: "💧",
        explanation:
          "Elektrik üretimi için gereken su (soğutma, işleme vb.)",
      },
      {
        resource: "Karbon Ayak İzi",
        amount: Math.round(kwh * energyMultipliers.co2 * 100) / 100,
        unit: "kg CO₂",
        emoji: "🌍",
        explanation: "Elektrik üretimindeki karbon emisyonu",
      },
      {
        resource: "Kömür Tasarrufu",
        amount: Math.round(kwh * energyMultipliers.coal * 1000) / 1000,
        unit: "kg",
        emoji: "⛏️",
        explanation: "Elektrik üretiminde kullanılan kömür tasarrufu",
      },
      {
        resource: "Ağaç Eşdeğeri",
        amount: Math.round(kwh * energyMultipliers.trees * 100000) / 100000,
        unit: "ağaç",
        emoji: "🌳",
        explanation: "CO₂ absorpsiyonu için gereken ağaç sayısı",
      },
    ],
    totalCO2Saved: Math.round(kwh * energyMultipliers.co2 * 100) / 100,
    environmentalImpact: `${kwh} kWh elektrik tasarrufu yaparak, ${Math.round(kwh * energyMultipliers.water)} litre görünmez suyu kurtardın!`,
  };
}

/**
 * Su Tasarrufu için Görünmez Bağlantıları hesapla
 */
export function calculateWaterConnections(
  liters: number
): HiddenConnection {
  return {
    primaryResource: "Su",
    primaryAmount: liters,
    primaryUnit: "litre",
    connections: [
      {
        resource: "Enerji Tasarrufu",
        amount: Math.round(liters * waterMultipliers.energy * 1000) / 1000,
        unit: "kWh",
        emoji: "⚡",
        explanation: "Su işleme ve taşınması için gereken enerji tasarrufu",
      },
      {
        resource: "Karbon Ayak İzi",
        amount: Math.round(liters * waterMultipliers.co2 * 10000) / 10000,
        unit: "kg CO₂",
        emoji: "🌍",
        explanation: "Su işleme sürecindeki karbon emisyonu",
      },
      {
        resource: "Ağaç Eşdeğeri",
        amount: Math.round(liters * waterMultipliers.trees * 100000000) / 100000000,
        unit: "ağaç",
        emoji: "🌳",
        explanation: "CO₂ absorpsiyonu için gereken ağaç sayısı",
      },
    ],
    totalCO2Saved: Math.round(liters * waterMultipliers.co2 * 10000) / 10000,
    environmentalImpact: `${liters} litre su tasarrufu yaparak, ${Math.round(liters * waterMultipliers.energy * 1000) / 1000} kWh enerjiyi de kurtardın!`,
  };
}

/**
 * Geri Dönüşüm için Görünmez Bağlantıları hesapla
 */
export function calculateRecyclingConnections(
  kg: number
): HiddenConnection {
  return {
    primaryResource: "Geri Dönüşüm",
    primaryAmount: kg,
    primaryUnit: "kg",
    connections: [
      {
        resource: "Enerji Tasarrufu",
        amount: Math.round(kg * recyclingMultipliers.energy * 10) / 10,
        unit: "kWh",
        emoji: "⚡",
        explanation: "Yeni plastik üretiminde kullanılan enerji tasarrufu",
      },
      {
        resource: "Su Tasarrufu",
        amount: Math.round(kg * recyclingMultipliers.water),
        unit: "litre",
        emoji: "💧",
        explanation: "Yeni plastik üretiminde kullanılan su tasarrufu",
      },
      {
        resource: "Petrol Tasarrufu",
        amount: Math.round(kg * recyclingMultipliers.oil * 10) / 10,
        unit: "litre",
        emoji: "🛢️",
        explanation: "Yeni plastik üretiminde kullanılan petrol tasarrufu",
      },
      {
        resource: "Karbon Ayak İzi",
        amount: Math.round(kg * recyclingMultipliers.co2 * 100) / 100,
        unit: "kg CO₂",
        emoji: "🌍",
        explanation: "Üretim süreci karbon emisyonu",
      },
      {
        resource: "Ağaç Eşdeğeri",
        amount: Math.round(kg * recyclingMultipliers.trees * 100000) / 100000,
        unit: "ağaç",
        emoji: "🌳",
        explanation: "CO₂ absorpsiyonu için gereken ağaç sayısı",
      },
    ],
    totalCO2Saved: Math.round(kg * recyclingMultipliers.co2 * 100) / 100,
    environmentalImpact: `${kg} kg plastik geri dönüştürerek, ${Math.round(kg * recyclingMultipliers.energy * 10) / 10} kWh enerji ve ${Math.round(kg * recyclingMultipliers.water)} litre su tasarrufu sağladın!`,
  };
}

/**
 * Toplu Taşıma için Görünmez Bağlantıları hesapla
 */
export function calculateTransportConnections(
  km: number
): HiddenConnection {
  return {
    primaryResource: "Toplu Taşıma",
    primaryAmount: km,
    primaryUnit: "km",
    connections: [
      {
        resource: "Karbon Ayak İzi",
        amount: Math.round(km * transportMultipliers.co2 * 100) / 100,
        unit: "kg CO₂",
        emoji: "🌍",
        explanation: "Özel araçla karşılaştırıldığında CO₂ tasarrufu",
      },
      {
        resource: "Enerji Tasarrufu",
        amount: Math.round(km * transportMultipliers.energy * 100) / 100,
        unit: "kWh",
        emoji: "⚡",
        explanation: "Enerji tüketimi tasarrufu",
      },
      {
        resource: "Petrol Tasarrufu",
        amount: Math.round(km * transportMultipliers.oil * 100) / 100,
        unit: "litre",
        emoji: "🛢️",
        explanation: "Petrol tüketimi tasarrufu",
      },
      {
        resource: "Su Tasarrufu",
        amount: Math.round(km * transportMultipliers.water * 10) / 10,
        unit: "litre",
        emoji: "💧",
        explanation: "Petrol üretimi için gereken su tasarrufu",
      },
    ],
    totalCO2Saved: Math.round(km * transportMultipliers.co2 * 100) / 100,
    environmentalImpact: `${km} km toplu taşıma kullanarak, ${Math.round(km * transportMultipliers.co2 * 100) / 100} kg CO₂ ve ${Math.round(km * transportMultipliers.oil * 100) / 100} litre petrol tasarrufu sağladın!`,
  };
}

/**
 * Genel Görünmez Bağlantı Bilgisi
 */
export const hiddenConnectionInfo = {
  energy: {
    title: "⚡ Elektrik Tasarrufu",
    description:
      "1 kWh elektrik tasarrufu sadece enerji değil, aynı zamanda su, kömür ve karbon da tasarrufu demek",
    facts: [
      "1 kWh elektrik = 1.9 litre görünmez su",
      "1 kWh elektrik = 0.5 kg CO₂ tasarrufu",
      "1 kWh elektrik = 0.0004 kg kömür tasarrufu",
    ],
  },
  water: {
    title: "💧 Su Tasarrufu",
    description:
      "Suyu tasarrufu etmek sadece su değil, enerji ve karbon da tasarrufu demek",
    facts: [
      "1 litre su = 0.003 kWh enerji tasarrufu",
      "1 litre su = 0.0003 kg CO₂ tasarrufu",
      "Su işleme süreci enerji yoğun bir işlem",
    ],
  },
  recycling: {
    title: "♻️ Geri Dönüşüm",
    description:
      "Plastik geri dönüştürmek, yeni plastik üretiminde kullanılan tüm kaynakları tasarrufu demek",
    facts: [
      "1 kg plastik = 2.5 kWh enerji tasarrufu",
      "1 kg plastik = 15 litre su tasarrufu",
      "1 kg plastik = 1.5 litre petrol tasarrufu",
      "1 kg plastik = 3 kg CO₂ tasarrufu",
    ],
  },
  transport: {
    title: "🚌 Toplu Taşıma",
    description:
      "Toplu taşıma kullanmak, sadece CO₂ değil, petrol ve enerji de tasarrufu demek",
    facts: [
      "1 km toplu taşıma = 0.089 kg CO₂ tasarrufu",
      "1 km toplu taşıma = 0.04 litre petrol tasarrufu",
      "1 km toplu taşıma = 0.15 kWh enerji tasarrufu",
      "Toplu taşıma özel araçlardan 5x daha verimli",
    ],
  },
};
