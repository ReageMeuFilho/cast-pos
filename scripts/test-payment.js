const hre = require("hardhat");

async function main() {
  const mockUSDCAddress = "0x11156102a7cb41B90eBc238C37C4103A71C12Edb";
  const castPOSAddress = "0x41E0b9D7750a34FD31E990EfA8a9ab0B7789F29F";
  
  const [signer] = await hre.ethers.getSigners();
  console.log("Testing with wallet:", signer.address);
  
  const mockUSDC = await hre.ethers.getContractAt("MockERC20", mockUSDCAddress);
  const castPOS = await hre.ethers.getContractAt("CastPOS", castPOSAddress);
  
  console.log("\n📊 Current Status:");
  const balance = await mockUSDC.balanceOf(signer.address);
  console.log("Your USDC balance:", hre.ethers.formatUnits(balance, 6), "USDC");
  
  const contractBalance = await castPOS.getBalance();
  console.log("Contract balance:", hre.ethers.formatUnits(contractBalance, 6), "USDC");
  
  const stats = await castPOS.getStats();
  console.log("Total payments:", stats[0].toString());
  
  console.log("\n💰 Step 1: Approving USDC...");
  const approveAmount = hre.ethers.parseUnits("1000", 6);
  const approveTx = await mockUSDC.approve(castPOSAddress, approveAmount);
  await approveTx.wait();
  console.log("✅ Approved 1000 USDC");
  
  console.log("\n💸 Step 2: Making payment...");
  const paymentAmount = hre.ethers.parseUnits("10", 6);
  const paymentTx = await castPOS.receivePayment(paymentAmount, "Test payment from script");
  const receipt = await paymentTx.wait();
  console.log("✅ Payment successful!");
  
  const event = receipt.logs.find(log => {
    try {
      const parsed = castPOS.interface.parseLog(log);
      return parsed.name === "PaymentReceived";
    } catch {
      return false;
    }
  });
  
  if (event) {
    const parsed = castPOS.interface.parseLog(event);
    console.log("\n🎉 Payment Event Details:");
    console.log("Payment ID:", parsed.args.paymentId.toString());
    console.log("Amount:", hre.ethers.formatUnits(parsed.args.amount, 6), "USDC");
    console.log("Payer:", parsed.args.payer);
    console.log("Note:", parsed.args.note);
  }
  
  console.log("\n📊 Updated Status:");
  const newBalance = await mockUSDC.balanceOf(signer.address);
  console.log("Your USDC balance:", hre.ethers.formatUnits(newBalance, 6), "USDC");
  
  const newContractBalance = await castPOS.getBalance();
  console.log("Contract balance:", hre.ethers.formatUnits(newContractBalance, 6), "USDC");
  
  const newStats = await castPOS.getStats();
  console.log("Total payments:", newStats[0].toString());
  
  console.log("\n✅ Test complete! Check your frontend at http://localhost:3000");
  console.log("You should see the payment appear in real-time!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
