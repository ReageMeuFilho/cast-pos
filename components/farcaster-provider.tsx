"use client"

import { createContext, useContext, useEffect, useState, useRef, type ReactNode } from "react"
import { initFarcasterSDK, signalReady, type FarcasterContext } from "@/lib/farcaster"

const FarcasterSDKContext = createContext<FarcasterContext>({ isSDKLoaded: false })

export function FarcasterProvider({ children }: { children: ReactNode }) {
  const [context, setContext] = useState<FarcasterContext>({ isSDKLoaded: false })
  const hasInitialized = useRef(false)

  useEffect(() => {
    if (hasInitialized.current) return
    hasInitialized.current = true

    const initialize = async () => {
      try {
        const ctx = await initFarcasterSDK()
        setContext(ctx)

        setTimeout(() => {
          signalReady()
        }, 100)
      } catch (error) {
        console.error("[v0] Farcaster initialization error:", error)
      }
    }

    initialize()
  }, [])

  return <FarcasterSDKContext.Provider value={context}>{children}</FarcasterSDKContext.Provider>
}

export function useFarcaster() {
  return useContext(FarcasterSDKContext)
}
