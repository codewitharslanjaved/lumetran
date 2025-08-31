import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import Sidebar from "./components/Sidebar";
import BottomBar from "./components/BottomBar";
import RightRail from "./components/RightRail";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Lumetran",
  description: "Lumetran My Personal Blogs",
};

const BACKGROUND_IMG = "/background.jpg";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Pure glassmorphism: only blurred background image, no color overlays */}
        <div className="fixed inset-0 -z-10 w-full h-full">
          <Image
            src={BACKGROUND_IMG}
            alt="Glassy abstract background"
            fill
            priority
            className="object-cover object-center blur-[5px] scale-110 select-none pointer-events-none transition-all duration-700"
            draggable="false"
            sizes="100vw"
          />
        </div>
        <div className="min-h-screen flex w-full relative items-start justify-center gap-2">
          <Sidebar />
          {/* Main Content Area */}
          <div className="min-h-screen flex items-center justify-center">
            <main className="w-3xl max-w-3xl h-[100vh] max-h-[90vh] max-[768px]:w-screen max-[768px]:max-h-[100vh] overflow-y-auto hide-scrollbar z-10 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl px-4 max-[600px]:px-1 pb-4">
              {children}
            </main>
          </div>
          {/* Right sidebar widgets (includes TOC on blog routes) */}
          <RightRail />
          <BottomBar />
        </div>
      </body>
    </html >
  );
}
