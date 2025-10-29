import { useState, useEffect } from 'react';

const useMetaMask = () => {
  const [account, setAccount] = useState('');
  const [chainId, setChainId] = useState('');

  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      // Check if already connected
      checkConnection();

      // Listen for account changes
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      
      // Listen for chain changes
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        // Cleanup listeners
        if (window.ethereum.removeListener) {
          window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
          window.ethereum.removeListener('chainChanged', handleChainChanged);
        }
      };
    }
  }, []);

  const checkConnection = async () => {
    try {
      const accounts = await window.ethereum.request({
        method: 'eth_accounts'
      });
      if (accounts.length > 0) {
        setAccount(accounts[0]);
      }

      const chain = await window.ethereum.request({
        method: 'eth_chainId'
      });
      setChainId(chain);
    } catch (error) {
      console.error('Error checking connection:', error);
    }
  };

  const handleAccountsChanged = (accounts) => {
    if (accounts.length > 0) {
      setAccount(accounts[0]);
    } else {
      setAccount('');
    }
  };

  const handleChainChanged = (newChainId) => {
    setChainId(newChainId);
    window.location.reload();
  };

  const connect = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts'
        });
        setAccount(accounts[0]);
        return accounts[0];
      } catch (error) {
        throw error;
      }
    } else {
      throw new Error('MetaMask not installed');
    }
  };

  const disconnect = () => {
    setAccount('');
  };

  return {
    account,
    chainId,
    connect,
    disconnect,
    isConnected: !!account,
    isMetaMaskInstalled: typeof window.ethereum !== 'undefined'
  };
};

export default useMetaMask;