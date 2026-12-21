import Script from "next/script";
import "./legacy.css";
import "./shop.css";
import "./site.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://www.abaeze.com"),
  title: { default: "ABAEZE — Band of Kings", template: "%s · ABAEZE" },
  description: "ABAEZE, the Band of Kings — a decentralized ownership economy powered by ABC, Abaeze Core. The chosen choose themselves.",
  icons: { icon: "/coin-192.png", apple: "/coin-192.png" },
  openGraph: { images: ["https://static.wixstatic.com/media/c11158_bab92690c3a94115a6e59508f42dcf53~mv2.png"] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
        <Script type="module" src="/js/cart-ui.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
