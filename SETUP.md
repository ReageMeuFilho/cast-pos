# Cast-POS Setup Guide

## Overview

Cast-POS is a crypto payment system that allows you to accept USDC payments via QR codes with built-in treasury management. The application is designed to work as a Progressive Web App (PWA) and can be installed on mobile devices for a native app-like experience.

## Features

- **Payment QR Code Generation**: Generate QR codes for USDC payments on Arbitrum Sepolia
- **Wallet Integration**: Connect with MetaMask or Coinbase Wallet
- **Transaction History**: Track all incoming payments
- **Treasury Management**: View analytics and manage withdrawals
- **Farcaster Integration**: Works as a Farcaster mini-app
- **PWA Support**: Install on mobile devices for offline access
- **Multi-Device Support**: Use on multiple phones simultaneously

## Prerequisites

- Node.js (v18 or higher)
- pnpm package manager
- MetaMask or Coinbase Wallet browser extension (for wallet connection)

## Installation

1. **Navigate to the project directory**:
   ```bash
   cd ~/repos/cast-pos
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Start the development server**:
   ```bash
   pnpm run dev
   ```

4. **Access the application**:
   Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
cast-pos/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Home page with QR generator
│   ├── layout.tsx           # Root layout with providers
│   ├── globals.css          # Global styles
│   └── treasury/            # Treasury management page
├── components/              # React components
│   ├── payment-qr-generator.tsx    # QR code generation
│   ├── transaction-history.tsx     # Transaction list
│   ├── balance-card.tsx            # Balance display
│   ├── connect-wallet-button.tsx   # Wallet connection
│   ├── treasury-overview.tsx       # Treasury dashboard
│   ├── withdrawal-form.tsx         # Withdrawal interface
│   └── ui/                         # Reusable UI components
├── lib/                     # Utility libraries
│   ├── blockchain.ts        # Blockchain utilities
│   ├── farcaster.ts         # Farcaster SDK integration
│   ├── wagmi-config.ts      # Wallet configuration
│   └── utils.ts             # Helper functions
├── public/                  # Static assets
│   ├── manifest.json        # PWA manifest
│   ├── sw.js               # Service worker
│   └── icons/              # App icons
└── package.json            # Dependencies

```

## Configuration

### Blockchain Settings

The application is configured to use Arbitrum Sepolia testnet by default. You can modify these settings in `lib/blockchain.ts`:

- **Chain ID**: 421614 (Arbitrum Sepolia)
- **USDC Contract**: 0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7
- **RPC URL**: https://sepolia-rollup.arbitrum.io/rpc

### Environment Variables (Optional)

You can create a `.env.local` file to override default settings:

```env
NEXT_PUBLIC_CHAIN_ID=421614
NEXT_PUBLIC_USDC_ADDRESS=0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7
NEXT_PUBLIC_ARBITRUM_SEPOLIA_RPC=https://sepolia-rollup.arbitrum.io/rpc
```

## Using the Application

### Generating Payment QR Codes

1. Enter the payment amount in USDC
2. Click "Generate" to create a QR code
3. Customer scans the QR code with their wallet app
4. Payment is sent to your configured wallet address

### Connecting a Wallet

1. Click "Connect Wallet" in the top right
2. Choose MetaMask or Coinbase Wallet
3. Approve the connection in your wallet
4. Your balance will be displayed

### Managing Treasury

1. Click the "Treasury" button in the header
2. View your total balance and revenue analytics
3. Use the withdrawal form to transfer funds
4. Monitor transaction history

## Multi-Phone Setup

To use Cast-POS on multiple phones simultaneously:

1. **Deploy the application** (see Deployment section below)
2. **Access from each phone**: Open the deployed URL on each device
3. **Install as PWA**: 
   - On iOS: Tap Share → Add to Home Screen
   - On Android: Tap menu → Install app
4. **Connect wallet**: Each device can connect to the same or different wallets
5. **Generate QR codes**: Each phone can independently generate payment QR codes

All devices will share the same payment address, making it easy to accept payments from multiple locations.

## Deployment

### Option 1: Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project in Vercel
3. Deploy with default settings
4. Access your app at the provided URL

### Option 2: Manual Build

```bash
# Build the application
pnpm run build

# Start production server
pnpm run start
```

## PWA Installation

The application can be installed as a Progressive Web App:

1. Open the app in a mobile browser
2. Look for the "Install" prompt
3. Follow the installation instructions
4. The app will be added to your home screen

## Troubleshooting

### Dependencies Installation Issues

If you encounter peer dependency warnings during installation, they are expected and won't affect functionality. The application has been tested and works correctly.

### Wallet Connection Issues

- Ensure you have MetaMask or Coinbase Wallet installed
- Make sure you're on the Arbitrum Sepolia network
- Try refreshing the page and reconnecting

### QR Code Not Generating

- Verify you've entered a valid amount greater than 0
- Check your browser console for any errors
- Ensure JavaScript is enabled

## Development Commands

```bash
# Start development server
pnpm run dev

# Build for production
pnpm run build

# Start production server
pnpm run start

# Run linter
pnpm run lint
```

## Technology Stack

- **Framework**: Next.js 15.2.4
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4.1
- **Wallet Integration**: Wagmi + Viem
- **Blockchain**: Arbitrum Sepolia
- **Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **QR Codes**: qrcode.react

## Security Notes

- This is a testnet application using Arbitrum Sepolia
- Never share your private keys or seed phrases
- Always verify transaction details before confirming
- For production use, ensure proper security audits

## Support

For issues or questions:
- Check the browser console for error messages
- Review the transaction history for payment status
- Ensure your wallet is properly connected and funded

## License

This project is private and proprietary.
