import type { Metadata } from "next";
import { Roboto, Patrick_Hand } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AmbientSound from "@/components/AmbientSound";

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-roboto',
});

const patrickHand = Patrick_Hand({
  weight: '400',
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-patrick-hand',
});

export const metadata: Metadata = {
  title: "Cà Phê Sài Gòn Xưa & Nay | Góc hẻm của người yêu cà phê vợt",
  description: "Khám phá hương vị cà phê sữa đá, bạc xỉu nồng nàn góc hẻm 200 Xóm Chiếu. Giao hàng nhanh tốc độ Sài Gòn.",
  keywords: ["cà phê vợt", "cà phê sài gòn", "ship cà phê quận 4", "bạc xỉu ngon"],
  openGraph: {
    title: "Cà Phê Sài Gòn Xưa & Nay",
    description: "Mang hương vị cà phê vợt truyền thống đến tận tay bạn.",
    type: "website",
    images: ['/images/hero-bg.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className={`${roboto.variable} ${patrickHand.variable} font-sans bg-gray-50 text-gray-900 relative`}>
        <Providers>
          <div className="fixed inset-0 pointer-events-none z-50 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <AmbientSound />
        </Providers>
      </body>
    </html>
  );
}
