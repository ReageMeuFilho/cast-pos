"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowUpRight, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAccount, useWriteContract, useReadContract, useWaitForTransactionReceipt } from "wagmi"
import { parseUnits, formatUnits } from "viem"
import { USDC_CONTRACT_ADDRESS } from "@/lib/blockchain"

// ERC-20 ABI for transfer and balanceOf
const ERC20_ABI = [
  {
    inputs: [{ name: "account", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { name: "to", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    name: "transfer",
    outputs: [{ name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
] as const

export function WithdrawalForm() {
  const [amount, setAmount] = useState("")
  const [address, setAddress] = useState("")
  const { toast } = useToast()
  const { address: walletAddress, isConnected } = useAccount()

  const { data: balance } = useReadContract({
    address: USDC_CONTRACT_ADDRESS as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: walletAddress ? [walletAddress] : undefined,
    query: {
      enabled: isConnected && !!walletAddress,
    },
  })

  const { writeContract, data: hash, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  const maxBalance = balance ? Number.parseFloat(formatUnits(balance, 6)) : 0

  const handleWithdraw = async () => {
    if (!isConnected) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet first",
        variant: "destructive",
      })
      return
    }

    if (!amount || Number.parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount greater than 0",
        variant: "destructive",
      })
      return
    }

    if (Number.parseFloat(amount) > maxBalance) {
      toast({
        title: "Insufficient Balance",
        description: `Maximum withdrawal amount is $${maxBalance.toFixed(2)} USDC`,
        variant: "destructive",
      })
      return
    }

    if (!address || !address.startsWith("0x") || address.length !== 42) {
      toast({
        title: "Invalid Address",
        description: "Please enter a valid Ethereum address",
        variant: "destructive",
      })
      return
    }

    try {
      writeContract({
        address: USDC_CONTRACT_ADDRESS as `0x${string}`,
        abi: ERC20_ABI,
        functionName: "transfer",
        args: [address as `0x${string}`, parseUnits(amount, 6)],
      })

      toast({
        title: "Transaction Submitted",
        description: "Your withdrawal is being processed...",
      })
    } catch (error) {
      toast({
        title: "Transaction Failed",
        description: error instanceof Error ? error.message : "Failed to process withdrawal",
        variant: "destructive",
      })
    }
  }

  if (isSuccess) {
    toast({
      title: "Withdrawal Complete",
      description: `$${amount} USDC sent successfully!`,
    })
    setAmount("")
    setAddress("")
  }

  const handleMaxClick = () => {
    setAmount(maxBalance.toString())
  }

  const isProcessing = isPending || isConfirming

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ArrowUpRight className="h-5 w-5" />
          Withdraw Funds
        </CardTitle>
        <CardDescription>Transfer USDC from your treasury to any wallet</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="withdraw-amount">Amount (USDC)</Label>
          <div className="flex gap-2">
            <Input
              id="withdraw-amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="0.01"
              disabled={isProcessing || !isConnected}
            />
            <Button variant="outline" onClick={handleMaxClick} disabled={isProcessing || !isConnected}>
              Max
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">Available: ${maxBalance.toFixed(2)} USDC</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="withdraw-address">Destination Address</Label>
          <Input
            id="withdraw-address"
            type="text"
            placeholder="0x..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            disabled={isProcessing}
          />
          <p className="text-xs text-muted-foreground">Base network address</p>
        </div>

        <Button className="w-full" onClick={handleWithdraw} disabled={isProcessing || !isConnected}>
          {isProcessing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isConfirming ? "Confirming..." : "Processing..."}
            </>
          ) : (
            "Withdraw Funds"
          )}
        </Button>

        {!isConnected && <p className="text-sm text-center text-muted-foreground">Connect wallet to withdraw funds</p>}

        <div className="pt-4 border-t space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Network Fee</span>
            <span className="font-medium">~$0.05</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Processing Time</span>
            <span className="font-medium">~2 mins</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
