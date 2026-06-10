
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Layout, 
  Cpu, 
  Database, 
  BrainCircuit, 
  Share2, 
  Zap, 
  ShieldCheck, 
  Smartphone,
  Server
} from 'lucide-react';

const SystemArchitecturePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium"
        >
          <ArrowLeft size={20} />
          Back
        </button>
        <div className="text-right">
          <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3 justify-end">
            <Share2 className="text-emerald-600" size={32} />
            System Architecture
          </h1>
          <p className="text-slate-500 font-bold">Structural Data Flow & Logic Layers</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-8 md:p-12">
          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Presentation Layer
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-100">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div> Service & Logic Layer
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-bold border border-amber-100">
              <div className="w-2 h-2 rounded-full bg-amber-500"></div> Persistence Layer
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-bold border border-rose-100">
              <div className="w-2 h-2 rounded-full bg-rose-500"></div> External AI Engine
            </div>
          </div>

          {/* Diagram Workspace */}
          <div className="relative aspect-[16/9] w-full border border-slate-100 rounded-2xl bg-slate-50/50 flex items-center justify-center p-4">
            <svg viewBox="0 0 800 500" className="w-full h-full drop-shadow-sm">
              {/* Lines / Data Flow */}
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
                </marker>
              </defs>

              {/* Connecting Lines */}
              <path d="M 200 150 L 350 150" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrow)" />
              <path d="M 450 150 L 600 150" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrow)" />
              <path d="M 400 200 L 400 300" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrow)" />
              <path d="M 650 200 L 650 300" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrow)" />
              <path d="M 600 350 L 450 350" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrow)" />

              {/* 1. Presentation Layer Box */}
              <g transform="translate(50, 100)">
                <rect width="150" height="100" rx="12" fill="white" stroke="#10b981" strokeWidth="2" />
                <text x="75" y="45" textAnchor="middle" className="font-bold fill-slate-800" fontSize="14">FRONTEND</text>
                <text x="75" y="65" textAnchor="middle" className="fill-slate-500" fontSize="10">React + Tailwind</text>
                <text x="75" y="80" textAnchor="middle" className="fill-emerald-600 font-bold" fontSize="9">User Interface</text>
              </g>

              {/* 2. Logic Layer Box */}
              <g transform="translate(325, 100)">
                <rect width="150" height="100" rx="12" fill="white" stroke="#3b82f6" strokeWidth="2" />
                <text x="75" y="45" textAnchor="middle" className="font-bold fill-slate-800" fontSize="14">LOGIC LAYER</text>
                <text x="75" y="65" textAnchor="middle" className="fill-slate-500" fontSize="10">GeminiService.ts</text>
                <text x="75" y="80" textAnchor="middle" className="fill-blue-600 font-bold" fontSize="9">Feature Engineering</text>
              </g>

              {/* 3. External AI Box */}
              <g transform="translate(600, 100)">
                <rect width="150" height="100" rx="12" fill="white" stroke="#ef4444" strokeWidth="2" />
                <text x="75" y="45" textAnchor="middle" className="font-bold fill-slate-800" fontSize="14">GEMINI API</text>
                <text x="75" y="65" textAnchor="middle" className="fill-slate-500" fontSize="10">Google Cloud AI</text>
                <text x="75" y="80" textAnchor="middle" className="fill-rose-600 font-bold" fontSize="9">Ensemble Inference</text>
              </g>

              {/* 4. Persistence Box */}
              <g transform="translate(325, 300)">
                <rect width="150" height="100" rx="12" fill="white" stroke="#f59e0b" strokeWidth="2" />
                <text x="75" y="45" textAnchor="middle" className="font-bold fill-slate-800" fontSize="14">DATABASE</text>
                <text x="75" y="65" textAnchor="middle" className="fill-slate-500" fontSize="10">LocalStorage API</text>
                <text x="75" y="80" textAnchor="middle" className="fill-amber-600 font-bold" fontSize="9">Zero-Latency Storage</text>
              </g>

              {/* 5. Visualization Component */}
              <g transform="translate(600, 300)">
                <rect width="150" height="100" rx="12" fill="white" stroke="#8b5cf6" strokeWidth="2" />
                <text x="75" y="45" textAnchor="middle" className="font-bold fill-slate-800" fontSize="14">RECHARTS</text>
                <text x="75" y="65" textAnchor="middle" className="fill-slate-500" fontSize="10">SVG Rendering</text>
                <text x="75" y="80" textAnchor="middle" className="fill-violet-600 font-bold" fontSize="9">Data Visualization</text>
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mb-4">
                <Layout size={20} />
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Presentation</h4>
              <p className="text-xs text-slate-500">React components capture player metrics and manage app state using the modern V8 engine.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Zap size={20} />
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Logic</h4>
              <p className="text-xs text-slate-500">TypeScript services apply positional weighting matrices before sending data to the AI model.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-lg flex items-center justify-center mb-4">
                <BrainCircuit size={20} />
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Intelligence</h4>
              <p className="text-xs text-slate-500">Google Gemini 3 Pro performs regression analysis and calculates performance category thresholds.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center mb-4">
                <Database size={20} />
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Storage</h4>
              <p className="text-xs text-slate-500">Web Storage API (LocalStorage) ensures zero-latency persistence of player and scouting records.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-emerald-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-emerald-100">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
            <ShieldCheck size={32} className="text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Secure Architecture</h3>
            <p className="text-emerald-100/70 text-sm">Our system uses encrypted API bridges and client-side isolation to protect player data.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <div className="text-2xl font-black">100%</div>
            <div className="text-[10px] uppercase font-bold text-emerald-300">Uptime</div>
          </div>
          <div className="text-center border-l border-white/20 pl-4">
            <div className="text-2xl font-black">&lt;2s</div>
            <div className="text-[10px] uppercase font-bold text-emerald-300">AI Latency</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemArchitecturePage;
