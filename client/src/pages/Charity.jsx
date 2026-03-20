import React, { useState, useEffect } from 'react';
import { request } from '../api';

const Charity = ({ user, setUser }) => {
  const [charities, setCharities] = useState([]);
  const [selectedCharity, setSelectedCharity] = useState(user?.charity || '');
  const [percentage, setPercentage] = useState(user?.charity_percentage || 10);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchCharities = async () => {
      try {
        const data = await request('/charities');
        setCharities(data);
      } catch (err) {
        console.error("Failed to load charities", err);
      }
    };
    fetchCharities();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    if (percentage < 10) {
      setMessage('Minimum contribution is 10%.');
      setLoading(false);
      return;
    }

    try {
      await request('/select-charity', 'POST', { charity: selectedCharity, percentage });
      setMessage('Charity preferences saved successfully!');
      
      const updatedUser = { ...user, charity: selectedCharity, charity_percentage: percentage };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold mb-8">Select Your Charity</h2>
      
      {message && (
        <div className={`p-4 rounded-lg mb-6 border ${message.includes('Error') ? 'bg-red-500/10 border-red-500/50 text-red-500' : 'bg-primary/10 border-primary/50 text-primary'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSave} className="glass-card space-y-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Available Causes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {charities.map(charity => (
              <div 
                key={charity.id}
                onClick={() => setSelectedCharity(charity.name)}
                className={`p-4 border rounded-xl cursor-pointer transition-all ${
                  selectedCharity === charity.name 
                    ? 'border-primary bg-primary/10 shadow-[0_0_10px_rgba(16,185,129,0.2)]' 
                    : 'border-surfaceBorder hover:border-gray-500 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex flex-shrink-0 items-center justify-center transition-colors ${selectedCharity === charity.name ? 'border-primary' : 'border-gray-500'}`}>
                    {selectedCharity === charity.name && <div className="w-2 h-2 rounded-full bg-primary" />}
                  </div>
                  <h4 className="font-bold">{charity.name}</h4>
                </div>
                <p className="text-sm text-gray-400 mt-2 ml-7">{charity.description}</p>
              </div>
            ))}
            {charities.length === 0 && <p className="text-gray-400">Loading charities from server...</p>}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Contribution Percentage</h3>
          <p className="text-sm text-gray-400 mb-4">Choose how much of your subscription goes to your selected charity. Minimum 10%.</p>
          <div className="flex items-center gap-4 max-w-xs">
            <input 
              type="range" 
              className="w-full accent-primary cursor-pointer" 
              min="10" 
              max="100" 
              value={percentage} 
              onChange={e => setPercentage(parseInt(e.target.value))} 
            />
            <div className="glass-input w-24 text-center font-bold text-lg text-primary">
              {percentage}%
            </div>
          </div>
        </div>

        <button type="submit" disabled={loading || !selectedCharity} className="btn-primary w-full py-3 text-lg">
          {loading ? 'Saving...' : 'Save Preferences'}
        </button>
      </form>
    </div>
  );
};
export default Charity;
