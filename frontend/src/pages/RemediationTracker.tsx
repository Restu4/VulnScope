import { useState, useEffect } from 'react';
import { Clock, User, AlertCircle, CheckCircle, Play, XCircle, ShieldOff } from 'lucide-react';
import { Remediation, Status } from '../types';
import api from '../utils/api';

const defaultRemediations: Remediation[] = [
  { id: 'REM-001', vulnerabilityId: 'VUL-001', vulnerabilityTitle: 'SQL Injection in Login Endpoint', assetIds: ['1', '3'], assetNames: ['Web Server 01', 'API Gateway'], description: 'Implement parameterized queries and input validation across all login endpoints.', status: 'in_progress', priority: 'critical', assignedTo: 'Mike Chen', dueDate: '2024-07-15', createdAt: '2024-06-01', updatedAt: '2024-06-10', progress: 45, notes: 'Working on prepared statements for all DB queries.' },
  { id: 'REM-002', vulnerabilityId: 'VUL-002', vulnerabilityTitle: 'Outdated SSL/TLS Certificate', assetIds: ['1'], assetNames: ['Web Server 01'], description: 'Renew SSL certificate and automate renewal process.', status: 'open', priority: 'high', assignedTo: 'John Smith', dueDate: '2024-06-20', createdAt: '2024-06-05', updatedAt: '2024-06-05', progress: 0 },
  { id: 'REM-003', vulnerabilityId: 'VUL-003', vulnerabilityTitle: 'Unpatched Apache Struts', assetIds: ['3', '1'], assetNames: ['API Gateway', 'Web Server 01'], description: 'Apply security patches for Apache Struts CVE-2024-5678.', status: 'in_progress', priority: 'critical', assignedTo: 'Sarah Lee', dueDate: '2024-06-25', createdAt: '2024-06-05', updatedAt: '2024-06-10', progress: 70, notes: 'Patch tested in staging, deploying to production tonight.' },
  { id: 'REM-004', vulnerabilityId: 'VUL-004', vulnerabilityTitle: 'Weak Database Password Policy', assetIds: ['2'], assetNames: ['Database Cluster'], description: 'Enforce strong password policy and rotate all credentials.', status: 'mitigated', priority: 'high', assignedTo: 'Sarah Lee', dueDate: '2024-06-10', createdAt: '2024-05-20', updatedAt: '2024-06-08', progress: 100, notes: 'All passwords rotated, MFA enabled.' },
  { id: 'REM-005', vulnerabilityId: 'VUL-006', vulnerabilityTitle: 'Open S3 Bucket Permissions', assetIds: ['5'], assetNames: ['AWS EC2 - Prod'], description: 'Restrict S3 bucket permissions and enable block public access.', status: 'open', priority: 'critical', assignedTo: 'John Smith', dueDate: '2024-06-18', createdAt: '2024-06-07', updatedAt: '2024-06-07', progress: 10 },
  { id: 'REM-006', vulnerabilityId: 'VUL-007', vulnerabilityTitle: 'Docker Container Running as Root', assetIds: ['7'], assetNames: ['Docker Host 01'], description: 'Modify Dockerfiles to run containers with non-root user.', status: 'closed', priority: 'medium', assignedTo: 'Mike Chen', dueDate: '2024-06-30', createdAt: '2024-05-25', updatedAt: '2024-06-07', progress: 100 },
  { id: 'REM-007', vulnerabilityId: 'VUL-008', vulnerabilityTitle: 'Unencrypted Network Traffic', assetIds: ['6', '4'], assetNames: ['Firewall 01', 'Dev Workstation 12'], description: 'Implement TLS for all internal communications.', status: 'accepted_risk', priority: 'low', assignedTo: 'Network Team', dueDate: '2024-09-30', createdAt: '2024-03-10', updatedAt: '2024-06-01', progress: 0, notes: 'Accepted as business decision - planned for Q3 upgrade.' },
];

const statusConfig: Record<Status, { label: string; icon: typeof Clock; color: string; bg: string }> = {
  open: { label: 'Open', icon: AlertCircle, color: 'text-cyber-red', bg: 'bg-cyber-red/10 border-cyber-red/30' },
  in_progress: { label: 'In Progress', icon: Play, color: 'text-cyber-yellow', bg: 'bg-cyber-yellow/10 border-cyber-yellow/30' },
  mitigated: { label: 'Mitigated', icon: CheckCircle, color: 'text-cyber-blue', bg: 'bg-cyber-blue/10 border-cyber-blue/30' },
  closed: { label: 'Closed', icon: XCircle, color: 'text-cyber-green', bg: 'bg-cyber-green/10 border-cyber-green/30' },
  accepted_risk: { label: 'Accepted Risk', icon: ShieldOff, color: 'text-cyber-gray', bg: 'bg-cyber-gray/10 border-cyber-gray/30' },
};

export default function RemediationTracker() {
  const [remediations, setRemediations] = useState<Remediation[]>(defaultRemediations);
  const [viewMode, setViewMode] = useState<'kanban' | 'table'>('kanban');

  useEffect(() => {
    api.get('/remediations')
      .then((res) => setRemediations(res.data))
      .catch(() => {});
  }, []);

  const grouped = Object.entries(statusConfig).reduce((acc, [key, config]) => {
    acc[key] = remediations.filter((r) => r.status === key);
    return acc;
  }, {} as Record<string, Remediation[]>);

  const priorityColors = { critical: 'text-cyber-red', high: 'text-cyber-orange', medium: 'text-cyber-yellow', low: 'text-cyber-blue', info: 'text-cyber-gray' };

  const renderKanban = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {Object.entries(statusConfig).map(([key, config]) => {
        const items = grouped[key] || [];
        const Icon = config.icon;
        return (
          <div key={key} className="stat-card p-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-current to-transparent" style={{ color: config.color.replace('text-', '').replace('cyber-', '').replace('red', '#ef4444').replace('yellow', '#eab308').replace('blue', '#3b82f6').replace('green', '#10b981').replace('gray', '#6b7280') }} />
            <div className={`flex items-center gap-2 mb-4 pb-3 border-b border-cyber-border/50`}>
              <div className={`p-1.5 rounded-lg ${config.bg.split(' ')[0]}`}>
                <Icon className={`w-4 h-4 ${config.color}`} />
              </div>
              <span className={`text-sm font-semibold ${config.color}`}>{config.label}</span>
              <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${config.bg} ${config.color} font-bold`}>{items.length}</span>
            </div>
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {items.map((rem) => (
                <div key={rem.id} className="bg-cyber-deeper rounded-xl p-3.5 border border-cyber-border/50 space-y-2.5 hover:border-cyber-border transition-all duration-200">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-mono text-cyber-primary-light bg-cyber-primary/10 px-1.5 py-0.5 rounded">{rem.id}</span>
                    <span className={`text-xs font-semibold capitalize px-2 py-0.5 rounded-full ${priorityColors[rem.priority]} bg-current/10`}>{rem.priority}</span>
                  </div>
                  <p className="text-sm font-medium text-cyber-text leading-snug">{rem.vulnerabilityTitle}</p>
                  <div className="flex flex-wrap gap-1">
                    {rem.assetNames.map((name, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded text-[10px] bg-cyber-border/40 text-cyber-text-muted border border-cyber-border/20">{name}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-cyber-text-muted">
                    <User className="w-3 h-3" />
                    <span>{rem.assignedTo}</span>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-cyber-text-muted">Progress</span>
                      <span className="text-cyber-text font-mono font-semibold">{rem.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-cyber-border overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ease-out ${rem.progress === 100 ? 'bg-gradient-to-r from-cyber-green to-cyber-green-glow' : 'bg-gradient-to-r from-cyber-primary to-cyber-accent'}`}
                        style={{ width: `${rem.progress}%` }}
                      />
                    </div>
                  </div>
                  {rem.dueDate && (
                    <div className="flex items-center gap-1.5 text-xs text-cyber-text-muted">
                      <Clock className="w-3 h-3" />
                      <span>Due: {new Date(rem.dueDate).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderTable = () => (
    <div className="stat-card overflow-hidden p-0 relative">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-accent/50 via-cyber-primary/50 to-transparent" />
      <div className="overflow-x-auto">
        <table className="table-modern">
          <thead>
            <tr>
              <th className="table-header">ID</th>
              <th className="table-header">Vulnerability</th>
              <th className="table-header">Priority</th>
              <th className="table-header">Assigned To</th>
              <th className="table-header">Status</th>
              <th className="table-header">Progress</th>
              <th className="table-header">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {remediations.map((rem) => {
              const config = statusConfig[rem.status];
              const Icon = config.icon;
              return (
                <tr key={rem.id}>
                  <td className="table-cell">
                    <span className="font-mono text-xs text-cyber-primary-light bg-cyber-primary/10 px-1.5 py-0.5 rounded">{rem.id}</span>
                  </td>
                  <td className="table-cell">
                    <p className="font-medium text-cyber-text">{rem.vulnerabilityTitle}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {rem.assetNames.map((name, i) => (
                        <span key={i} className="px-1.5 py-0.5 rounded text-[10px] bg-cyber-border/40 text-cyber-text-muted border border-cyber-border/20">{name}</span>
                      ))}
                    </div>
                  </td>
                  <td className="table-cell">
                    <span className={`text-xs font-semibold capitalize px-2 py-0.5 rounded-full ${priorityColors[rem.priority]} bg-current/10`}>{rem.priority}</span>
                  </td>
                  <td className="table-cell text-cyber-text-muted">{rem.assignedTo}</td>
                  <td className="table-cell">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${config.color}`}>
                      <Icon className="w-3.5 h-3.5" />
                      {config.label}
                    </span>
                  </td>
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 rounded-full bg-cyber-border overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-500 ${rem.progress === 100 ? 'bg-cyber-green' : 'bg-gradient-to-r from-cyber-primary to-cyber-accent'}`} style={{ width: `${rem.progress}%` }} />
                      </div>
                      <span className="text-xs font-mono text-cyber-text-muted">{rem.progress}%</span>
                    </div>
                  </td>
                  <td className="table-cell">
                    <span className="text-sm text-cyber-text-muted">{new Date(rem.dueDate).toLocaleDateString()}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-cyber-text">Remediation Tracker</h1>
          <p className="text-cyber-text-muted text-sm mt-1">Track and manage vulnerability remediation efforts</p>
        </div>
        <div className="flex items-center gap-2 bg-cyber-card border border-cyber-border rounded-lg p-1">
          <button onClick={() => setViewMode('kanban')} className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'kanban' ? 'bg-cyber-primary text-white shadow-lg shadow-cyber-primary/25' : 'text-cyber-text-muted hover:text-cyber-text'}`}>Kanban</button>
          <button onClick={() => setViewMode('table')} className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'table' ? 'bg-cyber-primary text-white shadow-lg shadow-cyber-primary/25' : 'text-cyber-text-muted hover:text-cyber-text'}`}>Table</button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4 text-center">
        {Object.entries(statusConfig).map(([key, config]) => {
          const count = (grouped[key] || []).length;
          return (
            <div key={key} className={`stat-card ${config.bg} py-4 relative overflow-hidden group`}>
              <div className="relative">
                <p className={`text-3xl font-bold ${config.color}`}>{count}</p>
                <p className="text-xs text-cyber-text-muted mt-1">{config.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {viewMode === 'kanban' ? renderKanban() : renderTable()}
    </div>
  );
}
