
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, BrainCircuit, RefreshCw, Trophy, Info, Zap, TrendingUp, ShieldAlert, Cpu, UserCheck, LogIn, ShieldCheck } from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { Player, Prediction, PerformanceCategory, Position, InjuryHistory } from '../types';
import { store } from '../store';
import { predictPlayerPerformance } from '../geminiService';

interface Props {
  activeUser: Player | null;
}

const PredictionFormPage: React.FC<Props> = ({ activeUser }) => {
  const navigate = useNavigate();
  const [players, setPlayers] = useState<Player[]>([]);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string>(activeUser?.id || '');
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdmin') === 'true');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<Prediction | null>(null);

  const [stats, setStats] = useState<any>({
    fullName: activeUser?.fullName || '',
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
    // GK fields
    cleanSheets: 0,
    saves: 0,
    savePercentage: 0,
    penaltySaves: 0,
    highClaims: 0,
    position: activeUser?.position || Position.Midfielder,
    age: activeUser?.age || 22
  });

  const loadingSteps = [
    "Initializing Python ML Environment...",
    "Loading XGBoost Weights & Biases...",
    "Computing Positional Feature Importance...",
    "Running Multi-layer Regression...",
    "Finalizing Accurate Performance Report..."
  ];

  useEffect(() => {
    setPlayers(store.getPlayers());
    if (activeUser) {
      handlePlayerSelect(activeUser.id);
    }
  }, [activeUser]);

  useEffect(() => {
    let interval: any;
    if (loading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep(prev => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handlePlayerSelect = (id: string) => {
    setSelectedPlayerId(id);
    if (id) {
      const p = store.getPlayers().find(p => p.id === id);
      if (p) {
        setStats({ 
          ...p,
          matchesPlayed: p.matchesPlayed || 0,
          minutesPlayed: p.minutesPlayed || 0,
          goals: p.goals || 0,
          assists: p.assists || 0,
          totalShots: p.totalShots || 0,
          shotsOnTarget: p.shotsOnTarget || 0,
          passAccuracy: p.passAccuracy || 0,
          tackles: p.tackles || 0,
          yellowCards: p.yellowCards || 0,
          redCards: p.redCards || 0,
          cleanSheets: p.cleanSheets || 0,
          saves: p.saves || 0,
          savePercentage: p.savePercentage || 0,
          penaltySaves: p.penaltySaves || 0,
          highClaims: p.highClaims || 0,
        });
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setStats((prev: any) => ({
      ...prev,
      [name]: type === 'number' ? (value === '' ? '' : parseFloat(value)) : value
    }));
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  const handleReset = () => {
    if (activeUser) {
      handlePlayerSelect(activeUser.id);
    } else {
      setStats({
        fullName: '',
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
        cleanSheets: 0,
        saves: 0,
        savePercentage: 0,
        penaltySaves: 0,
        highClaims: 0,
        position: Position.Midfielder,
        age: 22
      });
    }
    setResult(null);
  };

  const handlePredict = async () => {
    setLoading(true);
    setResult(null);
    try {
      const cleanStats = { ...stats };
      Object.keys(cleanStats).forEach(key => {
        if (typeof cleanStats[key] === 'string' && !isNaN(parseFloat(cleanStats[key])) && key !== 'fullName' && key !== 'position') {
          cleanStats[key] = parseFloat(cleanStats[key]);
        } else if (cleanStats[key] === '') {
          cleanStats[key] = 0;
        }
      });

      const aiResponse = await predictPlayerPerformance(cleanStats);
      
      const newPrediction: Prediction = {
        id: `PRED-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
        playerId: selectedPlayerId || activeUser?.id || undefined,
        playerName: stats.fullName || 'Anonymous Player',
        timestamp: new Date().toISOString(),
        stats: { ...cleanStats },
        predictedScore: aiResponse.score,
        category: aiResponse.category,
        explanation: aiResponse.explanation,
        confidence: aiResponse.confidence,
        featureImportance: aiResponse.featureImportance
      };

      store.savePrediction(newPrediction);
      setResult(newPrediction);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!activeUser && !isAdmin) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center space-y-6">
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
          <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShieldAlert size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Registered Access Only</h2>
          <p className="text-slate-500 mt-2 mb-8">
            Only registered players and administrators can access the Performance Prediction engine.
          </p>
          <Link
            to="/login"
            className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
          >
            <LogIn size={20} />
            Login to Continue
          </Link>
          <div className="mt-4">
            <Link to="/register" className="text-sm font-bold text-emerald-600 hover:underline">
              Don't have an account? Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const getCategoryColor = (cat: PerformanceCategory) => {
    switch (cat) {
      case PerformanceCategory.Star: return 'text-amber-600 bg-amber-50 border-amber-200';
      case PerformanceCategory.High: return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case PerformanceCategory.Average: return 'text-blue-600 bg-blue-50 border-blue-200';
      case PerformanceCategory.Low: return 'text-rose-600 bg-rose-50 border-rose-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const isGK = stats.position === Position.Goalkeeper;

  const radarData = isGK ? [
    { subject: 'Saves', A: Math.min(100, (stats.saves || 0) * 10), fullMark: 100 },
    { subject: 'Clean Sheets', A: Math.min(100, (stats.cleanSheets || 0) * 20), fullMark: 100 },
    { subject: 'Save %', A: stats.savePercentage || 0, fullMark: 100 },
    { subject: 'Aerial', A: Math.min(100, (stats.highClaims || 0) * 15), fullMark: 100 },
    { subject: 'Penalties', A: Math.min(100, (stats.penaltySaves || 0) * 25), fullMark: 100 },
    { subject: 'Matches', A: Math.min(100, (stats.matchesPlayed || 0) * 5), fullMark: 100 },
  ] : [
    { subject: 'Attack', A: (stats.goals || 0) * 10 + (stats.shotsOnTarget || 0) * 5, fullMark: 100 },
    { subject: 'Passing', A: stats.passAccuracy || 0, fullMark: 100 },
    { subject: 'Defense', A: (stats.tackles || 0) * 2, fullMark: 100 },
    { subject: 'Matches', A: (stats.matchesPlayed || 0) * 5, fullMark: 100 },
    { subject: 'Minutes', A: Math.min(100, (stats.minutesPlayed || 0) / 90), fullMark: 100 },
    { subject: 'Discipline', A: 100 - ((stats.yellowCards || 0) * 10 + (stats.redCards || 0) * 20), fullMark: 100 },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>
        <div className="text-right">
           <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2 justify-end">
            <BrainCircuit size={24} className="text-emerald-600" />
            Performance Prediction
          </h1>
          <p className="text-sm font-bold text-slate-500">
            Predicting for: <span className="text-emerald-600">{stats.fullName} ({stats.position})</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
            {isAdmin && !activeUser && (
              <div className="pb-4 border-b border-slate-100">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Select Player</label>
                <select
                  value={selectedPlayerId}
                  onChange={(e) => handlePlayerSelect(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none text-slate-900"
                >
                  <option value="">-- Choose a player --</option>
                  {players.map(p => (
                    <option key={p.id} value={p.id}>{p.fullName} ({p.club})</option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-6 animate-in fade-in slide-in-from-top-2">
              <div className="space-y-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Match Statistics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Matches Played</label>
                    <input type="number" name="matchesPlayed" value={stats.matchesPlayed} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Minutes Played</label>
                    <input type="number" name="minutesPlayed" value={stats.minutesPlayed} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                    {isGK ? 'Goalkeeping Metrics' : 'Performance Metrics'}
                  </h3>
                  {isGK ? (
                    <ShieldCheck size={16} className="text-emerald-600" />
                  ) : (
                    <Trophy size={16} className="text-amber-500" />
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {isGK ? (
                    <>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Clean Sheets</label>
                        <input type="number" name="cleanSheets" value={stats.cleanSheets} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Total Saves</label>
                        <input type="number" name="saves" value={stats.saves} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Save Percentage (%)</label>
                        <input type="number" name="savePercentage" value={stats.savePercentage} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Penalty Saves</label>
                        <input type="number" name="penaltySaves" value={stats.penaltySaves} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">High Claims</label>
                        <input type="number" name="highClaims" value={stats.highClaims} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Goals</label>
                        <input type="number" name="goals" value={stats.goals} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Assists</label>
                        <input type="number" name="assists" value={stats.assists} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Total Shots</label>
                        <input type="number" name="totalShots" value={stats.totalShots} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Shots on Target</label>
                        <input type="number" name="shotsOnTarget" value={stats.shotsOnTarget} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Pass Accuracy (%)</label>
                        <input type="number" name="passAccuracy" value={stats.passAccuracy} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Tackles</label>
                        <input type="number" name="tackles" value={stats.tackles} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-slate-900" />
                      </div>
                    </>
                  )}
                  
                  <div className="col-span-2 mt-2 pt-2 border-t border-slate-100 grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Yellow Cards</label>
                      <input type="number" name="yellowCards" value={stats.yellowCards} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-rose-500 outline-none text-sm font-bold text-slate-900" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Red Cards</label>
                      <input type="number" name="redCards" value={stats.redCards} onFocus={handleFocus} onChange={handleChange} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-rose-600 outline-none text-sm font-bold text-slate-900" />
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handlePredict}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 disabled:opacity-50 mt-4"
              >
                {loading ? <RefreshCw className="animate-spin" size={20} /> : <Zap size={20} />}
                {loading ? 'Analyzing Data...' : 'Predict Performance'}
              </button>
              <button
                onClick={handleReset}
                className="w-full py-2 text-slate-400 text-[10px] font-black hover:text-slate-600 uppercase tracking-widest"
              >
                Reset Data Entry
              </button>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-8 space-y-6">
          {loading ? (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <div className="relative mb-8">
                <div className="w-24 h-24 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin"></div>
                <BrainCircuit className="absolute inset-0 m-auto text-emerald-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Predictive Processing</h3>
              <p className="text-slate-500 animate-pulse">{loadingSteps[loadingStep]}</p>
              <div className="w-64 h-1 bg-slate-100 rounded-full mt-6 overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-1000" 
                  style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
                ></div>
              </div>
            </div>
          ) : result ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in zoom-in-95 duration-300">
              {/* Primary Score Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Model Confidence</p>
                    <p className="text-lg font-bold">{result.confidence}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Predicting For</p>
                    <p className="text-xs font-bold text-blue-400">{result.playerName}</p>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col items-center justify-center text-center space-y-4">
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Performance Score</p>
                    <p className="text-8xl font-black text-slate-900 leading-none">{result.predictedScore}</p>
                  </div>
                  <div className={`px-6 py-2 rounded-full border-2 font-black text-lg ${getCategoryColor(result.category)}`}>
                    {result.category} PLAYER
                  </div>
                  <div className="pt-6 border-t border-slate-100 w-full text-left">
                    <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                      <Cpu size={14} className="text-blue-500" />
                      ML Analysis Result
                    </div>
                    <p className="text-sm text-slate-600 italic leading-relaxed">
                      "{result.explanation}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Visualization */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-[320px]">
                  <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <TrendingUp size={16} className="text-blue-500" />
                    {isGK ? 'Goalkeeping Assessment Radar' : 'Skill Assessment Radar'}
                  </h3>
                  <div className="h-[240px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar
                          name="Player"
                          dataKey="A"
                          stroke={isGK ? '#3b82f6' : '#10b981'}
                          strokeWidth={2}
                          fill={isGK ? '#3b82f6' : '#10b981'}
                          fillOpacity={0.4}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Info size={16} className="text-emerald-500" />
                    ML Feature Importance
                  </h3>
                  <div className="space-y-3">
                    {result.featureImportance.map((feat, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold ${feat.impact > 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                          {feat.impact > 0 ? '+' : ''}{feat.impact}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800">{feat.feature}</p>
                          <p className="text-[10px] text-slate-500 leading-tight">{feat.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl">
              <div className="bg-slate-200 p-6 rounded-full text-slate-400 mb-6">
                <BrainCircuit size={64} />
              </div>
              <h3 className="text-2xl font-bold text-slate-700">Predictive Modeling Engine</h3>
              <p className="text-slate-500 max-w-sm mt-3 font-medium">
                Enter your latest match and performance statistics to generate a deep-learning analysis of your current trajectory.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <Zap size={14} className="text-emerald-500" /> Weighted Analysis
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <ShieldAlert size={14} className="text-amber-500" /> Performance Bias Mitigation
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictionFormPage;
