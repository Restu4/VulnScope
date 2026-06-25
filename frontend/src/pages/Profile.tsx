import { User, Shield, Mail, Calendar, Clock, Activity, Award, Edit3 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { User as UserType } from '../types';
import api from '../utils/api';

const defaultUser: UserType = {
  id: '1',
  name: 'John Smith',
  email: 'john.smith@vulnscope.com',
  role: 'admin',
  department: 'Security Operations',
  createdAt: '2024-01-15',
  lastLogin: '2024-06-10 08:32 AM',
  mfaEnabled: true,
};

const recentActivity = [
  { action: 'Login', details: 'Authenticated from IP 192.168.1.100', timestamp: '2 hours ago' },
  { action: 'Report Generated', details: 'Monthly compliance report - PCI DSS', timestamp: '5 hours ago' },
  { action: 'Vulnerability Updated', details: 'Changed status of VUL-004 to Mitigated', timestamp: '1 day ago' },
  { action: 'Asset Added', details: 'Registered new asset: IoT Sensor Hub', timestamp: '2 days ago' },
  { action: 'Risk Assessment', details: 'Completed risk assessment for Web Server 01', timestamp: '3 days ago' },
];

export default function Profile() {
  const [user, setUser] = useState<UserType>(defaultUser);

  useEffect(() => {
    api.get('/auth/profile')
      .then((res) => setUser(res.data))
      .catch(() => {});
  }, []);

  const roleBadgeClass = {
    admin: 'bg-cyber-primary/20 text-cyber-primary-light border-cyber-primary/30',
    analyst: 'bg-cyber-accent/20 text-cyber-accent border-cyber-accent/30',
    viewer: 'bg-cyber-gray/20 text-cyber-gray border-cyber-gray/30',
  }[user.role];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-cyber-text">My Profile</h1>
        <p className="text-cyber-text-muted text-sm mt-1">Manage your account information</p>
      </div>

      <div className="stat-card relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-primary/50 via-cyber-accent/50 to-transparent" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyber-primary/20 to-cyber-accent/20 border-2 border-cyber-primary/40 flex items-center justify-center shrink-0">
              <User className="w-12 h-12 text-cyber-primary-light" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-cyber-green border-2 border-cyber-dark flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-cyber-green status-dot active" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-2xl font-bold text-cyber-text">{user.name}</h2>
              <span className={`px-3 py-0.5 rounded-full text-xs font-semibold capitalize border ${roleBadgeClass}`}>
                {user.role}
              </span>
            </div>
            <p className="text-cyber-text-muted mt-1">{user.department}</p>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-cyber-text-muted">
              <span className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-cyber-accent" /> {user.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-cyber-blue" /> Joined {new Date(user.createdAt).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-cyber-yellow" /> Last login: {user.lastLogin}
              </span>
            </div>
          </div>
          <button className="btn-secondary shrink-0 flex items-center gap-2">
            <Edit3 className="w-4 h-4" /> Edit Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: Shield, label: 'MFA Status', value: user.mfaEnabled ? 'Enabled' : 'Disabled', color: user.mfaEnabled ? 'text-cyber-green' : 'text-cyber-yellow', bg: user.mfaEnabled ? 'bg-cyber-green/10' : 'bg-cyber-yellow/10', border: user.mfaEnabled ? 'border-cyber-green/30' : 'border-cyber-yellow/30' },
          { icon: Activity, label: 'Scans Performed', value: '342', color: 'text-cyber-blue', bg: 'bg-cyber-blue/10', border: 'border-cyber-blue/30' },
          { icon: Award, label: 'Vulnerabilities Found', value: '1,247', color: 'text-cyber-accent', bg: 'bg-cyber-accent/10', border: 'border-cyber-accent/30' },
        ].map((stat) => (
          <div key={stat.label} className={`stat-card ${stat.bg} ${stat.border} relative overflow-hidden group`}>
            <div className="relative flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl ${stat.bg} border ${stat.border} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xs text-cyber-text-muted">{stat.label}</p>
                <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="stat-card relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-accent/50 via-cyber-blue/50 to-transparent" />
        <h3 className="card-header">Recent Activity</h3>
        <div className="relative mt-4">
          <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyber-accent/50 via-cyber-primary/30 to-transparent" />
          <div className="divide-y divide-cyber-border/30">
            {recentActivity.map((activity, i) => (
              <div key={i} className="relative flex items-start gap-4 py-3 pl-1 group">
                <div className="relative z-10">
                  <div className="w-4 h-4 rounded-full border-2 border-cyber-accent bg-cyber-dark flex items-center justify-center group-hover:border-cyber-primary transition-colors duration-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-accent group-hover:bg-cyber-primary transition-colors duration-200" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-cyber-text">{activity.action}</p>
                  <p className="text-xs text-cyber-text-muted mt-0.5">{activity.details}</p>
                </div>
                <p className="text-xs text-cyber-text-muted shrink-0">{activity.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stat-card relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-green/50 via-cyber-accent/50 to-transparent" />
        <h3 className="card-header">Account Settings</h3>
        <div className="space-y-4 mt-4">
          {[
            { label: 'Email Notifications', desc: 'Receive email notifications for security alerts', enabled: true },
            { label: 'Two-Factor Authentication', desc: 'Additional security layer for your account', enabled: user.mfaEnabled || false },
            { label: 'Session Management', desc: 'View and manage active sessions', enabled: false },
            { label: 'API Access', desc: 'Generate API keys for programmatic access', enabled: false },
          ].map((setting) => (
            <div key={setting.label} className="flex items-center justify-between py-3 px-4 rounded-xl bg-cyber-deeper border border-cyber-border/50 hover:border-cyber-border transition-all">
              <div>
                <p className="text-sm font-medium text-cyber-text">{setting.label}</p>
                <p className="text-xs text-cyber-text-muted mt-0.5">{setting.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={setting.enabled} className="sr-only peer" />
                <div className="w-11 h-6 rounded-full bg-cyber-border peer-checked:bg-cyber-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5 peer-checked:after:shadow-lg" />
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
