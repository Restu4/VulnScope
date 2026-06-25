import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import { AssetsService } from './assets/assets.service';
import { VulnerabilitiesService } from './vulnerabilities/vulnerabilities.service';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));

  // seed default users
  const usersService = app.get(UsersService);
  const defaultUsers = [
    { fullname: 'Admin VulnScope', email: 'admin@vulnscope.com', password: 'admin123', role: 'admin' },
    { fullname: 'Security Analyst', email: 'analyst@vulnscope.com', password: 'analyst123', role: 'security_analyst' },
    { fullname: 'Vulnerability Analyst', email: 'vulnanalyst@vulnscope.com', password: 'vuln123', role: 'vulnerability_analyst' },
    { fullname: 'IT Administrator', email: 'itadmin@vulnscope.com', password: 'it123', role: 'it_admin' },
    { fullname: 'Manager', email: 'manager@vulnscope.com', password: 'manager123', role: 'manager' },
  ];
  for (const user of defaultUsers) {
    try {
      await usersService.create(user);
    } catch { /* already exists */ }
  }
  console.log('Default users seeded');

  // seed default assets
  const assetsService = app.get(AssetsService);
  const defaultAssets = [
    { asset_name: 'Web Server 01', asset_type: 'server', owner: 'John Smith', environment: 'production', criticality: 'critical' },
    { asset_name: 'Database Cluster', asset_type: 'database', owner: 'Sarah Lee', environment: 'production', criticality: 'critical' },
    { asset_name: 'API Gateway', asset_type: 'api_gateway', owner: 'Mike Chen', environment: 'production', criticality: 'high' },
    { asset_name: 'Firewall 01', asset_type: 'firewall', owner: 'Network Team', environment: 'production', criticality: 'critical' },
    { asset_name: 'Portal HR', asset_type: 'website', owner: 'HR Dept', environment: 'production', criticality: 'critical' },
    { asset_name: 'Dev Server 01', asset_type: 'server', owner: 'Dev Team', environment: 'development', criticality: 'low' },
    { asset_name: 'Staging App', asset_type: 'web_app', owner: 'QA Team', environment: 'staging', criticality: 'medium' },
    { asset_name: 'Log Database', asset_type: 'database', owner: 'Data Team', environment: 'production', criticality: 'medium' },
  ];
  for (const asset of defaultAssets) {
    try {
      await assetsService.create(asset);
    } catch { /* already exists */ }
  }
  console.log('Default assets seeded');

  // seed default vulnerabilities
  const vulnerabilitiesService = app.get(VulnerabilitiesService);
  const defaultVulnerabilities = [
    { title: 'Outdated Apache Version', severity: 'high', cvss_score: 7.5, description: 'Apache HTTP Server 2.4.49 is vulnerable to path traversal and remote code execution.', impact: 'Remote code execution, unauthorized access to sensitive files.', recommended_fix: 'Update Apache to version 2.4.52 or later.' },
    { title: 'Weak Password Policy', severity: 'high', cvss_score: 7.0, description: 'Password policy does not enforce complexity requirements, allowing weak passwords.', impact: 'Increased risk of brute force and credential stuffing attacks.', recommended_fix: 'Enforce password complexity: min 12 chars, uppercase, lowercase, numbers, special chars.' },
    { title: 'Missing Security Headers', severity: 'medium', cvss_score: 5.0, description: 'HTTP response headers X-Content-Type-Options, X-Frame-Options, and CSP are missing.', impact: 'Increased risk of clickjacking, MIME sniffing, and XSS attacks.', recommended_fix: 'Add proper security headers: Content-Security-Policy, X-Content-Type-Options, X-Frame-Options.' },
    { title: 'Open SSH Port 22', severity: 'critical', cvss_score: 9.0, description: 'SSH port 22 is exposed to the internet without IP restriction.', impact: 'Risk of brute force attacks and unauthorized server access.', recommended_fix: 'Restrict SSH access to internal network or use VPN, disable root login.' },
    { title: 'Expired SSL Certificate', severity: 'high', cvss_score: 7.8, description: 'SSL/TLS certificate for portal.hr.example.com expired 14 days ago.', impact: 'Users will see browser security warnings, encrypted communication is compromised.', recommended_fix: 'Renew SSL certificate immediately and set up auto-renewal monitoring.' },
    { title: 'Default Admin Credentials', severity: 'critical', cvss_score: 9.5, description: 'Default admin credentials (admin/admin) are still active on the firewall management interface.', impact: 'Full compromise of firewall configuration and network security.', recommended_fix: 'Change default credentials immediately, enforce multi-factor authentication.' },
    { title: 'Unencrypted Database Connection', severity: 'high', cvss_score: 7.2, description: 'Database connections are transmitted without TLS encryption.', impact: 'Data in transit can be intercepted, exposing sensitive information.', recommended_fix: 'Enable TLS encryption for all database connections.' },
    { title: 'Exposed Admin Panel', severity: 'critical', cvss_score: 8.8, description: 'Admin panel is accessible from the internet without IP restriction or WAF.', impact: 'Unauthorized access to administrative functions and sensitive data.', recommended_fix: 'Restrict admin panel access to internal IP range, implement WAF, enable MFA.' },
    { title: 'Weak TLS Configuration', severity: 'medium', cvss_score: 5.5, description: 'Server supports TLS 1.0 and 1.1 which are deprecated protocols.', impact: 'Vulnerable to protocol downgrade attacks and POODLE attack.', recommended_fix: 'Disable TLS 1.0/1.1, enable TLS 1.2 and 1.3 with strong cipher suites.' },
    { title: 'Unused Open Services', severity: 'medium', cvss_score: 4.5, description: 'FTP (port 21) and Telnet (port 23) services are running but unused.', impact: 'Unnecessary services increase the attack surface.', recommended_fix: 'Disable and remove unused services (FTP, Telnet) from production servers.' },
  ];
  for (const vuln of defaultVulnerabilities) {
    try {
      await vulnerabilitiesService.create(vuln);
    } catch { /* already exists */ }
  }
  console.log('Default vulnerabilities seeded');

  const config = new DocumentBuilder()
    .setTitle('VulnScope API')
    .setDescription('Vulnerability Assessment & Security Risk Analysis Platform')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(3001);
  console.log('VulnScope API running on http://localhost:3001');
}
bootstrap();
