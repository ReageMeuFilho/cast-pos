# CastPOS Smart Contract Deployment Guide

## Overview

The CastPOS smart contract is a simple payment receiver that accepts USDC payments and emits events for tracking. This guide will walk you through deploying the contract to Arbitrum Sepolia testnet.

## Contract Features

### Core Functionality
- **Receive Payments**: Accept USDC payments with optional notes
- **Event Emission**: Emit `PaymentReceived` events for every payment
- **Payment Tracking**: Store payment details (payer, amount, timestamp, note)
- **Withdrawal**: Owner can withdraw funds to any address
- **Statistics**: View total payments and amounts

### Events
```solidity
event PaymentReceived(
    uint256 indexed paymentId,
    address indexed payer,
    uint256 amount,
    uint256 timestamp,
    string note
);

event Withdrawal(
    address indexed recipient,
    uint256 amount,
    uint256 timestamp
);
```

### Main Functions
- `receivePayment(uint256 amount, string calldata note)` - Accept a payment
- `withdraw(address recipient, uint256 amount)` - Withdraw funds (owner only)
- `withdrawAll()` - Withdraw all funds to owner
- `getBalance()` - Get contract's USDC balance
- `getPayment(uint256 paymentId)` - Get payment details
- `getStats()` - Get total statistics

## Prerequisites

### 1. Get Arbitrum Sepolia ETH
You need ETH on Arbitrum Sepolia for gas fees:
- Visit [Arbitrum Sepolia Faucet](https://faucet.quicknode.com/arbitrum/sepolia)
- Or bridge from Sepolia ETH: [Arbitrum Bridge](https://bridge.arbitrum.io/)

### 2. Get Test USDC
The contract uses USDC at: `0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7`
- You can mint test USDC or get it from a faucet
- Make sure you have some USDC to test payments

### 3. Set Up Environment Variables
Create a `.env` file in the project root:

```bash
# Copy the example file
cp .env.example .env

# Edit with your values
nano .env
```

Required variables:
```env
PRIVATE_KEY=your_wallet_private_key_here
ARBITRUM_SEPOLIA_RPC=https://sepolia-rollup.arbitrum.io/rpc
ARBISCAN_API_KEY=your_arbiscan_api_key_here (optional, for verification)
```

**⚠️ Security Warning**: Never commit your `.env` file or share your private key!

## Deployment Steps

### Step 1: Compile the Contract

```bash
cd ~/repos/cast-pos
npx hardhat compile
```

You should see:
```
Compiled 9 Solidity files successfully
```

### Step 2: Deploy to Arbitrum Sepolia

```bash
npx hardhat run scripts/deploy.js --network arbitrumSepolia
```

Expected output:
```
Deploying CastPOS contract to Arbitrum Sepolia...
USDC Token Address: 0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7

✅ CastPOS deployed successfully!
Contract Address: 0x...
```

**Save the contract address!** You'll need it for the frontend.

### Step 3: Verify the Contract (Optional)

Verify on Arbiscan for transparency:

```bash
npx hardhat verify --network arbitrumSepolia <CONTRACT_ADDRESS> 0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7
```

### Step 4: Update Frontend Configuration

Update your `.env.local` file with the deployed contract address:

```env
NEXT_PUBLIC_CASTPOS_CONTRACT=<YOUR_DEPLOYED_CONTRACT_ADDRESS>
```

## Testing the Contract

### Using Hardhat Console

```bash
npx hardhat console --network arbitrumSepolia
```

Then in the console:
```javascript
const CastPOS = await ethers.getContractFactory("CastPOS");
const castPOS = await CastPOS.attach("YOUR_CONTRACT_ADDRESS");

// Check balance
await castPOS.getBalance();

// Get stats
await castPOS.getStats();
```

### Manual Testing

1. **Approve USDC Spending**:
   - Go to Arbiscan: https://sepolia.arbiscan.io/address/0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7
   - Connect your wallet
   - Call `approve(spender, amount)` with:
     - spender: Your CastPOS contract address
     - amount: 1000000000 (1000 USDC with 6 decimals)

2. **Make a Payment**:
   - Go to your CastPOS contract on Arbiscan
   - Call `receivePayment(amount, note)` with:
     - amount: 100000000 (100 USDC)
     - note: "Test payment"

3. **Check Events**:
   - View the transaction
   - Check the "Logs" tab
   - You should see a `PaymentReceived` event

## Contract Architecture

```
CastPOS Contract
├── USDC Token (immutable)
├── Owner (for withdrawals)
├── Payment Storage
│   ├── totalPaymentsReceived
│   ├── totalAmountReceived
│   └── payments mapping
└── Functions
    ├── receivePayment() - Accept payments
    ├── withdraw() - Owner withdraws
    ├── withdrawAll() - Owner withdraws all
    ├── getBalance() - View balance
    ├── getPayment() - View payment details
    └── getStats() - View statistics
```

## Integration with Frontend

### Update Payment QR Generator

The frontend needs to generate QR codes that call the contract's `receivePayment` function instead of direct USDC transfers.

Current flow:
```
Customer scans QR → Direct USDC transfer → Merchant wallet
```

New flow with contract:
```
Customer scans QR → Approve USDC → Call receivePayment() → Contract stores payment
```

### Listen to Events

You can listen to `PaymentReceived` events in real-time:

```typescript
import { ethers } from 'ethers';

const provider = new ethers.JsonRpcProvider(ARBITRUM_SEPOLIA_RPC);
const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);

contract.on("PaymentReceived", (paymentId, payer, amount, timestamp, note) => {
  console.log(`New payment #${paymentId}:`, {
    payer,
    amount: ethers.formatUnits(amount, 6),
    timestamp: new Date(timestamp * 1000),
    note
  });
});
```

## Troubleshooting

### Deployment Fails

**Error**: "Insufficient funds"
- **Solution**: Make sure you have enough Arbitrum Sepolia ETH for gas

**Error**: "Invalid USDC address"
- **Solution**: Verify the USDC contract address is correct

### Transaction Fails

**Error**: "USDC transfer failed"
- **Solution**: Make sure the payer has approved the contract to spend USDC

**Error**: "Amount must be greater than 0"
- **Solution**: Check that you're sending a positive amount

### Verification Fails

**Error**: "Already verified"
- **Solution**: The contract is already verified, no action needed

**Error**: "Invalid API key"
- **Solution**: Get an Arbiscan API key from https://arbiscan.io/myapikey

## Security Considerations

### Auditing
- This is a simple proof-of-concept contract
- For production use, get a professional security audit
- Test thoroughly on testnet before mainnet deployment

### Best Practices
- Never share your private key
- Use a hardware wallet for production deployments
- Set appropriate gas limits
- Monitor contract events for suspicious activity

### Upgradeability
- This contract is not upgradeable
- To add features, you'll need to deploy a new contract
- Consider using a proxy pattern for production

## Gas Costs (Estimated)

On Arbitrum Sepolia:
- **Deployment**: ~0.001 ETH
- **receivePayment()**: ~0.0001 ETH per transaction
- **withdraw()**: ~0.00005 ETH
- **withdrawAll()**: ~0.00005 ETH

## Next Steps

1. ✅ Deploy the contract to Arbitrum Sepolia
2. ✅ Verify the contract on Arbiscan
3. ⏳ Update frontend to use the contract
4. ⏳ Test the complete payment flow
5. ⏳ Monitor events and transactions
6. ⏳ Consider mainnet deployment (with audit)

## Useful Links

- **Arbitrum Sepolia Explorer**: https://sepolia.arbiscan.io/
- **Arbitrum Docs**: https://docs.arbitrum.io/
- **Hardhat Docs**: https://hardhat.org/docs
- **OpenZeppelin Contracts**: https://docs.openzeppelin.com/contracts/

## Support

For issues or questions:
- Check the Hardhat console output for detailed error messages
- Review transaction logs on Arbiscan
- Ensure all environment variables are set correctly
- Verify you have sufficient ETH and USDC for testing

## Contract Source Code

The contract source code is located at:
- `contracts/CastPOS.sol` - Main contract
- `contracts/MockERC20.sol` - Test token (for local testing)
- `scripts/deploy.js` - Deployment script
- `test/CastPOS.test.js` - Test suite

## Running Tests

```bash
# Run all tests
npx hardhat test

# Run with gas reporting
REPORT_GAS=true npx hardhat test

# Run specific test
npx hardhat test test/CastPOS.test.js
```

---

**Ready to deploy?** Make sure you have:
- ✅ Arbitrum Sepolia ETH in your wallet
- ✅ `.env` file configured with your private key
- ✅ Contract compiled successfully
- ✅ Deployment script ready

Run: `npx hardhat run scripts/deploy.js --network arbitrumSepolia`
