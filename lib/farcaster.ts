"use client"

// Farcaster SDK integration utilities
export interface FarcasterUser {
  fid: number
  username: string
  displayName: string
  pfpUrl?: string
  custody?: string
}

export interface FarcasterContext {
  user?: FarcasterUser
  isSDKLoaded: boolean
}

let hasSignaledReady = false

// Check if running in Farcaster context
export function isFarcasterContext(): boolean {
  if (typeof window === "undefined") return false
  return window.parent !== window && window.location !== window.parent.location
}

// Initialize Farcaster SDK
export async function initFarcasterSDK(): Promise<FarcasterContext> {
  if (typeof window === "undefined") {
    return { isSDKLoaded: false }
  }

  try {
    // Check if Farcaster SDK is available
    const sdk = (window as any).farcaster

    if (sdk) {
      // Get user context from Farcaster
      const context = await sdk.context()

      return {
        user: context?.user
          ? {
              fid: context.user.fid,
              username: context.user.username,
              displayName: context.user.displayName,
              pfpUrl: context.user.pfpUrl,
              custody: context.user.custody,
            }
          : undefined,
        isSDKLoaded: true,
      }
    }

    return { isSDKLoaded: false }
  } catch (error) {
    console.error("[v0] Failed to initialize Farcaster SDK:", error)
    return { isSDKLoaded: false }
  }
}

// Send a cast (post) to Farcaster
export async function sendCast(text: string, embeds?: string[]): Promise<boolean> {
  try {
    const sdk = (window as any).farcaster
    if (!sdk) return false

    await sdk.actions.cast({
      text,
      embeds: embeds || [],
    })

    return true
  } catch (error) {
    console.error("[v0] Failed to send cast:", error)
    return false
  }
}

// Open external link in Farcaster
export async function openUrl(url: string): Promise<void> {
  try {
    const sdk = (window as any).farcaster
    if (sdk) {
      await sdk.actions.openUrl(url)
    } else {
      window.open(url, "_blank")
    }
  } catch (error) {
    console.error("[v0] Failed to open URL:", error)
    window.open(url, "_blank")
  }
}

export async function signalReady(): Promise<void> {
  if (typeof window === "undefined" || hasSignaledReady) return

  try {
    const sdk = (window as any).farcaster
    if (sdk?.actions?.ready) {
      hasSignaledReady = true
      await sdk.actions.ready()
      console.log("[v0] Farcaster SDK ready signal sent")
    }
  } catch (error) {
    console.error("[v0] Failed to signal ready:", error)
    hasSignaledReady = false
  }
}
