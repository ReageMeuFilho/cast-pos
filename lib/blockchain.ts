// Blockchain utilities for Cast-POS
import { formatUnits, parseUnits } from "viem"

export const ARBITRUM_SEPOLIA_CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 421614
export const USDC_CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_USDC_ADDRESS || "0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7"
export const ARBITRUM_SEPOLIA_RPC =
  process.env.NEXT_PUBLIC_ARBITRUM_SEPOLIA_RPC || "https://sepolia-rollup.arbitrum.io/rpc"

// Base Sepolia testnet configuration
// export const BASE_SEPOLIA_CHAIN_ID = 84532
// export const USDC_CONTRACT_ADDRESS = "0x036CbD53842c5426634e7929541eC2318f3dCF7e" // Base Sepolia USDC

// EIP-681 QR code format generator
export function generatePaymentURI(
  recipientAddress: string,
  amount: string,
  chainId: number = ARBITRUM_SEPOLIA_CHAIN_ID,
): string {
  // Convert amount to smallest unit (6 decimals for USDC)
  const amountInSmallestUnit = parseUnits(amount, 6)

  // EIP-681 format: ethereum:<contract_address>@<chain_id>/transfer?address=<recipient>&uint256=<amount>
  return `ethereum:${USDC_CONTRACT_ADDRESS}@${chainId}/transfer?address=${recipientAddress}&uint256=${amountInSmallestUnit}`
}

// Format USDC amount for display
export function formatUSDC(amount: bigint): string {
  return formatUnits(amount, 6)
}

// Parse USDC amount from string
export function parseUSDC(amount: string): bigint {
  return parseUnits(amount, 6)
}

// Validate Ethereum address
export function isValidAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address)
}
