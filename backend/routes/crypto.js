import express from 'express';
const router = express.Router();

// Get recipient's wallet address
router.get('/address', (req, res) => {
  const recipientAddress = process.env.RECIPIENT_WALLET_ADDRESS;
  
  if (!recipientAddress) {
    return res.status(500).json({ 
      error: 'Recipient wallet address not configured' 
    });
  }
  
  res.json({ 
    address: recipientAddress,
    message: 'Recipient wallet address retrieved successfully'
  });
});

// Get ETH price from CoinGecko
router.get('/eth-price', async (req, res) => {
  try {
    const response = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd'
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.ethereum || !data.ethereum.usd) {
      throw new Error('Invalid response from CoinGecko API');
    }
    
    const ethPrice = data.ethereum.usd;
    
    res.json({ 
      price: ethPrice,
      currency: 'USD',
      timestamp: new Date().toISOString(),
      source: 'CoinGecko'
    });
  } catch (error) {
    console.error('Error fetching ETH price:', error);
    res.status(500).json({ 
      error: 'Failed to fetch ETH price',
      details: error.message 
    });
  }
});

export default router;