"use client"

import { useFarcaster } from "@/components/farcaster-provider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { User } from "lucide-react"

export function FarcasterUserBadge() {
  const { user, isSDKLoaded } = useFarcaster()

  if (!isSDKLoaded || !user) {
    return null
  }

  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/50 border">
      <Avatar className="h-8 w-8">
        <AvatarImage src={user.pfpUrl || "/placeholder.svg"} alt={user.displayName} />
        <AvatarFallback>
          <User className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <span className="text-sm font-medium leading-none">{user.displayName}</span>
        <span className="text-xs text-muted-foreground">@{user.username}</span>
      </div>
      <Badge variant="secondary" className="ml-auto">
        FID: {user.fid}
      </Badge>
    </div>
  )
}
