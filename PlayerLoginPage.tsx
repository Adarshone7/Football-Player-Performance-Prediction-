
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Lock, User, ArrowLeft } from 'lucide-react';
import { store } from '../store';
import { Player } from '../types';

interface Props {
  onLogin: (player: Player) => void;
}

const PlayerLoginPage: React.FC<Props> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const player = store.getPlayerByUsername(username);
    
    if (player && player.password === password) {
      onLogin(player);
      navigate('/predict');
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <div className="mb-6">
         <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>
      </div>
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl mb-4">
            <LogIn size={40} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Player Login</h2>
          <p className="text-slate-500">Access your performance analytics</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl text-sm font-medium animate-in shake-in">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 text-slate-400" size={20} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                placeholder="Enter username"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 text-slate-400" size={20} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                placeholder="Enter password"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
           <p className="text-slate-500">Don't have an account?</p>
           <Link to="/register" className="text-emerald-600 font-bold hover:underline">Create a Player Account</Link>
        </div>
      </div>
    </div>
  );
};

export default PlayerLoginPage;
