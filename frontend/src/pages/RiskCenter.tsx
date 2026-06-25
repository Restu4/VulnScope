import { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { Shield, AlertTriangle, TrendingUp, Target, ArrowUp } from 'lucide-react';
import { RiskAssessment } from '../types';
import api from '../utils/api';

const defaultAssessments: RiskAssessment[] = [
  { id: 'RA-001', assetId: '1', assetName: 'Web Server 01', threat: 'SQL Injection Attack', likelihood: 8, impact: 9, riskScore: 72, riskLevel: 'critical', assessmentDate: '2024-06-01', assessedBy: 'System', recommendations: ['Implement WAF', 'Input validation', 'Regular scans'] },
  { id: 'RA-002', assetId: '2', assetName: 'Database Cluster', threat: 'Unauthorized Data Access', likelihood: 6, impact: 10, riskScore: 60, riskLevel: 'high', assessmentDate: '2024-06-02', assessedBy: 'System', recommendations: ['Encrypt data at rest', 'RBAC enforcement'] },
  { id: 'RA-003', assetId: '3', assetName: 'API Gateway', threat: 'RCE via Apache Struts', likelihood: 7, impact: 8, riskScore: 56, riskLevel: 'high', assessmentDate: '2024-06-03', assessedBy: 'System', recommendations: ['Patch management', 'WAF rules'] },
  { id: 'RA-004', assetId: '5', assetName: 'AWS EC2 - Prod', threat: 'S3 Data Breach', likelihood: 8, impact: 9, riskScore: 72, riskLevel: 'critical', assessmentDate: '2024-06-05', assessedBy: 'System', recommendations: ['Restrict S3 permissions', 'Enable CloudTrail'] },
  { id: 'RA-005', assetId: '6', assetName: 'Firewall 01', threat: 'Misconfiguration', likelihood: 5, impact: 7, riskScore: 35, riskLevel: 'medium', assessmentDate: '2024-06-06', assessedBy: 'System', recommendations: ['Audit rule base', 'Implement change mgmt'] },
  { id: 'RA-006', assetId: '7', assetName: 'Docker Host 01', threat: 'Container Escape', likelihood: 4, impact: 8, riskScore: 32, riskLevel: 'medium', assessmentDate: '2024-06-07', assessedBy: 'System', recommendations: ['Use non-root containers', 'Seccomp profiles'] },
];

const riskLevelColors = { critical: 'text-cyber-red', high: 'text-cyber-orange', medium: 'text-cyber-yellow', low: 'text-cyber-green' };
const riskLevelBg = { critical: 'bg-cyber-red/10 border-cyber-red/30', high: 'bg-cyber-orange/10 border-cyber-orange/30', medium: 'bg-cyber-yellow/10 border-cyber-yellow/30', low: 'bg-cyber-green/10 border-cyber-green/30' };

const barColors = ['#ef4444', '#f97316', '#f97316', '#ef4444', '#eab308', '#eab308'];

const riskOverviewCards = [
  { label: 'Critical Risk Assets', value: '2', icon: AlertTriangle, color: 'text-cyber-red', bg: 'bg-cyber-red/10', border: 'border-cyber-red/30' },
  { label: 'High Risk Assets', value: '2', icon: ArrowUp, color: 'text-cyber-orange', bg: 'bg-cyber-orange/10', border: 'border-cyber-orange/30' },
  { label: 'Average Risk Score', value: '54.5', icon: TrendingUp, color: 'text-cyber-yellow', bg: 'bg-cyber-yellow/10', border: 'border-cyber-yellow/30' },
  { label: 'Assessed Assets', value: '6', icon: Target, color: 'text-cyber-blue', bg: 'bg-cyber-blue/10', border: 'border-cyber-blue/30' },
];

export default function RiskCenter() {
  const [assessments, setAssessments] = useState<RiskAssessment[]>(defaultAssessments);

  useEffect(() => {
    api.get('/risk-assessments')
      .then((res) => setAssessments(res.data))
      .catch(() => {});
  }, []);

  const chartData = assessments.map((a) => ({ name: a.assetName, score: a.riskScore, level: a.riskLevel }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-cyber-text">Risk Center</h1>
        <p className="text-cyber-text-muted text-sm mt-1">Risk scoring and assessment dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {riskOverviewCards.map((card) => (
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="stat-card relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-red/50 via-cyber-orange/50 to-transparent" />
          <h3 className="card-header">Risk Assessment Scores</h3>
          <p className="card-subtitle mb-4">Current risk scores by asset</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" strokeOpacity={0.5} />
              <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" tick={{ fontSize: 12 }} width={120} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '8px', color: '#e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
              />
              <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={20}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={barColors[i % barColors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="stat-card relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-accent/50 via-cyber-blue/50 to-transparent" />
          <h3 className="card-header">Risk Scoring Matrix</h3>
          <p className="card-subtitle mb-4">Likelihood vs Impact analysis</p>
          <div className="grid grid-cols-5 gap-1.5 mb-4">
            {[5, 4, 3, 2, 1].map((likelihood) => (
              [1, 2, 3, 4, 5].map((impact) => {
                const score = likelihood * impact;
                const color = score >= 20 ? 'bg-cyber-red/70' : score >= 12 ? 'bg-cyber-orange/70' : score >= 6 ? 'bg-cyber-yellow/70' : 'bg-cyber-green/70';
                return <div key={`${likelihood}-${impact}`} className={`${color} rounded-lg p-2 text-center text-xs font-mono text-white/90 font-semibold transition-transform hover:scale-105`}>{score}</div>;
              })
            ))}
          </div>
          <div className="flex items-center gap-4 text-xs text-cyber-text-muted">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-cyber-green/70" /> Low (1-5)</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-cyber-yellow/70" /> Medium (6-11)</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-cyber-orange/70" /> High (12-19)</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-cyber-red/70" /> Critical (20-25)</div>
          </div>
        </div>
      </div>

      <div className="stat-card overflow-hidden p-0 relative">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-orange/50 via-cyber-red/50 to-transparent" />
        <div className="px-4 py-3 border-b border-cyber-border/50 bg-cyber-card/50">
          <h3 className="card-header">Risk Assessment Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table-modern">
            <thead>
              <tr>
                <th className="table-header">Asset</th>
                <th className="table-header">Threat</th>
                <th className="table-header">Likelihood</th>
                <th className="table-header">Impact</th>
                <th className="table-header">Risk Score</th>
                <th className="table-header">Level</th>
                <th className="table-header">Recommendations</th>
              </tr>
            </thead>
            <tbody>
              {assessments.map((ra) => (
                <tr key={ra.id}>
                  <td className="table-cell font-medium">{ra.assetName}</td>
                  <td className="table-cell text-cyber-text-muted">{ra.threat}</td>
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-cyber-border overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-500 ${ra.likelihood >= 7 ? 'bg-cyber-red' : ra.likelihood >= 4 ? 'bg-cyber-yellow' : 'bg-cyber-green'}`} style={{ width: `${(ra.likelihood / 10) * 100}%` }} />
                      </div>
                      <span className="text-xs font-mono text-cyber-text-muted">{ra.likelihood}/10</span>
                    </div>
                  </td>
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-cyber-border overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-500 ${ra.impact >= 7 ? 'bg-cyber-red' : ra.impact >= 4 ? 'bg-cyber-yellow' : 'bg-cyber-green'}`} style={{ width: `${(ra.impact / 10) * 100}%` }} />
                      </div>
                      <span className="text-xs font-mono text-cyber-text-muted">{ra.impact}/10</span>
                    </div>
                  </td>
                  <td className="table-cell">
                    <span className="font-mono font-bold text-lg text-cyber-text">{ra.riskScore}</span>
                  </td>
                  <td className="table-cell">
                    <span className={`${riskLevelColors[ra.riskLevel]} font-medium capitalize flex items-center gap-1.5`}>
                      <span className={`w-2 h-2 rounded-full status-dot ${ra.riskLevel}`} />
                      {ra.riskLevel}
                    </span>
                  </td>
                  <td className="table-cell">
                    <div className="flex flex-wrap gap-1">
                      {ra.recommendations.map((rec, i) => (
                        <span key={i} className="px-2 py-0.5 rounded text-xs bg-cyber-border/50 text-cyber-text-muted border border-cyber-border/30">{rec}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
