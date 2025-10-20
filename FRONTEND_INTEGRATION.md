# Frontend Integration Guide for CastPOS Contract

## Overview

This guide explains how to integrate the CastPOS smart contract with your frontend application. The contract allows you to receive USDC payments with event tracking.

## Quick Start

### 1. Deploy the Contract

First, deploy the contract to Arbitrum Sepolia:

```bash
npx hardhat run scripts/deploy.js --network arbitrumSepolia
```

Save the contract address from the output.

### 2. Update Environment Variables

Add to your `.env.local`:

```env
NEXT_PUBLIC_CASTPOS_CONTRACT=0xYourContractAddressHere
```

### 3. Use the Contract in Your Frontend

The ABI is already available at `lib/contracts/castpos-abi.ts`.

## Payment Flow Comparison

### Current Flow (Direct USDC Transfer)
```
1. User enters amount
2. Generate QR with: ethereum:USDC_ADDRESS@chainId/transfer?address=RECIPIENT&uint256=AMOUNT
3. Customer scans and approves
4. USDC transferred directly to merchant
```

### New Flow (With Contract)
```
1. User enters amount
2. Customer approves USDC spending for contract
3. Customer calls receivePayment(amount, note)
4. Contract emits PaymentReceived event
5. Frontend listens to events and updates UI
```

## Implementation Options

### Option 1: Keep Current Direct Transfer (Simplest)

**Pros:**
- No contract deployment needed
- Simpler for customers (one transaction)
- Lower gas costs
- Already working

**Cons:**
- No on-chain payment tracking
- No event emission
- Can't add metadata to payments

**When to use:** For simple proof of concept or when you don't need on-chain tracking.

### Option 2: Use Contract for All Payments (Recommended for Production)

**Pros:**
- Full on-chain payment tracking
- Event emission for real-time updates
- Can add notes/metadata to payments
- Better for accounting and auditing

**Cons:**
- Requires two transactions (approve + pay)
- Slightly higher gas costs
- More complex UX

**When to use:** For production systems that need full tracking and auditability.

### Option 3: Hybrid Approach

**Pros:**
- Flexibility for different use cases
- Can optimize for gas costs
- Best of both worlds

**Implementation:**
- Use direct transfer for small payments
- Use contract for large payments or when notes are needed
- Let merchant choose per transaction

## Code Examples

### Reading Contract Data

```typescript
import { useReadContract } from 'wagmi';
import { CASTPOS_ABI } from '@/lib/contracts/castpos-abi';

function ContractBalance() {
  const { data: balance } = useReadContract({
    address: process.env.NEXT_PUBLIC_CASTPOS_CONTRACT as `0x${string}`,
    abi: CASTPOS_ABI,
    functionName: 'getBalance',
  });

  return (
    <div>
      Contract Balance: {balance ? formatUnits(balance, 6) : '0'} USDC
    </div>
  );
}
```

### Getting Payment Statistics

```typescript
import { useReadContract } from 'wagmi';
import { CASTPOS_ABI } from '@/lib/contracts/castpos-abi';

function PaymentStats() {
  const { data: stats } = useReadContract({
    address: process.env.NEXT_PUBLIC_CASTPOS_CONTRACT as `0x${string}`,
    abi: CASTPOS_ABI,
    functionName: 'getStats',
  });

  if (!stats) return null;

  const [totalPayments, totalAmount, currentBalance] = stats;

  return (
    <div>
      <p>Total Payments: {totalPayments.toString()}</p>
      <p>Total Amount: {formatUnits(totalAmount, 6)} USDC</p>
      <p>Current Balance: {formatUnits(currentBalance, 6)} USDC</p>
    </div>
  );
}
```

### Listening to Payment Events

```typescript
import { useWatchContractEvent } from 'wagmi';
import { CASTPOS_ABI } from '@/lib/contracts/castpos-abi';

function PaymentListener() {
  useWatchContractEvent({
    address: process.env.NEXT_PUBLIC_CASTPOS_CONTRACT as `0x${string}`,
    abi: CASTPOS_ABI,
    eventName: 'PaymentReceived',
    onLogs(logs) {
      logs.forEach((log) => {
        const { paymentId, payer, amount, timestamp, note } = log.args;
        console.log('New payment received:', {
          id: paymentId,
          from: payer,
          amount: formatUnits(amount, 6),
          time: new Date(Number(timestamp) * 1000),
          note,
        });
        
        // Update UI, show notification, etc.
        toast({
          title: 'Payment Received!',
          description: `${formatUnits(amount, 6)} USDC from ${payer.slice(0, 6)}...`,
        });
      });
    },
  });

  return null;
}
```

### Making a Payment (Customer Side)

```typescript
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';
import { CASTPOS_ABI } from '@/lib/contracts/castpos-abi';

function PaymentButton({ amount, note }: { amount: string; note: string }) {
  const { data: hash, writeContract } = useWriteContract();
  
  const { isLoading, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handlePayment = async () => {
    // First, customer needs to approve USDC spending
    // Then call receivePayment
    writeContract({
      address: process.env.NEXT_PUBLIC_CASTPOS_CONTRACT as `0x${string}`,
      abi: CASTPOS_ABI,
      functionName: 'receivePayment',
      args: [parseUnits(amount, 6), note],
    });
  };

  return (
    <button onClick={handlePayment} disabled={isLoading}>
      {isLoading ? 'Processing...' : 'Pay with USDC'}
    </button>
  );
}
```

### Withdrawing Funds (Merchant Side)

```typescript
import { useWriteContract } from 'wagmi';
import { parseUnits } from 'viem';
import { CASTPOS_ABI } from '@/lib/contracts/castpos-abi';

function WithdrawButton({ amount, recipient }: { amount: string; recipient: string }) {
  const { writeContract } = useWriteContract();

  const handleWithdraw = () => {
    writeContract({
      address: process.env.NEXT_PUBLIC_CASTPOS_CONTRACT as `0x${string}`,
      abi: CASTPOS_ABI,
      functionName: 'withdraw',
      args: [recipient as `0x${string}`, parseUnits(amount, 6)],
    });
  };

  return (
    <button onClick={handleWithdraw}>
      Withdraw {amount} USDC
    </button>
  );
}
```

## Updating Existing Components

### Update `payment-qr-generator.tsx`

You have two options:

**Option A: Keep current implementation (direct transfer)**
- No changes needed
- Simplest for users

**Option B: Use contract (with tracking)**
```typescript
// Change the QR code generation to call the contract
const qrCodeUrl = qrGenerated
  ? `ethereum:${CASTPOS_CONTRACT}@${chainId}/receivePayment?uint256=${parseUnits(amount, 6)}&string=${encodeURIComponent(note)}`
  : null;
```

### Update `transaction-history.tsx`

Add event listening:

```typescript
import { useWatchContractEvent } from 'wagmi';
import { CASTPOS_ABI } from '@/lib/contracts/castpos-abi';

export function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);

  useWatchContractEvent({
    address: process.env.NEXT_PUBLIC_CASTPOS_CONTRACT as `0x${string}`,
    abi: CASTPOS_ABI,
    eventName: 'PaymentReceived',
    onLogs(logs) {
      const newTransactions = logs.map(log => ({
        id: log.args.paymentId,
        from: log.args.payer,
        amount: formatUnits(log.args.amount, 6),
        timestamp: new Date(Number(log.args.timestamp) * 1000),
        note: log.args.note,
      }));
      
      setTransactions(prev => [...newTransactions, ...prev]);
    },
  });

  // Rest of component...
}
```

### Update `balance-card.tsx`

Show contract balance:

```typescript
import { useReadContract } from 'wagmi';
import { CASTPOS_ABI } from '@/lib/contracts/castpos-abi';

export function BalanceCard() {
  const { data: balance } = useReadContract({
    address: process.env.NEXT_PUBLIC_CASTPOS_CONTRACT as `0x${string}`,
    abi: CASTPOS_ABI,
    functionName: 'getBalance',
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contract Balance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">
          ${balance ? formatUnits(balance, 6) : '0.00'}
        </div>
      </CardContent>
    </Card>
  );
}
```

## Testing the Integration

### 1. Local Testing

```bash
# Start local Hardhat node
npx hardhat node

# In another terminal, deploy to local network
npx hardhat run scripts/deploy.js --network localhost

# Update .env.local with local contract address
# Start frontend
pnpm run dev
```

### 2. Testnet Testing

```bash
# Deploy to Arbitrum Sepolia
npx hardhat run scripts/deploy.js --network arbitrumSepolia

# Update .env.local with testnet contract address
# Test with real wallet on testnet
```

### 3. Test Checklist

- [ ] Contract deploys successfully
- [ ] Can read contract balance
- [ ] Can read payment statistics
- [ ] Events are emitted on payment
- [ ] Frontend receives and displays events
- [ ] Can withdraw funds (owner only)
- [ ] QR codes work correctly
- [ ] Transaction history updates in real-time

## Troubleshooting

### Contract Not Found
- Verify `NEXT_PUBLIC_CASTPOS_CONTRACT` is set correctly
- Check you're on the right network (Arbitrum Sepolia)
- Ensure contract is deployed

### Events Not Received
- Check WebSocket connection
- Verify event name matches ABI
- Ensure you're listening to the correct contract address

### Transaction Fails
- Customer must approve USDC spending first
- Check customer has enough USDC
- Verify gas settings

### Balance Shows Zero
- Contract needs to receive payments first
- Check you're calling the right function
- Verify contract address is correct

## Performance Considerations

### Event Polling vs WebSocket
- Use WebSocket for real-time updates
- Poll for historical data
- Cache results to reduce RPC calls

### Optimizing Gas Costs
- Batch multiple operations when possible
- Use `withdrawAll()` instead of multiple `withdraw()` calls
- Consider gas price optimization

### Caching Strategy
```typescript
const { data: balance } = useReadContract({
  address: CASTPOS_CONTRACT,
  abi: CASTPOS_ABI,
  functionName: 'getBalance',
  query: {
    refetchInterval: 10000, // Refetch every 10 seconds
    staleTime: 5000, // Consider data stale after 5 seconds
  },
});
```

## Security Best Practices

### Frontend Security
- Never expose private keys in frontend code
- Validate all user inputs
- Use environment variables for sensitive data
- Implement rate limiting for contract calls

### Contract Interaction
- Always check transaction status before updating UI
- Handle errors gracefully
- Show clear error messages to users
- Implement transaction confirmation dialogs

### User Experience
- Show loading states during transactions
- Display gas estimates before transactions
- Provide clear feedback on success/failure
- Allow users to cancel pending transactions

## Next Steps

1. **Choose your integration approach** (direct transfer vs contract)
2. **Deploy the contract** to Arbitrum Sepolia
3. **Update environment variables** with contract address
4. **Implement event listening** for real-time updates
5. **Test thoroughly** on testnet
6. **Update UI components** to show contract data
7. **Add error handling** and loading states
8. **Deploy to production** (with mainnet contract)

## Additional Resources

- [Wagmi Documentation](https://wagmi.sh/)
- [Viem Documentation](https://viem.sh/)
- [Arbitrum Documentation](https://docs.arbitrum.io/)
- [ERC-20 Token Standard](https://eips.ethereum.org/EIPS/eip-20)

## Support

For integration help:
- Check the contract ABI in `lib/contracts/castpos-abi.ts`
- Review example components above
- Test on local Hardhat network first
- Use Arbitrum Sepolia for testnet testing

---

**Ready to integrate?** Start with reading contract data, then add event listening, and finally implement payment functionality.
