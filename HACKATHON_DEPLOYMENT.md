# Cast-POS Hackathon Deployment Guide

## Quick Summary

Cast-POS is a crypto payment system that uses QR codes for USDC payments on Arbitrum Sepolia. The app is fully integrated with smart contracts for real-time payment tracking.

## Deployed Contracts

- **Mock USDC Token**: `0x11156102a7cb41B90eBc238C37C4103A71C12Edb`
- **CastPOS Contract**: `0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F`
- **Network**: Arbitrum Sepolia (Chain ID: 421614)
- **Owner Wallet**: `0x3cE6Cc178A98Ab7cCb27e0E9B03fF6385E08E8e9`

## How It Works

1. **Merchant generates QR code** with payment amount
2. **Customer scans QR code** with mobile wallet (MetaMask, Coinbase Wallet, etc.)
3. **Smart contract receives payment** and emits event
4. **Frontend updates in real-time** showing balance, transaction history, and toast notification

## QR Code Format

The QR codes use EIP-681 format:
```
ethereum:0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F@421614/receivePayment?uint256={amount}&string=QR%20Payment
```

This tells the wallet to:
- Connect to Arbitrum Sepolia
- Call `receivePayment` function on CastPOS contract
- Pass the payment amount and note

## Testing Requirements

For testers to use the app, they need:

1. **MetaMask or Coinbase Wallet** with Arbitrum Sepolia network added
2. **Test USDC** - Mint from our mock token at `0x11156102a7cb41B90eBc238C37C4103A71C12Edb`
3. **One-time approval** - Approve CastPOS contract to spend USDC

### How to Get Test USDC

**Option 1: Mint from Contract (Easiest)**
```bash
# Run this script to mint 10,000 test USDC to your wallet
cd ~/repos/cast-pos
npx hardhat run scripts/mint-usdc.js --network arbitrumSepolia
```

**Option 2: Via Arbiscan**
1. Go to: https://sepolia.arbiscan.io/address/0x11156102a7cb41B90eBc238C37C4103A71C12Edb#writeContract
2. Connect wallet
3. Call `mint(address, amount)`:
   - address: Your wallet address
   - amount: `10000000000` (10,000 USDC)

### How to Approve USDC Spending

**Via Arbiscan:**
1. Go to: https://sepolia.arbiscan.io/address/0x11156102a7cb41B90eBc238C37C4103A71C12Edb#writeContract
2. Connect wallet
3. Call `approve(spender, amount)`:
   - spender: `0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F`
   - amount: `1000000000` (1000 USDC)

## Deploying to Vercel

To deploy for the hackathon:

```bash
cd ~/repos/cast-pos

# Install Vercel CLI
npm i -g vercel

# Build the app
pnpm run build

# Deploy
vercel --prod
```

The app will be live at a public URL that you can share with judges and testers.

## Environment Variables

Make sure these are set in your deployment:

```env
NEXT_PUBLIC_CHAIN_ID=421614
NEXT_PUBLIC_USDC_ADDRESS=0x11156102a7cb41B90eBc238C37C4103A71C12Edb
NEXT_PUBLIC_CASTPOS_CONTRACT=0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F
NEXT_PUBLIC_ARBITRUM_SEPOLIA_RPC=https://sepolia-rollup.arbitrum.io/rpc
```

## Features to Highlight

✅ **Real-time payment tracking** - Events are captured instantly
✅ **QR code payments** - Easy mobile wallet integration
✅ **Smart contract integration** - All payments recorded on-chain
✅ **PWA support** - Install on mobile devices
✅ **Transaction history** - View all payments with timestamps
✅ **Treasury management** - Owner can withdraw funds
✅ **Farcaster integration** - Works as a mini-app

## Demo Flow

1. **Show the dashboard** - Balance, stats, transaction history
2. **Generate a QR code** - Enter amount like $10
3. **Scan with mobile wallet** - Show MetaMask scanning
4. **Confirm transaction** - Show wallet confirmation
5. **Watch real-time update** - Toast notification, balance update, transaction appears

## Troubleshooting

### "Invalid deeplink" Error
- Make sure using latest MetaMask mobile
- Ensure on Arbitrum Sepolia network
- QR code format is correct (EIP-681)

### "Insufficient allowance" Error
- User needs to approve USDC spending first
- Follow approval steps above

### "Transfer amount exceeds balance" Error
- User needs test USDC
- Mint from mock USDC contract

## Contract Source Code

All contract code is in `contracts/`:
- `CastPOS.sol` - Main payment receiver
- `MockERC20.sol` - Test USDC token

Tests are in `test/CastPOS.test.js`

## Links

- **Frontend**: http://localhost:3000 (local) or your Vercel URL
- **CastPOS Contract**: https://sepolia.arbiscan.io/address/0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F
- **Mock USDC**: https://sepolia.arbiscan.io/address/0x11156102a7cb41B90eBc238C37C4103A71C12Edb
- **Arbitrum Sepolia Explorer**: https://sepolia.arbiscan.io/

## Support

For issues or questions during the hackathon, check:
- `QR_CODE_PAYMENT_GUIDE.md` - Detailed QR code usage
- `TESTING_GUIDE.md` - Complete testing instructions
- `DEPLOYMENT_SUCCESS.md` - Contract deployment details
