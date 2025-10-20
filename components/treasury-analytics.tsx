"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3 } from "lucide-react"

export function TreasuryAnalytics() {
  const weeklyData = [
    { day: "Mon", amount: 120 },
    { day: "Tue", amount: 180 },
    { day: "Wed", amount: 150 },
    { day: "Thu", amount: 220 },
    { day: "Fri", amount: 280 },
    { day: "Sat", amount: 190 },
    { day: "Sun", amount: 160 },
  ]

  const maxAmount = Math.max(...weeklyData.map((d) => d.amount))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          Weekly Revenue
        </CardTitle>
        <CardDescription>Payment volume over the last 7 days</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {weeklyData.map((data) => (
            <div key={data.day} className="flex items-center gap-4">
              <div className="w-12 text-sm font-medium text-muted-foreground">{data.day}</div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <div
                    className="h-8 bg-primary rounded-md transition-all"
                    style={{ width: `${(data.amount / maxAmount) * 100}%` }}
                  />
                  <span className="ml-4 font-medium">${data.amount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Weekly Total</span>
            <span className="text-2xl font-bold">${weeklyData.reduce((sum, d) => sum + d.amount, 0)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
