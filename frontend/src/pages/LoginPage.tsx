import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, AlertCircle, Key, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('admin@industrialsec.com');
  const [password, setPassword] = useState('Admin@123');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid email or password');
    }
  };

  const fillDemoAdmin = () => {
    setEmail('admin@industrialsec.com');
    setPassword('Admin@123');
  };

  return (
    <div className="min-h-screen bg-cyber-darker flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Decorative Tech Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="w-full max-w-md bg-cyber-card/90 border border-cyber-border rounded-2xl p-8 shadow-2xl backdrop-blur-xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-2xl bg-cyan-950/80 border border-cyan-700/80 text-cyan-400 mb-3 shadow-lg shadow-cyan-950">
            <ShieldCheck className="w-10 h-10 animate-pulse-slow" />
          </div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Industrial Cybersecurity</h1>
          <p className="text-xs font-mono text-cyan-400 mt-1 uppercase tracking-widest">SOC Threat Detection Platform</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-rose-950/80 border border-rose-800 text-rose-300 rounded-xl text-xs flex items-center space-x-2 font-mono">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
              Operator Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@industrialsec.com"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-cyber-border focus:border-cyan-500 rounded-xl text-slate-100 placeholder-slate-600 text-xs font-mono focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
              Security Token / Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-cyber-border focus:border-cyan-500 rounded-xl text-slate-100 placeholder-slate-600 text-xs font-mono focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-0"
              />
              <span>Remember session</span>
            </label>
            <button type="button" onClick={fillDemoAdmin} className="text-cyan-400 hover:underline">
              Use Demo Admin
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-cyan-950 flex items-center justify-center space-x-2 transition-all"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to SOC Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo Credentials Box */}
        <div className="mt-8 p-4 bg-slate-900/80 border border-slate-800 rounded-xl">
          <div className="flex items-center text-xs font-semibold text-amber-400 mb-2 font-mono">
            <Key className="w-3.5 h-3.5 mr-1.5" /> Testing Demo Credentials
          </div>
          <div className="text-xs font-mono text-slate-300 space-y-1">
            <div>Email: <span className="text-cyan-400 font-bold">admin@industrialsec.com</span></div>
            <div>Password: <span className="text-cyan-400 font-bold">Admin@123</span></div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-slate-400">
          Need an analyst account?{' '}
          <Link to="/register" className="text-cyan-400 font-semibold hover:underline">
            Register Operator
          </Link>
        </div>
      </div>
    </div>
  );
};
