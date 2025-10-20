"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowDownLeft, Clock } from "lucide-react"
import { useWatchContractEvent } from "wagmi"
import { formatUnits } from "viem"
import { CASTPOS_ABI } from "@/lib/contracts/castpos-abi"
import { useToast } from "@/hooks/use-toast"

const CASTPOS_CONTRACT = process.env.NEXT_PUBLIC_CASTPOS_CONTRACT as `0x${string}`

interface Transaction {
  id: string
  paymentId: bigint
  payer: string
  amount: string
  timestamp: number
  note: string
}

export function TransactionHistory() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const { toast } = useToast()

  useWatchContractEvent({
    address: CASTPOS_CONTRACT,
    abi: CASTPOS_ABI,
    eventName: "PaymentReceived",
    onLogs(logs) {
      logs.forEach((log) => {
        const { paymentId, payer, amount, timestamp, note } = log.args
        
        if (paymentId !== undefined && payer && amount && timestamp) {
          const newTx: Transaction = {
            id: `${paymentId}-${timestamp}`,
            paymentId,
            payer,
            amount: formatUnits(amount, 6),
            timestamp: Number(timestamp),
            note: note || "",
          }

          setTransactions((prev) => {
            const exists = prev.some((tx) => tx.id === newTx.id)
            if (exists) return prev
            return [newTx, ...prev].slice(0, 10)
          })

          toast({
            title: "Payment Received! 🎉",
            description: `${formatUnits(amount, 6)} USDC from ${payer.slice(0, 6)}...${payer.slice(-4)}`,
          })
        }
      })
    },
  })

  const formatTimestamp = (timestamp: number) => {
    const now = Date.now() / 1000
    const diff = now - timestamp
    
    if (diff < 60) return "Just now"
    if (diff < 3600) return `${Math.floor(diff / 60)} mins ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`
    return new Date(timestamp * 1000).toLocaleDateString()
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Transactions
        </CardTitle>
        <CardDescription>Live payment tracking from smart contract events</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No transactions yet</p>
              <p className="text-sm mt-2">Payments will appear here in real-time</p>
            </div>
          ) : (
            transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors animate-in fade-in-50 duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center bg-primary/10 text-primary">
                    <ArrowDownLeft className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium">Payment Received</div>
                    <div className="text-sm text-muted-foreground">
                      {tx.payer.slice(0, 6)}...{tx.payer.slice(-4)}
                    </div>
                    {tx.note && <div className="text-xs text-muted-foreground italic">{tx.note}</div>}
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="font-bold text-primary">+${tx.amount}</div>
                  <div className="flex items-center gap-2">
                    <Badge variant="default" className="text-xs">
                      completed
                    </Badge>
                    <span className="text-xs text-muted-foreground">{formatTimestamp(tx.timestamp)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
