export type Role = 'admin' | 'analyst' | 'viewer';
export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';
export type AssetType = 'server' | 'workstation' | 'network' | 'application' | 'database' | 'cloud' | 'container' | 'iot';
export type Environment = 'production' | 'staging' | 'development' | 'testing' | 'dr';
export type Criticality = 'critical' | 'high' | 'medium' | 'low';
export type Status = 'open' | 'in_progress' | 'mitigated' | 'closed' | 'accepted_risk';
export type RiskLevel = 'critical' | 'high' | 'medium' | 'low';
export type ReportType = 'executive' | 'technical' | 'compliance' | 'remediation';
export type ReportFormat = 'pdf' | 'csv' | 'html';
export type NotificationType = 'email' | 'slack' | 'webhook';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  department?: string;
  createdAt: string;
  lastLogin?: string;
  mfaEnabled?: boolean;
}

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  environment: Environment;
  criticality: Criticality;
  owner: string;
  location?: string;
  ipAddress?: string;
  os?: string;
  department?: string;
  status: 'active' | 'inactive' | 'maintenance';
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Vulnerability {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  cvssScore: number;
  cveId?: string;
  status: Status;
  discoveredAt: string;
  updatedAt: string;
  remediation?: string;
  references?: string[];
  affectedAssets: string[];
}

export interface AssetVulnerability {
  assetId: string;
  vulnerabilityId: string;
  status: Status;
  assignedTo?: string;
  notes?: string;
  detectedAt: string;
  mitigatedAt?: string;
}

export interface RiskAssessment {
  id: string;
  assetId: string;
  assetName: string;
  threat: string;
  likelihood: number;
  impact: number;
  riskScore: number;
  riskLevel: RiskLevel;
  assessmentDate: string;
  assessedBy: string;
  recommendations: string[];
}

export interface Remediation {
  id: string;
  vulnerabilityId: string;
  vulnerabilityTitle: string;
  assetIds: string[];
  assetNames: string[];
  description: string;
  status: Status;
  priority: Severity;
  assignedTo: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  progress: number;
  notes?: string;
}

export interface Report {
  id: string;
  title: string;
  description: string;
  type: ReportType;
  format: ReportFormat;
  generatedAt: string;
  generatedBy: string;
  assetCount: number;
  vulnerabilityCount: number;
  riskScore: number;
  status: 'generating' | 'ready' | 'failed';
  fileUrl?: string;
}

export interface DashboardMetrics {
  totalAssets: number;
  totalVulnerabilities: number;
  criticalFindings: number;
  resolvedFindings: number;
  securityScore: number;
  postureScore: number;
  riskTrend: { month: string; score: number }[];
  vulnerabilityDistribution: { name: string; value: number; color: string }[];
  topVulnerableAssets: { name: string; criticalCount: number; highCount: number; totalScore: number }[];
  recentActivities: { action: string; timestamp: string; user: string; details: string }[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
