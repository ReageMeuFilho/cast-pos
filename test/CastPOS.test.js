const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CastPOS", function () {
  let castPOS;
  let mockUSDC;
  let owner;
  let payer;
  let recipient;

  beforeEach(async function () {
    [owner, payer, recipient] = await ethers.getSigners();

    const MockERC20 = await ethers.getContractFactory("MockERC20");
    mockUSDC = await MockERC20.deploy("Mock USDC", "USDC", 6);
    await mockUSDC.waitForDeployment();

    const CastPOS = await ethers.getContractFactory("CastPOS");
    castPOS = await CastPOS.deploy(await mockUSDC.getAddress());
    await castPOS.waitForDeployment();

    await mockUSDC.mint(payer.address, ethers.parseUnits("1000", 6));
  });

  describe("Deployment", function () {
    it("Should set the correct USDC token address", async function () {
      expect(await castPOS.usdcToken()).to.equal(await mockUSDC.getAddress());
    });

    it("Should set the correct owner", async function () {
      expect(await castPOS.owner()).to.equal(owner.address);
    });

    it("Should initialize with zero payments", async function () {
      expect(await castPOS.totalPaymentsReceived()).to.equal(0);
      expect(await castPOS.totalAmountReceived()).to.equal(0);
    });
  });

  describe("Receive Payment", function () {
    it("Should receive a payment and emit event", async function () {
      const amount = ethers.parseUnits("100", 6);
      const reference = "Order #123";

      await mockUSDC.connect(payer).approve(await castPOS.getAddress(), amount);

      await expect(castPOS.connect(payer).receivePayment(amount, reference))
        .to.emit(castPOS, "PaymentReceived")
        .withArgs(0, payer.address, amount, await ethers.provider.getBlock("latest").then(b => b.timestamp + 1), reference);

      expect(await castPOS.totalPaymentsReceived()).to.equal(1);
      expect(await castPOS.totalAmountReceived()).to.equal(amount);
    });

    it("Should store payment details correctly", async function () {
      const amount = ethers.parseUnits("50", 6);
      const reference = "Test Payment";

      await mockUSDC.connect(payer).approve(await castPOS.getAddress(), amount);
      await castPOS.connect(payer).receivePayment(amount, reference);

      const payment = await castPOS.getPayment(0);
      expect(payment.payer).to.equal(payer.address);
      expect(payment.amount).to.equal(amount);
      expect(payment.reference).to.equal(reference);
    });

    it("Should reject zero amount", async function () {
      await expect(
        castPOS.connect(payer).receivePayment(0, "Test")
      ).to.be.revertedWith("Amount must be greater than 0");
    });

    it("Should handle multiple payments", async function () {
      const amount1 = ethers.parseUnits("100", 6);
      const amount2 = ethers.parseUnits("200", 6);

      await mockUSDC.connect(payer).approve(await castPOS.getAddress(), amount1 + amount2);
      
      await castPOS.connect(payer).receivePayment(amount1, "Payment 1");
      await castPOS.connect(payer).receivePayment(amount2, "Payment 2");

      expect(await castPOS.totalPaymentsReceived()).to.equal(2);
      expect(await castPOS.totalAmountReceived()).to.equal(amount1 + amount2);
    });
  });

  describe("Withdrawal", function () {
    beforeEach(async function () {
      const amount = ethers.parseUnits("500", 6);
      await mockUSDC.connect(payer).approve(await castPOS.getAddress(), amount);
      await castPOS.connect(payer).receivePayment(amount, "Setup");
    });

    it("Should allow owner to withdraw", async function () {
      const withdrawAmount = ethers.parseUnits("100", 6);
      
      await expect(castPOS.withdraw(recipient.address, withdrawAmount))
        .to.emit(castPOS, "Withdrawal")
        .withArgs(recipient.address, withdrawAmount, await ethers.provider.getBlock("latest").then(b => b.timestamp + 1));

      expect(await mockUSDC.balanceOf(recipient.address)).to.equal(withdrawAmount);
    });

    it("Should allow owner to withdraw all", async function () {
      const balance = await castPOS.getBalance();
      
      await castPOS.withdrawAll();

      expect(await mockUSDC.balanceOf(owner.address)).to.equal(balance);
      expect(await castPOS.getBalance()).to.equal(0);
    });

    it("Should reject withdrawal from non-owner", async function () {
      const withdrawAmount = ethers.parseUnits("100", 6);
      
      await expect(
        castPOS.connect(payer).withdraw(recipient.address, withdrawAmount)
      ).to.be.revertedWithCustomError(castPOS, "OwnableUnauthorizedAccount");
    });

    it("Should reject withdrawal of more than balance", async function () {
      const balance = await castPOS.getBalance();
      const tooMuch = balance + ethers.parseUnits("1", 6);
      
      await expect(
        castPOS.withdraw(recipient.address, tooMuch)
      ).to.be.revertedWith("Insufficient balance");
    });
  });

  describe("View Functions", function () {
    it("Should return correct balance", async function () {
      const amount = ethers.parseUnits("250", 6);
      await mockUSDC.connect(payer).approve(await castPOS.getAddress(), amount);
      await castPOS.connect(payer).receivePayment(amount, "Test");

      expect(await castPOS.getBalance()).to.equal(amount);
    });

    it("Should return correct stats", async function () {
      const amount1 = ethers.parseUnits("100", 6);
      const amount2 = ethers.parseUnits("200", 6);

      await mockUSDC.connect(payer).approve(await castPOS.getAddress(), amount1 + amount2);
      await castPOS.connect(payer).receivePayment(amount1, "Payment 1");
      await castPOS.connect(payer).receivePayment(amount2, "Payment 2");

      const stats = await castPOS.getStats();
      expect(stats.totalPayments).to.equal(2);
      expect(stats.totalAmount).to.equal(amount1 + amount2);
      expect(stats.currentBalance).to.equal(amount1 + amount2);
    });
  });
});
