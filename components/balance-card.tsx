"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, TrendingUp, Loader2 } from "lucide-react"
import { useAccount, useReadContract } from "wagmi"
import { formatUnits } from "viem"
import { USDC_CONTRACT_ADDRESS } from "@/lib/blockchain"

// ERC-20 ABI for balanceOf function
const ERC20_ABI = [
  {
    inputs: [{ name: "account", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const

export function BalanceCard() {
  const { address, isConnected } = useAccount()

  const { data: balance, isLoading } = useReadContract({
    address: USDC_CONTRACT_ADDRESS as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: {
      enabled: isConnected && !!address,
    },
  })

  const formattedBalance = balance ? formatUnits(balance, 6) : "0.00"

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Wallet className="h-5 w-5 text-primary" />
          Treasury Balance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            {isLoading ? (
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            ) : (
              <>
                <span className="text-4xl font-bold">${formattedBalance}</span>
                <span className="text-muted-foreground">USDC</span>
              </>
            )}
          </div>
          {!isConnected && <p className="text-sm text-muted-foreground">Connect wallet to view balance</p>}
          {isConnected && !isLoading && (
            <div className="flex items-center gap-1 text-sm text-primary">
              <TrendingUp className="h-4 w-4" />
              <span>Arbitrum Sepolia Testnet</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
