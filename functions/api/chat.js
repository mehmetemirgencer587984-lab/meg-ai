export async function onRequestPost({ request, env }) {
  try {
    if (!env.AI) return new Response(JSON.stringify({ error: "Yapay zekâ servisi henüz bağlanmamış. Cloudflare Pages ayarlarından AI binding eklenmeli." }), { status: 503, headers: { "content-type": "application/json; charset=utf-8" } });
    const body = await request.json();
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message || message.length > 8000) return new Response(JSON.stringify({ error: "Mesaj boş olamaz ve 8.000 karakteri geçemez." }), { status: 400, headers: { "content-type": "application/json; charset=utf-8" } });
    const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", { messages: [{ role: "system", content: "Sen MeG AI adlı yardımcı, nazik ve güvenilir bir Türkçe yapay zekâ asistanısın. Açık, doğru ve faydalı cevaplar ver; bilmediğin konularda bunu belirt." }, { role: "user", content: message }], max_tokens: 1200 });
    return new Response(JSON.stringify({ reply: result.response || result.result?.response || "Şu anda yanıt oluşturamadım." }), { headers: { "content-type": "application/json; charset=utf-8" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: "İstek işlenemedi. Biraz sonra tekrar dene." }), { status: 500, headers: { "content-type": "application/json; charset=utf-8" } });
  }
}