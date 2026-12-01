export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    const key = process.env.OPENAI_API_KEY;
    if (!key) return Response.json({ error: "OPENAI_API_KEY sunucu ayarlarına eklenmemiş." }, { status: 503 });
    if (!prompt || typeof prompt !== "string") return Response.json({ error: "Bir görsel açıklaması yaz." }, { status: 400 });

    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: "gpt-image-1", prompt, size: "1024x1024" })
    });
    const data = await response.json();
    if (!response.ok) return Response.json({ error: data.error?.message || "Görsel oluşturulamadı." }, { status: response.status });
    const b64 = data.data?.[0]?.b64_json;
    if (!b64) return Response.json({ error: "Görsel yanıtı alınamadı." }, { status: 502 });
    return Response.json({ image: `data:image/png;base64,${b64}` });
  } catch {
    return Response.json({ error: "Görsel oluşturulurken bir hata oluştu." }, { status: 500 });
  }
}