import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend, Area, AreaChart,
} from 'recharts';
import { BarChart3, TrendingUp, Shield, Activity } from 'lucide-react';

const vulnerabilityDistribution = [
  { name: 'Critical', value: 89, color: '#ef4444' },
  { name: 'High', value: 234, color: '#f97316' },
  { name: 'Medium', value: 456, color: '#eab308' },
  { name: 'Low', value: 312, color: '#3b82f6' },
  { name: 'Info', value: 156, color: '#6b7280' },
];

const riskTrend = [
  { month: 'Jan', score: 82, baseline: 75 },
  { month: 'Feb', score: 78, baseline: 75 },
  { month: 'Mar', score: 75, baseline: 75 },
  { month: 'Apr', score: 80, baseline: 75 },
  { month: 'May', score: 72, baseline: 75 },
  { month: 'Jun', score: 68, baseline: 75 },
  { month: 'Jul', score: 65, baseline: 75 },
  { month: 'Aug', score: 70, baseline: 75 },
  { month: 'Sep', score: 72, baseline: 75 },
  { month: 'Oct', score: 68, baseline: 75 },
  { month: 'Nov', score: 74, baseline: 75 },
  { month: 'Dec', score: 72, baseline: 75 },
];

const assetsByCriticality = [
  { name: 'Critical', count: 32, color: '#ef4444' },
  { name: 'High', count: 58, color: '#f97316' },
  { name: 'Medium', count: 96, color: '#eab308' },
  { name: 'Low', count: 62, color: '#3b82f6' },
];

const securityScoreTrend = [
  { month: 'Jan', score: 65 }, { month: 'Feb', score: 68 }, { month: 'Mar', score: 64 },
  { month: 'Apr', score: 70 }, { month: 'May', score: 72 }, { month: 'Jun', score: 68 },
  { month: 'Jul', score: 66 }, { month: 'Aug', score: 71 }, { month: 'Sep', score: 74 },
  { month: 'Oct', score: 72 }, { month: 'Nov', score: 76 }, { month: 'Dec', score: 78 },
];

const remediationProgress = [
  { month: 'Jan', opened: 45, resolved: 32 }, { month: 'Feb', opened: 52, resolved: 38 },
  { month: 'Mar', opened: 48, resolved: 42 }, { month: 'Apr', opened: 62, resolved: 45 },
  { month: 'May', opened: 55, resolved: 50 }, { month: 'Jun', opened: 58, resolved: 48 },
  { month: 'Jul', opened: 51, resolved: 55 }, { month: 'Aug', opened: 63, resolved: 52 },
  { month: 'Sep', opened: 47, resolved: 58 }, { month: 'Oct', opened: 44, resolved: 58 },
  { month: 'Nov', opened: 56, resolved: 52 }, { month: 'Dec', opened: 43, resolved: 61 },
];

const chartTooltipStyle = { background: '#111827CC', backdropFilter: 'blur(12px)', border: '1px solid #1e293b', borderRadius: '12px', color: '#e2e8f0', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' };

const gradientDefs = (
  <defs>
    <linearGradient id="riskAreaGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
    </linearGradient>
    <linearGradient id="securityAreaGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
    </linearGradient>
  </defs>
);

const ChartCard = ({ title, subtitle, gradient, children }: { title: string; subtitle: string; gradient?: string; children: React.ReactNode }) => (
  <div className="stat-card relative overflow-hidden group">
    <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${gradient || 'from-cyber-primary/50 via-cyber-accent/50 to-transparent'}`} />
    <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/[0.02] to-transparent pointer-events-none" />
    <h3 className="card-header">{title}</h3>
    <p className="card-subtitle mb-4">{subtitle}</p>
    {children}
  </div>
);

export default function Analytics() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-cyber-text">Security Analytics</h1>
          <p className="text-cyber-text-muted text-sm mt-1">In-depth security metrics and trends</p>
        </div>
        <div className="flex items-center gap-4 text-sm text-cyber-text-muted bg-cyber-card/50 px-3 py-1.5 rounded-lg border border-cyber-border/50">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-cyber-accent" />
            <span>All time</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: BarChart3, label: 'Total Scans', value: '12,847', color: 'text-cyber-blue' },
          { icon: TrendingUp, label: 'Avg Risk Score', value: '72.3', color: 'text-cyber-yellow' },
          { icon: Shield, label: 'Assets Scanned', value: '248', color: 'text-cyber-green' },
          { icon: Activity, label: 'Open Findings', value: '724', color: 'text-cyber-red' },
        ].map((stat) => (
          <div key={stat.label} className="stat-card flex items-center gap-4 relative overflow-hidden group">
            <div className={`w-12 h-12 rounded-xl bg-cyber-card border border-cyber-border flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-cyber-text-muted text-xs">{stat.label}</p>
              <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Vulnerability Distribution" subtitle="Breakdown by severity level" gradient="from-cyber-accent/50 via-cyber-blue/50 to-transparent">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={vulnerabilityDistribution} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {vulnerabilityDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Risk Trend" subtitle="12-month rolling risk score" gradient="from-cyber-blue/50 via-cyber-accent/50 to-transparent">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={riskTrend}>
              {gradientDefs}
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" strokeOpacity={0.5} />
              <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>} />
              <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} fill="url(#riskAreaGrad)" dot={{ fill: '#3b82f6', r: 4 }} name="Risk Score" />
              <Line type="monotone" dataKey="baseline" stroke="#6b7280" strokeWidth={1.5} strokeDasharray="5 5" dot={false} name="Baseline" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Assets by Criticality" subtitle="Distribution of asset criticality levels" gradient="from-cyber-orange/50 via-cyber-yellow/50 to-transparent">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={assetsByCriticality}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" strokeOpacity={0.5} />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={50}>
                {assetsByCriticality.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Security Score Trend" subtitle="Overall security posture over time" gradient="from-cyber-green/50 via-cyber-emerald/50 to-transparent">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={securityScoreTrend}>
              {gradientDefs}
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" strokeOpacity={0.5} />
              <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2.5} fill="url(#securityAreaGrad)" dot={{ fill: '#10b981', r: 4 }} name="Security Score" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="lg:col-span-2">
          <ChartCard title="Remediation Progress" subtitle="Opened vs Resolved vulnerabilities over time" gradient="from-cyber-red/50 via-cyber-green/50 to-transparent">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={remediationProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" strokeOpacity={0.5} />
                <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Legend formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>} />
                <Line type="monotone" dataKey="opened" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 4 }} name="Opened" />
                <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} name="Resolved" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
