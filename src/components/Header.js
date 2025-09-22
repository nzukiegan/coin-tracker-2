import React from 'react';
import { Activity, Clock, Wifi, WifiOff } from 'lucide-react';

const Header = ({ lastUpdated, isConnected = true, isLoading = false }) => {
  return (
    <header>
      <div className="header-left">
        <div className="logo">
          <Activity size={24} />
          <h1>Meme Coin Tracker</h1>
        </div>
        <div className="subtitle">Real-time Solana token monitoring</div>
      </div>
      
      <div className="header-right">
        <div className="status-indicators">
          <div className={`connection-status ${isConnected ? 'connected' : 'disconnected'}`}>
            {isConnected ? <Wifi size={16} /> : <WifiOff size={16} />}
            <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
          
          <div className="last-updated">
            <Clock size={16} />
            <span>Last updated: {lastUpdated}</span>
          </div>
        </div>
        
        {isLoading && (
          <div className="loading-indicator">
            <div className="pulse-dot"></div>
            <span>Syncing...</span>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;