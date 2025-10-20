"use client"

import { useEffect, useRef } from "react"
import sdk from "@farcaster/frame-sdk"

export function FarcasterReady() {
  const hasInitialized = useRef(false)

  useEffect(() => {
    if (hasInitialized.current) return
    hasInitialized.current = true

    const initializeSdk = async () => {
      try {
        // Initialize the SDK context
        await sdk.context

        // Signal that the app is ready
        sdk.actions.ready()

        console.log("[v0] Farcaster SDK initialized and ready signal sent")
      } catch (error) {
        console.error("[v0] Error initializing Farcaster SDK:", error)
      }
    }

    initializeSdk()
  }, [])

  return null
}
