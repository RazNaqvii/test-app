import express from 'express';
import Payment from '../models/Payment.js';
const router = express.Router();

// Create payment record
router.post('/', async (req, res) => {
  try {
    const {
      userId,
      amount,
      currency,
      ethAmount,
      usdAmount,
      fromAddress,
      toAddress,
      transactionHash,
      status = 'pending'
    } = req.body;

    // Validate required fields
    if (!userId || !amount || !currency || !fromAddress || !toAddress || !transactionHash) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['userId', 'amount', 'currency', 'fromAddress', 'toAddress', 'transactionHash']
      });
    }

    // Check if transaction already exists
    const existingPayment = await Payment.findOne({ transactionHash });
    if (existingPayment) {
      return res.status(409).json({
        error: 'Transaction already exists',
        paymentId: existingPayment._id
      });
    }

    const payment = new Payment({
      userId,
      amount,
      currency,
      ethAmount,
      usdAmount,
      fromAddress,
      toAddress,
      transactionHash,
      status
    });

    await payment.save();
    
    res.status(201).json({
      message: 'Payment record created successfully',
      payment: {
        id: payment._id,
        transactionHash: payment.transactionHash,
        status: payment.status,
        amount: payment.amount,
        currency: payment.currency
      }
    });
  } catch (error) {
    console.error('Error creating payment:', error);
    res.status(500).json({ 
      error: 'Failed to create payment record',
      details: error.message 
    });
  }
});

// Get user payments
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 10, page = 1 } = req.query;

    const payments = await Payment.find({ userId })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));
    
    const total = await Payment.countDocuments({ userId });

    res.json({
      payments,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching payments:', error);
    res.status(500).json({ 
      error: 'Failed to fetch payments',
      details: error.message 
    });
  }
});

// Get all payments (for admin purposes)
router.get('/', async (req, res) => {
  try {
    const { limit = 50, page = 1 } = req.query;

    const payments = await Payment.find()
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));
    
    const total = await Payment.countDocuments();

    res.json({
      payments,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching all payments:', error);
    res.status(500).json({ 
      error: 'Failed to fetch payments',
      details: error.message 
    });
  }
});

// Get payment by transaction hash
router.get('/transaction/:transactionHash', async (req, res) => {
  try {
    const { transactionHash } = req.params;

    const payment = await Payment.findOne({ transactionHash });
    
    if (!payment) {
      return res.status(404).json({
        error: 'Payment not found'
      });
    }

    res.json({ payment });
  } catch (error) {
    console.error('Error fetching payment:', error);
    res.status(500).json({ 
      error: 'Failed to fetch payment',
      details: error.message 
    });
  }
});

export default router;