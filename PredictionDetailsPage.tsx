
import React, { useState, useEffect } from 'react';
import { Search, Filter, Eye, X, ChevronRight, Activity, Zap } from 'lucide-react';
import { store } from '../store';
import { Prediction, PerformanceCategory } from '../types';

const PredictionDetailsPage: React.FC = () => {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<string>('All');
  const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);

  useEffect(() => {
    setPredictions(store.getPredictions());
  }, []);

  const filteredPredictions = predictions.filter(p => {
    const matchesSearch = p.playerName.toLowerCase().includes(search.toLowerCase());
    const matchesCat = filterCat === 'All' || p.category === filterCat;
    return matchesSearch && matchesCat;
  });

  const getCategoryColor = (cat: PerformanceCategory) => {
    switch (cat) {
      case PerformanceCategory.Star: return 'text-amber-600 bg-amber-50 border-amber-200';
      case PerformanceCategory.High: return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case PerformanceCategory.Average: return 'text-blue-600 bg-blue-50 border-blue-200';
      case PerformanceCategory.Low: return 'text-rose-600 bg-rose-50 border-rose-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Prediction History</h1>
        <p className="text-slate-500">Review historical AI performance assessments</p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search by player name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all bg-white"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-slate-400" />
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="All">All Categories</option>
            {Object.values(PerformanceCategory).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Predictions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Player</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Score</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Stats Summary</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPredictions.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-900">{p.playerName}</p>
                    <p className="text-xs text-slate-400">ID: {p.id}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-xl font-black text-slate-800">{p.predictedScore}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border ${getCategoryColor(p.category)}`}>
                      {p.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs space-x-2 text-slate-500">
                      <span>⚽ {p.stats.goals}</span>
                      <span>👟 {p.stats.assists}</span>
                      <span>🎯 {p.stats.passAccuracy}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-slate-600">{new Date(p.timestamp).toLocaleDateString()}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setSelectedPrediction(p)}
                      className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                    >
                      <Eye size={20} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredPredictions.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">
                    No predictions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedPrediction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedPrediction(null)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">{selectedPrediction.playerName}</h3>
                <p className="text-slate-400 text-sm">Prediction Analysis • {new Date(selectedPrediction.timestamp).toLocaleString()}</p>
              </div>
              <button onClick={() => setSelectedPrediction(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
              {/* Score Highlight */}
              <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Performance Score</p>
                  <p className="text-5xl font-black text-slate-900">{selectedPrediction.predictedScore}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Category</p>
                  <div className={`px-4 py-1.5 rounded-full border-2 font-black text-sm uppercase ${getCategoryColor(selectedPrediction.category)}`}>
                    {selectedPrediction.category} Player
                  </div>
                </div>
              </div>

              {/* Stats Breakdown */}
              <div className="space-y-4">
                <h4 className="font-bold text-slate-800 flex items-center gap-2">
                  <Activity size={18} className="text-blue-500" />
                  Stat Breakdown
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Goals', val: selectedPrediction.stats.goals },
                    { label: 'Assists', val: selectedPrediction.stats.assists },
                    { label: 'Pass %', val: selectedPrediction.stats.passAccuracy },
                    { label: 'Speed', val: selectedPrediction.stats.sprintSpeed },
                    { label: 'Tackles', val: selectedPrediction.stats.tackles },
                    { label: 'Interceptions', val: selectedPrediction.stats.interceptionsPerMatch },
                    { label: 'Stamina', val: selectedPrediction.stats.stamina },
                    { label: 'Matches', val: selectedPrediction.stats.matchesPlayed },
                  ].map((stat, i) => (
                    <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[10px] text-slate-500 font-bold uppercase mb-0.5">{stat.label}</p>
                      <p className="text-lg font-bold text-slate-800">{stat.val}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Explanation */}
              <div className="space-y-4">
                <h4 className="font-bold text-slate-800 flex items-center gap-2">
                  <Zap size={18} className="text-emerald-500" />
                  AI Logic Explanation
                </h4>
                <div className="p-6 bg-emerald-50/50 rounded-2xl border border-emerald-100 italic text-slate-700 leading-relaxed">
                  "{selectedPrediction.explanation}"
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
              <button 
                onClick={() => setSelectedPrediction(null)}
                className="px-8 py-2.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictionDetailsPage;
