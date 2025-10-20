# QR Code Payment Guide

## How QR Code Payments Work

The Cast-POS QR code encodes a smart contract transaction that calls the `receivePayment` function on your deployed CastPOS contract. This ensures all payments are tracked with events and stored on-chain.

## Important: Two-Step Process

Because the contract uses `transferFrom` to pull USDC from the payer's wallet, the payer must first **approve** the contract to spend their USDC. This is a one-time setup per wallet.

### Step 1: Approve USDC Spending (One-Time Setup)

Before scanning any QR code, customers need to approve the CastPOS contract to spend their USDC:

**On Mobile MetaMask:**
1. Open MetaMask mobile app
2. Go to Browser tab
3. Navigate to: `https://sepolia.arbiscan.io/address/0x11156102a7cb41B90eBc238C37C4103A71C12Edb#writeContract`
4. Connect your wallet
5. Find the `approve` function
6. Enter:
   - `spender`: `0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F` (CastPOS contract)
   - `amount`: `1000000000` (1000 USDC - enough for many payments)
7. Confirm the transaction

**Alternative: Use the Test Script**
```bash
cd ~/repos/cast-pos
npx hardhat run scripts/test-payment.js --network arbitrumSepolia
```

This script automatically approves and makes a payment.

### Step 2: Scan QR Code and Pay

Once approved, customers can scan the QR code:

1. Open MetaMask mobile app
2. Tap the scan icon
3. Scan the QR code from the Cast-POS app
4. MetaMask will show the transaction details:
   - Contract: CastPOS (0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F)
   - Function: receivePayment
   - Amount: [specified amount]
5. Confirm the transaction

### What Happens Next

- ✅ Transaction is sent to Arbitrum Sepolia
- ✅ Contract emits `PaymentReceived` event
- ✅ Frontend receives event in real-time
- ✅ Toast notification appears
- ✅ Balance updates automatically
- ✅ Transaction appears in history

## Current QR Code Format

The QR code uses EIP-681 format:
```
ethereum:{contractAddress}@{chainId}/receivePayment?uint256={amount}&string=QR%20Payment
```

Example:
```
ethereum:0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F@421614/receivePayment?uint256=10000000&string=QR%20Payment
```

This tells MetaMask to:
- Connect to Arbitrum Sepolia (chain 421614)
- Call the `receivePayment` function on the CastPOS contract
- Pass the amount (10 USDC = 10000000 in smallest units)
- Add note "QR Payment"

## Troubleshooting

### "Invalid deeplink" Error
This means MetaMask couldn't parse the QR code URL. Make sure:
- You're using the latest version of MetaMask mobile
- The QR code was generated correctly
- You're on Arbitrum Sepolia network

### "Transfer amount exceeds balance" Error
The customer doesn't have enough USDC. They need to:
1. Get test USDC from a faucet
2. Or use the mock USDC token we deployed: `0x11156102a7cb41B90eBc238C37C4103A71C12Edb`

### "ERC20: insufficient allowance" Error
The customer hasn't approved the contract yet. They need to complete Step 1 above.

## Testing Locally

To test the complete flow:

1. **Start the app**: Already running at http://localhost:3000
2. **Generate a QR code**: Enter an amount and click Generate
3. **Make a test payment**:
   ```bash
   cd ~/repos/cast-pos
   npx hardhat run scripts/test-payment.js --network arbitrumSepolia
   ```
4. **Watch the frontend**: You'll see the payment appear in real-time!

## Deployed Contracts

- **Mock USDC**: `0x11156102a7cb41B90eBc238C37C4103A71C12Edb`
- **CastPOS Contract**: `0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F`
- **Network**: Arbitrum Sepolia (Chain ID: 421614)
- **Your Wallet**: `0x3cE6Cc178A98Ab7cCb27e0E9B03fF6385E08E8e9`

## Next Steps

For production use, consider:
1. Using real USDC on Arbitrum mainnet
2. Creating a simpler payment flow (direct transfers)
3. Adding a web interface for approvals
4. Implementing gasless transactions (meta-transactions)
