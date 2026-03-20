import React, { useState } from 'react';
import { request } from '../api';

const Subscribe = ({ user, setUser }) => {
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Monthly');
  const [message, setMessage] = useState('');
  
  const isActive = user?.subscription_status === 'Active';

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    await new Promise(r => setTimeout(r, 1500));
    
    try {
      const resp = await request('/subscribe', 'POST', { plan_type: selectedPlan });
      setMessage('Successfully subscribed!');
      
      const updatedUser = { ...user, subscription_type: selectedPlan, subscription_status: 'Active' };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (isActive && !message) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 text-center py-12">
        <h2 className="text-3xl font-bold text-primary mb-4">You are subscribed!</h2>
        <p className="text-gray-400">Head over to the Dashboard or Scores to enjoy the platform.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold mb-8">Choose Your Plan</h2>
      
      {message && (
        <div className={`p-4 rounded-lg mb-6 border ${message.includes('Error') ? 'bg-red-500/10 border-red-500/50 text-red-500' : 'bg-primary/10 border-primary/50 text-primary'}`}>
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div 
          className={`glass-card cursor-pointer border-2 transition-all ${selectedPlan === 'Monthly' ? 'border-primary shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 'border-transparent'}`}
          onClick={() => setSelectedPlan('Monthly')}
        >
          <h3 className="text-xl font-bold mb-2">Monthly</h3>
          <p className="text-3xl font-extrabold text-primary mb-2">$9.99<span className="text-lg text-gray-400 font-normal">/mo</span></p>
          <p className="text-gray-400">Billed monthly.</p>
        </div>
        
        <div 
          className={`glass-card cursor-pointer border-2 relative transition-all ${selectedPlan === 'Yearly' ? 'border-primary shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 'border-transparent'}`}
          onClick={() => setSelectedPlan('Yearly')}
        >
          <div className="bg-primary text-xs font-bold px-2 py-1 rounded absolute top-[-10px] right-4 uppercase tracking-wide text-white">Best Value</div>
          <h3 className="text-xl font-bold mb-2">Yearly</h3>
          <p className="text-3xl font-extrabold text-primary mb-2">$99.99<span className="text-lg text-gray-400 font-normal">/yr</span></p>
          <p className="text-gray-400">Save ~15% annually.</p>
        </div>
      </div>

      <form onSubmit={handleSubscribe} className="glass-card">
        <h3 className="text-xl font-bold mb-4">Payment Details</h3>
        <p className="text-sm text-gray-400 mb-6">This is a mock payment form. Any inputs will succeed as long as your backend is running.</p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Card Number</label>
            <input type="text" className="glass-input font-mono" placeholder="0000 0000 0000 0000" required maxLength="19" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Expiry Date</label>
              <input type="text" className="glass-input font-mono" placeholder="MM/YY" required maxLength="5" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">CVV</label>
              <input type="text" className="glass-input font-mono" placeholder="123" required maxLength="4" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full mt-6 py-3 text-lg">
            {loading ? 'Processing Payment...' : `Pay $${selectedPlan === 'Monthly' ? '9.99' : '99.99'}`}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Subscribe;
