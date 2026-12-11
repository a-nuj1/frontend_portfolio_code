import type { Metadata } from "next";
import { DM_Mono, Fredoka, Hubot_Sans } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const hubot = Hubot_Sans({ subsets: ["latin"], variable: "--font-hubot", display: "swap" });
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", weight: ["600", "700"], display: "swap" });
const dmMono = DM_Mono({ subsets: ["latin"], variable: "--font-dm-mono", weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  title: "Anuj Gupta — Full-stack developer",
  description:
    "Full-stack software developer in Noida. I build the software your business runs on: websites, booking platforms and web apps, shipped end to end.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${hubot.variable} ${fredoka.variable} ${dmMono.variable}`}>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
