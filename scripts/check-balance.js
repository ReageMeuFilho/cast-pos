const hre = require("hardhat");

async function main() {
  const [signer] = await hre.ethers.getSigners();
  const address = await signer.getAddress();
  const balance = await hre.ethers.provider.getBalance(address);
  
  console.log("Wallet Address:", address);
  console.log("Balance:", hre.ethers.formatEther(balance), "ETH");
  
  if (balance === 0n) {
    console.log("\n⚠️  No ETH found! You need Arbitrum Sepolia ETH to deploy.");
    console.log("Get testnet ETH from: https://faucet.quicknode.com/arbitrum/sepolia");
  } else {
    console.log("\n✅ Wallet has ETH. Ready to deploy!");
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
