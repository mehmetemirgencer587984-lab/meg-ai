"use client";

import { useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

export default function Home() {
  const [tab, setTab] = useState<"chat" | "image" | "document">("chat");
  const [messages, setMessages] = useState<Message[]>([]);
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);
  const [imagePrompt, setImagePrompt] = useState("");
  const [image, setImage] = useState("");
  const [docPrompt, setDocPrompt] = useState("");
  const [documentText, setDocumentText] = useState("");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function sendChat() {
    if (!prompt.trim() || busy) return;
    const next = [...messages, { role: "user" as const, content: prompt }];
    setMessages(next); setPrompt(""); setBusy(true); setError("");
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Bir hata oluştu.");
      setMessages([...next, { role: "assistant", content: d.text }]);
    } catch (e) { setError(e instanceof Error ? e.message : "Bağlantı hatası."); }
    finally { setBusy(false); }
  }

  async function makeDocument() {
    if (!docPrompt.trim() || busy) return;
    setBusy(true); setError(""); setDocumentText("");
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "document", messages: [{ role: "user", content: docPrompt }] }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Belge hazırlanamadı.");
      setDocumentText(d.text);
    } catch (e) { setError(e instanceof Error ? e.message : "Bağlantı hatası."); }
    finally { setBusy(false); }
  }

  async function makeImage() {
    if (!imagePrompt.trim() || busy) return;
    setBusy(true); setError(""); setImage("");
    try {
      const r = await fetch("/api/image", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: imagePrompt }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Görsel oluşturulamadı.");
      setImage(d.image);
    } catch (e) { setError(e instanceof Error ? e.message : "Bağlantı hatası."); }
    finally { setBusy(false); }
  }

  function downloadDocument() {
    const blob = new Blob([documentText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "MeG-AI-belge.txt"; a.click();
    URL.revokeObjectURL(url);
  }

  function readFile(file?: File) {
    if (!file) return;
    setFileName(file.name);
    if (file.type.startsWith("image/")) {
      const reader = new FileReader(); reader.onload = () => setImage(String(reader.result)); reader.readAsDataURL(file);
    } else {
      setError("Şimdilik görüntü dosyası yükleyebilirsin. PDF ve Word belge okuma özelliği sonraki aşamada eklenecek.");
    }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="logo">M</div><div><b>MeG AI</b><small>Akıllı asistanın</small></div></div>
        <button className={tab === "chat" ? "nav active" : "nav"} onClick={() => setTab("chat")}>✦　 Sohbet</button>
        <button className={tab === "image" ? "nav active" : "nav"} onClick={() => setTab("image")}>▧　 Görsel stüdyosu</button>
        <button className={tab === "document" ? "nav active" : "nav"} onClick={() => setTab("document")}>▤　 Belge hazırla</button>
        <div className="sideNote">Fikirlerini gerçeğe dönüştür.</div>
      </aside>
      <section className="main">
        <header><div className="mobileBrand">✦ MeG AI</div><span>Yapay zekâ çalışma alanı</span><div className="avatar">MG</div></header>
        {tab === "chat" && <div className="workspace">
          <div className="welcome"><div className="spark">✦</div><h1>Merhaba, ben MeG AI.</h1><p>Bugün senin için ne yapabilirim?</p></div>
          <div className="messages">{messages.map((m, i) => <div className={m.role === "user" ? "bubble user" : "bubble"} key={i}><b>{m.role === "user" ? "Sen" : "MeG AI"}</b><p>{m.content}</p></div>)}</div>
          {fileName && <div className="fileTag">Eklenen dosya: {fileName}</div>}
          <div className="composer"><button className="attach" onClick={() => fileRef.current?.click()} aria-label="Dosya ekle">＋</button><input ref={fileRef} type="file" accept="image/*" hidden onChange={e => readFile(e.target.files?.[0])}/><textarea value={prompt} onChange={e => setPrompt(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendChat(); } }} placeholder="MeG AI'ye bir şey sor..." /><button className="send" onClick={sendChat} disabled={busy}>↑</button></div>
          <small className="hint">Enter ile gönder · Shift + Enter ile yeni satır</small>
        </div>}
        {tab === "image" && <div className="toolPage"><div className="eyebrow">YARATICI STÜDYO</div><h1>Görsel oluştur</h1><p>Hayalindeki görseli tarif et veya cihazından bir görüntü yükle.</p><textarea className="largeInput" value={imagePrompt} onChange={e => setImagePrompt(e.target.value)} placeholder="Örn: Mor ve lacivert tonlarda, fütüristik bir yapay zekâ laboratuvarı..." /><button className="primary" disabled={busy} onClick={makeImage}>{busy ? "Hazırlanıyor..." : "✦ Görsel oluştur"}</button><button className="secondary" onClick={() => fileRef.current?.click()}>Görsel yükle</button><input ref={fileRef} type="file" accept="image/*" hidden onChange={e => readFile(e.target.files?.[0])}/>{image && <div className="imageResult"><img src={image} alt="MeG AI görsel sonucu"/><a href={image} download="meg-ai-gorsel.png">Görseli indir</a></div>}</div>}
        {tab === "document" && <div className="toolPage"><div className="eyebrow">BELGE ATÖLYESİ</div><h1>Belgeni hazırlayalım</h1><p>Ödev, rapor, dilekçe, proje veya yazı türünü ve istediğin ayrıntıları belirt.</p><textarea className="largeInput" value={docPrompt} onChange={e => setDocPrompt(e.target.value)} placeholder="Örn: Yenilenebilir enerji hakkında başlıkları, giriş, gelişme ve sonuç bölümleri olan 3 sayfalık bir araştırma raporu hazırla..." /><button className="primary" disabled={busy} onClick={makeDocument}>{busy ? "Belge hazırlanıyor..." : "▤ Belgeyi hazırla"}</button>{documentText && <div className="documentResult"><div className="docToolbar"><b>Hazırlanan belge</b><button onClick={downloadDocument}>↓ İndir (.txt)</button><button onClick={() => window.print()}>Yazdır / PDF</button></div><article>{documentText}</article></div>}</div>}
        {error && <div className="error">{error}</div>}
        <footer>MeG AI · Yapay zekâ ile üret, öğren ve keşfet.</footer>
      </section>
    </main>
  );
}