const hre = require("hardhat");

async function main() {
  console.log("Deploying Mock USDC token to Arbitrum Sepolia...");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer address:", deployer.address);

  const MockERC20 = await hre.ethers.getContractFactory("MockERC20");
  const mockUSDC = await MockERC20.deploy("Mock USDC", "USDC", 6);

  await mockUSDC.waitForDeployment();

  const tokenAddress = await mockUSDC.getAddress();
  
  console.log("\n✅ Mock USDC deployed successfully!");
  console.log("Token Address:", tokenAddress);
  
  console.log("\nMinting 10,000 USDC to deployer...");
  const mintAmount = hre.ethers.parseUnits("10000", 6);
  await mockUSDC.mint(deployer.address, mintAmount);
  
  const balance = await mockUSDC.balanceOf(deployer.address);
  console.log("Deployer balance:", hre.ethers.formatUnits(balance, 6), "USDC");
  
  console.log("\n📝 Save this token address!");
  console.log("You can mint more tokens anytime by calling:");
  console.log(`mockUSDC.mint(address, amount)`);
  
  return tokenAddress;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
