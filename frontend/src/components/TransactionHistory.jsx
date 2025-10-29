import React, { useState, useEffect } from 'react'
import axios from 'axios'

const TransactionHistory = ({ account }) => {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (account) {
      fetchTransactions()
    } else {
      setTransactions([]) // Clear when account disconnects
    }
  }, [account])

  const fetchTransactions = async () => {
    if (!account) return
    
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get(`/api/payments/user/${account}`)
      
      // Handle different response structures
      let transactionsData = []
      
      if (response.data) {
        if (response.data.payments && Array.isArray(response.data.payments)) {
          // New structure with pagination
          transactionsData = response.data.payments
        } else if (Array.isArray(response.data)) {
          // Old structure - direct array
          transactionsData = response.data
        }
      }
      
      setTransactions(transactionsData)
      
    } catch (error) {
      console.error('Error fetching transactions:', error)
      setError('Failed to fetch transaction history')
      setTransactions([])
    } finally {
      setLoading(false)
    }
  }

  // Safe array check
  const displayTransactions = Array.isArray(transactions) ? transactions : []

  if (!account) return null

  return (
    <div className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>
          <i className="bi bi-clock-history me-2"></i>
          Transaction History
        </h5>
        <button 
          className="btn btn-sm btn-outline-primary"
          onClick={fetchTransactions}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" />
              Loading...
            </>
          ) : (
            <>
              <i className="bi bi-arrow-clockwise me-1"></i>
              Refresh
            </>
          )}
        </button>
      </div>
      
      {error && (
        <div className="alert alert-warning d-flex align-items-center">
          <i className="bi bi-exclamation-triangle me-2"></i>
          <div>{error}</div>
        </div>
      )}
      
      {loading && displayTransactions.length === 0 ? (
        <div className="text-center py-4">
          <div className="spinner-border text-primary mb-2" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading your transactions...</p>
        </div>
      ) : displayTransactions.length === 0 ? (
        <div className="alert alert-info text-center">
          <i className="bi bi-inbox me-2"></i>
          No transactions yet. Complete a payment to see your history here.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-sm table-striped table-hover">
            <thead className="table-primary">
              <tr>
                <th>Date & Time</th>
                <th>Amount (USD)</th>
                <th>ETH Amount</th>
                <th>Status</th>
                <th>Transaction Hash</th>
              </tr>
            </thead>
            <tbody>
              {displayTransactions.map((tx, index) => (
                <tr key={tx._id || tx.transactionHash || index}>
                  <td>
                    <small>
                      {tx.createdAt ? new Date(tx.createdAt).toLocaleString() : 'Unknown date'}
                    </small>
                  </td>
                  <td>
                    <strong>${tx.usdAmount || tx.amount || '0.00'}</strong>
                  </td>
                  <td>
                    <code>{tx.ethAmount || '0'} ETH</code>
                  </td>
                  <td>
                    <span 
                      className={`badge ${
                        (tx.status === 'completed' || !tx.status) ? 'bg-success' : 
                        tx.status === 'pending' ? 'bg-warning' : 'bg-danger'
                      }`}
                    >
                      {tx.status || 'completed'}
                    </span>
                  </td>
                  <td>
                    <small>
                      <code 
                        className="bg-light p-1 rounded cursor-pointer"
                        title={tx.transactionHash}
                        onClick={() => {
                          if (tx.transactionHash) {
                            navigator.clipboard.writeText(tx.transactionHash)
                            alert('Transaction hash copied!')
                          }
                        }}
                      >
                        {tx.transactionHash ? 
                          `${tx.transactionHash.slice(0, 8)}...${tx.transactionHash.slice(-8)}` : 
                          'N/A'
                        }
                      </code>
                    </small>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-center mt-2">
            <small className="text-muted">
              Showing {displayTransactions.length} transaction(s)
            </small>
          </div>
        </div>
      )}
    </div>
  )
}

export default TransactionHistory