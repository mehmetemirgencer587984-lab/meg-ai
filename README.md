# MeG AI

Türkçe yapay zekâ sohbeti, görsel üretme ve belge hazırlama web uygulaması.

## Kurulum
```bash
npm install
npm run dev
```

## Yapay zekâ bağlantısı
Sunucu ortam değişkenlerine `OPENAI_API_KEY` ekleyin. Anahtarı asla tarayıcı koduna veya GitHub deposuna koymayın.

- Sohbet ve belge hazırlama: OpenAI Chat Completions API
- Görsel üretme: OpenAI Images API

## Yayınlama
Projeyi Next.js destekleyen bir hosting servisine bağlayın ve `OPENAI_API_KEY` değerini hosting servisinin Environment Variables bölümüne ekleyin. Build komutu: `npm run build`.

## Notlar
Bu başlangıç sürümünde görsel dosyası yükleme/görüntüleme, görsel üretme, sohbet ve belge metni oluşturma bulunur. PDF/Word dosyalarını içe aktarıp okuma, ses ve web araştırması henüz eklenmemiştir. API kullanımı ücret doğurabilir.