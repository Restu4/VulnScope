import { useState, useEffect } from 'react';
import {
  LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Area, AreaChart,
} from 'recharts';
import {
  Shield, Monitor, Bug, AlertTriangle, CheckCircle, TrendingUp, TrendingDown,
} from 'lucide-react';
import { DashboardMetrics } from '../types';
import api from '../utils/api';

const defaultMetrics: DashboardMetrics = {
  totalAssets: 248,
  totalVulnerabilities: 1247,
  criticalFindings: 89,
  resolvedFindings: 523,
  securityScore: 72,
  postureScore: 68,
  riskTrend: [
    { month: 'Jan', score: 82 }, { month: 'Feb', score: 78 }, { month: 'Mar', score: 75 },
    { month: 'Apr', score: 80 }, { month: 'May', score: 72 }, { month: 'Jun', score: 68 },
    { month: 'Jul', score: 65 }, { month: 'Aug', score: 70 }, { month: 'Sep', score: 72 },
    { month: 'Oct', score: 68 }, { month: 'Nov', score: 74 }, { month: 'Dec', score: 72 },
  ],
  vulnerabilityDistribution: [
    { name: 'Critical', value: 89, color: '#ef4444' },
    { name: 'High', value: 234, color: '#f97316' },
    { name: 'Medium', value: 456, color: '#eab308' },
    { name: 'Low', value: 312, color: '#3b82f6' },
    { name: 'Info', value: 156, color: '#6b7280' },
  ],
  topVulnerableAssets: [
    { name: 'Web Server 01', criticalCount: 12, highCount: 28, totalScore: 8.7 },
    { name: 'Database Cluster', criticalCount: 8, highCount: 15, totalScore: 7.9 },
    { name: 'API Gateway', criticalCount: 6, highCount: 22, totalScore: 7.4 },
    { name: 'Email Server', criticalCount: 5, highCount: 18, totalScore: 6.8 },
    { name: 'Load Balancer', criticalCount: 3, highCount: 11, totalScore: 5.9 },
  ],
  recentActivities: [
    { action: 'Vulnerability Found', timestamp: '2 min ago', user: 'Scanner', details: 'CVE-2024-1234 detected on Web Server 01' },
    { action: 'Asset Added', timestamp: '15 min ago', user: 'Admin', details: 'New cloud instance ec2-234 added' },
    { action: 'Risk Mitigated', timestamp: '1 hr ago', user: 'Analyst', details: 'CVE-2023-5678 marked as mitigated' },
    { action: 'Report Generated', timestamp: '3 hrs ago', user: 'System', details: 'Monthly compliance report' },
  ],
};

const statCards = [
  { label: 'Total Assets', value: '248', icon: Monitor, color: 'text-cyber-blue', bg: 'bg-cyber-blue/10', border: 'border-cyber-blue/30', gradient: 'from-cyber-blue/20 to-transparent' },
  { label: 'Vulnerabilities', value: '1,247', icon: Bug, color: 'text-cyber-yellow', bg: 'bg-cyber-yellow/10', border: 'border-cyber-yellow/30', gradient: 'from-cyber-yellow/20 to-transparent' },
  { label: 'Critical Findings', value: '89', icon: AlertTriangle, color: 'text-cyber-red', bg: 'bg-cyber-red/10', border: 'border-cyber-red/30', gradient: 'from-cyber-red/20 to-transparent' },
  { label: 'Resolved', value: '523', icon: CheckCircle, color: 'text-cyber-green', bg: 'bg-cyber-green/10', border: 'border-cyber-green/30', gradient: 'from-cyber-green/20 to-transparent' },
];

export default function Dashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics>(defaultMetrics);

  useEffect(() => {
    api.get('/dashboard/metrics')
      .then((res) => setMetrics(res.data))
      .catch(() => { /* use default mock data */ });
  }, []);

  const scoreColor = metrics.securityScore >= 80 ? 'text-cyber-green' : metrics.securityScore >= 60 ? 'text-cyber-yellow' : 'text-cyber-red';
  const scoreRing = metrics.securityScore >= 80 ? '#10b981' : metrics.securityScore >= 60 ? '#eab308' : '#ef4444';

  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (metrics.securityScore / 100) * circumference;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-cyber-text">Security Dashboard</h1>
          <p className="text-cyber-text-muted text-sm mt-1">Real-time security posture overview</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-cyber-text-muted bg-cyber-card/50 px-3 py-1.5 rounded-lg border border-cyber-border/50">
          <TrendingUp className="w-4 h-4 text-cyber-green" />
          <span>Updated just now</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className={`stat-card relative overflow-hidden group ${card.bg} ${card.border}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 stat-card relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-primary/50 via-cyber-accent/50 to-cyber-green/50" />
          <h3 className="card-header">Security Health Score</h3>
          <div className="flex items-center gap-8 mt-4">
            <div className="relative w-40 h-40">
              <svg className="w-40 h-40 -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" fill="none" stroke="#1e293b" strokeWidth="8" />
                <circle
                  cx="60" cy="60" r="54" fill="none"
                  stroke={scoreRing}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  className="transition-all duration-1000 ease-out"
                  style={{ filter: `drop-shadow(0 0 6px ${scoreRing}40)` }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-4xl font-bold ${scoreColor}`}>{metrics.securityScore}</span>
                <span className="text-xs text-cyber-text-muted">/ 100</span>
              </div>
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-cyber-text-muted">Security Posture</span>
                <span className="text-sm font-semibold text-cyber-text">{metrics.postureScore}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-cyber-border relative overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyber-red via-cyber-yellow to-cyber-green transition-all duration-1000 ease-out relative"
                  style={{ width: `${metrics.postureScore}%` }}
                >
                  <div className="absolute inset-0 bg-white/10 animate-pulse-slow" />
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2 text-sm">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyber-red" />
                  <span className="text-cyber-text-muted">Critical: {metrics.vulnerabilityDistribution[0].value}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyber-orange" />
                  <span className="text-cyber-text-muted">High: {metrics.vulnerabilityDistribution[1].value}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyber-yellow" />
                  <span className="text-cyber-text-muted">Medium: {metrics.vulnerabilityDistribution[2].value}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="stat-card relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-accent/50 via-cyber-primary/50 to-cyber-accent/50" />
          <h3 className="card-header">Vulnerability Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={metrics.vulnerabilityDistribution}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {metrics.vulnerabilityDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '8px', color: '#e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="stat-card relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-primary/50 via-cyber-accent/50 to-transparent" />
          <h3 className="card-header">Risk Trend</h3>
          <p className="card-subtitle mb-4">12-month security score trend</p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={metrics.riskTrend}>
              <defs>
                <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" strokeOpacity={0.5} />
              <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '8px', color: '#e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
              />
              <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} fill="url(#riskGradient)" dot={{ fill: '#3b82f6', r: 4, strokeWidth: 0 }} activeDot={{ r: 6, fill: '#3b82f6', stroke: '#0a0e1a', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="stat-card relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-accent/50 via-cyber-primary/50 to-transparent" />
          <h3 className="card-header">Top Vulnerable Assets</h3>
          <p className="card-subtitle mb-4">Assets with highest risk scores</p>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Asset Name</th>
                  <th className="table-header">Critical</th>
                  <th className="table-header">High</th>
                  <th className="table-header">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyber-border/50">
                {metrics.topVulnerableAssets.map((asset, i) => (
                  <tr key={i} className="group hover:bg-cyber-primary/5 transition-colors duration-150">
                    <td className="table-cell font-medium">{asset.name}</td>
                    <td className="table-cell">
                      <span className="badge-critical">{asset.criticalCount}</span>
                    </td>
                    <td className="table-cell">
                      <span className="badge-high">{asset.highCount}</span>
                    </td>
                    <td className="table-cell">
                      <span className="font-mono font-semibold text-cyber-text">{asset.totalScore}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="stat-card relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-green/50 via-cyber-accent/50 to-transparent" />
        <h3 className="card-header">Recent Activity</h3>
        <div className="relative mt-4">
          <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyber-accent/50 via-cyber-primary/30 to-transparent" />
          <div className="divide-y divide-cyber-border/30">
            {metrics.recentActivities.map((activity, i) => (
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
                <div className="text-right shrink-0">
                  <p className="text-xs text-cyber-text-muted">{activity.timestamp}</p>
                  <p className="text-xs text-cyber-accent">{activity.user}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
