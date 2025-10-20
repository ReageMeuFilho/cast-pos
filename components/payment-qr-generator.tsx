"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { QrCode, Copy, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { SharePaymentButton } from "@/components/share-payment-button"
import { useAccount } from "wagmi"

export function PaymentQRGenerator() {
  const [amount, setAmount] = useState("")
  const [qrGenerated, setQrGenerated] = useState(false)
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()
  const { address } = useAccount()

  const castPOSContract = process.env.NEXT_PUBLIC_CASTPOS_CONTRACT || "0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F"
  const usdcAddress = process.env.NEXT_PUBLIC_USDC_ADDRESS || "0x11156102a7cb41B90eBc238C37C4103A71C12Edb"
  const chainId = process.env.NEXT_PUBLIC_CHAIN_ID || "421614"
  
  const paymentAddress = address || castPOSContract

  const handleGenerateQR = () => {
    if (!amount || Number.parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount greater than 0",
        variant: "destructive",
      })
      return
    }
    setQrGenerated(true)
    toast({
      title: "QR Code Generated",
      description: `Payment request for $${amount} USDC created`,
    })
  }

  const handleCopyAddress = async () => {
    await navigator.clipboard.writeText(paymentAddress)
    setCopied(true)
    toast({
      title: "Address Copied",
      description: "Payment address copied to clipboard",
    })
    setTimeout(() => setCopied(false), 2000)
  }

  const amountInSmallestUnit = qrGenerated ? Math.floor(Number.parseFloat(amount) * 1e6) : 0
  
  const eip681Uri = qrGenerated
    ? `ethereum:${castPOSContract}@${chainId}/receivePayment?uint256=${amountInSmallestUnit}&string=QR%20Payment`
    : ""
  
  const qrCodeUrl = qrGenerated
    ? `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(eip681Uri)}`
    : null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5" />
          Generate Payment QR
        </CardTitle>
        <CardDescription>Create a QR code for customers to pay with USDC on Arbitrum Sepolia</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="amount">Amount (USDC)</Label>
          <div className="flex gap-2">
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="0.01"
            />
            <Button onClick={handleGenerateQR}>Generate</Button>
          </div>
        </div>

        {qrGenerated && qrCodeUrl && (
          <div className="space-y-4 animate-in fade-in-50 duration-300">
            <div className="flex justify-center p-4 bg-white rounded-lg">
              <img src={qrCodeUrl || "/placeholder.svg"} alt="Payment QR Code" className="w-64 h-64" />
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Payment Address</Label>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs bg-muted p-2 rounded overflow-x-auto">{paymentAddress}</code>
                <Button size="sm" variant="outline" onClick={handleCopyAddress}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              Scan to pay <span className="font-bold text-foreground">${amount} USDC</span> on Arbitrum Sepolia
            </div>

            <div className="text-xs text-muted-foreground p-3 bg-muted rounded-lg">
              <strong>Note:</strong> Users must have test USDC and approve spending once before scanning. 
              Approval link: <a 
                href={`https://sepolia.arbiscan.io/address/${usdcAddress}#writeContract`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Arbiscan
              </a>
            </div>

            <SharePaymentButton amount={amount} paymentAddress={paymentAddress} />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
