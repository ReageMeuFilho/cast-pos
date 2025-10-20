const hre = require("hardhat");

async function main() {
  console.log("Deploying CastPOS contract to Arbitrum Sepolia...");

  const USDC_ADDRESS = "0xb893E3334D4Bd6C5ba8277Fd559e99Ed683A9FC7";
  
  console.log("USDC Token Address:", USDC_ADDRESS);

  const CastPOS = await hre.ethers.getContractFactory("CastPOS");
  const castPOS = await CastPOS.deploy(USDC_ADDRESS);

  await castPOS.waitForDeployment();

  const contractAddress = await castPOS.getAddress();
  
  console.log("\n✅ CastPOS deployed successfully!");
  console.log("Contract Address:", contractAddress);
  console.log("\nNext steps:");
  console.log("1. Update your frontend with this contract address");
  console.log("2. Verify the contract on Arbiscan (optional):");
  console.log(`   npx hardhat verify --network arbitrumSepolia ${contractAddress} ${USDC_ADDRESS}`);
  console.log("\n3. Test the contract:");
  console.log("   - Approve USDC spending for the contract");
  console.log("   - Call receivePayment() with amount and reference");
  console.log("   - Check events in the transaction logs");
  
  return contractAddress;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
