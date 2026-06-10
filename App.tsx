
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { LayoutDashboard, FileSearch, Home, LogIn, LogOut, Menu, X, PlusCircle, UserCircle } from 'lucide-react';

import HomePage from './pages/HomePage';
import RegistrationPage from './pages/RegistrationPage';
import PlayerLoginPage from './pages/PlayerLoginPage';
import PredictionFormPage from './pages/PredictionFormPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import PredictionDetailsPage from './pages/PredictionDetailsPage';
import { Player } from './types';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('isAdmin') === 'true';
  });

  const [user, setUser] = useState<Player | null>(() => {
    const savedUser = localStorage.getItem('activeUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAdminLogin = () => {
    setIsAdmin(true);
    localStorage.setItem('isAdmin', 'true');
  };

  const handlePlayerLogin = (player: Player) => {
    setUser(player);
    localStorage.setItem('activeUser', JSON.stringify(player));
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setUser(null);
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('activeUser');
    window.location.hash = '/';
  };

  const NavLink = ({ to, icon: Icon, children, onClick }: any) => (
    <Link
      to={to}
      onClick={() => {
        setIsMobileMenuOpen(false);
        onClick?.();
      }}
      className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-all"
    >
      <Icon size={20} />
      <span>{children}</span>
    </Link>
  );

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-slate-50">
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link to="/" className="flex items-center gap-2">
                  <div className="bg-emerald-600 p-1.5 rounded-lg text-white">
                    <LayoutDashboard size={24} />
                  </div>
                  <span className="font-bold text-xl text-slate-800 hidden sm:block">FPP System</span>
                </Link>
              </div>

              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-4">
                <NavLink to="/" icon={Home}>Home</NavLink>
                <NavLink to="/predict" icon={FileSearch}>Predict</NavLink>
                
                {isAdmin ? (
                  <>
                    <NavLink to="/admin" icon={LayoutDashboard}>Dashboard</NavLink>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-all font-medium"
                    >
                      <LogOut size={20} />
                      Logout
                    </button>
                  </>
                ) : user ? (
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 text-emerald-700 bg-emerald-50 rounded-lg font-medium">
                       <UserCircle size={20} />
                       {user.fullName}
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-all font-medium"
                    >
                      <LogOut size={20} />
                      Logout
                    </button>
                  </div>
                ) : (
                  <>
                    <NavLink to="/login" icon={LogIn}>Login</NavLink>
                    <NavLink to="/register" icon={PlusCircle}>Register</NavLink>
                    <NavLink to="/admin-login" icon={UserCircle}>Admin</NavLink>
                  </>
                )}
              </div>

              {/* Mobile Menu Button */}
              <div className="flex items-center md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="text-gray-600 hover:text-gray-900 focus:outline-none"
                >
                  {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Nav */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-b border-gray-200 py-4 px-4 space-y-2">
              <NavLink to="/" icon={Home}>Home</NavLink>
              <NavLink to="/predict" icon={FileSearch}>Predict</NavLink>
              {isAdmin ? (
                <>
                  <NavLink to="/admin" icon={LayoutDashboard}>Admin Dashboard</NavLink>
                  <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-rose-600 font-medium"><LogOut size={20}/> Logout</button>
                </>
              ) : user ? (
                <>
                  <div className="px-4 py-2 text-emerald-700 font-bold border-b border-slate-100">{user.fullName}</div>
                  <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-rose-600 font-medium"><LogOut size={20}/> Logout</button>
                </>
              ) : (
                <>
                  <NavLink to="/login" icon={LogIn}>Login</NavLink>
                  <NavLink to="/register" icon={PlusCircle}>Register</NavLink>
                  <NavLink to="/admin-login" icon={UserCircle}>Admin Login</NavLink>
                </>
              )}
            </div>
          )}
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<HomePage isAdmin={isAdmin} user={user} />} />
            <Route path="/register" element={<RegistrationPage />} />
            <Route path="/login" element={<PlayerLoginPage onLogin={handlePlayerLogin} />} />
            <Route path="/admin-login" element={<AdminLoginPage onLogin={handleAdminLogin} />} />
            <Route path="/predict" element={<PredictionFormPage activeUser={user} />} />
            <Route path="/admin" element={isAdmin ? <AdminDashboardPage /> : <AdminLoginPage onLogin={handleAdminLogin} />} />
            <Route path="/admin/predictions" element={isAdmin ? <PredictionDetailsPage /> : <AdminLoginPage onLogin={handleAdminLogin} />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} Football Player Performance Prediction System. Powered by Gemini AI.
            </p>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
