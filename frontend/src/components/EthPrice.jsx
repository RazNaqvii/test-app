import React, { useState } from 'react'
import axios from 'axios'

const EthPrice = ({ ethPrice, setEthPrice }) => {
  const [isLoading, setIsLoading] = useState(false)

  const fetchEthPrice = async () => {
    setIsLoading(true)
    try {
      const response = await axios.get('/api/crypto/eth-price')
      setEthPrice(response.data.price)
    } catch (error) {
      console.error('Error fetching ETH price:', error)
      alert('Failed to fetch ETH price. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mb-4">
      <button 
        className="btn btn-info"
        onClick={fetchEthPrice}
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" />
            Fetching...
          </>
        ) : (
          <>
            <i className="bi bi-graph-up me-2"></i>
            Today's ETH Price
          </>
        )}
      </button>
      
      {ethPrice && (
        <div className="alert alert-success mt-2 mb-0">
          <strong>Current ETH Price:</strong> ${ethPrice.toLocaleString()}
        </div>
      )}
    </div>
  )
}

export default EthPrice