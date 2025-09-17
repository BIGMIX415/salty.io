export enum SystemStatus {
  Protected = 'PROTECTED',
  AtRisk = 'AT RISK',
  Scanning = 'SCANNING'
}

export enum ScanType {
  Quick = 'Quick Scan',
  Full = 'Full Scan',
  Custom = 'Custom Scan'
}

export interface Threat {
  id: string;
  name: string;
  type: 'Malware' | 'Spyware' | 'Adware' | 'Rootkit';
  status: 'Detected' | 'Quarantined' | 'Removed';
}

export interface AutoScanSettings {
  enabled: boolean;
  frequency: 'daily' | 'weekly' | 'monthly';
  scanType: ScanType.Quick | ScanType.Full;
}

export interface ScanResult {
  id: string;
  date: string;
  scanType: ScanType;
  threatsFound: number;
  result: 'Threats Found' | 'System Clean';
}
