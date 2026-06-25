import { useState, useEffect, FormEvent } from 'react';
import { Search, Plus, X, Monitor, Server, Globe, Database, Cloud, Container, Wifi, Smartphone, Box, ShieldAlert } from 'lucide-react';
import { Asset, AssetType, Environment, Criticality } from '../types';
import api from '../utils/api';

const defaultAssets: Asset[] = [
  { id: '1', name: 'Web Server 01', type: 'server', environment: 'production', criticality: 'critical', owner: 'John Smith', ipAddress: '10.0.1.10', os: 'Ubuntu 22.04', department: 'Engineering', status: 'active', createdAt: '2024-01-15', updatedAt: '2024-06-10' },
  { id: '2', name: 'Database Cluster', type: 'database', environment: 'production', criticality: 'critical', owner: 'Sarah Lee', ipAddress: '10.0.2.5', os: 'RHEL 9', department: 'Data', status: 'active', createdAt: '2024-01-20', updatedAt: '2024-06-08' },
  { id: '3', name: 'API Gateway', type: 'application', environment: 'production', criticality: 'high', owner: 'Mike Chen', ipAddress: '10.0.3.1', department: 'Engineering', status: 'active', createdAt: '2024-02-01', updatedAt: '2024-06-05' },
  { id: '4', name: 'Dev Workstation 12', type: 'workstation', environment: 'development', criticality: 'low', owner: 'Anna Kim', ipAddress: '192.168.1.42', os: 'Windows 11', department: 'Development', status: 'active', createdAt: '2024-03-10', updatedAt: '2024-05-20' },
  { id: '5', name: 'AWS EC2 - Prod', type: 'cloud', environment: 'production', criticality: 'high', owner: 'John Smith', os: 'Amazon Linux 2', department: 'CloudOps', status: 'active', createdAt: '2024-01-05', updatedAt: '2024-06-12' },
  { id: '6', name: 'Firewall 01', type: 'network', environment: 'production', criticality: 'critical', owner: 'Network Team', ipAddress: '10.0.0.1', department: 'Infrastructure', status: 'active', createdAt: '2023-12-01', updatedAt: '2024-06-01' },
  { id: '7', name: 'Docker Host 01', type: 'container', environment: 'staging', criticality: 'medium', owner: 'Mike Chen', os: 'Ubuntu 22.04', department: 'Engineering', status: 'active', createdAt: '2024-04-15', updatedAt: '2024-06-10' },
  { id: '8', name: 'IoT Sensor Hub', type: 'iot', environment: 'production', criticality: 'medium', owner: 'IoT Team', ipAddress: '10.0.5.1', department: 'Operations', status: 'active', createdAt: '2024-05-01', updatedAt: '2024-06-09' },
];

const assetTypeIcons: Record<AssetType, typeof Monitor> = {
  server: Server,
  workstation: Monitor,
  network: Wifi,
  application: Globe,
  database: Database,
  cloud: Cloud,
  container: Container,
  iot: Smartphone,
};

const criticalityColors: Record<Criticality, string> = {
  critical: 'badge-criticality-critical',
  high: 'badge-criticality-high',
  medium: 'badge-criticality-medium',
  low: 'badge-criticality-low',
};

const summaryCards = [
  { label: 'Total Assets', value: defaultAssets.length, icon: Box, color: 'text-cyber-blue', bg: 'bg-cyber-blue/10', border: 'border-cyber-blue/30' },
  { label: 'Production', value: defaultAssets.filter((a) => a.environment === 'production').length, icon: Server, color: 'text-cyber-accent', bg: 'bg-cyber-accent/10', border: 'border-cyber-accent/30' },
  { label: 'Critical Assets', value: defaultAssets.filter((a) => a.criticality === 'critical').length, icon: ShieldAlert, color: 'text-cyber-red', bg: 'bg-cyber-red/10', border: 'border-cyber-red/30' },
  { label: 'Active', value: defaultAssets.filter((a) => a.status === 'active').length, icon: Monitor, color: 'text-cyber-green', bg: 'bg-cyber-green/10', border: 'border-cyber-green/30' },
];

export default function Assets() {
  const [assets, setAssets] = useState<Asset[]>(defaultAssets);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterEnv, setFilterEnv] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Asset>>({
    name: '', type: 'server', environment: 'production', criticality: 'medium', owner: '', ipAddress: '', os: '', department: '',
  });

  useEffect(() => {
    api.get('/assets')
      .then((res) => {
        const mapped = (res.data || []).map((item: any) => ({
          id: item.id,
          name: item.asset_name,
          type: item.asset_type,
          environment: item.environment,
          criticality: item.criticality,
          owner: item.owner,
          status: 'active',
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
        }));
        if (mapped.length > 0) setAssets(mapped);
      })
      .catch(() => { /* use default mock data */ });
  }, []);

  const filtered = assets.filter((a) => {
    const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.owner.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'all' || a.type === filterType;
    const matchesEnv = filterEnv === 'all' || a.environment === filterEnv;
    return matchesSearch && matchesType && matchesEnv;
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newAsset: Asset = {
      id: String(Date.now()),
      name: form.name || '',
      type: (form.type as AssetType) || 'server',
      environment: (form.environment as Environment) || 'production',
      criticality: (form.criticality as Criticality) || 'medium',
      owner: form.owner || '',
      ipAddress: form.ipAddress,
      os: form.os,
      department: form.department,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setAssets([newAsset, ...assets]);
    setShowModal(false);
    setForm({ name: '', type: 'server', environment: 'production', criticality: 'medium', owner: '', ipAddress: '', os: '', department: '' });
  };

  const countBy = (key: keyof Asset) => {
    // dynamic count for summary based on current assets
    if (key === 'environment') return assets.filter((a) => a.environment === 'production').length;
    if (key === 'criticality') return assets.filter((a) => a.criticality === 'critical').length;
    if (key === 'status') return assets.filter((a) => a.status === 'active').length;
    return assets.length;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-cyber-text">Asset Inventory</h1>
          <p className="text-cyber-text-muted text-sm mt-1">Manage and monitor all registered assets</p>
        </div>
        <button onClick={() => setShowModal(true)} className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 flex items-center gap-2 overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary-light to-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Plus className="w-4 h-4 relative z-10" /> <span className="relative z-10">Add Asset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card) => (
          <div key={card.label} className={`stat-card ${card.bg} ${card.border} relative overflow-hidden group`}>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm text-cyber-text-muted">{card.label}</p>
                <p className={`text-2xl font-bold mt-1 ${card.color}`}>
                  {card.label === 'Total Assets' ? assets.length : card.label === 'Production' ? countBy('environment') : card.label === 'Critical Assets' ? countBy('criticality') : countBy('status')}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl ${card.bg} border ${card.border} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assets by name or owner..."
            className="input-field pl-10"
          />
        </div>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="select-field w-auto min-w-[140px]">
          <option value="all">All Types</option>
          {Object.keys(assetTypeIcons).map((t) => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
        </select>
        <select value={filterEnv} onChange={(e) => setFilterEnv(e.target.value)} className="select-field w-auto min-w-[140px]">
          <option value="all">All Environments</option>
          {['production', 'staging', 'development', 'testing', 'dr'].map((e) => <option key={e} value={e}>{e.charAt(0).toUpperCase() + e.slice(1)}</option>)}
        </select>
      </div>

      <div className="stat-card overflow-hidden p-0 relative">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-primary/50 via-cyber-accent/50 to-transparent" />
        <div className="overflow-x-auto">
          <table className="table-modern">
            <thead>
              <tr>
                <th className="table-header">Asset Name</th>
                <th className="table-header">Type</th>
                <th className="table-header">Environment</th>
                <th className="table-header">Criticality</th>
                <th className="table-header">Owner</th>
                <th className="table-header">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((asset) => {
                const TypeIcon = assetTypeIcons[asset.type];
                return (
                  <tr key={asset.id}>
                    <td className="table-cell">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyber-border/50 to-cyber-border/20 flex items-center justify-center">
                          <TypeIcon className="w-4 h-4 text-cyber-text-muted" />
                        </div>
                        <div>
                          <p className="font-medium text-cyber-text">{asset.name}</p>
                          {asset.ipAddress && <p className="text-xs text-cyber-text-muted font-mono">{asset.ipAddress}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="table-cell">
                      <span className="text-sm capitalize text-cyber-text-muted">{asset.type}</span>
                    </td>
                    <td className="table-cell">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
                        asset.environment === 'production' ? 'text-cyber-accent border-cyber-accent/30 bg-cyber-accent/10' :
                        asset.environment === 'staging' ? 'text-cyber-yellow border-cyber-yellow/30 bg-cyber-yellow/10' :
                        'text-cyber-blue border-cyber-blue/30 bg-cyber-blue/10'
                      }`}>
                        {asset.environment}
                      </span>
                    </td>
                    <td className="table-cell">
                      <span className={criticalityColors[asset.criticality]}>{asset.criticality}</span>
                    </td>
                    <td className="table-cell text-cyber-text-muted">{asset.owner}</td>
                    <td className="table-cell">
                      <span className={`inline-flex items-center gap-1.5 text-sm ${asset.status === 'active' ? 'text-cyber-green' : asset.status === 'maintenance' ? 'text-cyber-yellow' : 'text-cyber-text-muted'}`}>
                        <span className={`status-dot ${asset.status === 'active' ? 'active' : asset.status === 'maintenance' ? 'warning' : 'inactive'}`} />
                        {asset.status.replace('_', ' ')}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-cyber-border/50 text-sm text-cyber-text-muted bg-cyber-card/50">
          Showing {filtered.length} of {assets.length} assets
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay animate-fade-in" onClick={() => setShowModal(false)}>
          <div className="modal-content animate-scale-in relative overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-primary via-cyber-accent to-cyber-primary" />
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-cyber-text">Register New Asset</h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg text-cyber-text-muted hover:text-cyber-text hover:bg-cyber-border/50 transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-cyber-text mb-1">Asset Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as AssetType })} className="select-field">
                    {Object.keys(assetTypeIcons).map((t) => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">Environment</label>
                  <select value={form.environment} onChange={(e) => setForm({ ...form, environment: e.target.value as Environment })} className="select-field">
                    {['production', 'staging', 'development', 'testing', 'dr'].map((e) => <option key={e} value={e}>{e.charAt(0).toUpperCase() + e.slice(1)}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">Criticality</label>
                  <select value={form.criticality} onChange={(e) => setForm({ ...form, criticality: e.target.value as Criticality })} className="select-field">
                    {['critical', 'high', 'medium', 'low'].map((c) => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">Owner</label>
                  <input type="text" value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} className="input-field" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">IP Address</label>
                  <input type="text" value={form.ipAddress || ''} onChange={(e) => setForm({ ...form, ipAddress: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">OS</label>
                  <input type="text" value={form.os || ''} onChange={(e) => setForm({ ...form, os: e.target.value })} className="input-field" />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 overflow-hidden group">
                  <span className="relative z-10">Register Asset</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary-light to-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
