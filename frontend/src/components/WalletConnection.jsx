import React from 'react'

const WalletConnection = ({ account, setAccount }) => {
  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        // Request account access
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts'
        })
        
        setAccount(accounts[0])
        
        // Listen for account changes
        window.ethereum.on('accountsChanged', (accounts) => {
          if (accounts.length > 0) {
            setAccount(accounts[0])
          } else {
            setAccount('')
          }
        })
        
        // Listen for chain changes
        window.ethereum.on('chainChanged', (chainId) => {
          window.location.reload()
        })
        
      } catch (error) {
        console.error('User rejected connection:', error)
        alert('Please connect your MetaMask wallet to continue.')
      }
    } else {
      alert('MetaMask is not installed. Please install MetaMask to use this feature.')
    }
  }

  const disconnectWallet = () => {
    setAccount('')
  }

  const formatAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <div className="mb-4">
      {!account ? (
        <div>
          <button 
            className="btn btn-success btn-lg"
            onClick={connectWallet}
          >
            <i className="bi bi-plug me-2"></i>
            Connect MetaMask Wallet
          </button>
          
          {!window.ethereum && (
            <div className="alert alert-warning mt-3">
              <i className="bi bi-exclamation-triangle me-2"></i>
              <strong>MetaMask not detected.</strong>{' '}
              <a 
                href="https://metamask.io/download/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="alert-link"
              >
                Download MetaMask
              </a>{' '}
              to use crypto payments.
            </div>
          )}
        </div>
      ) : (
        <div className="p-3 border rounded bg-light">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <span className="badge bg-success me-2">
                <i className="bi bi-check-circle me-1"></i>
                Connected
              </span>
              <span className="text-muted">Account:</span>
              <strong className="ms-2">{formatAddress(account)}</strong>
              <div className="mt-1">
                <small className="text-muted">
                  Full address: {account}
                </small>
              </div>
            </div>
            <button 
              className="btn btn-outline-danger btn-sm"
              onClick={disconnectWallet}
            >
              <i className="bi bi-power me-1"></i>
              Disconnect
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default WalletConnection