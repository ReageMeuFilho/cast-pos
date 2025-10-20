import { TreasuryOverview } from "@/components/treasury-overview"
import { WithdrawalForm } from "@/components/withdrawal-form"
import { TreasuryAnalytics } from "@/components/treasury-analytics"
import { ConnectWalletButton } from "@/components/connect-wallet-button"
import { ArrowLeft, Vault } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function TreasuryPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                <Vault className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Treasury Management</h1>
                <p className="text-sm text-muted-foreground">Manage your funds and withdrawals</p>
              </div>
            </div>
            <ConnectWalletButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            <TreasuryOverview />
            <TreasuryAnalytics />
          </div>

          {/* Right Column - 1/3 width */}
          <div>
            <WithdrawalForm />
          </div>
        </div>
      </main>
    </div>
  )
}
