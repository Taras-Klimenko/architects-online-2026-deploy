import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AlertProvider } from "@/features/alerts";
import { TaskProvider } from "@/entities/task";
import { StoreProvider } from "./store/StoreProvider";
import { PwaRegister } from "@/shared/pwa/PwaRegister";

import UserProvider from "./UserProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Синий кит — Задачи и Чат",
  description: "Веб-приложение с задачами, счётчиками и чатом",
  applicationName: "Синий кит",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Синий кит",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0e3a8a" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <StoreProvider>
          <AlertProvider>
            <TaskProvider>
              <UserProvider>{children}</UserProvider>
            </TaskProvider>
          </AlertProvider>
        </StoreProvider>
        <PwaRegister />
      </body>
    </html>
  );
}
