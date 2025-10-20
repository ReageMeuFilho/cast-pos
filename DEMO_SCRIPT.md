# Cast-POS Demo Script (2 Minutes)

## Introduction (15 seconds)

"Hi everyone, I'm [Your Name] and I built Cast-POS - a point-of-sale system that turns any Farcaster mini-app into a crypto payment terminal. Let me show you how it works and what's happening behind the scenes with the smart contract."

---

## Part 1: Live Demo (45 seconds)

### Merchant Side (20 seconds)

"This is the merchant dashboard. Right now my balance is zero and I have no transactions."

*[Show dashboard at http://localhost:3000]*

"Let's say I'm selling a coffee for $10. I enter the amount here..."

*[Type "10" in the amount field]*

"...and click Generate. Instantly, I get a QR code."

*[Click Generate button, show QR code]*

"This QR code contains all the payment information encoded in a standard Ethereum format called EIP-681."

### Customer Side (25 seconds)

"Now the customer opens their MetaMask mobile wallet and scans this QR code."

*[Open MetaMask mobile, tap scan icon, scan QR code]*

"MetaMask immediately recognizes this as a smart contract transaction. It shows:
- The contract address we're calling
- The function: receivePayment
- The amount: 10 USDC
- The network: Arbitrum Sepolia"

*[Show MetaMask transaction screen]*

"Customer taps Confirm, and watch what happens..."

*[Tap Confirm]*

"Within 2-3 seconds - boom! Toast notification appears, balance updates to $10, and the transaction shows up in history with the timestamp and payer address. All in real-time, no refresh needed."

*[Show real-time updates on dashboard]*

---

## Part 2: Smart Contract Deep Dive (60 seconds)

### The Architecture (20 seconds)

"So what just happened behind the scenes? Let me show you the smart contract."

*[Open Arbiscan or show contract code]*

"The CastPOS contract is deployed at this address on Arbitrum Sepolia. It's a simple, secure contract with three main components:

1. **Payment Reception** - The receivePayment function
2. **Event Emission** - For real-time tracking
3. **Treasury Management** - For merchant withdrawals"

### The Payment Flow (40 seconds)

"Here's exactly what happened when the customer confirmed:

**Step 1: Transaction Broadcast**
The customer's wallet sent a transaction to Arbitrum Sepolia calling our contract's receivePayment function with two parameters: the amount in smallest units - 10 million for 10 USDC - and a note saying 'QR Payment'.

**Step 2: Smart Contract Execution**
The contract first validates the amount is greater than zero. Then it calls the USDC token contract's transferFrom function. This is why customers need to approve spending first - it allows our contract to pull tokens from their wallet.

**Step 3: State Updates**
Once the transfer succeeds, the contract:
- Creates a Payment record with the payer's address, amount, timestamp, and note
- Increments totalPaymentsReceived counter
- Adds to totalAmountReceived
- Stores everything in a mapping indexed by payment ID

**Step 4: Event Emission**
Finally, the contract emits a PaymentReceived event with all the payment details. This is crucial - it's how the frontend knows a payment happened.

**Step 5: Real-Time Frontend Update**
The frontend is subscribed to these events via WebSocket. The moment the event is emitted, our React component receives it, updates the state, shows the toast notification, and refreshes the balance. No polling, no delays - instant updates.

**Step 6: On-Chain Verification**
Everything is permanently recorded on Arbitrum's blockchain. You can verify any transaction on Arbiscan. Full transparency, full auditability."

---

## Closing (15 seconds)

"The beauty of this system is its simplicity. For the merchant: generate QR, receive payment, done. For the customer: scan, confirm, done. But underneath, we have a robust smart contract handling everything securely on-chain with real-time event-driven updates.

This is how we're bringing crypto payments to small businesses - making it as easy as sharing a QR code in a conversation. Thank you!"

---

## Key Points to Emphasize

✅ **Speed**: 2-3 second confirmation time
✅ **Simplicity**: Just scan and confirm
✅ **Real-time**: Instant updates via events
✅ **Transparency**: Everything on-chain
✅ **Security**: Smart contract handles all logic
✅ **No middlemen**: Direct wallet-to-contract
✅ **Social-first**: Built for Farcaster mini-apps

---

## Technical Terms to Define (If Asked)

- **EIP-681**: Standard format for encoding Ethereum transactions in URLs
- **transferFrom**: ERC-20 function that lets contracts move tokens on behalf of users (requires approval)
- **Events**: Blockchain logs that allow off-chain applications to react to on-chain actions
- **WebSocket**: Real-time communication protocol for instant updates
- **Arbitrum**: Layer 2 scaling solution for Ethereum (faster, cheaper)
- **USDC**: Stablecoin pegged to US dollar (1 USDC = $1)

---

## Backup Slides/Info (If Demo Fails)

- Show pre-recorded video
- Walk through contract code on GitHub
- Show transaction on Arbiscan
- Explain architecture diagram
- Show test results from Hardhat

---

## Q&A Preparation

**Q: What if the customer doesn't have USDC?**
A: For testnet, we deployed a mock USDC token they can mint. For mainnet, they'd need real USDC or we could add multi-currency support.

**Q: What about gas fees?**
A: On Arbitrum, gas fees are typically under $0.01 per transaction. Much cheaper than credit card fees.

**Q: How do you handle refunds?**
A: Currently not implemented in MVP, but the contract owner can send tokens back. We'd add a dedicated refund function post-hackathon.

**Q: Is this secure?**
A: Yes - we use OpenZeppelin's audited contracts, ReentrancyGuard for protection, and the contract is fully open source for review.

**Q: Can this work on mainnet?**
A: Absolutely. Just change the USDC address to the real one and deploy to Arbitrum mainnet. Everything else stays the same.

**Q: How does this integrate with Farcaster?**
A: The app is a PWA that works as a Farcaster mini-app. Merchants can share QR codes as casts, and customers can pay without leaving the social experience.
