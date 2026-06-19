import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Yolkd Cooker — Perfect Eggs. Every Time.",
  description:
    "The Yolkd Cooker precision egg cooker reads the water, not the clock — soft, jammy, or hard, every egg lands exactly right. Free shipping, 30-day returns.",
  openGraph: {
    title: "Yolkd Cooker — Perfect Eggs. Every Time.",
    description:
      "Soft, jammy, or hard — every egg, exactly right. One dial. Six eggs. Zero guesswork.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="bg-cream text-charcoal antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
