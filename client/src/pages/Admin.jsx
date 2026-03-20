import React, { useState, useEffect } from 'react';
import { request } from '../api';
import { ShieldAlert, CheckCircle, XCircle } from 'lucide-react';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [winners, setWinners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState('');

  const fetchData = async () => {
    try {
      const u = await request('/admin/users');
      setUsers(u);
      
      const w = await request('/admin/winners');
      setWinners(w);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRunDraw = async () => {
    if (!window.confirm('Run the monthly draw? This calculates winnings securely on the backend.')) return;
    setActionLoading(true);
    setMessage('');
    
    try {
      const resp = await request('/admin/run-draw', 'POST');
      setMessage(`Draw successful! Winning numbers: ${resp.numbers.join(', ')}`);
      fetchData();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleVerify = async (result_id, status) => {
    setActionLoading(true);
    try {
      await request('/admin/verify-winner', 'POST', { result_id, status });
      fetchData();
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <div className="p-8">Loading admin data...</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center gap-3 mb-8">
        <ShieldAlert size={32} className="text-red-500" />
        <h2 className="text-3xl font-bold">Admin Control Panel</h2>
      </div>

      {message && (
        <div className={`p-4 rounded-lg border ${message.includes('Error') ? 'bg-red-500/10 border-red-500/50 text-red-500' : 'bg-primary/10 border-primary/50 text-primary'}`}>
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card">
          <h3 className="text-xl font-bold mb-4">Draw Engine</h3>
          <p className="text-gray-400 text-sm mb-6">Generates 5 random numbers, compares against all active user scores, calculates prize pool (40%/35%/25%), and distributes winnings.</p>
          <button onClick={handleRunDraw} disabled={actionLoading} className="btn-primary w-full">
            {actionLoading ? 'Processing on server...' : 'Run Monthly Draw'}
          </button>
        </div>
      </div>

      <div className="glass-card overflow-x-auto">
        <h3 className="text-xl font-bold mb-4">Winner Verification</h3>
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="border-b border-surfaceBorder text-gray-400 text-sm">
              <th className="pb-3 px-4 font-medium">User</th>
              <th className="pb-3 px-4 font-medium">Matches</th>
              <th className="pb-3 px-4 font-medium">Prize</th>
              <th className="pb-3 px-4 font-medium">Proof URL</th>
              <th className="pb-3 px-4 font-medium">Status</th>
              <th className="pb-3 px-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {winners.map(w => (
              <tr key={w.id} className="border-b border-surfaceBorder hover:bg-white/5">
                <td className="py-4 px-4">{w.email}</td>
                <td className="py-4 px-4 font-bold text-primary">{w.matches}</td>
                <td className="py-4 px-4">${w.winnings}</td>
                <td className="py-4 px-4">
                  {w.proof_url ? (
                    <a href={w.proof_url} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline break-all max-w-[200px] inline-block">View Proof</a>
                  ) : <span className="text-gray-500 text-sm">Not provided</span>}
                </td>
                <td className="py-4 px-4">
                  <span className={`badge ${w.verification_status === 'Approved' ? 'badge-active' : ''}`}>{w.verification_status}</span>
                </td>
                <td className="py-4 px-4">
                   <div className="flex gap-2">
                     <button onClick={() => handleVerify(w.id, 'Approved')} disabled={actionLoading || w.verification_status === 'Approved'} className="text-emerald-500 hover:bg-emerald-500/20 p-2 rounded transition-colors disabled:opacity-50">
                       <CheckCircle size={20} />
                     </button>
                     <button onClick={() => handleVerify(w.id, 'Rejected')} disabled={actionLoading || w.verification_status === 'Rejected'} className="text-red-500 hover:bg-red-500/20 p-2 rounded transition-colors disabled:opacity-50">
                       <XCircle size={20} />
                     </button>
                   </div>
                </td>
              </tr>
            ))}
            {winners.length === 0 && (
               <tr>
                <td colSpan={6} className="py-8 text-center text-gray-400">No winners found. Run a draw!</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="glass-card overflow-x-auto">
        <h3 className="text-xl font-bold mb-4">Platform Users</h3>
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-surfaceBorder text-gray-400 text-sm">
              <th className="pb-3 px-4 font-medium">Email</th>
              <th className="pb-3 px-4 font-medium">Plan</th>
              <th className="pb-3 px-4 font-medium">Status</th>
              <th className="pb-3 px-4 font-medium">Charity</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-b border-surfaceBorder hover:bg-white/5">
                <td className="py-3 px-4">{u.email}</td>
                <td className="py-3 px-4">{u.subscription_type}</td>
                <td className="py-3 px-4">
                  <span className={`badge ${u.subscription_status === 'Active' ? 'badge-active' : ''}`}>
                    {u.subscription_status}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-gray-400">{u.charity || 'None'} ({u.charity_percentage}%)</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default Admin;
