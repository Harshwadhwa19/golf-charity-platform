import React, { useState, useEffect } from 'react';
import { request } from '../api';
import { Link } from 'react-router-dom';
import { Activity, Target, Trophy, CreditCard, Heart, ArrowRight, Ticket, CheckCircle, Clock, Plus } from 'lucide-react';

const Dashboard = ({ user }) => {
  const [loading, setLoading] = useState(true);
  const [scores, setScores] = useState([]);
  const [draws, setDraws] = useState([]);
  const profile = user;

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [scoresData, drawsData] = await Promise.all([
          request('/get-scores').catch(() => []),
          request('/draw-results').catch(() => [])
        ]);
        setScores(scoresData);
        setDraws(drawsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center h-64 animate-fade-in">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-emerald-500/20"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-emerald-500 animate-spin"></div>
        <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full animate-pulse"></div>
      </div>
    </div>
  );

  const totalWinnings = draws.reduce((acc, curr) => acc + (curr.winnings || 0), 0);
  const bestMatch = draws.reduce((max, curr) => Math.max(max, curr.matches || 0), 0);
  
  const activities = [
    ...scores.map(s => ({ type: 'score', text: `Logged a score of ${s.score}`, date: new Date(s.date) })),
    ...draws.map(d => ({ type: 'draw', text: `Won $${d.winnings} in Draw`, date: new Date(d.draw_date) }))
  ].sort((a, b) => b.date - a.date).slice(0, 5);

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 relative">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Dashboard Overview</h2>
          <p className="text-gray-400 font-medium">Welcome back, {profile?.email?.split('@')[0]}. Here's a summary of your platform activity.</p>
        </div>
        <div className="flex gap-3 relative z-10">
          <Link to="/scores" className="btn-primary py-3 px-6 rounded-xl flex items-center gap-2 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all duration-300 relative overflow-hidden group border border-emerald-400/50">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/0 via-white/20 to-emerald-400/0 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700"></div>
            <Plus size={20} strokeWidth={3} /> Add New Score
          </Link>
        </div>
      </div>
      
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card !p-6 cursor-default group hover:border-emerald-500/40 hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.2)] hover:-translate-y-1 relative overflow-hidden transition-all duration-300">
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/30 transition-all duration-500"></div>
          <div className="flex justify-between items-start mb-3 relative z-10">
             <div className="text-gray-400 text-xs font-bold uppercase tracking-widest">Total Scores</div>
             <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 p-3 rounded-2xl text-emerald-400 group-hover:rotate-6 transition-transform shadow-[0_4px_20px_-5px_rgba(16,185,129,0.3)]"><Target size={22} /></div>
          </div>
          <div className="text-5xl font-extrabold text-white tracking-tighter drop-shadow-sm mb-2 relative z-10">{scores.length}</div>
          <div className="text-xs text-emerald-400/90 font-semibold relative z-10 flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div> Rolling out of 5 max</div>
        </div>

        <div className="glass-card !p-6 cursor-default group hover:border-blue-500/40 hover:shadow-[0_10px_40px_-10px_rgba(59,130,246,0.2)] hover:-translate-y-1 relative overflow-hidden transition-all duration-300">
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/30 transition-all duration-500"></div>
          <div className="flex justify-between items-start mb-3 relative z-10">
             <div className="text-gray-400 text-xs font-bold uppercase tracking-widest">Best Match</div>
             <div className="bg-gradient-to-br from-blue-500/20 to-blue-500/5 p-3 rounded-2xl text-blue-400 group-hover:-rotate-6 transition-transform shadow-[0_4px_20px_-5px_rgba(59,130,246,0.3)]"><Ticket size={22} /></div>
          </div>
          <div className="text-5xl font-extrabold text-white tracking-tighter drop-shadow-sm mb-2 relative z-10">{bestMatch} <span className="text-2xl text-gray-600 font-bold tracking-normal">/ 5</span></div>
          <div className="text-xs text-blue-400/90 font-semibold relative z-10 flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div> Highest draw match</div>
        </div>

        <div className="glass-card !p-6 cursor-default group hover:border-yellow-500/40 hover:shadow-[0_10px_40px_-10px_rgba(234,179,8,0.2)] hover:-translate-y-1 relative overflow-hidden transition-all duration-300">
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl group-hover:bg-yellow-500/30 transition-all duration-500"></div>
          <div className="flex justify-between items-start mb-3 relative z-10">
             <div className="text-gray-400 text-xs font-bold uppercase tracking-widest">Lifetime Winnings</div>
             <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-500/5 p-3 rounded-2xl text-yellow-400 group-hover:rotate-6 transition-transform shadow-[0_4px_20px_-5px_rgba(234,179,8,0.3)]"><Trophy size={22} /></div>
          </div>
          <div className={`text-5xl font-extrabold tracking-tighter drop-shadow-sm mb-2 relative z-10 ${totalWinnings > 0 ? 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-emerald-400' : 'text-gray-400'}`}>${totalWinnings}</div>
          <div className="text-xs text-yellow-500/90 font-semibold relative z-10 flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Total prize value earned</div>
        </div>

        <div className={`glass-card !p-6 relative overflow-hidden group cursor-default hover:-translate-y-1 transition-all duration-300 border-t-[3px] ${profile?.subscription_status === 'Active' ? 'border-t-emerald-500 hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.25)] hover:border-emerald-500/40' : 'border-t-rose-500 hover:shadow-[0_10px_40px_-10px_rgba(244,63,94,0.25)] hover:border-rose-500/40'}`}>
          <div className={`absolute inset-0 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity duration-500 ${profile?.subscription_status === 'Active' ? 'from-emerald-500 to-transparent' : 'from-rose-500 to-transparent'}`}></div>
          <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100 mix-blend-screen" style={{ backgroundColor: profile?.subscription_status === 'Active' ? 'rgba(16,185,129,0.2)' : 'rgba(244,63,94,0.2)'}}></div>
          <div className="flex justify-between items-start mb-3 relative z-10">
             <div className="text-gray-400 text-xs font-bold uppercase tracking-widest">Status</div>
             <div className={`p-3 rounded-2xl group-hover:-rotate-6 transition-transform shadow-lg ${profile?.subscription_status === 'Active' ? 'bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 text-emerald-400' : 'bg-gradient-to-br from-rose-500/20 to-rose-500/5 text-rose-500'}`}><CreditCard size={22} /></div>
          </div>
          <div className="text-2xl font-bold text-white relative z-10 flex flex-col gap-1 mt-1 mb-2">
            {profile?.subscription_status === 'Active' ? 
              <span className="text-emerald-400 flex items-center gap-2 font-extrabold tracking-tight text-4xl drop-shadow-[0_0_10px_rgba(16,185,129,0.3)]"><CheckCircle size={28} className="stroke-[3]"/> Active</span> : 
              <span className="text-rose-500 font-extrabold tracking-tight text-4xl drop-shadow-[0_0_10px_rgba(244,63,94,0.3)]">Inactive</span>}
          </div>
          <div className={`text-xs font-semibold relative z-10 flex items-center gap-1.5 ${profile?.subscription_status === 'Active' ? 'text-emerald-400/90' : 'text-rose-400/90'}`}><div className={`w-1.5 h-1.5 rounded-full ${profile?.subscription_status === 'Active' ? 'bg-emerald-400' : 'bg-rose-400'}`}></div> {profile?.subscription_type} Plan</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Main Column */}
         <div className="lg:col-span-2 space-y-8">
            
            {/* Draws Section */}
            <div className="glass-card !p-0 overflow-hidden group hover:border-emerald-500/30 transition-colors duration-500">
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                <h3 className="text-xl font-extrabold flex items-center gap-3"><Trophy size={24} className="text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" /> Recent Draw Results</h3>
                <Link to="/draws" className="text-sm font-bold text-emerald-400 hover:text-white flex items-center gap-1.5 transition-all bg-emerald-500/10 hover:bg-emerald-500 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] py-2 px-4 rounded-full">View All <ArrowRight size={16} strokeWidth={3} /></Link>
              </div>
              
              <div className="p-6 relative">
                {draws.length === 0 ? (
                  <div className="text-center py-16 px-6 bg-gradient-to-b from-black/20 to-black/40 rounded-2xl border border-white/5 shadow-inner relative overflow-hidden group/empty">
                    <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover/empty:opacity-100 transition-opacity duration-700"></div>
                    <div className="bg-emerald-500/10 w-20 h-20 rounded-3xl mx-auto flex items-center justify-center mb-6 group-hover/empty:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                       <Ticket className="text-emerald-400" size={40} strokeWidth={1.5} />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">No Draws Yet</h4>
                    <p className="text-gray-400 mb-6 max-w-sm mx-auto">Results from the monthly automated system will appear here.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {draws.slice(0, 3).map(d => (
                      <div key={d.result_id} className="bg-black/40 border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-5 hover:border-emerald-500/40 hover:bg-white/[0.04] hover:shadow-[0_5px_20px_rgba(0,0,0,0.3)] transition-all duration-300 relative overflow-hidden group/item">
                        {d.matches >= 3 && <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-48 h-48 bg-emerald-500/10 rounded-full blur-[50px] pointer-events-none group-hover/item:bg-emerald-500/20 group-hover/item:scale-150 transition-all duration-700"></div>}
                        
                        <div className="relative z-10 w-full sm:w-auto">
                          <div className="text-xs text-emerald-400 font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                             <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
                             {new Date(d.draw_date).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })} Draw
                          </div>
                          <div className="flex gap-2.5">
                            {d.numbers.map((n, i) => (
                              <div key={i} className={`w-11 h-11 rounded-full flex items-center justify-center font-extrabold text-base transition-transform group-hover/item:scale-105 duration-300 ${d.matches >= 3 ? 'bg-gradient-to-br from-emerald-500/30 to-emerald-500/10 text-emerald-300 border border-emerald-400/50 shadow-[0_0_15px_rgba(16,185,129,0.4)]' : 'bg-white/5 border border-white/10 text-gray-300'}`}>
                                {n}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-10 relative z-10 w-full sm:w-auto p-5 sm:p-0 bg-white/[0.02] sm:bg-transparent rounded-xl sm:rounded-none border border-white/5 sm:border-transparent mt-4 sm:mt-0">
                          <div className="text-center flex-1 sm:flex-none">
                            <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-2">Matches</div>
                            <div className={`text-3xl font-extrabold drop-shadow-md ${d.matches >= 3 ? 'text-transparent bg-clip-text bg-gradient-to-b from-emerald-300 to-emerald-600' : 'text-gray-300'}`}>{d.matches}</div>
                          </div>
                          <div className="w-[1px] h-12 bg-white/10 hidden sm:block"></div>
                          <div className="text-center flex-1 sm:flex-none sm:text-right sm:min-w-[100px]">
                            <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-2">Prize</div>
                            <div className={`text-3xl font-extrabold drop-shadow-md ${d.winnings > 0 ? 'text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-amber-500' : 'text-gray-500'}`}>${d.winnings}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Scores Section */}
            <div className="glass-card !p-0 overflow-hidden group hover:border-blue-500/30 transition-colors duration-500">
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                <h3 className="text-xl font-extrabold flex items-center gap-3"><Target size={24} className="text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" /> Latest Scores</h3>
                <Link to="/scores" className="text-sm font-bold text-blue-400 hover:text-white flex items-center gap-1.5 transition-all bg-blue-500/10 hover:bg-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] py-2 px-4 rounded-full">Manage <ArrowRight size={16} strokeWidth={3} /></Link>
              </div>

              <div className="p-6">
                {scores.length === 0 ? (
                  <div className="text-center py-16 px-6 bg-gradient-to-b from-black/20 to-black/40 rounded-2xl border border-white/5 shadow-inner relative overflow-hidden group/empty">
                     <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover/empty:opacity-100 transition-opacity duration-700"></div>
                     <div className="bg-blue-500/10 w-20 h-20 rounded-3xl mx-auto flex items-center justify-center mb-6 group-hover/empty:scale-110 group-hover:-rotate-3 transition-transform duration-500 shadow-[0_0_30px_rgba(59,130,246,0.1)]">
                        <Target className="text-blue-400" size={40} strokeWidth={1.5} />
                     </div>
                     <h4 className="text-xl font-bold text-white mb-2">No Scores Logged</h4>
                     <p className="text-gray-400 mb-6 max-w-sm mx-auto">Play a round of golf and enter your Stableford score to participate.</p>
                     <Link to="/scores" className="btn-secondary py-2.5 px-6 rounded-lg inline-flex items-center gap-2 border-blue-500/50 text-blue-400 hover:bg-blue-500 hover:text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                        <Plus size={18} /> Add Your First Score
                     </Link>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-white/5 shadow-lg bg-black/40">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-[#0f172a] text-gray-400 text-xs uppercase tracking-widest font-extrabold shadow-sm relative z-10">
                        <tr>
                          <th className="px-6 py-5">Date Logged</th>
                          <th className="px-6 py-5 text-right w-1/3">Stableford Score</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 relative z-0">
                        {scores.slice(0, 5).map((s, idx) => (
                          <tr key={s.id} className="hover:bg-white/[0.04] hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] transition-all duration-300 group">
                            <td className="px-6 py-5 text-sm text-gray-300 flex items-center gap-4 font-bold">
                               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-blue-500/30 group-hover:bg-blue-500/10 transition-colors">
                                  {idx === 0 ? <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse"></span> : <span className="text-gray-500 text-xs font-mono">{idx + 1}</span>}
                               </div>
                               <div>
                                 <div className="text-white group-hover:text-blue-200 transition-colors">{new Date(s.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}</div>
                                 <div className="text-xs text-gray-500 font-medium mt-0.5">{idx === 0 ? 'Most Recent Entry' : 'Historical Data'}</div>
                               </div>
                            </td>
                            <td className="px-6 py-5 text-right">
                               <span className="font-extrabold text-white text-2xl group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-blue-300 transition-all drop-shadow-md">{s.score}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

         </div>

         {/* Secondary Column */}
         <div className="space-y-8">
            {/* Charity Impact */}
            <div className="glass-card !p-0 bg-gradient-to-br from-[#1e293b]/50 to-rose-900/10 overflow-hidden relative group hover:border-rose-500/30 transition-all duration-500 hover:shadow-[0_10px_30px_-10px_rgba(244,63,94,0.15)]">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-rose-500/10 rounded-full blur-[60px] pointer-events-none group-hover:bg-rose-500/20 group-hover:scale-125 transition-all duration-700"></div>
              
              <div className="p-6 relative z-10 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-rose-500/20 to-rose-500/5 p-2.5 rounded-xl shadow-[0_0_15px_rgba(244,63,94,0.2)]"><Heart size={22} className="text-rose-400 fill-rose-500/20" /></div>
                  <h3 className="text-xl font-extrabold">Charity Impact</h3>
                </div>
              </div>
              
              <div className="p-6 relative z-10">
                <div className="bg-black/40 rounded-3xl p-6 border border-white/5 mb-6 shadow-xl relative overflow-hidden group/inner hover:bg-black/50 transition-colors">
                  <div className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-3">Selected Cause</div>
                  <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 mb-8">{profile?.charity || 'None Selected'}</div>
                  
                  <div className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-3 flex justify-between">
                     <span>Contribution</span>
                     <span className="text-emerald-400 font-extrabold text-sm">{profile?.charity_percentage || 10}%</span>
                  </div>
                  <div className="w-full h-3.5 bg-white/5 rounded-full overflow-hidden shadow-inner border border-white/5 relative">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSI+PC9yZWN0Pgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMiIgc3Ryb2tlLXdpZHRoPSIxIj48L3BhdGg+Cjwvc3ZnPg==')] opacity-20"></div>
                    <div className="h-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-300 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.8)] relative z-10" style={{ width: `${profile?.charity_percentage || 0}%`}}></div>
                  </div>
                </div>
                <Link to="/charity" className="btn-secondary w-full py-3.5 rounded-xl border-rose-500/50 text-rose-400 hover:bg-rose-500 hover:text-white hover:border-transparent hover:shadow-[0_0_20px_rgba(244,63,94,0.4)]">Update Preferences</Link>
              </div>
            </div>

            {/* Recent Activity Feed */}
            <div className="glass-card !p-0 overflow-hidden group hover:border-purple-500/30 transition-colors duration-500">
              <div className="p-6 border-b border-white/5 flex items-center gap-3 bg-white/[0.02]">
                <div className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 p-2.5 rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.2)]"><Activity size={22} className="text-purple-400" /></div>
                <h3 className="text-xl font-extrabold">Recent Activity</h3>
              </div>
              
              <div className="p-6">
                {activities.length === 0 ? (
                  <div className="text-center py-10 text-gray-500 text-sm bg-black/20 rounded-2xl border border-white/5">No activity found yet.</div>
                ) : (
                  <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                    {activities.map((act, i) => (
                      <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group/timeline">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-white/20 bg-[#0f172a] shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover/timeline:scale-125 duration-300">
                           <div className={`w-2.5 h-2.5 rounded-full ${act.type === 'draw' ? 'bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.9)]' : 'bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.9)]'}`}></div>
                        </div>
                        <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] p-5 rounded-2xl bg-white/5 border border-white/5 shadow-md hover:bg-white/[0.08] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                          <div className={`absolute -right-4 -top-4 w-16 h-16 rounded-full blur-xl opacity-0 group-hover/timeline:opacity-40 transition-opacity duration-500 ${act.type === 'draw' ? 'bg-yellow-500' : 'bg-blue-500'}`}></div>
                          <div className="flex items-center justify-between space-x-2 mb-2 relative z-10">
                            <div className="text-sm font-extrabold text-white">{act.text}</div>
                          </div>
                          <div className="text-xs text-gray-500 flex items-center gap-1.5 font-bold uppercase tracking-widest relative z-10"><Clock size={12} className="text-gray-400" /> {act.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
