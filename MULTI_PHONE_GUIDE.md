# Multi-Phone Setup Guide for Cast-POS

## Quick Start for Multiple Devices

This guide will help you set up Cast-POS on all your phones for simultaneous use.

## Prerequisites

- All phones should have a modern web browser (Chrome, Safari, or Firefox)
- Internet connection on all devices
- Optional: MetaMask or Coinbase Wallet app installed on phones

## Setup Steps

### 1. Access the Application

**Currently Running Locally:**
- The app is running at `http://localhost:3000`
- This is only accessible from this computer

**For Multi-Phone Access, You Need to:**
- Deploy the application to a hosting service (Vercel, Netlify, etc.)
- OR expose the local server to the internet temporarily

### 2. Deploy the Application (Recommended)

#### Option A: Deploy to Vercel (Free & Easy)

1. **Create a Vercel account** at https://vercel.com
2. **Install Vercel CLI**:
   ```bash
   pnpm install -g vercel
   ```
3. **Deploy from the project directory**:
   ```bash
   cd ~/repos/cast-pos
   vercel
   ```
4. **Follow the prompts** and get your deployment URL
5. **Share the URL** with all your phones

#### Option B: Use a Tunnel Service (Temporary Testing)

For quick testing without deployment:

```bash
# Install ngrok or similar
# Then expose port 3000
ngrok http 3000
```

This will give you a public URL that works on all devices.

### 3. Install on Each Phone

Once you have a public URL:

#### iOS (iPhone/iPad)
1. Open Safari and navigate to your app URL
2. Tap the **Share** button (square with arrow)
3. Scroll down and tap **Add to Home Screen**
4. Name it "Cast-POS" and tap **Add**
5. The app icon will appear on your home screen

#### Android
1. Open Chrome and navigate to your app URL
2. Tap the **menu** (three dots)
3. Tap **Install app** or **Add to Home Screen**
4. Confirm the installation
5. The app icon will appear on your home screen

### 4. Configure Each Device

On each phone:

1. **Open the installed app**
2. **Connect a wallet** (optional but recommended):
   - Tap "Connect Wallet"
   - Choose MetaMask or Coinbase Wallet
   - Approve the connection
3. **Test QR generation**:
   - Enter an amount (e.g., 10.00)
   - Tap "Generate"
   - Verify the QR code appears

### 5. Using Multiple Phones

**Each phone can:**
- Generate unique QR codes for different amounts
- Accept payments to the same wallet address
- View transaction history
- Access the treasury dashboard
- Work independently without internet (after initial load)

**Best Practices:**
- Keep all phones charged
- Ensure stable internet connection for real-time updates
- Use the same wallet address across all devices for unified tracking
- Check the treasury regularly to monitor total revenue

## Payment Flow

1. **Customer wants to pay**
2. **You enter the amount** on any available phone
3. **Generate QR code**
4. **Customer scans** with their wallet app
5. **Payment is sent** to your configured address
6. **Transaction appears** in history on all devices (after refresh)

## Troubleshooting

### Can't Access on Phone
- Verify the URL is correct
- Check that your phone is connected to the internet
- Try opening in an incognito/private window first

### QR Code Not Scanning
- Ensure good lighting
- Hold phone steady
- Try increasing screen brightness
- Verify the QR code is fully visible

### Wallet Won't Connect
- Make sure you have MetaMask or Coinbase Wallet installed
- Try disconnecting and reconnecting
- Clear browser cache and try again

### App Not Installing
- iOS: Must use Safari browser
- Android: Must use Chrome browser
- Check that you have storage space available

## Current Status

✅ Application is installed and running locally
✅ All dependencies are installed
✅ Development server is running on port 3000
✅ QR code generation tested and working
✅ Treasury page functional
✅ PWA manifest configured

⏳ **Next Step**: Deploy to make it accessible on all phones

## Deployment Commands

When you're ready to deploy:

```bash
# Navigate to project
cd ~/repos/cast-pos

# Build the application
pnpm run build

# Deploy to Vercel (easiest)
vercel

# OR deploy to Netlify
# Install Netlify CLI: pnpm install -g netlify-cli
# Then: netlify deploy --prod
```

## Support

If you encounter any issues:
1. Check the browser console for errors (F12 or Inspect)
2. Verify all phones are on the same network (if using local)
3. Ensure the deployment URL is accessible from all devices
4. Try clearing browser cache and reinstalling the PWA

## Security Reminders

- Never share your wallet private keys
- Always verify payment amounts before generating QR codes
- Keep your phones secure with passwords/biometrics
- Regularly backup your wallet recovery phrases
- This is a testnet application - use real funds with caution

## Additional Features

### Offline Mode
Once installed as a PWA, the app works offline for:
- Viewing transaction history
- Generating QR codes
- Accessing the treasury dashboard

Note: Real-time blockchain data requires internet connection.

### Farcaster Integration
The app is designed to work as a Farcaster mini-app:
- Can be launched from Farcaster
- Integrates with Farcaster user profiles
- Supports sharing payment links via casts

## Next Steps

1. **Deploy the application** to get a public URL
2. **Install on all phones** using the PWA installation steps
3. **Test payment flow** with a small test transaction
4. **Configure wallet** with your actual payment address
5. **Start accepting payments** from customers

---

**Ready to deploy?** Run `pnpm run build` followed by `vercel` to get started!
