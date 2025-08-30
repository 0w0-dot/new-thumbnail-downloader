import type { Metadata } from "next";
import "./globals.css";
import Navigation from "./components/Navigation";

export const metadata: Metadata = {
  title: "Thumbnail Downloader",
  description: "Download thumbnails from various platforms",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <div className="matrix-page">
          <Navigation />
          <main className="matrix-container">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
