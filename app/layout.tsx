import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import { FarcasterReady } from "@/components/farcaster-ready"
import { WalletProvider } from "@/components/wallet-provider"
import { InstallPrompt } from "@/components/install-prompt"
import { OfflineIndicator } from "@/components/offline-indicator"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Cast-POS | Crypto Payment System",
  description: "Accept USDC payments via QR codes with built-in treasury management",
  generator: "v0.app",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Cast-POS",
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    "fc:miniapp": JSON.stringify({
      version: "next",
      imageUrl: "https://v0-pos-mini-app.vercel.app/preview-image.jpg",
      button: {
        title: "Launch Cast-POS",
        action: {
          type: "launch_frame",
          name: "Cast-POS",
          url: "https://v0-pos-mini-app.vercel.app",
          splashImageUrl: "https://v0-pos-mini-app.vercel.app/icon-192.jpg",
          splashBackgroundColor: "#10b981",
        },
      },
    }),
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icon-192.jpg" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#10b981" />
      </head>
      <body className={`font-sans antialiased`}>
        <WalletProvider>
          <FarcasterReady />
          {children}
          <InstallPrompt />
          <OfflineIndicator />
          <Toaster />
        </WalletProvider>
        <Analytics />
      </body>
    </html>
  )
}
