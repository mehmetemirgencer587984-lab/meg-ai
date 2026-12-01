# MeG AI

MeG AI, Cloudflare Pages ve Workers AI ile çalışan Türkçe yapay zekâ sohbet uygulamasıdır.

## Cloudflare Pages dağıtımı
- GitHub deposunu Cloudflare Pages'e bağla.
- Framework preset: None
- Build command: boş bırak
- Build output directory: public
- Root directory: boş bırak

Workers AI bağlantısı için Cloudflare Pages projesinde Settings > Functions > Workers AI bölümünden AI binding'i ekle (variable name: AI). Wrangler yapılandırması kullanılıyorsa wrangler.toml içindeki binding'i de kontrol et.

Uygulama /api/chat endpoint'ine istek gönderir ve @cf/meta/llama-3.1-8b-instruct modelini kullanır. Cloudflare Workers AI ücretsiz planında günlük kota vardır; sınırsız değildir. Modelin hesap/plan uygunluğu Cloudflare panelinde kontrol edilmelidir.

Bu sürüm canlı sohbet odaklıdır. Görsel üretme, ses ve PDF/Word dosyası okuma henüz ekli değildir.