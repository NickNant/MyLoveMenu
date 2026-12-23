import type { Metadata, Viewport } from 'next';
import { Noto_Serif_Thai, Noto_Sans_Thai, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const notoSerifThai = Noto_Serif_Thai({
  subsets: ['thai', 'latin'],
  weight: ['700'],
  variable: '--font-noto-serif-thai',
  display: 'swap',
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans-thai',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'สั่งอาหาร & ชำระเงิน — พอใจ คาเฟ่',
  description: 'ระบบสแกน QR สั่งอาหารประจำโต๊ะ เลือกเมนูตามหมวดหมู่ ส่งออเดอร์เข้าครัว และชำระเงินด้วยพร้อมเพย์ Thai QR Payment',
  openGraph: {
    title: 'สั่งอาหาร & ชำระเงิน — พอใจ คาเฟ่',
    description: 'ระบบสแกน QR สั่งอาหารประจำโต๊ะ เลือกเมนูตามหมวดหมู่ ส่งออเดอร์เข้าครัว และชำระเงินด้วยพร้อมเพย์ Thai QR Payment',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'สั่งอาหาร & ชำระเงิน — พอใจ คาเฟ่',
    description: 'ระบบสแกน QR สั่งอาหารประจำโต๊ะ เลือกเมนูตามหมวดหมู่ ส่งออเดอร์เข้าครัว และชำระเงินด้วยพร้อมเพย์ Thai QR Payment',
  },
};

export const viewport: Viewport = {
  themeColor: '#142450',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="th"
      className={`${notoSerifThai.variable} ${notoSansThai.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-light-surface text-light-on-surface font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
