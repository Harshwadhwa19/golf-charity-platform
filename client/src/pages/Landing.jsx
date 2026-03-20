import React from 'react';
import { Link } from 'react-router-dom';
import { Flag, Target, Trophy, Heart, CreditCard } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white overflow-hidden relative font-sans">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-emerald-500/10 rounded-[100%] blur-[120px] pointer-events-none"></div>

      {/* Navbar */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2 text-emerald-400">
          <Flag size={28} className="fill-current" />
          <span className="text-2xl font-bold tracking-tight text-white mb-0.5">GolfDraw</span>
        </div>
        <Link to="/login" className="bg-emerald-500 hover:bg-emerald-400 text-white font-medium py-2.5 px-6 rounded-lg transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)]">
          Dashboard
        </Link>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-24 pb-24 text-center animate-fade-in-up">
        <h1 className="text-6xl md:text-[5rem] lg:text-[5.5rem] leading-[1.1] font-extrabold tracking-tight mb-8 drop-shadow-xl text-white">
          Golf Meets <span className="text-emerald-500">Charity</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Enter your golf scores, participate in monthly draws, win prizes, and support charities you care about.
        </p>
        <Link to="/signup" className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-medium py-4 px-8 rounded-xl transition-all duration-300 hover:-translate-y-1 shadow-[0_0_30px_rgba(16,185,129,0.25)] hover:shadow-[0_0_40px_rgba(16,185,129,0.45)]">
          Start Playing <span className="text-xl leading-none">&rarr;</span>
        </Link>
      </div>

      {/* Features Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b]/40 border border-white/5 rounded-[20px] p-8 backdrop-blur-sm hover:bg-[#1e293b]/70 transition-all duration-300">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 mb-6">
              <Target size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Enter Scores</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Log your Stableford scores after every round.</p>
          </div>
          
          <div className="bg-[#1e293b]/40 border border-white/5 rounded-[20px] p-8 backdrop-blur-sm hover:bg-[#1e293b]/70 transition-all duration-300">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 mb-6">
              <Trophy size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Win Prizes</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Match numbers in the monthly draw to win big.</p>
          </div>

          <div className="bg-[#1e293b]/40 border border-white/5 rounded-[20px] p-8 backdrop-blur-sm hover:bg-[#1e293b]/70 transition-all duration-300">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 mb-6">
              <Heart size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Support Charity</h3>
            <p className="text-gray-400 text-sm leading-relaxed">A portion of your sub goes to a charity you pick.</p>
          </div>

          <div className="bg-[#1e293b]/40 border border-white/5 rounded-[20px] p-8 backdrop-blur-sm hover:bg-[#1e293b]/70 transition-all duration-300">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 mb-6">
              <CreditCard size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Easy Subscription</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Seamless sign up and automatic certified entry.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
