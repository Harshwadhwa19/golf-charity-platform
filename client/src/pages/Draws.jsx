import React, { useState, useEffect } from 'react';
import { request } from '../api';
import { Ticket, UploadCloud } from 'lucide-react';

const Draws = ({ user }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const fetchDraws = async () => {
    try {
      const data = await request('/draw-results');
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDraws();
  }, []);

  const handleUploadProof = async (result_id) => {
    const proofUrl = prompt('Enter the URL link to your social media post proof:');
    if (!proofUrl) return;

    setUploading(true);
    try {
      await request('/upload-proof', 'POST', { result_id, proof_url: proofUrl });
      alert('Proof submitted! Pending admin verification.');
      fetchDraws();
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <div className="animate-pulse p-8">Loading draws...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Draw History & Winnings</h2>
      </div>

      {results.length === 0 ? (
        <div className="glass-card text-center py-16">
          <Ticket size={48} className="mx-auto text-primary/30 mb-4" />
          <h3 className="text-xl font-bold mb-2">No draws yet</h3>
          <p className="text-gray-400">Keep your scores updated! Admin runs monthly draws based on your Stableford scores.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((res) => (
            <div key={res.result_id} className="glass-card overflow-hidden relative border hover:border-primary/30 transition-colors">
              {res.matches >= 3 && (
                <div className="absolute top-[-20px] left-[-20px] w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
              )}
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                <div>
                  <div className="text-sm text-primary font-semibold mb-2 uppercase tracking-wider">
                    {new Date(res.draw_date).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })} Draw
                  </div>
                  <div className="flex gap-2 mb-2">
                    {res.numbers.map((num, i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-black/40 border border-surfaceBorder flex items-center justify-center font-bold font-mono">
                        {num}
                      </div>
                    ))}
                  </div>
                  {(res.matches >= 3) && (
                    <div className="text-emerald-400 font-bold text-lg mt-3">
                      Prize: ${res.winnings}
                    </div>
                  )}
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto p-4 md:p-0 bg-black/20 md:bg-transparent rounded-lg md:rounded-none">
                  <div className="text-center">
                    <div className="text-sm text-gray-400 mb-1">Matches</div>
                    <div className={`text-4xl font-extrabold ${res.matches >= 3 ? 'text-primary' : 'text-gray-400'}`}>
                      {res.matches}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-sm text-gray-400 mb-2">Status</div>
                    <div className={`badge ${res.matches >= 3 ? (res.verification_status === 'Approved' ? 'badge-active' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30') : ''}`}>
                      {res.matches >= 3 ? res.verification_status : 'No Prize'}
                    </div>
                  </div>

                  {res.matches >= 3 && res.verification_status !== 'Approved' && (
                     <button 
                       onClick={() => handleUploadProof(res.result_id)}
                       disabled={uploading}
                       className="btn-secondary flex items-center justify-center gap-2 py-2 px-4 text-sm whitespace-nowrap"
                     >
                       <UploadCloud size={16} /> 
                       {res.proof_url ? 'Update Proof' : 'Upload Proof'}
                     </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default Draws;
