import { Outlet, useNavigate } from 'react-router-dom';
import { LogOut, User, Bell, Search } from 'lucide-react';
import Sidebar from './Sidebar';

export default function Layout() {
  const navigate = useNavigate();

  const userStr = localStorage.getItem('vulnscope_user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('vulnscope_token');
    localStorage.removeItem('vulnscope_user');
    navigate('/login');
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-cyber-border bg-cyber-dark/90 backdrop-blur-xl flex items-center justify-between px-6 shrink-0 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary/5 via-transparent to-transparent pointer-events-none" />
          <div className="relative flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-text-muted" />
              <input
                type="text"
                placeholder="Search..."
                className="w-64 pl-9 pr-3 py-1.5 rounded-lg bg-cyber-deeper border border-cyber-border text-sm text-cyber-text placeholder-cyber-text-muted focus:outline-none focus:border-cyber-primary/50 transition-all duration-200"
              />
            </div>
          </div>
          <div className="relative flex items-center gap-3">
            <button className="relative p-2 rounded-lg text-cyber-text-muted hover:text-cyber-text hover:bg-cyber-card/40 transition-all group">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyber-red rounded-full">
                <span className="absolute inset-0 bg-cyber-red rounded-full animate-ping opacity-75" />
              </span>
            </button>
            <button
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-cyber-card/40 transition-all group"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyber-primary/20 to-cyber-accent/20 border border-cyber-primary/30 flex items-center justify-center group-hover:border-cyber-primary/50 transition-all">
                <User className="w-4 h-4 text-cyber-primary-light" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-sm font-medium text-cyber-text">{user?.name || 'User'}</p>
                <p className="text-xs text-cyber-text-muted capitalize">{user?.role || 'Analyst'}</p>
              </div>
            </button>
            <div className="w-px h-8 bg-cyber-border/50" />
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-cyber-text-muted hover:text-cyber-red hover:bg-cyber-red/10 transition-all"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6 bg-cyber-dark bg-grid bg-[length:40px_40px] opacity-[0.97]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
