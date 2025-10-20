"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, TrendingUp, Loader2 } from "lucide-react"
import { useReadContract } from "wagmi"
import { formatUnits } from "viem"
import { CASTPOS_ABI } from "@/lib/contracts/castpos-abi"

const CASTPOS_CONTRACT = process.env.NEXT_PUBLIC_CASTPOS_CONTRACT as `0x${string}`

export function BalanceCard() {
  const { data: balance, isLoading } = useReadContract({
    address: CASTPOS_CONTRACT,
    abi: CASTPOS_ABI,
    functionName: "getBalance",
    query: {
      refetchInterval: 5000,
    },
  })

  const { data: stats } = useReadContract({
    address: CASTPOS_CONTRACT,
    abi: CASTPOS_ABI,
    functionName: "getStats",
    query: {
      refetchInterval: 5000,
    },
  })

  const formattedBalance = balance ? formatUnits(balance, 6) : "0.00"
  const totalPayments = stats ? stats[0].toString() : "0"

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
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Total Payments:</span>
            <span className="font-semibold">{totalPayments}</span>
          </div>
          {!isLoading && (
            <div className="flex items-center gap-1 text-sm text-primary">
              <TrendingUp className="h-4 w-4" />
              <span>Contract Balance (Live)</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
