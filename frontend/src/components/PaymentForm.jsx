import React, { useState } from 'react'
import { ethers } from 'ethers'
import axios from 'axios'

const PaymentForm = ({ account, recipientAddress, ethPrice, isLoading, setIsLoading }) => {
  const [usdAmount, setUsdAmount] = useState('')
  const [ethAmount, setEthAmount] = useState('')

  const calculateEthAmount = (usd) => {
    if (usd && ethPrice) {
      const eth = usd / ethPrice
      setEthAmount(eth.toFixed(6))
    } else {
      setEthAmount('')
    }
  }

  const handleUsdChange = (e) => {
    const value = e.target.value
    setUsdAmount(value)
    calculateEthAmount(value)
  }

  const processPayment = async () => {
    if (!usdAmount || !ethAmount) {
      alert('Please enter a valid USD amount')
      return
    }

    setIsLoading(true)
    
    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      
      // Convert ETH amount to wei
      const amountInWei = ethers.parseEther(ethAmount.toString())
      
      // Send transaction
      const transaction = await signer.sendTransaction({
        to: recipientAddress,
        value: amountInWei,
        gasLimit: 21000
      })
      
      // Save payment record to database
      await axios.post('/api/payments', {
        userId: account,
        amount: parseFloat(usdAmount),
        currency: 'USD',
        ethAmount: parseFloat(ethAmount),
        usdAmount: parseFloat(usdAmount),
        fromAddress: account,
        toAddress: recipientAddress,
        transactionHash: transaction.hash
      })
      
      alert(`Payment sent! Transaction Hash: ${transaction.hash}`)
      
      // Reset form
      setUsdAmount('')
      setEthAmount('')
      
    } catch (error) {
      console.error('Payment error:', error)
      alert('Payment failed: ' + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="border-top pt-4">
      <h5>Make a Payment</h5>
      
      <div className="row">
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Amount in USD</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter amount in USD"
              value={usdAmount}
              onChange={handleUsdChange}
              disabled={!ethPrice}
            />
            {!ethPrice && (
              <div className="form-text text-warning">
                Please fetch ETH price first
              </div>
            )}
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Equivalent ETH</label>
            <input
              type="text"
              className="form-control"
              value={ethAmount}
              readOnly
              placeholder="ETH amount will be calculated"
            />
          </div>
        </div>
      </div>
      
      <button
        className="btn btn-primary btn-lg w-100"
        onClick={processPayment}
        disabled={isLoading || !usdAmount || !ethPrice}
      >
        {isLoading ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" />
            Processing Payment...
          </>
        ) : (
          `Pay ${ethAmount} ETH ($${usdAmount})`
        )}
      </button>
      
      <div className="mt-2 text-center">
        <small className="text-muted">
          Transaction will be processed on the Ethereum network
        </small>
      </div>
    </div>
  )
}

export default PaymentForm