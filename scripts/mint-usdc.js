const hre = require("hardhat");

async function main() {
  const mockUSDCAddress = "0x11156102a7cb41B90eBc238C37C4103A71C12Edb";
  
  const [signer] = await hre.ethers.getSigners();
  console.log("Minting USDC to:", signer.address);
  
  const mockUSDC = await hre.ethers.getContractAt("MockERC20", mockUSDCAddress);
  
  const mintAmount = hre.ethers.parseUnits("10000", 6);
  console.log("\nMinting 10,000 test USDC...");
  
  const tx = await mockUSDC.mint(signer.address, mintAmount);
  await tx.wait();
  
  const balance = await mockUSDC.balanceOf(signer.address);
  console.log("✅ Minted successfully!");
  console.log("Your balance:", hre.ethers.formatUnits(balance, 6), "USDC");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
