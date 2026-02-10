/**
 * Compliance framework constants
 */

export enum ComplianceFramework {
  NIST = 'nist',
  CIS = 'cis',
  ISO27001 = 'iso27001',
}

export const FrameworkLabels: Record<ComplianceFramework, string> = {
  [ComplianceFramework.NIST]: 'NIST CSF',
  [ComplianceFramework.CIS]: 'CIS Controls',
  [ComplianceFramework.ISO27001]: 'ISO 27001',
};

export const FrameworkDescriptions: Record<ComplianceFramework, string> = {
  [ComplianceFramework.NIST]: 'National Institute of Standards and Technology Cybersecurity Framework',
  [ComplianceFramework.CIS]: 'Center for Internet Security Critical Security Controls',
  [ComplianceFramework.ISO27001]: 'International Organization for Standardization 27001',
};

export interface ComplianceControl {
  id: string;
  framework: ComplianceFramework;
  category: string;
  title: string;
  description: string;
  arCheckType: 'visual' | 'scan' | 'manual';
  arPrompt?: string;
}

export const NIST_CONTROLS: ComplianceControl[] = [
  {
    id: 'PR.AC-1',
    framework: ComplianceFramework.NIST,
    category: 'Access Control',
    title: 'Identities and credentials are issued',
    description: 'Verify physical access controls are in place',
    arCheckType: 'visual',
    arPrompt: 'Point camera at entry access control panel',
  },
  {
    id: 'PR.AC-2',
    framework: ComplianceFramework.NIST,
    category: 'Access Control',
    title: 'Physical access to assets is managed',
    description: 'Check server room physical security',
    arCheckType: 'visual',
    arPrompt: 'Scan server rack locks and door mechanisms',
  },
  {
    id: 'PR.DS-1',
    framework: ComplianceFramework.NIST,
    category: 'Data Security',
    title: 'Data-at-rest is protected',
    description: 'Verify encryption indicators on storage devices',
    arCheckType: 'scan',
    arPrompt: 'Point camera at storage devices for identification',
  },
  {
    id: 'PR.IP-1',
    framework: ComplianceFramework.NIST,
    category: 'Information Protection',
    title: 'Baseline configuration maintained',
    description: 'Check network device configurations',
    arCheckType: 'scan',
    arPrompt: 'Scan network equipment for configuration assessment',
  },
  {
    id: 'DE.CM-1',
    framework: ComplianceFramework.NIST,
    category: 'Security Monitoring',
    title: 'The network is monitored',
    description: 'Verify network monitoring equipment presence',
    arCheckType: 'visual',
    arPrompt: 'Locate and scan network monitoring equipment',
  },
];

export const CIS_CONTROLS: ComplianceControl[] = [
  {
    id: 'CIS-1',
    framework: ComplianceFramework.CIS,
    category: 'Inventory and Control',
    title: 'Inventory of Enterprise Assets',
    description: 'Actively manage all enterprise assets',
    arCheckType: 'scan',
    arPrompt: 'Scan the area to inventory visible network devices',
  },
  {
    id: 'CIS-2',
    framework: ComplianceFramework.CIS,
    category: 'Inventory and Control',
    title: 'Inventory of Software Assets',
    description: 'Actively manage all software on the network',
    arCheckType: 'scan',
    arPrompt: 'Scan devices to identify running software services',
  },
  {
    id: 'CIS-4',
    framework: ComplianceFramework.CIS,
    category: 'Secure Configuration',
    title: 'Secure Configuration of Assets',
    description: 'Establish and maintain secure configurations',
    arCheckType: 'scan',
    arPrompt: 'Analyze device configurations for security compliance',
  },
  {
    id: 'CIS-9',
    framework: ComplianceFramework.CIS,
    category: 'Email and Browser',
    title: 'Email and Web Browser Protections',
    description: 'Improve protections against email and web threats',
    arCheckType: 'manual',
  },
  {
    id: 'CIS-13',
    framework: ComplianceFramework.CIS,
    category: 'Network Monitoring',
    title: 'Network Monitoring and Defense',
    description: 'Operate processes to detect network-based threats',
    arCheckType: 'scan',
    arPrompt: 'Scan network for unauthorized connections and traffic patterns',
  },
];

export const ISO27001_CONTROLS: ComplianceControl[] = [
  {
    id: 'A.7.1',
    framework: ComplianceFramework.ISO27001,
    category: 'Physical Security',
    title: 'Physical security perimeters',
    description: 'Security perimeters shall be defined and used',
    arCheckType: 'visual',
    arPrompt: 'Survey the physical security perimeter of the facility',
  },
  {
    id: 'A.7.2',
    framework: ComplianceFramework.ISO27001,
    category: 'Physical Security',
    title: 'Physical entry controls',
    description: 'Secure areas shall be protected by entry controls',
    arCheckType: 'visual',
    arPrompt: 'Point camera at all entry/exit points and access controls',
  },
  {
    id: 'A.7.3',
    framework: ComplianceFramework.ISO27001,
    category: 'Physical Security',
    title: 'Securing offices and rooms',
    description: 'Physical security for offices and rooms shall be designed',
    arCheckType: 'visual',
    arPrompt: 'Check room security: locks, windows, ceiling integrity',
  },
  {
    id: 'A.7.8',
    framework: ComplianceFramework.ISO27001,
    category: 'Equipment Security',
    title: 'Equipment siting and protection',
    description: 'Equipment shall be sited and protected to reduce risks',
    arCheckType: 'visual',
    arPrompt: 'Scan server racks and equipment mounting for security',
  },
  {
    id: 'A.7.12',
    framework: ComplianceFramework.ISO27001,
    category: 'Cabling Security',
    title: 'Cabling security',
    description: 'Cables carrying power and data shall be protected',
    arCheckType: 'visual',
    arPrompt: 'Inspect cable management and protection measures',
  },
];

export const ALL_CONTROLS: ComplianceControl[] = [
  ...NIST_CONTROLS,
  ...CIS_CONTROLS,
  ...ISO27001_CONTROLS,
];
