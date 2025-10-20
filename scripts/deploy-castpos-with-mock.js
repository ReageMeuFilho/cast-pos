const hre = require("hardhat");

async function main() {
  const mockUSDCAddress = "0x11156102a7cb41B90eBc238C37C4103A71C12Edb";
  
  console.log("Deploying CastPOS contract with Mock USDC...");
  console.log("Mock USDC Address:", mockUSDCAddress);

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer address:", deployer.address);

  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Deployer balance:", hre.ethers.formatEther(balance), "ETH");

  const CastPOS = await hre.ethers.getContractFactory("CastPOS");
  const castPOS = await CastPOS.deploy(mockUSDCAddress);

  await castPOS.waitForDeployment();

  const contractAddress = await castPOS.getAddress();
  
  console.log("\n✅ CastPOS deployed successfully!");
  console.log("Contract Address:", contractAddress);
  console.log("USDC Token:", mockUSDCAddress);
  console.log("\nView on Arbiscan:");
  console.log(`https://sepolia.arbiscan.io/address/${contractAddress}`);
  
  console.log("\n📝 Update your .env file:");
  console.log(`NEXT_PUBLIC_CASTPOS_CONTRACT=${contractAddress}`);
  
  return contractAddress;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
