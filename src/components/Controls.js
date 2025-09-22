import React, { useState, useEffect } from 'react';
import { Settings, Filter, Target, Zap, RefreshCw, Coins, X } from 'lucide-react';

const Controls = ({ 
  minMarketCap, 
  maxMarketCap, 
  minLiquidity, 
  momentumThreshold, 
  velocityThreshold, 
  refreshInterval,
  maxCoinsToTrack,
  onApplySettings,
  onTrackToken
}) => {
  const [settings, setSettings] = useState({
    minMarketCap: minMarketCap || 0,
    maxMarketCap: maxMarketCap || 100000,
    minLiquidity: minLiquidity || 1,
    momentumThreshold: momentumThreshold || 50,
    velocityThreshold: velocityThreshold || 2,
    refreshInterval: refreshInterval || 3,
    maxCoinsToTrack: maxCoinsToTrack || 50
  });

  const [trackInput, setTrackInput] = useState('');
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleApply = () => {
    onApplySettings(settings);
  };

  const handleTrack = () => {
    if (trackInput.trim()) {
      onTrackToken(trackInput.trim());
      setTrackInput('');
    }
  };


  // close on ESC
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsConfigOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="controls">
      <div className="controls-header">
        <div className="controls-title">
          <Settings size={20} />
          <h3>Configuration</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button 
            className="apply-button"
            onClick={() => setIsConfigOpen(true)}
            title="Open configuration dialog"
          >
            <Settings size={16} />
            Open Configuration
          </button>
        </div>
      </div>

      <div className="controls-grid">
        {/* Track Token remains inline */}
        <div className="control-section track-token-section">
          <div className="section-header">
            <Target size={16} />
            <h4>Track Custom Token</h4>
          </div>
          <div className="control-group track-input-group">
            <label htmlFor="trackInput">Token Address</label>
            <div className="track-input-container">
              <input
                type="text"
                id="trackInput"
                placeholder="Enter token mint address..."
                value={trackInput}
                onChange={(e) => setTrackInput(e.target.value)}
                className="track-input"
                onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
              />
              <button
                onClick={handleTrack}
                className="track-button"
                disabled={!trackInput.trim()}
                title="Add token to tracking list"
              >
                <Target size={16} />
                Track
              </button>
            </div>
          </div>
        </div>
      </div>

      {isConfigOpen && (
        <div className="modal-overlay" onClick={() => setIsConfigOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label="Configuration" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">
                <Settings size={18} />
                <h4>Configuration</h4>
              </div>
              <button className="modal-close" onClick={() => setIsConfigOpen(false)} title="Close dialog">
                <X size={16} />
              </button>
            </div>
            <div className="modal-body">
              <div className="controls-grid">
                {/* Market Cap Filters */}
                <div className="control-section">
                  <div className="section-header">
                    <Filter size={16} />
                    <h4>Market Cap Filters</h4>
                  </div>
                  <div className="control-group">
                    <label htmlFor="minMarketCap">Min Market Cap ($)</label>
                    <input 
                      type="number" 
                      id="minMarketCap" 
                      value={settings.minMarketCap} 
                      min="0"
                      onChange={handleChange}
                      placeholder="0"
                    />
                  </div>
                  <div className="control-group">
                    <label htmlFor="maxMarketCap">Max Market Cap ($)</label>
                    <input 
                      type="number" 
                      id="maxMarketCap" 
                      value={settings.maxMarketCap} 
                      min="0"
                      onChange={handleChange}
                      placeholder="100000"
                    />
                  </div>
                </div>

                {/* Liquidity & Thresholds */}
                <div className="control-section">
                  <div className="section-header">
                    <Zap size={16} />
                    <h4>Signal Thresholds</h4>
                  </div>
                  <div className="control-group">
                    <label htmlFor="minLiquidity">Min Liquidity (SOL)</label>
                    <input 
                      type="number" 
                      id="minLiquidity" 
                      value={settings.minLiquidity} 
                      min="0"
                      step="0.1"
                      onChange={handleChange}
                      placeholder="1"
                    />
                  </div>
                  <div className="control-group">
                    <label htmlFor="momentumThreshold">Momentum Threshold</label>
                    <input 
                      type="number" 
                      id="momentumThreshold" 
                      value={settings.momentumThreshold} 
                      min="0"
                      onChange={handleChange}
                      placeholder="50"
                    />
                  </div>
                  <div className="control-group">
                    <label htmlFor="velocityThreshold">Velocity Spike Factor</label>
                    <input 
                      type="number" 
                      id="velocityThreshold" 
                      value={settings.velocityThreshold} 
                      min="1" 
                      step="0.1"
                      onChange={handleChange}
                      placeholder="2.0"
                    />
                  </div>
                </div>

                {/* Tracking Settings */}
                <div className="control-section">
                  <div className="section-header">
                    <Coins size={16} />
                    <h4>Tracking Settings</h4>
                  </div>
                  <div className="control-group">
                    <label htmlFor="maxCoinsToTrack">Max Coins to Track</label>
                    <input 
                      type="number" 
                      id="maxCoinsToTrack" 
                      value={settings.maxCoinsToTrack} 
                      min="1"
                      max="100"
                      onChange={handleChange}
                      placeholder="50"
                    />
                  </div>
                  <div className="control-group">
                    <label htmlFor="refreshInterval">Refresh Interval (s)</label>
                    <input 
                      type="number" 
                      id="refreshInterval" 
                      value={settings.refreshInterval} 
                      min="1"
                      max="60"
                      onChange={handleChange}
                      placeholder="3"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="secondary" onClick={() => setIsConfigOpen(false)} title="Cancel and close">Cancel</button>
              <button onClick={() => { handleApply(); setIsConfigOpen(false); }} className="apply-button" title="Apply settings and close">
                <RefreshCw size={16} />
                Apply Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Controls;