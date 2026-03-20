import React, { useState } from 'react';
import { request } from '../api';

const PaymentModal = ({ planType, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // Fake payment delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      const data = await request('/subscribe', 'POST', { plan_type: planType });
      onSuccess(data.subscription_status);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
      backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', 
      alignItems: 'center', justifyContent: 'center', zIndex: 1000
    }}>
      <div className="card" style={{ width: '400px', backgroundColor: '#222' }}>
        <h3 style={{marginTop: 0}}>Complete Payment - {planType} Plan</h3>
        <p>Amount: <strong style={{color: '#4caf50', fontSize: '18px'}}>{planType === 'Yearly' ? '$100.00' : '$10.00'}</strong></p>
        
        {error && <div className="error">{error}</div>}
        
        <form onSubmit={handlePayment}>
          <input type="text" placeholder="Card Number (Dummy)" className="input" required maxLength="16" />
          <div className="grid-2">
            <input type="text" placeholder="MM/YY" className="input" required maxLength="5" />
            <input type="text" placeholder="CVV" className="input" required maxLength="3" />
          </div>
          <p style={{fontSize: '12px', color: '#aaa', marginBottom: '15px'}}>This is a mock payment gateway. Any inputs will succeed.</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button type="submit" className="btn" disabled={loading} style={{flex: 1}}>
              {loading ? 'Processing...' : 'Pay Now'}
            </button>
            <button type="button" onClick={onClose} className="btn btn-secondary" disabled={loading}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;
