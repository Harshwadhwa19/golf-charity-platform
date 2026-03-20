import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CreditCard, Target, Ticket, Heart, ShieldAlert, LogOut, User, Menu, X } from 'lucide-react';

const Layout = ({ user, setUser }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Subscribe', path: '/subscribe', icon: CreditCard },
    { name: 'Scores', path: '/scores', icon: Target },
    { name: 'Draws', path: '/draws', icon: Ticket },
    { name: 'Charity', path: '/charity', icon: Heart },
  ];

  if (user?.is_admin) {
    links.push({ name: 'Admin', path: '/admin', icon: ShieldAlert });
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="min-h-screen text-white transition-all duration-300 flex flex-col">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-50 w-full bg-[#0f172a]/80 backdrop-blur-lg border-b border-surfaceBorder shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white">Golf<span className="text-primary">Charity</span></h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {links.map((link) => {
                const Icon = link.icon;
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                      active ? 'bg-primary/20 text-primary shadow-[0_0_10px_rgba(16,185,129,0.15)] glow-effect' : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="text-sm font-medium">{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* User Profile & Logout (Desktop) */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2 bg-white/5 border border-surfaceBorder rounded-full px-3 py-1.5 shadow-sm hover:bg-white/10 transition-colors cursor-default">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <User size={14} />
                </div>
                <span className="text-sm font-medium text-gray-200">{user?.email?.split('@')[0]}</span>
              </div>
              <button
                onClick={handleLogout}
                className="text-gray-400 hover:text-red-400 transition-colors p-2 rounded-full hover:bg-red-400/10"
                title="Sign Out"
              >
                <LogOut size={20} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-300 hover:text-white focus:outline-none p-2 rounded-lg hover:bg-white/5"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0f172a] border-b border-surfaceBorder absolute w-full left-0 animate-fade-in shadow-xl">
            <div className="px-4 pt-2 pb-4 space-y-1">
              {links.map((link) => {
                const Icon = link.icon;
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${
                      active ? 'bg-primary/20 text-primary font-bold' : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
              <div className="border-t border-surfaceBorder mt-4 pt-4">
                <div className="flex items-center gap-3 px-3 py-2 mb-2 text-gray-300 bg-white/5 rounded-xl">
                  <User size={20} className="text-primary" />
                  <span className="font-medium">{user?.email}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-3 py-3 w-full rounded-xl text-gray-300 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                >
                  <LogOut size={20} />
                  <span className="font-medium">Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in-up">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
