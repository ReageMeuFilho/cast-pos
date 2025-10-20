"use client"

import { Button } from "@/components/ui/button"
import { Share2 } from "lucide-react"
import { sendCast } from "@/lib/farcaster"
import { useToast } from "@/hooks/use-toast"
import { useFarcaster } from "@/components/farcaster-provider"

interface SharePaymentButtonProps {
  amount: string
  paymentAddress: string
}

export function SharePaymentButton({ amount, paymentAddress }: SharePaymentButtonProps) {
  const { isSDKLoaded } = useFarcaster()
  const { toast } = useToast()

  const handleShare = async () => {
    const castText = `💰 Payment Request: $${amount} USDC\n\nScan to pay on Arbitrum Sepolia:\n${paymentAddress}`

    const success = await sendCast(castText)

    if (success) {
      toast({
        title: "Shared to Farcaster",
        description: "Payment request posted to your feed",
      })
    } else {
      toast({
        title: "Share Failed",
        description: "Could not share to Farcaster",
        variant: "destructive",
      })
    }
  }

  if (!isSDKLoaded) {
    return null
  }

  return (
    <Button variant="outline" onClick={handleShare} className="w-full gap-2 bg-transparent">
      <Share2 className="h-4 w-4" />
      Share on Farcaster
    </Button>
  )
}
