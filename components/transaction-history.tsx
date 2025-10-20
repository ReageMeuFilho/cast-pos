"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowDownLeft, ArrowUpRight, Clock } from "lucide-react"

interface Transaction {
  id: string
  type: "incoming" | "outgoing"
  amount: string
  address: string
  timestamp: string
  status: "completed" | "pending"
}

// Mock transaction data
const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "incoming",
    amount: "125.50",
    address: "0x742d...0bEb",
    timestamp: "2 mins ago",
    status: "completed",
  },
  {
    id: "2",
    type: "incoming",
    amount: "89.99",
    address: "0x8f3a...2c4d",
    timestamp: "15 mins ago",
    status: "completed",
  },
  {
    id: "3",
    type: "outgoing",
    amount: "500.00",
    address: "0x1a2b...9f8e",
    timestamp: "1 hour ago",
    status: "completed",
  },
  {
    id: "4",
    type: "incoming",
    amount: "45.00",
    address: "0x9c7d...3e2f",
    timestamp: "3 hours ago",
    status: "pending",
  },
]

export function TransactionHistory() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Transactions
        </CardTitle>
        <CardDescription>Your latest payment activity on Arbitrum Sepolia</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockTransactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    tx.type === "incoming" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {tx.type === "incoming" ? (
                    <ArrowDownLeft className="h-5 w-5" />
                  ) : (
                    <ArrowUpRight className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <div className="font-medium">{tx.type === "incoming" ? "Received" : "Sent"}</div>
                  <div className="text-sm text-muted-foreground">{tx.address}</div>
                </div>
              </div>
              <div className="text-right space-y-1">
                <div className="font-bold">
                  {tx.type === "incoming" ? "+" : "-"}${tx.amount}
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={tx.status === "completed" ? "default" : "secondary"} className="text-xs">
                    {tx.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{tx.timestamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
