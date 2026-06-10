
import React from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, LogIn, Lock, LayoutDashboard, BrainCircuit } from 'lucide-react';
import { Player } from '../types';

interface Props {
  isAdmin: boolean;
  user: Player | null;
}

const HomePage: React.FC<Props> = ({ isAdmin, user }) => {
  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <section className="text-center space-y-4 py-12">
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight">
          AI-Powered <span className="text-emerald-600">Football Player</span> <br />
          Performance Prediction
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Register, track statistics, and leverage Gemini AI to predict future performance scores and categories based on historical data.
        </p>
      </section>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {!user && !isAdmin && (
          <>
            {/* Players Card */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-6">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                <UserPlus size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Player Portal</h3>
                <p className="text-slate-500 mt-1">Register your details and run performance predictions.</p>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  to="/register"
                  className="w-full py-2.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-all text-center"
                >
                  Register Now
                </Link>
                <Link
                  to="/login"
                  className="w-full py-2.5 bg-white text-emerald-600 border border-emerald-600 font-bold rounded-lg hover:bg-emerald-50 transition-all text-center flex items-center justify-center gap-2"
                >
                  <LogIn size={18} /> Player Login
                </Link>
              </div>
            </div>

            {/* Administrators Card */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-6">
              <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center">
                <Lock size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Admin Portal</h3>
                <p className="text-slate-500 mt-1">Manage the database and view all player predictions.</p>
              </div>
              <Link
                to="/admin-login"
                className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-all text-center block mt-auto"
              >
                Admin Login
              </Link>
            </div>
          </>
        )}

        {(user || isAdmin) && (
          <div className="col-span-1 md:col-span-2 bg-emerald-50 border border-emerald-100 p-8 rounded-2xl text-center space-y-6">
            <div className="w-16 h-16 bg-white text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <LayoutDashboard size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Welcome back!</h3>
              <p className="text-emerald-700 font-medium mt-1">
                Logged in as {isAdmin ? 'Administrator' : user?.fullName}
              </p>
            </div>
            <div className="flex justify-center gap-4">
              {isAdmin ? (
                <Link to="/admin" className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 shadow-md">
                  Go to Dashboard
                </Link>
              ) : (
                <Link to="/predict" className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 shadow-md flex items-center gap-2">
                  <BrainCircuit size={20} /> Start Prediction
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
