import "./globals.css";

export const metadata = {
  title: "MeG AI",
  description: "Sohbet et, görsel oluştur, belge hazırla.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}