import React from 'react';
import { Coins, TrendingUp, TrendingDown, Activity } from 'lucide-react';

const Stats = ({ trackedCoins, greenSignals, redSignals, lastSignal }) => {
  const getSignalType = (signal) => {
    if (signal.includes('BUY')) return 'buy';
    if (signal.includes('SELL')) return 'sell';
    return 'hold';
  };

  return (
    <div className="stats">
      <div className="stat-card primary">
        <div className="stat-icon">
          <Coins size={20} />
        </div>
        <div className="stat-content">
          <h3>Tracked Coins</h3>
          <div className="stat-value">{trackedCoins}</div>
          <div className="stat-subtitle">Active tokens</div>
        </div>
      </div>
      
      <div className="stat-card success">
        <div className="stat-icon">
          <TrendingUp size={20} />
        </div>
        <div className="stat-content">
          <h3>Buy Signals</h3>
          <div className="stat-value">{greenSignals}</div>
          <div className="stat-subtitle">Positive momentum</div>
        </div>
      </div>
      
      <div className="stat-card danger">
        <div className="stat-icon">
          <TrendingDown size={20} />
        </div>
        <div className="stat-content">
          <h3>Sell Signals</h3>
          <div className="stat-value">{redSignals}</div>
          <div className="stat-subtitle">Negative momentum</div>
        </div>
      </div>
      
      <div className="stat-card info">
        <div className="stat-icon">
          <Activity size={20} />
        </div>
        <div className="stat-content">
          <h3>Latest Signal</h3>
          <div className={`stat-value signal-${getSignalType(lastSignal)}`}>
            {lastSignal === '-' ? 'No signals' : lastSignal}
          </div>
          <div className="stat-subtitle">Most recent alert</div>
        </div>
      </div>
    </div>
  );
};

export default Stats;