// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title CastPOS
 * @dev Simple Payment Receiver contract for Cast-POS system
 * Receives USDC payments and emits events for tracking
 */
contract CastPOS is Ownable, ReentrancyGuard {
    IERC20 public immutable usdcToken;
    
    uint256 public totalPaymentsReceived;
    uint256 public totalAmountReceived;
    
    struct Payment {
        address payer;
        uint256 amount;
        uint256 timestamp;
        string note;
    }
    
    mapping(uint256 => Payment) public payments;
    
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
    
    constructor(address _usdcToken) Ownable(msg.sender) {
        require(_usdcToken != address(0), "Invalid USDC address");
        usdcToken = IERC20(_usdcToken);
    }
    
    /**
     * @dev Receive a payment in USDC
     * @param amount Amount of USDC to pay (in smallest unit, 6 decimals)
     * @param note Optional note string for the payment
     */
    function receivePayment(uint256 amount, string calldata note) external nonReentrant {
        require(amount > 0, "Amount must be greater than 0");
        
        bool success = usdcToken.transferFrom(msg.sender, address(this), amount);
        require(success, "USDC transfer failed");
        
        uint256 paymentId = totalPaymentsReceived;
        
        payments[paymentId] = Payment({
            payer: msg.sender,
            amount: amount,
            timestamp: block.timestamp,
            note: note
        });
        
        totalPaymentsReceived++;
        totalAmountReceived += amount;
        
        emit PaymentReceived(
            paymentId,
            msg.sender,
            amount,
            block.timestamp,
            note
        );
    }
    
    /**
     * @dev Withdraw USDC to a specified address (owner only)
     * @param recipient Address to receive the USDC
     * @param amount Amount of USDC to withdraw
     */
    function withdraw(address recipient, uint256 amount) external onlyOwner nonReentrant {
        require(recipient != address(0), "Invalid recipient");
        require(amount > 0, "Amount must be greater than 0");
        
        uint256 balance = usdcToken.balanceOf(address(this));
        require(balance >= amount, "Insufficient balance");
        
        bool success = usdcToken.transfer(recipient, amount);
        require(success, "USDC transfer failed");
        
        emit Withdrawal(recipient, amount, block.timestamp);
    }
    
    /**
     * @dev Withdraw all USDC to owner
     */
    function withdrawAll() external onlyOwner nonReentrant {
        uint256 balance = usdcToken.balanceOf(address(this));
        require(balance > 0, "No balance to withdraw");
        
        bool success = usdcToken.transfer(owner(), balance);
        require(success, "USDC transfer failed");
        
        emit Withdrawal(owner(), balance, block.timestamp);
    }
    
    /**
     * @dev Get the contract's USDC balance
     */
    function getBalance() external view returns (uint256) {
        return usdcToken.balanceOf(address(this));
    }
    
    /**
     * @dev Get payment details by ID
     */
    function getPayment(uint256 paymentId) external view returns (
        address payer,
        uint256 amount,
        uint256 timestamp,
        string memory note
    ) {
        Payment memory payment = payments[paymentId];
        return (
            payment.payer,
            payment.amount,
            payment.timestamp,
            payment.note
        );
    }
    
    /**
     * @dev Get total statistics
     */
    function getStats() external view returns (
        uint256 totalPayments,
        uint256 totalAmount,
        uint256 currentBalance
    ) {
        return (
            totalPaymentsReceived,
            totalAmountReceived,
            usdcToken.balanceOf(address(this))
        );
    }
}
