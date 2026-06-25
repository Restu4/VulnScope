import { useState, useEffect } from 'react';
import { FileText, Download, Plus, X, Eye, Clock, Shield } from 'lucide-react';
import { Report } from '../types';
import api from '../utils/api';

const defaultReports: Report[] = [
  { id: 'RPT-001', title: 'Monthly Executive Summary - May 2024', description: 'Executive overview of security posture, risk trends, and remediation progress for May 2024.', type: 'executive', format: 'pdf', generatedAt: '2024-06-01', generatedBy: 'System', assetCount: 248, vulnerabilityCount: 1247, riskScore: 72, status: 'ready' },
  { id: 'RPT-002', title: 'Vulnerability Assessment Report - Q2 2024', description: 'Comprehensive vulnerability assessment results for Q2 2024 across all assets.', type: 'technical', format: 'pdf', generatedAt: '2024-06-05', generatedBy: 'System', assetCount: 248, vulnerabilityCount: 1247, riskScore: 72, status: 'ready' },
  { id: 'RPT-003', title: 'Compliance Audit - PCI DSS', description: 'PCI DSS compliance audit report covering all cardholder data environments.', type: 'compliance', format: 'pdf', generatedAt: '2024-05-28', generatedBy: 'System', assetCount: 45, vulnerabilityCount: 89, riskScore: 85, status: 'ready' },
  { id: 'RPT-004', title: 'Remediation Progress Report', description: 'Track remediation progress across all open and in-progress vulnerabilities.', type: 'remediation', format: 'csv', generatedAt: '2024-06-10', generatedBy: 'System', assetCount: 120, vulnerabilityCount: 456, riskScore: 68, status: 'ready' },
  { id: 'RPT-005', title: 'Weekly Vulnerability Scan - Week 23', description: 'Automated weekly vulnerability scan results.', type: 'technical', format: 'html', generatedAt: '2024-06-08', generatedBy: 'Automated Scanner', assetCount: 248, vulnerabilityCount: 1247, riskScore: 72, status: 'generating' },
  { id: 'RPT-006', title: 'Executive Dashboard Snapshot', description: 'Real-time snapshot of executive security dashboard metrics.', type: 'executive', format: 'pdf', generatedAt: '2024-06-10', generatedBy: 'System', assetCount: 248, vulnerabilityCount: 1247, riskScore: 72, status: 'ready' },
];

const typeColors = {
  executive: 'text-cyber-blue bg-cyber-blue/10 border-cyber-blue/30',
  technical: 'text-cyber-accent bg-cyber-accent/10 border-cyber-accent/30',
  compliance: 'text-cyber-green bg-cyber-green/10 border-cyber-green/30',
  remediation: 'text-cyber-orange bg-cyber-orange/10 border-cyber-orange/30',
};

const typeGradients = {
  executive: 'from-cyber-blue/10 via-transparent to-transparent',
  technical: 'from-cyber-accent/10 via-transparent to-transparent',
  compliance: 'from-cyber-green/10 via-transparent to-transparent',
  remediation: 'from-cyber-orange/10 via-transparent to-transparent',
};

export default function Reports() {
  const [reports, setReports] = useState<Report[]>(defaultReports);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', type: 'executive' as Report['type'], format: 'pdf' as Report['format'] });

  useEffect(() => {
    api.get('/reports')
      .then((res) => setReports(res.data))
      .catch(() => {});
  }, []);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const newReport: Report = {
      id: `RPT-${String(reports.length + 1).padStart(3, '0')}`,
      title: form.title,
      description: form.description,
      type: form.type,
      format: form.format,
      generatedAt: new Date().toISOString().split('T')[0],
      generatedBy: 'Current User',
      assetCount: 0,
      vulnerabilityCount: 0,
      riskScore: 0,
      status: 'generating',
    };
    setReports([newReport, ...reports]);
    setShowModal(false);
    setForm({ title: '', description: '', type: 'executive', format: 'pdf' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-cyber-text">Reports</h1>
          <p className="text-cyber-text-muted text-sm mt-1">Generate and download security reports</p>
        </div>
        <button onClick={() => setShowModal(true)} className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 flex items-center gap-2 overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary-light to-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Plus className="w-4 h-4 relative z-10" /> <span className="relative z-10">Generate Report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {reports.map((report) => (
          <div key={report.id} className="stat-card relative overflow-hidden group hover:border-cyber-primary/20">
            <div className={`absolute inset-0 bg-gradient-to-br ${typeGradients[report.type]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            <div className="relative">
              <div className="flex items-start justify-between mb-3">
                <div className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize border ${typeColors[report.type]}`}>
                  {report.type}
                </div>
                <div className="flex items-center gap-1">
                  {report.status === 'ready' ? (
                    <button className="p-1.5 rounded-lg text-cyber-text-muted hover:text-cyber-accent hover:bg-cyber-accent/10 transition-all" title="Download">
                      <Download className="w-4 h-4" />
                    </button>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-cyber-yellow bg-cyber-yellow/10 px-2 py-1 rounded-full">
                      <Clock className="w-3 h-3 animate-pulse" /> Generating
                    </span>
                  )}
                </div>
              </div>
              <h3 className="font-semibold text-cyber-text mb-1 leading-snug">{report.title}</h3>
              <p className="text-xs text-cyber-text-muted mb-4 line-clamp-2">{report.description}</p>
              <div className="flex items-center gap-3 text-xs text-cyber-text-muted mb-4">
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3" /> {report.generatedAt}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-cyber-border/30 uppercase text-[10px] font-mono">{report.format}</span>
              </div>
              <div className="flex items-center gap-4 pt-4 border-t border-cyber-border/50">
                <div className="text-center flex-1">
                  <p className="text-sm font-bold text-cyber-text">{report.assetCount}</p>
                  <p className="text-[10px] text-cyber-text-muted uppercase tracking-wider">Assets</p>
                </div>
                <div className="w-px h-8 bg-cyber-border/30" />
                <div className="text-center flex-1">
                  <p className="text-sm font-bold text-cyber-text">{report.vulnerabilityCount}</p>
                  <p className="text-[10px] text-cyber-text-muted uppercase tracking-wider">Vulns</p>
                </div>
                <div className="w-px h-8 bg-cyber-border/30" />
                <div className="text-center flex-1">
                  <p className={`text-sm font-bold ${report.riskScore >= 80 ? 'text-cyber-green text-glow-green' : report.riskScore >= 60 ? 'text-cyber-yellow' : 'text-cyber-red text-glow-red'}`}>{report.riskScore}</p>
                  <p className="text-[10px] text-cyber-text-muted uppercase tracking-wider">Risk</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay animate-fade-in" onClick={() => setShowModal(false)}>
          <div className="modal-content animate-scale-in relative overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-primary via-cyber-accent to-cyber-green" />
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-cyber-text">Generate New Report</h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg text-cyber-text-muted hover:text-cyber-text hover:bg-cyber-border/50 transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-cyber-text mb-1">Report Title</label>
                <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-cyber-text mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">Report Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Report['type'] })} className="select-field">
                    <option value="executive">Executive</option>
                    <option value="technical">Technical</option>
                    <option value="compliance">Compliance</option>
                    <option value="remediation">Remediation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-cyber-text mb-1">Format</label>
                  <select value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value as Report['format'] })} className="select-field">
                    <option value="pdf">PDF</option>
                    <option value="csv">CSV</option>
                    <option value="html">HTML</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-primary-light text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-cyber-primary/25 overflow-hidden group">
                  <span className="relative z-10">Generate Report</span>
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
