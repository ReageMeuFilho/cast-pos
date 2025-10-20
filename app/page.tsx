import { PaymentQRGenerator } from "@/components/payment-qr-generator"
import { TransactionHistory } from "@/components/transaction-history"
import { BalanceCard } from "@/components/balance-card"
import { FarcasterUserBadge } from "@/components/farcaster-user-badge"
import { ConnectWalletButton } from "@/components/connect-wallet-button"
import { Coins, Vault } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Script from "next/script"

export default function HomePage() {
  return (
    <>
      <Script id="register-sw" strategy="afterInteractive">
        {`
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
              navigator.serviceWorker.register('/sw.js').then(
                (registration) => {
                  console.log('[v0] Service Worker registered:', registration.scope);
                },
                (error) => {
                  console.log('[v0] Service Worker registration failed:', error);
                }
              );
            });
          }
        `}
      </Script>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                  <Coins className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">Cast-POS</h1>
                  <p className="text-sm text-muted-foreground">Crypto Payment System</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link href="/treasury">
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Vault className="h-4 w-4" />
                    <span className="hidden sm:inline">Treasury</span>
                  </Button>
                </Link>
                <ConnectWalletButton />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <FarcasterUserBadge />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Left Column */}
            <div className="space-y-6">
              <BalanceCard />
              <PaymentQRGenerator />
            </div>

            {/* Right Column */}
            <div>
              <TransactionHistory />
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
