export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { messages, mode } = await req.json();
    const key = process.env.OPENAI_API_KEY;
    if (!key) return Response.json({ error: "OPENAI_API_KEY sunucu ayarlarına eklenmemiş." }, { status: 503 });

    const system = mode === "document"
      ? "Türkçe yanıt veren profesyonel bir belge hazırlama asistanısın. Kullanıcının istediği belgeyi başlıkları, bölümleri ve düzeniyle eksiksiz hazırla. Bilinmeyen bilgileri uydurma; yer tutucu kullan."
      : "Sen MeG AI adlı yardımcı asistansın. Türkçe, açık, doğru ve faydalı yanıt ver. Bilmediğin şeyleri uydurma.";

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: [{ role: "system", content: system }, ...(Array.isArray(messages) ? messages : [])],
        temperature: 0.7
      })
    });
    const data = await response.json();
    if (!response.ok) return Response.json({ error: data.error?.message || "Yapay zekâ isteği başarısız." }, { status: response.status });
    return Response.json({ text: data.choices?.[0]?.message?.content || "Yanıt alınamadı." });
  } catch {
    return Response.json({ error: "İstek işlenirken bir hata oluştu." }, { status: 500 });
  }
}