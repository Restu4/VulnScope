import { useState, useEffect, FormEvent } from 'react';
import { Search, Plus, X, Bug, ShieldAlert, TrendingUp, CheckCircle } from 'lucide-react';
import { Vulnerability, Severity, Status } from '../types';
import api from '../utils/api';

const defaultVulnerabilities: Vulnerability[] = [
  { id: 'VUL-001', title: 'SQL Injection in Login Endpoint', description: 'Blind SQL injection vulnerability in the authentication endpoint allowing unauthorized data access.', severity: 'critical', cvssScore: 9.8, cveId: 'CVE-2024-1234', status: 'open', discoveredAt: '2024-06-01', updatedAt: '2024-06-10', remediation: 'Use parameterized queries and input validation.', affectedAssets: ['Web Server 01', 'API Gateway'] },
  { id: 'VUL-002', title: 'Outdated SSL/TLS Certificate', description: 'SSL certificate expiring in less than 30 days.', severity: 'high', cvssScore: 7.5, status: 'in_progress', discoveredAt: '2024-05-15', updatedAt: '2024-06-09', remediation: 'Renew SSL certificate before expiry.', affectedAssets: ['Web Server 01'] },
  { id: 'VUL-003', title: 'Unpatched Apache Struts', description: 'Remote code execution vulnerability in Apache Struts framework.', severity: 'critical', cvssScore: 9.3, cveId: 'CVE-2024-5678', status: 'open', discoveredAt: '2024-06-05', updatedAt: '2024-06-10', remediation: 'Apply vendor security patch immediately.', affectedAssets: ['API Gateway', 'Web Server 01'] },
  { id: 'VUL-004', title: 'Weak Database Password Policy', description: 'Database accounts using default or weak passwords.', severity: 'high', cvssScore: 7.8, status: 'mitigated', discoveredAt: '2024-04-20', updatedAt: '2024-06-08', remediation: 'Enforce strong password policy and rotate credentials.', affectedAssets: ['Database Cluster'] },
  { id: 'VUL-005', title: 'Missing Security Headers', description: 'HTTP security headers (CSP, HSTS, X-Frame-Options) are not configured.', severity: 'medium', cvssScore: 5.4, status: 'open', discoveredAt: '2024-06-01', updatedAt: '2024-06-10', remediation: 'Configure appropriate security headers.', affectedAssets: ['Web Server 01', 'API Gateway', 'Dev Workstation 12'] },
  { id: 'VUL-006', title: 'Open S3 Bucket Permissions', description: 'AWS S3 bucket with public read/write permissions.', severity: 'critical', cvssScore: 9.2, cveId: 'CVE-2024-9012', status: 'open', discoveredAt: '2024-06-07', updatedAt: '2024-06-10', remediation: 'Restrict bucket permissions and enable block public access.', affectedAssets: ['AWS EC2 - Prod'] },
  { id: 'VUL-007', title: 'Docker Container Running as Root', description: 'Containers running with root privileges increasing security risk.', severity: 'medium', cvssScore: 6.5, status: 'in_progress', discoveredAt: '2024-05-25', updatedAt: '2024-06-07', remediation: 'Run containers with non-root user.', affectedAssets: ['Docker Host 01'] },
  { id: 'VUL-008', title: 'Unencrypted Network Traffic', description: 'Internal network traffic not using encryption protocols.', severity: 'low', cvssScore: 3.2, status: 'accepted_risk', discoveredAt: '2024-03-10', updatedAt: '2024-06-01', remediation: 'Implement TLS for all internal communications.', affectedAssets: ['Firewall 01', 'Dev Workstation 12'] },
];

const severityBadges: Record<Severity, string> = {
  critical: 'badge-critical', high: 'badge-high', medium: 'badge-medium', low: 'badge-low', info: 'badge-info',
};

const statusBadges: Record<Status, string> = {
  open: 'badge-open', in_progress: 'badge-in-progress', mitigated: 'badge-mitigated', closed: 'badge-closed', accepted_risk: 'badge-accepted',
};

export default function Vulnerabilities() {
  const [vulns, setVulns] = useState<Vulnerability[]>(defaultVulnerabilities);
  const [search, setSearch] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Vulnerability>>({
    title: '', severity: 'medium', cvssScore: 5.0, status: 'open', cveId: '', description: '', remediation: '',
  });

  useEffect(() => {
    api.get('/vulnerabilities')
      .then((res) => {
        const mapped = (res.data || []).map((item: any) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          severity: item.severity,
          cvssScore: item.cvss_score,
          status: item.status,
          discoveredAt: item.createdAt,
          updatedAt: item.updatedAt,
          remediation: item.recommended_fix,
          affectedAssets: [],
        }));
        if (mapped.length > 0) setVulns(mapped);
      })
      .catch(() => { /* use mock data */ });
  }, []);

  const filtered = vulns.filter((v) => {
    const matchesSearch = v.title.toLowerCase().includes(search.toLowerCase()) || v.id.toLowerCase().includes(search.toLowerCase());
    const matchesSeverity = filterSeverity === 'all' || v.severity === filterSeverity;
    const matchesStatus = filterStatus === 'all' || v.status === filterStatus;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newVuln: Vulnerability = {
      id: `VUL-${String(vulns.length + 1).padStart(3, '0')}`,
      title: form.title || '',
      description: form.description || '',
      severity: (form.severity as Severity) || 'medium',
      cvssScore: form.cvssScore || 5.0,
      cveId: form.cveId,
      status: (form.status as Status) || 'open',
      discoveredAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      remediation: form.remediation,
      affectedAssets: [],
    };
    setVulns([newVuln, ...vulns]);
    setShowModal(false);
    setForm({ title: '', severity: 'medium', cvssScore: 5.0, status: 'open', cveId: '', description: '', remediation: '' });
  };

  const criticalCount = vulns.filter((v) => v.severity === 'critical').length;
  const openCount = vulns.filter((v) => v.status === 'open').length;
  const inProgressCount = vulns.filter((v) => v.status === 'in_progress').length;
  const avgCvss = (vulns.reduce((sum, v) => sum + v.cvssScore, 0) / vulns.length).toFixed(1);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-cyber-text">Vulnerability Management</h1>
          <p className="text-cyber-text-muted text-sm mt-1">Track and remediate security vulnerabilities</p>
        </div>
        <button onClick={() => setShowModal(true)} className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 flex items-center gap-2 overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary-light to-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Plus className="w-4 h-4 relative z-10" /> <span className="relative z-10">Add Vulnerability</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Vulnerabilities', value: vulns.length, icon: Bug, color: 'text-cyber-yellow', bg: 'bg-cyber-yellow/10', border: 'border-cyber-yellow/30' },
          { label: 'Critical', value: criticalCount, icon: ShieldAlert, color: 'text-cyber-red', bg: 'bg-cyber-red/10', border: 'border-cyber-red/30' },
          { label: 'Open', value: openCount, icon: TrendingUp, color: 'text-cyber-orange', bg: 'bg-cyber-orange/10', border: 'border-cyber-orange/30' },
          { label: 'Avg CVSS', value: avgCvss, icon: CheckCircle, color: 'text-cyber-blue', bg: 'bg-cyber-blue/10', border: 'border-cyber-blue/30' },
        ].map((card) => (
          <div key={card.label} className={`stat-card ${card.bg} ${card.border} relative overflow-hidden group`}>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm text-cyber-text-muted">{card.label}</p>
                <p className={`text-2xl font-bold mt-1 ${card.color}`}>{card.value}</p>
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
            placeholder="Search by title or ID..."
            className="input-field pl-10"
          />
        </div>
        <select value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)} className="select-field w-auto min-w-[140px]">
          <option value="all">All Severities</option>
          {['critical', 'high', 'medium', 'low', 'info'].map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="select-field w-auto min-w-[140px]">
          <option value="all">All Statuses</option>
          {['open', 'in_progress', 'mitigated', 'closed', 'accepted_risk'].map((s) => (
            <option key={s} value={s}>{s.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}</option>
          ))}
        </select>
      </div>

      <div className="stat-card overflow-hidden p-0 relative">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-red/50 via-cyber-yellow/50 to-transparent" />
        <div className="overflow-x-auto">
          <table className="table-modern">
            <thead>
              <tr>
                <th className="table-header">ID</th>
                <th className="table-header">Title</th>
                <th className="table-header">Severity</th>
                <th className="table-header">CVSS</th>
                <th className="table-header">Status</th>
                <th className="table-header">Affected Assets</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((vuln) => (
                <tr key={vuln.id}>
                  <td className="table-cell">
                    <span className="font-mono text-xs text-cyber-primary-light bg-cyber-primary/10 px-2 py-0.5 rounded">{vuln.id}</span>
                  </td>
                  <td className="table-cell">
                    <div>
                      <p className="font-medium text-cyber-text">{vuln.title}</p>
                      {vuln.cveId && <p className="text-xs text-cyber-text-muted font-mono mt-0.5">{vuln.cveId}</p>}
                    </div>
                  </td>
                  <td className="table-cell">
                    <span className={severityBadges[vuln.severity]}>{vuln.severity}</span>
                  </td>
                  <td className="table-cell">
                    <span className={`font-mono font-semibold ${
                      vuln.cvssScore >= 9 ? 'text-cyber-red text-glow-red' :
                      vuln.cvssScore >= 7 ? 'text-cyber-orange' :
                      vuln.cvssScore >= 4 ? 'text-cyber-yellow' : 'text-cyber-blue'
                    }`}>
                      {vuln.cvssScore.toFixed(1)}
                    </span>
                  </td>
                  <td className="table-cell">
                    <span className={statusBadges[vuln.status]}>{vuln.status.replace('_', ' ')}</span>
                  </td>
                  <td className="table-cell">
                    <div className="flex flex-wrap gap-1">
                      {vuln.affectedAssets.map((asset, i) => (
                        <span key={i} className="px-2 py-0.5 rounded text-xs bg-cyber-border/50 text-cyber-text-muted border border-cyber-border/30">{asset}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-cyber-border/50 text-sm text-cyber-text-muted bg-cyber-card/50">
          Showing {filtered.length} of {vulns.length} vulnerabilities
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay animate-fade-in" onClick={() => setShowModal(false)}>
          <div className="modal-content animate-scale-in relative overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-red via-cyber-yellow to-cyber-primary" />
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-cyber-text">Report Vulnerability</h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg text-cyber-text-muted hover:text-cyber-text hover:bg-cyber-border/50 transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-cyber-text mb-1">Title</label>
                <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-cyber-text mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">Severity</label>
                  <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value as Severity })} className="select-field">
                    {['critical', 'high', 'medium', 'low', 'info'].map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">CVSS Score</label>
                  <input type="number" step="0.1" min="0" max="10" value={form.cvssScore} onChange={(e) => setForm({ ...form, cvssScore: parseFloat(e.target.value) })} className="input-field" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">CVE ID</label>
                  <input type="text" value={form.cveId || ''} onChange={(e) => setForm({ ...form, cveId: e.target.value })} className="input-field" placeholder="CVE-2024-xxxx" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Status })} className="select-field">
                    {['open', 'in_progress', 'mitigated', 'closed', 'accepted_risk'].map((s) => (
                      <option key={s} value={s}>{s.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-cyber-text mb-1">Remediation Steps</label>
                <textarea value={form.remediation || ''} onChange={(e) => setForm({ ...form, remediation: e.target.value })} className="input-field" rows={2} />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 overflow-hidden group">
                  <span className="relative z-10">Create Vulnerability</span>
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
