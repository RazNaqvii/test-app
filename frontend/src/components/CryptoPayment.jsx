import React, { useState, useEffect } from 'react'
import axios from 'axios'
import WalletConnection from './WalletConnection'
import EthPrice from './EthPrice'
import PaymentForm from './PaymentForm'
import TransactionHistory from './TransactionHistory'

const CryptoPayment = () => {
  const [account, setAccount] = useState('')
  const [recipientAddress, setRecipientAddress] = useState('')
  const [ethPrice, setEthPrice] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  // Fetch recipient address from backend
  useEffect(() => {
    const fetchRecipientAddress = async () => {
      try {
        const response = await axios.get('/api/crypto/address')
        setRecipientAddress(response.data.address)
      } catch (error) {
        console.error('Error fetching recipient address:', error)
      }
    }

    fetchRecipientAddress()
  }, [])

  return (
    <div className="row">
      <div className="col-md-10 mx-auto">
        <div className="card">
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <h4 className="mb-0">
              <i className="bi bi-currency-bitcoin me-2"></i>
              Ethereum Crypto Payments
            </h4>
            {account && (
              <span className="badge bg-success">
                <i className="bi bi-wallet2 me-1"></i>
                Connected
              </span>
            )}
          </div>
          <div className="card-body">
            {/* Wallet Connection */}
            <WalletConnection 
              account={account} 
              setAccount={setAccount}
            />
            
            {/* ETH Price Display */}
            <EthPrice 
              ethPrice={ethPrice}
              setEthPrice={setEthPrice}
            />
            
            {/* Recipient Address */}
            {recipientAddress && (
              <div className="mb-4 p-3 bg-light rounded">
                <h6>
                  <i className="bi bi-wallet me-2"></i>
                  Recipient Wallet Address
                </h6>
                <p className="mb-1 small text-muted">
                  Send ETH to this address for payments:
                </p>
                <code className="bg-white p-2 rounded d-block text-break">
                  {recipientAddress}
                </code>
                <button 
                  className="btn btn-sm btn-outline-secondary mt-2"
                  onClick={() => {
                    navigator.clipboard.writeText(recipientAddress)
                    alert('Address copied to clipboard!')
                  }}
                >
                  <i className="bi bi-clipboard me-1"></i>
                  Copy Address
                </button>
              </div>
            )}
            
            {/* Payment Form */}
            {account && (
              <PaymentForm 
                account={account}
                recipientAddress={recipientAddress}
                ethPrice={ethPrice}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
            )}
            
            {/* Transaction History */}
            <TransactionHistory account={account} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CryptoPayment