
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus, ShieldCheck, Info } from 'lucide-react';
import { Position, InjuryHistory, Player } from '../types';
import { store } from '../store';

const RegistrationPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    fullName: '',
    age: 20,
    country: '',
    club: '',
    position: Position.Midfielder,
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (store.getPlayerByUsername(formData.username)) {
      setError('Username already exists. Please choose another.');
      return;
    }

    const newPlayer: Player = {
      ...formData,
      id: `PLY-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      registeredAt: new Date().toISOString(),
      matchesPlayed: 0,
      minutesPlayed: 0,
      goals: 0,
      assists: 0,
      totalShots: 0,
      shotsOnTarget: 0,
      passAccuracy: 0,
      tackles: 0,
      yellowCards: 0,
      redCards: 0,
      // GK Defaults
      cleanSheets: 0,
      saves: 0,
      savePercentage: 0,
      penaltySaves: 0,
      highClaims: 0,
      dribblesPerMatch: 0,
      interceptionsPerMatch: 0,
      sprintSpeed: 5,
      stamina: 5,
      injuryHistory: InjuryHistory.None,
    };

    store.savePlayer(newPlayer);
    setSuccess('Registration successful! Redirecting to login...');
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <UserPlus size={24} className="text-emerald-600" />
          Player Registration
        </h1>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-8 space-y-6">
          <div className="bg-emerald-50 p-4 rounded-2xl flex items-start gap-3 border border-emerald-100">
            <Info className="text-emerald-600 mt-1" size={20} />
            <p className="text-sm text-emerald-800">
              Complete your basic profile below. You can enter your specific performance stats when running a prediction.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded text-rose-700 font-medium text-sm animate-in shake-in">
                {error}
              </div>
            )}
            {success && (
              <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded text-emerald-700 font-medium text-sm">
                {success}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2 space-y-4 pt-2 border-t border-slate-100 mt-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Account Credentials</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Username</label>
                    <input
                      type="text"
                      name="username"
                      required
                      value={formData.username}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                      placeholder="johndoe123"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
                    <input
                      type="password"
                      name="password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </div>

              <div className="col-span-1 md:col-span-2 space-y-4 pt-6 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Personal & Career Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                      placeholder="Lionel Messi"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Age</label>
                    <input
                      type="number"
                      name="age"
                      required
                      min="12"
                      max="60"
                      value={formData.age}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Country</label>
                    <input
                      type="text"
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                      placeholder="Argentina"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Club / Team Name</label>
                    <input
                      type="text"
                      name="club"
                      required
                      value={formData.club}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                      placeholder="Inter Miami CF"
                    />
                  </div>
                </div>
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-1">Playing Position</label>
                <select
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none bg-no-repeat bg-[right_1rem_center] bg-[length:1em_1em]"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")` }}
                >
                  {Object.values(Position).map(pos => (
                    <option key={pos} value={pos}>{pos}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 text-lg flex items-center justify-center gap-2"
            >
              <ShieldCheck size={24} />
              Register Account
            </button>
          </form>
        </div>
      </div>
      <p className="text-center text-slate-500 text-sm">
        Already have an account? <button onClick={() => navigate('/login')} className="text-emerald-600 font-bold hover:underline">Log in</button>
      </p>
    </div>
  );
};

export default RegistrationPage;
