import React, { useState, useEffect } from 'react';
import { request } from '../api';

const Scores = ({ user }) => {
  const [scores, setScores] = useState([]);
  const [newScore, setNewScore] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const fetchScores = async () => {
    try {
      const data = await request('/get-scores');
      setScores(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchScores();
  }, []);

  const handleAddScore = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const scoreVal = parseInt(newScore);
    if (scoreVal < 1 || scoreVal > 45) {
      setMessage('Score must be between 1 and 45.');
      setLoading(false);
      return;
    }

    if (user?.subscription_status !== 'Active') {
      setMessage('Error: You must be an active subscriber to add scores.');
      setLoading(false);
      return;
    }

    try {
      await request('/add-score', 'POST', { score: scoreVal, date: new Date().toISOString().split('T')[0] });
      setNewScore('');
      setMessage('Score added successfully!');
      fetchScores();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold mb-8">Performance Tracking</h2>

      {message && (
        <div className={`p-4 rounded-lg mb-6 border ${message.includes('Error') ? 'bg-red-500/10 border-red-500/50 text-red-500' : 'bg-primary/10 border-primary/50 text-primary'}`}>
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <form onSubmit={handleAddScore} className="glass-card">
            <h3 className="text-xl font-bold mb-4">Add New Score</h3>
            <p className="text-sm text-gray-400 mb-4">Enter your Stableford score (1-45). We automatically keep your rolling 5 most recent scores.</p>
            
            <div className="space-y-4">
              <input 
                type="number" 
                className="glass-input text-2xl font-bold text-center h-16" 
                placeholder="0"
                min="1" max="45"
                value={newScore}
                onChange={e => setNewScore(e.target.value)}
                required
              />
              <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                {loading ? 'Adding...' : 'Submit Score'}
              </button>
            </div>
          </form>
        </div>

        <div className="md:col-span-2">
          <div className="glass-card h-full">
            <h3 className="text-xl font-bold mb-4">Recent Scores</h3>
            
            {scores.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                You haven't logged any scores yet.
              </div>
            ) : (
              <div className="space-y-3">
                {scores.map((s, index) => (
                  <div key={s.id} className="flex justify-between items-center p-4 border border-surfaceBorder rounded-lg bg-black/20 hover:border-primary/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-surface border border-surfaceBorder flex items-center justify-center text-sm font-bold text-gray-400">
                        {index + 1}
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">Date Played</div>
                        <div className="font-medium">{new Date(s.date).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div className="text-3xl font-extrabold text-primary w-16 text-right">
                      {s.score}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Scores;
