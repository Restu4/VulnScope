import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Monitor,
  Bug,
  ShieldAlert,
  ClipboardCheck,
  FileText,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/assets', icon: Monitor, label: 'Assets' },
  { to: '/vulnerabilities', icon: Bug, label: 'Vulnerabilities' },
  { to: '/risk-center', icon: ShieldAlert, label: 'Risk Center' },
  { to: '/remediation', icon: ClipboardCheck, label: 'Remediation' },
  { to: '/reports', icon: FileText, label: 'Reports' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`h-screen bg-cyber-deeper border-r border-cyber-border flex flex-col transition-all duration-300 relative ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      <div className="flex items-center gap-3 px-4 h-16 border-b border-cyber-border shrink-0 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary/5 via-transparent to-transparent" />
        <div className={`relative w-9 h-9 rounded-xl bg-gradient-to-br from-cyber-primary/20 to-cyber-accent/20 border border-cyber-primary/30 flex items-center justify-center shrink-0 ${!collapsed ? 'cyber-glow' : ''}`}>
          <Shield className="w-5 h-5 text-cyber-primary-light" />
        </div>
        {!collapsed && (
          <span className="relative font-bold text-lg tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary-light to-cyber-accent">
              VulnScope
            </span>
          </span>
        )}
      </div>

      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                isActive
                  ? 'text-cyber-primary-light bg-cyber-primary/10'
                  : 'text-cyber-text-muted hover:bg-cyber-card/30 hover:text-cyber-text'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full bg-gradient-to-b from-cyber-primary to-cyber-accent" />
                )}
                <item.icon className={`w-5 h-5 shrink-0 transition-all duration-200 ${isActive ? 'drop-shadow-[0_0_4px_rgba(59,130,246,0.5)]' : ''}`} />
                {!collapsed && <span>{item.label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mx-3 h-[2px] bg-gradient-to-r from-cyber-primary/30 via-cyber-accent/20 to-transparent" />

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-12 text-cyber-text-muted hover:text-cyber-text hover:bg-cyber-card/20 transition-all shrink-0"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
}
