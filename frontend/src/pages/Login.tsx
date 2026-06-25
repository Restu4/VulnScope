import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff, AlertCircle, Info } from 'lucide-react';
import api from '../utils/api';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      const { access_token, user } = res.data;
      localStorage.setItem('vulnscope_token', access_token);
      localStorage.setItem('vulnscope_user', JSON.stringify(user));
      navigate('/');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cyber-dark flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30 animate-grid-scroll" />
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/10 via-transparent to-cyber-accent/10 pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyber-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyber-accent/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-primary/5 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-cyber-primary/10 border border-cyber-primary/30 mb-4 cyber-glow">
            <Shield className="w-10 h-10 text-cyber-primary-light" />
          </div>
          <h1 className="text-4xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary-light to-cyber-accent">
              VulnScope
            </span>
          </h1>
          <p className="text-cyber-text-muted mt-2">Security Risk Analysis Platform</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-card p-8 space-y-5 relative"
        >
          <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-cyber-primary to-transparent" />

          <h2 className="text-xl font-semibold text-cyber-text">Sign In</h2>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-cyber-red/10 border border-cyber-red/30 text-cyber-red text-sm animate-slide-up">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="relative">
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              className="peer w-full px-3 pt-5 pb-1.5 rounded-lg bg-cyber-deeper border border-cyber-border text-cyber-text placeholder-transparent focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary/50 transition-all duration-200"
              required
            />
            <label
              htmlFor="email"
              className="absolute left-3 top-1 text-xs text-cyber-text-muted transition-all duration-200 pointer-events-none peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-cyber-primary-light"
            >
              Email
            </label>
          </div>

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              className="peer w-full px-3 pt-5 pb-1.5 rounded-lg bg-cyber-deeper border border-cyber-border text-cyber-text placeholder-transparent focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary/50 transition-all duration-200 pr-10"
              required
            />
            <label
              htmlFor="password"
              className="absolute left-3 top-1 text-xs text-cyber-text-muted transition-all duration-200 pointer-events-none peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-cyber-primary-light"
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-cyber-text-muted hover:text-cyber-text"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-cyber-text-muted cursor-pointer">
              <input type="checkbox" className="rounded border-cyber-border bg-cyber-deeper text-cyber-primary focus:ring-cyber-primary/30" />
              Remember me
            </label>
            <button type="button" className="text-sm text-cyber-primary-light hover:underline transition-all">
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="relative w-full py-2.5 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
          >
            <span className="relative z-10">
              {loading ? 'Signing in...' : 'Sign In'}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary-light to-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </form>

        <div className="mt-6 p-3 rounded-lg bg-cyber-card/50 border border-cyber-border/50 backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-cyber-accent shrink-0 mt-0.5" />
            <div className="text-xs text-cyber-text-muted">
              <span className="text-cyber-accent font-semibold">Demo Credentials:</span>
              <br />
              Email: <span className="text-cyber-text font-mono">admin@vulnscope.com</span>
              <br />
              Password: <span className="text-cyber-text font-mono">admin123</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
