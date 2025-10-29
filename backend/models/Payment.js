import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    enum: ['ETH', 'USD'],
    required: true
  },
  ethAmount: {
    type: Number
  },
  usdAmount: {
    type: Number
  },
  fromAddress: {
    type: String,
    required: true
  },
  toAddress: {
    type: String,
    required: true
  },
  transactionHash: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  blockNumber: {
    type: Number
  },
  gasUsed: {
    type: Number
  },
  confirmation: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Add index for better query performance
paymentSchema.index({ userId: 1, createdAt: -1 });
paymentSchema.index({ transactionHash: 1 }, { unique: true });
paymentSchema.index({ fromAddress: 1 });
paymentSchema.index({ toAddress: 1 });

export default mongoose.model('Payment', paymentSchema);