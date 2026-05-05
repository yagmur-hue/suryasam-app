/**
 * PWA Download Service - Basit HTML indirme
 */

export async function downloadPWAAsZip() {
  try {
    const htmlContent = `<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#10b981">
    <meta name="description" content="Günlük hayatında çevre dostu alışkanlıklar kazanmanı hedefleyen oyunlaştırılmış dijital platform">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="Yaşam Asistanı">
    <title>Sürdürülebilir Yaşam Asistanı</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .container {
            background: white;
            border-radius: 20px;
            padding: 40px;
            max-width: 500px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.1);
            text-align: center;
        }
        .emoji { font-size: 80px; margin-bottom: 20px; animation: bounce 2s infinite; }
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
        h1 { color: #10b981; margin-bottom: 15px; font-size: 28px; }
        p { color: #666; margin-bottom: 20px; line-height: 1.6; }
        .features {
            background: #f0fdf4;
            border-radius: 12px;
            padding: 20px;
            margin: 20px 0;
            text-align: left;
        }
        .features li { margin: 10px 0; color: #333; }
        .btn {
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            margin-top: 20px;
            transition: transform 0.2s;
        }
        .btn:hover { transform: scale(1.05); }
        .info { font-size: 12px; color: #999; margin-top: 20px; }
        .redirect-btn {
            background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
            margin-left: 10px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="emoji">🌱</div>
        <h1>Sürdürülebilir Yaşam Asistanı</h1>
        <p>Çevre dostu alışkanlıklar kazanmak için tasarlanmış oyunlaştırılmış platform</p>
        
        <div class="features">
            <ul>
                <li>✅ Günlük görevler ve puan sistemi</li>
                <li>🎁 Ödüller ve Eco-Sync Coin</li>
                <li>🌱 Eternal Seed Cup büyüme</li>
                <li>🛴 QR kod ile scooter indirim</li>
                <li>👥 Sosyal paylaşım ve klanlar</li>
                <li>📱 Tüm cihazlarda çalışır</li>
            </ul>
        </div>

        <div>
            <button class="btn" onclick="installApp()">📱 Uygulamayı Yükle</button>
            <button class="btn redirect-btn" onclick="goToApp()">🚀 Uygulamaya Git</button>
        </div>
        <p class="info">Bu uygulama PWA (Progressive Web App) teknolojisi kullanır. Tüm cihazlarda sorunsuz çalışır.</p>
    </div>

    <script>
        // Service Worker kaydı
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('data:application/javascript,').catch(err => console.log('SW registration skipped'));
        }

        // Install prompt
        let deferredPrompt;
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
        });

        function installApp() {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then(choiceResult => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('User accepted the install prompt');
                    }
                    deferredPrompt = null;
                });
            } else {
                alert('Uygulamayı home screen\\'e eklemek için tarayıcı menüsünü kullanın');
            }
        }

        function goToApp() {
            window.location.href = 'https://surdurulebiri-7k2f6kqy.manus.space';
        }
    </script>
</body>
</html>`;

    // HTML dosyasını indir
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'surdurulebilir-yasam-asistani.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    console.log('[PWA] HTML dosyası başarıyla indirildi');
  } catch (error) {
    console.error('[PWA] İndirme hatası:', error);
    alert('Dosya indirilirken bir hata oluştu. Lütfen tekrar deneyin.');
  }
}
