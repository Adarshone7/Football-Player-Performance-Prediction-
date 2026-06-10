
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  BrainCircuit, 
  Activity, 
  ChevronRight, 
  TrendingUp, 
  Filter, 
  Database,
  Shield,
  User,
  Globe,
  Trash2,
  Edit3
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { store } from '../store';
import { Player, Prediction, Position } from '../types';

const AdminDashboardPage: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [predictions, setPredictions] = useState<Prediction[]>([]);

  useEffect(() => {
    setPlayers(store.getPlayers());
    setPredictions(store.getPredictions());
  }, []);

  const getPositionData = () => {
    const counts: Record<string, number> = {
      Goalkeeper: 0, Defender: 0, Midfielder: 0, Forward: 0
    };
    players.forEach(p => { 
      if (counts[p.position] !== undefined) {
        counts[p.position]++; 
      }
    });
    return Object.keys(counts).map(key => ({ name: key, count: counts[key] }));
  };

  const handleDeletePlayer = (id: string) => {
    if (window.confirm('Delete this player from the database permanently?')) {
      store.deletePlayer(id);
      setPlayers(store.getPlayers());
    }
  };

  const chartData = getPositionData();
  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  const stats = [
    { label: 'Total Players', value: players.length, icon: Users, color: 'emerald' },
    { label: 'Predictions Run', value: predictions.length, icon: BrainCircuit, color: 'blue' },
    { label: 'Database Health', value: '100%', icon: Database, color: 'amber' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <Database className="text-emerald-600" size={32} />
            Central Player Database
          </h1>
          <p className="text-slate-500">Real-time management of scouting data and AI performance metrics</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/predictions" className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 shadow-sm transition-all flex items-center gap-2">
            Historical Logs
          </Link>
          <Link to="/predict" className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all flex items-center gap-2">
            New Prediction
          </Link>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-6">
            <div className={`p-4 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
              <stat.icon size={32} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Position Distribution Chart */}
        <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-black text-slate-800 mb-6 flex items-center gap-2 uppercase tracking-widest">
            <Filter size={18} className="text-blue-500" />
            Roster Composition
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', fontWeight: 'bold'}}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 uppercase tracking-widest">
              <TrendingUp size={18} className="text-emerald-500" />
              Recent AI Audits
            </h3>
            <Link to="/admin/predictions" className="text-xs text-emerald-600 font-black uppercase hover:underline">View Log</Link>
          </div>
          <div className="space-y-3">
            {predictions.slice(0, 4).map((p, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-black text-slate-700 shadow-sm text-xs">
                    {p.playerName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{p.playerName}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{new Date(p.timestamp).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-emerald-600">{p.predictedScore}</p>
                  <p className="text-[8px] uppercase font-black text-slate-400">{p.category}</p>
                </div>
              </div>
            ))}
            {predictions.length === 0 && (
              <div className="text-center py-8">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest italic">No activities recorded</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Global Registered Players Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-8 py-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 uppercase tracking-widest">
            <Users size={18} className="text-emerald-600" />
            Registered Player Database
          </h3>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black uppercase">
            {players.length} Verified Records
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Scouting Profile</th>
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Affiliation</th>
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Position</th>
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Matches</th>
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Database Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {players.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-black text-slate-900 text-sm leading-tight">{p.fullName}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">ID: {p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-slate-600 font-bold text-xs">
                      <Shield size={14} className="text-blue-500" />
                      {p.club}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1 uppercase font-bold">
                       <Globe size={10} /> {p.country}
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border ${
                      p.position === Position.Forward ? 'bg-rose-50 text-rose-600 border-rose-100' :
                      p.position === Position.Midfielder ? 'bg-amber-50 text-amber-600 border-amber-100' :
                      p.position === Position.Defender ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      'bg-emerald-50 text-emerald-600 border-emerald-100'
                    }`}>
                      {p.position}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="font-black text-slate-900 text-sm">{p.matchesPlayed}</span>
                    <p className="text-[8px] text-slate-400 font-black uppercase">Appeared</p>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleDeletePlayer(p.id)}
                        className="p-2 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                        title="Delete from Database"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {players.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <Database size={48} className="text-slate-200" />
                      <p className="text-slate-400 font-bold uppercase tracking-widest text-xs italic">
                        The player database is currently empty.
                      </p>
                    </div>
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

export default AdminDashboardPage;
