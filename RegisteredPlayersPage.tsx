
import React, { useState, useEffect } from 'react';
import { Search, Filter, Trash2, Edit3, User, Globe, Shield } from 'lucide-react';
import { store } from '../store';
import { Player, Position } from '../types';

const RegisteredPlayersPage: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [search, setSearch] = useState('');
  const [filterPos, setFilterPos] = useState<string>('All');

  useEffect(() => {
    setPlayers(store.getPlayers());
  }, []);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      store.deletePlayer(id);
      setPlayers(store.getPlayers());
    }
  };

  const filteredPlayers = players.filter(p => {
    const matchesSearch = p.fullName.toLowerCase().includes(search.toLowerCase()) || 
                          p.club.toLowerCase().includes(search.toLowerCase());
    const matchesPos = filterPos === 'All' || p.position === filterPos;
    return matchesSearch && matchesPos;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Registered Players</h1>
        <p className="text-slate-500">Manage all registered football players in the database</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search by name or club..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all bg-white"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-slate-400" />
          <select
            value={filterPos}
            onChange={(e) => setFilterPos(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="All">All Positions</option>
            {Object.values(Position).map(pos => (
              <option key={pos} value={pos}>{pos}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Players Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Player</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Team/Club</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Position</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Stats (G/A)</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPlayers.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{p.fullName}</p>
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <Globe size={12} /> {p.country}, {p.age}y
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600 font-medium">
                      <Shield size={16} className="text-blue-500" />
                      {p.club}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                      p.position === Position.Forward ? 'bg-rose-50 text-rose-600 border-rose-100' :
                      p.position === Position.Midfielder ? 'bg-amber-50 text-amber-600 border-amber-100' :
                      p.position === Position.Defender ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      'bg-emerald-50 text-emerald-600 border-emerald-100'
                    }`}>
                      {p.position}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium">
                      <span className="text-slate-900">{p.goals} Goals</span>
                      <span className="text-slate-400 mx-2">/</span>
                      <span className="text-slate-900">{p.assists} Assists</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{p.matchesPlayed} Matches played</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                        <Edit3 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(p.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredPlayers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                    No players found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RegisteredPlayersPage;
