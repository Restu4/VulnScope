import { useState } from 'react';
import { Settings2, Shield, Bell, Users, Save } from 'lucide-react';

type Tab = 'general' | 'security' | 'notifications' | 'users';

const tabs: { key: Tab; label: string; icon: typeof Settings2 }[] = [
  { key: 'general', label: 'General', icon: Settings2 },
  { key: 'security', label: 'Security', icon: Shield },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'users', label: 'User Management', icon: Users },
];

const TabButton = ({ tab, isActive, onClick }: { tab: typeof tabs[0]; isActive: boolean; onClick: () => void }) => {
  const Icon = tab.icon;
  return (
    <button
      onClick={onClick}
      className={`relative flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 ${
        isActive ? 'text-cyber-primary-light' : 'text-cyber-text-muted hover:text-cyber-text'
      }`}
    >
      <Icon className="w-4 h-4" />
      {tab.label}
      {isActive && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-primary to-cyber-accent rounded-full" />
      )}
    </button>
  );
};

const GeneralTab = () => {
  const [orgName, setOrgName] = useState('Acme Security Corp');
  const [scanInterval, setScanInterval] = useState('24');
  const [retention, setRetention] = useState('90');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-cyber-text mb-1">Organization Name</label>
          <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="block text-sm font-medium text-cyber-text mb-1">Scan Interval (hours)</label>
          <input type="number" value={scanInterval} onChange={(e) => setScanInterval(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="block text-sm font-medium text-cyber-text mb-1">Data Retention (days)</label>
          <input type="number" value={retention} onChange={(e) => setRetention(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="block text-sm font-medium text-cyber-text mb-1">Default Risk Threshold</label>
          <select className="select-field">
            <option>Critical and High only</option>
            <option>All severity levels</option>
            <option>Custom</option>
          </select>
        </div>
      </div>
      <button onClick={handleSave} className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 flex items-center gap-2 overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary-light to-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Save className="w-4 h-4 relative z-10" /> <span className="relative z-10">{saved ? 'Saved!' : 'Save Settings'}</span>
      </button>
    </div>
  );
};

const SecurityTab = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      {[
        { label: 'Multi-Factor Authentication', desc: 'Require MFA for all user accounts', enabled: true },
        { label: 'Session Timeout', desc: 'Automatically log out inactive users after 30 minutes', enabled: true },
        { label: 'IP Whitelisting', desc: 'Restrict access to trusted IP addresses only', enabled: false },
        { label: 'Audit Logging', desc: 'Log all user actions and system events', enabled: true },
        { label: 'Failed Login Lockout', desc: 'Lock account after 5 failed login attempts', enabled: true },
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
    <button className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 flex items-center gap-2 overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary-light to-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <Save className="w-4 h-4 relative z-10" /> <span className="relative z-10">Save Security Settings</span>
    </button>
  </div>
);

const NotificationsTab = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      {[
        { label: 'Critical Vulnerabilities', desc: 'Notify when critical vulnerabilities are discovered', email: true, slack: false },
        { label: 'Scan Completed', desc: 'Notify when vulnerability scans complete', email: true, slack: true },
        { label: 'Risk Score Changes', desc: 'Notify when asset risk scores change significantly', email: false, slack: true },
        { label: 'Report Ready', desc: 'Notify when generated reports are ready for download', email: true, slack: false },
        { label: 'User Activity', desc: 'Notify on user login from new device or location', email: true, slack: true },
      ].map((setting) => (
        <div key={setting.label} className="py-3 px-4 rounded-xl bg-cyber-deeper border border-cyber-border/50 hover:border-cyber-border transition-all">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-sm font-medium text-cyber-text">{setting.label}</p>
              <p className="text-xs text-cyber-text-muted mt-0.5">{setting.desc}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-cyber-text-muted">
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" defaultChecked={setting.email} className="rounded border-cyber-border bg-cyber-deeper text-cyber-primary focus:ring-cyber-primary/30" /> Email</label>
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" defaultChecked={setting.slack} className="rounded border-cyber-border bg-cyber-deeper text-cyber-primary focus:ring-cyber-primary/30" /> Slack</label>
          </div>
        </div>
      ))}
    </div>
    <button className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 flex items-center gap-2 overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary-light to-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <Save className="w-4 h-4 relative z-10" /> <span className="relative z-10">Save Notification Settings</span>
    </button>
  </div>
);

const UsersTab = () => {
  const mockUsers = [
    { name: 'John Smith', email: 'john@acme.com', role: 'Admin', status: 'Active' },
    { name: 'Sarah Lee', email: 'sarah@acme.com', role: 'Analyst', status: 'Active' },
    { name: 'Mike Chen', email: 'mike@acme.com', role: 'Analyst', status: 'Active' },
    { name: 'Anna Kim', email: 'anna@acme.com', role: 'Viewer', status: 'Inactive' },
    { name: 'David Brown', email: 'david@acme.com', role: 'Viewer', status: 'Active' },
  ];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="table-modern">
          <thead>
            <tr>
              <th className="table-header">Name</th>
              <th className="table-header">Email</th>
              <th className="table-header">Role</th>
              <th className="table-header">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((user) => (
              <tr key={user.email}>
                <td className="table-cell font-medium">{user.name}</td>
                <td className="table-cell text-cyber-text-muted">{user.email}</td>
                <td className="table-cell">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    user.role === 'Admin' ? 'badge-modern critical' :
                    user.role === 'Analyst' ? 'badge-modern medium' : 'bg-cyber-gray/20 text-cyber-gray border-cyber-gray/30'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="table-cell">
                  <span className={`inline-flex items-center gap-1.5 text-sm ${user.status === 'Active' ? 'text-cyber-green' : 'text-cyber-text-muted'}`}>
                    <span className={`status-dot ${user.status === 'Active' ? 'active' : 'inactive'}`} />
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 flex items-center gap-2 overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary-light to-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Users className="w-4 h-4 relative z-10" /> <span className="relative z-10">Invite User</span>
      </button>
    </div>
  );
};

export default function Settings() {
  const [activeTab, setActiveTab] = useState<Tab>('general');

  const ActiveComponent = {
    general: GeneralTab,
    security: SecurityTab,
    notifications: NotificationsTab,
    users: UsersTab,
  }[activeTab];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-cyber-text">Settings</h1>
        <p className="text-cyber-text-muted text-sm mt-1">Configure platform settings and preferences</p>
      </div>

      <div className="flex border-b border-cyber-border">
        {tabs.map((tab) => (
          <TabButton
            key={tab.key}
            tab={tab}
            isActive={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
          />
        ))}
      </div>

      <div className="stat-card relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-primary/30 via-cyber-accent/30 to-transparent" />
        <ActiveComponent />
      </div>
    </div>
  );
}
