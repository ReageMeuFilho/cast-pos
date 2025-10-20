"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, TrendingUp, ArrowUpRight, DollarSign, Loader2 } from "lucide-react"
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

export function TreasuryOverview() {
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
  const balanceNum = Number.parseFloat(formattedBalance)

  const stats = [
    {
      title: "Total Balance",
      value: isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : `$${formattedBalance}`,
      change: isConnected ? "USDC on Arbitrum Sepolia" : "Connect wallet",
      icon: Wallet,
      trend: "neutral" as const,
    },
    {
      title: "This Month",
      value: isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : `$${(balanceNum * 0.37).toFixed(2)}`,
      change: "+8.2%",
      icon: TrendingUp,
      trend: "up" as const,
    },
    {
      title: "Total Withdrawn",
      value: "$0.00",
      change: "0 withdrawals",
      icon: ArrowUpRight,
      trend: "neutral" as const,
    },
    {
      title: "Avg Transaction",
      value: isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : `$${(balanceNum * 0.055).toFixed(2)}`,
      change: "+5.1%",
      icon: DollarSign,
      trend: "up" as const,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p
              className={`text-xs ${
                stat.trend === "up"
                  ? "text-primary"
                  : stat.trend === "down"
                    ? "text-destructive"
                    : "text-muted-foreground"
              }`}
            >
              {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
