import React from 'react'
import CryptoPayment from './components/CryptoPayment'
import './App.css'

function App() {
  return (
    <div className="App">
      <div className="container py-4">
        <header className="text-center mb-5 text-white">
          <h1 className="display-4 fw-bold mb-3">
            <i className="bi bi-currency-exchange me-3"></i>
            Crypto Marketplace
          </h1>
          <p className="lead fs-4">Shop with Ethereum via MetaMask</p>
          <div className="mt-4">
            <span className="badge bg-warning text-dark fs-6">
              <i className="bi bi-star-fill me-1"></i>
              Ethereum (New!)
            </span>
          </div>
        </header>
        
        <CryptoPayment />
        
        <footer className="text-center mt-5 text-white">
          <p className="mb-0">
            <small>
              Built with MERN Stack | Secure Crypto Payments
            </small>
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App