# Testing Guide - Cast-POS with Smart Contract Integration

## Overview

Your Cast-POS application is now fully integrated with the smart contract! The frontend will show real-time payment updates from blockchain events.

## What's Integrated

✅ **Balance Card** - Shows contract balance (updates every 5 seconds)
✅ **Transaction History** - Listens to `PaymentReceived` events in real-time
✅ **Toast Notifications** - Pop-up alerts when payments are received
✅ **Live Statistics** - Total payments counter

## Testing the Complete Flow

### Step 1: Access the Application

The app is running at: **http://localhost:3000**

You should see:
- Treasury Balance card (showing contract balance)
- Total Payments counter
- Recent Transactions section (empty initially)
- Payment QR Generator

### Step 2: Make a Test Payment

To test the complete flow, you need to make a payment to the contract. Here's how:

#### Option A: Using Arbiscan (Easiest)

1. **Approve USDC Spending**
   - Go to USDC contract: https://sepolia.arbiscan.io/address/0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7#writeContract
   - Click "Connect to Web3" and connect your wallet
   - Find the `approve` function
   - Enter:
     - `spender`: `0x527A1e1d7aD8F317933D454eAFFD39E726052Fb5` (your contract)
     - `amount`: `100000000` (100 USDC with 6 decimals)
   - Click "Write" and confirm the transaction

2. **Make a Payment**
   - Go to your contract: https://sepolia.arbiscan.io/address/0x527A1e1d7aD8F317933D454eAFFD39E726052Fb5#writeContract
   - Click "Connect to Web3" (if not already connected)
   - Find the `receivePayment` function
   - Enter:
     - `amount`: `10000000` (10 USDC)
     - `note`: `"Test payment from Arbiscan"`
   - Click "Write" and confirm the transaction

3. **Watch the Magic! ✨**
   - Go back to your Cast-POS app (http://localhost:3000)
   - Within seconds, you should see:
     - 🎉 A toast notification: "Payment Received!"
     - Balance updated to show 10 USDC
     - New transaction in the history
     - Total Payments counter increased to 1

#### Option B: Using Hardhat Console

```bash
cd ~/repos/cast-pos
npx hardhat console --network arbitrumSepolia
```

Then run:
```javascript
// Get contracts
const CastPOS = await ethers.getContractFactory("CastPOS");
const castPOS = await CastPOS.attach("0x527A1e1d7aD8F317933D454eAFFD39E726052Fb5");

const USDC = await ethers.getContractAt(
  "IERC20",
  "0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7"
);

// Approve USDC
await USDC.approve(castPOS.target, ethers.parseUnits("100", 6));

// Make payment
await castPOS.receivePayment(
  ethers.parseUnits("10", 6),
  "Test payment from console"
);

// Check balance
const balance = await castPOS.getBalance();
console.log("Contract balance:", ethers.formatUnits(balance, 6), "USDC");
```

### Step 3: Verify Real-Time Updates

After making a payment, check that:

1. **Balance Card Updates**
   - Shows the new balance (10 USDC)
   - Total Payments shows "1"
   - Updates automatically every 5 seconds

2. **Transaction Appears**
   - New transaction shows in the history
   - Shows payer address (truncated)
   - Shows amount with "+" prefix
   - Shows timestamp ("Just now")
   - Shows your note if you added one

3. **Toast Notification**
   - Pop-up appears in the corner
   - Shows amount and payer address
   - Disappears after a few seconds

### Step 4: Make Multiple Payments

Try making several payments to test:
- Different amounts
- Different notes
- Multiple payments in quick succession

Watch how the UI updates in real-time!

## What You Should See

### Before Any Payments
```
Treasury Balance: $0.00 USDC
Total Payments: 0
Recent Transactions: "No transactions yet"
```

### After First Payment (10 USDC)
```
Treasury Balance: $10.00 USDC
Total Payments: 1
Recent Transactions:
  ✅ Payment Received
     From: 0x3cE6...8e9
     +$10.00
     Just now
```

### After Multiple Payments
```
Treasury Balance: $35.00 USDC
Total Payments: 3
Recent Transactions:
  ✅ Payment #3: +$15.00 (Just now)
  ✅ Payment #2: +$10.00 (2 mins ago)
  ✅ Payment #1: +$10.00 (5 mins ago)
```

## Troubleshooting

### "No transactions yet" - Payments Not Showing

**Possible Causes:**
1. Transaction hasn't been confirmed yet (wait 10-30 seconds)
2. WebSocket connection issue
3. Wrong network selected in wallet

**Solutions:**
- Refresh the page
- Check browser console for errors (F12)
- Verify you're on Arbitrum Sepolia
- Check transaction on Arbiscan to confirm it succeeded

### Balance Shows $0.00

**Possible Causes:**
1. No payments made yet
2. Contract address not set correctly
3. RPC connection issue

**Solutions:**
- Verify `.env` has `NEXT_PUBLIC_CASTPOS_CONTRACT=0x527A1e1d7aD8F317933D454eAFFD39E726052Fb5`
- Check browser console for errors
- Try refreshing the page

### "Insufficient funds" Error

**Possible Causes:**
1. Not enough USDC in wallet
2. Not enough ETH for gas

**Solutions:**
- Get test USDC from a faucet
- Get more Arbitrum Sepolia ETH

### Transaction Fails

**Possible Causes:**
1. Didn't approve USDC spending first
2. Insufficient USDC balance
3. Gas limit too low

**Solutions:**
- Always approve USDC before making payment
- Check USDC balance on Arbiscan
- Increase gas limit in wallet

## Testing Checklist

Use this checklist to verify everything works:

- [ ] App loads at http://localhost:3000
- [ ] Balance card shows "$0.00 USDC"
- [ ] Total Payments shows "0"
- [ ] Transaction history shows "No transactions yet"
- [ ] Approve USDC spending on Arbiscan
- [ ] Make first test payment (10 USDC)
- [ ] Toast notification appears
- [ ] Balance updates to "$10.00 USDC"
- [ ] Total Payments updates to "1"
- [ ] Transaction appears in history
- [ ] Transaction shows correct amount
- [ ] Transaction shows payer address
- [ ] Transaction shows timestamp
- [ ] Make second payment (different amount)
- [ ] Second transaction appears
- [ ] Balance updates correctly
- [ ] Total Payments increments
- [ ] Transactions are sorted (newest first)
- [ ] Refresh page - data persists from contract
- [ ] Multiple tabs show same data

## Advanced Testing

### Test Event Listening

Open browser console (F12) and watch for:
```
New payment: {
  paymentId: 0n,
  payer: "0x3cE6Cc178A98Ab7cCb27e0E9B03fF6385E08E8e9",
  amount: 10000000n,
  timestamp: 1729305600n,
  note: "Test payment"
}
```

### Test Real-Time Updates

1. Open app in two browser tabs
2. Make a payment in one tab
3. Watch both tabs update simultaneously

### Test Different Payment Amounts

Try these amounts to test formatting:
- Small: 0.01 USDC (`10000`)
- Medium: 10 USDC (`10000000`)
- Large: 1000 USDC (`1000000000`)

### Test Payment Notes

Try different notes:
- Short: "Test"
- Long: "This is a longer payment note to test display"
- Special chars: "Payment #123 - $10.00"
- Empty: "" (should work fine)

## Performance Notes

- **Balance Updates**: Every 5 seconds automatically
- **Event Listening**: Real-time (instant when transaction confirms)
- **Transaction History**: Keeps last 10 transactions in memory
- **Toast Duration**: 5 seconds

## Next Steps

After successful testing:

1. **Deploy to Production**
   - Build the app: `pnpm run build`
   - Deploy to Vercel or similar
   - Update environment variables

2. **Get Real USDC**
   - For mainnet, use real USDC
   - Update contract address
   - Get security audit first!

3. **Add More Features**
   - Withdrawal interface
   - Payment filtering
   - Export transaction history
   - Analytics dashboard

## Support

If you encounter issues:

1. **Check Browser Console** (F12)
   - Look for error messages
   - Check network requests

2. **Check Arbiscan**
   - Verify transactions succeeded
   - Check contract events
   - View transaction logs

3. **Check Environment**
   - Verify `.env` file is correct
   - Ensure contract address is set
   - Confirm RPC URL is working

4. **Restart Dev Server**
   ```bash
   # Kill the server (Ctrl+C)
   # Restart
   cd ~/repos/cast-pos
   pnpm run dev
   ```

## Contract Information

- **Contract Address**: `0x527A1e1d7aD8F317933D454eAFFD39E726052Fb5`
- **Network**: Arbitrum Sepolia
- **Chain ID**: 421614
- **USDC Address**: `0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7`
- **Explorer**: https://sepolia.arbiscan.io/address/0x527A1e1d7aD8F317933D454eAFFD39E726052Fb5

## Quick Links

- **App**: http://localhost:3000
- **Contract on Arbiscan**: https://sepolia.arbiscan.io/address/0x527A1e1d7aD8F317933D454eAFFD39E726052Fb5
- **USDC on Arbiscan**: https://sepolia.arbiscan.io/address/0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7
- **Arbitrum Faucet**: https://faucet.quicknode.com/arbitrum/sepolia

---

**Ready to test?** Start with Step 2 and make your first payment! 🚀
