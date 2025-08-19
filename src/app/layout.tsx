import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ShowProvider } from "@/context/ShowContext";
import MultiplayerStatus from "@/components/MultiplayerStatus";
import Chat from "@/components/Chat";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fashion Show Scoring System",
  description: "ระบบลงคะแนนแฟชั่นโชว์ Beauty Beyond Disaster",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={inter.className}>
        <ShowProvider>
          <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-red-900">
            {children}
            <MultiplayerStatus />
            <Chat />
          </div>
        </ShowProvider>
      </body>
    </html>
  );
}
