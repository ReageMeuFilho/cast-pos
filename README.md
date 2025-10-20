# Cast-POS 🪙

A modern crypto Point-of-Sale (POS) system built for Web3. Accept USDC payments via QR codes with integrated Farcaster social features and comprehensive treasury management.

## ✨ Features

### 💳 Payment System
- **QR Code Payments** - Generate payment QR codes for customers to scan and pay
- **USDC Support** - Accept USDC payments on Arbitrum Sepolia testnet
- **EIP-681 Compliant** - Standard payment URI format for maximum compatibility
- **Transaction History** - Track all incoming payments in real-time

### 👤 Farcaster Integration
- **Social Authentication** - Connect via Farcaster for user identity
- **User Profiles** - Display Farcaster username, FID, and profile picture
- **Cast Sharing** - Share payment receipts directly to Farcaster

### 💰 Treasury Management
- **Overview Dashboard** - Monitor total balance and fund distribution
- **Analytics** - Track payment trends and statistics
- **Withdrawal System** - Secure fund withdrawal management
- **Real-time Balance** - Live USDC balance tracking via Web3

### 📱 Progressive Web App (PWA)
- **Installable** - Add to home screen on mobile and desktop
- **Offline Support** - Service Worker for offline functionality
- **Responsive Design** - Mobile-first, works on all devices
- **Native Feel** - App-like experience with manifest and icons

## 🛠️ Tech Stack

- **Framework**: Next.js 15.2.4 (App Router) + React 19
- **Blockchain**: Wagmi + Viem for Web3 interactions
- **Network**: Arbitrum Sepolia (testnet)
- **Social**: Farcaster Frame SDK
- **Styling**: Tailwind CSS v4 + Radix UI
- **State Management**: TanStack React Query
- **UI Components**: shadcn/ui component library
- **TypeScript**: Full type safety throughout

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm
- A Web3 wallet (MetaMask, Rainbow, etc.)
- Arbitrum Sepolia testnet ETH (for gas fees)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/cast-pos.git
cd cast-pos
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_CHAIN_ID=421614
NEXT_PUBLIC_USDC_ADDRESS=0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7
NEXT_PUBLIC_ARBITRUM_SEPOLIA_RPC=https://sepolia-rollup.arbitrum.io/rpc
```

4. Run the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage

### As a Merchant

1. **Connect Wallet** - Click "Connect Wallet" and select your Web3 wallet
2. **Generate QR Code** - Enter the payment amount and click "Generate"
3. **Customer Scans** - Customer scans the QR code with their Web3 wallet
4. **Receive Payment** - Payment appears in your transaction history
5. **Manage Treasury** - Visit the Treasury page to view analytics and withdraw funds

### As a Customer

1. Open your Web3 wallet app (MetaMask Mobile, Rainbow, etc.)
2. Scan the merchant's QR code
3. Confirm the payment amount and transaction
4. Wait for blockchain confirmation

## 🏗️ Project Structure

```
cast-pos/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Home page (POS interface)
│   └── treasury/            # Treasury management
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── payment-qr-generator.tsx
│   ├── transaction-history.tsx
│   ├── treasury-overview.tsx
│   └── ...
├── lib/                     # Utility functions
│   ├── blockchain.ts        # Web3 utilities
│   ├── farcaster.ts         # Farcaster SDK integration
│   └── wagmi-config.ts      # Wagmi configuration
├── hooks/                   # Custom React hooks
├── public/                  # Static assets
│   ├── manifest.json        # PWA manifest
│   └── sw.js               # Service worker
└── styles/                  # Global styles
```

## 🔧 Configuration

### Blockchain Configuration

The app is configured for Arbitrum Sepolia testnet. To change networks, update:

```typescript
// lib/blockchain.ts
export const ARBITRUM_SEPOLIA_CHAIN_ID = 421614
export const USDC_CONTRACT_ADDRESS = "0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7"
```

### Payment Address

Update your payment receiving address in:

```typescript
// components/payment-qr-generator.tsx
const paymentAddress = "YOUR_WALLET_ADDRESS"
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Self-hosted

## 🔐 Security Considerations

- Never commit `.env` files with private keys
- Use testnet for development and testing
- Implement proper authentication for treasury withdrawals
- Validate all transaction parameters
- Consider rate limiting for production use

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Web3 integration via [Wagmi](https://wagmi.sh/)
- Farcaster integration via [Farcaster Frame SDK](https://docs.farcaster.xyz/)

## 📞 Support

For questions and support, please open an issue on GitHub.

---

**Note**: This is a testnet application. For production use, ensure proper security audits, testing, and compliance with local regulations.

