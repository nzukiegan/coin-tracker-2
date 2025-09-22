import React from "react";
import { Info } from "lucide-react";

const TrackToken = () => {
  return (
    <div className="info-card">
      <div className="info-header">
        <Info size={20} />
        <h3>Quick Start Guide</h3>
      </div>
      <div className="info-content">
        <p>This dashboard automatically tracks new Solana tokens from PumpPortal and monitors their trading activity in real-time.</p>
        <ul>
          <li><strong>Green signals</strong> indicate positive momentum and potential buying opportunities</li>
          <li><strong>Red signals</strong> suggest negative momentum and potential selling opportunities</li>
          <li><strong>Pin tokens</strong> to keep them in your watchlist permanently</li>
          <li><strong>Copy addresses</strong> to use in your trading platform</li>
        </ul>
        <p className="note">Configure your settings above to customize tracking parameters and add custom tokens to monitor.</p>
      </div>
    </div>
  );
};

export default TrackToken;
