/**
 * Local CVE (Common Vulnerabilities and Exposures) Database
 *
 * SRS Section 5.1: Local vulnerability database with monthly updates.
 * Contains high-impact CVEs relevant to network/IoT security assessments.
 *
 * In production, this would be refreshed monthly from NVD feeds.
 */

import { RiskLevel } from '../constants/security';

export interface CVEEntry {
  id: string;
  description: string;
  severity: RiskLevel;
  cvssScore: number; // 0.0 - 10.0
  affectedProducts: string[];
  publishedDate: string;
  references: string[];
  mitigations: string;
  attackVector: 'network' | 'adjacent' | 'local' | 'physical';
}

export const CVE_DATABASE: CVEEntry[] = [
  // ═══════════════════════════════════════════════════════════
  // ROUTER / FIREWALL CVEs
  // ═══════════════════════════════════════════════════════════
  {
    id: 'CVE-2024-20353',
    description: 'Cisco ASA and FTD Software Web Services DoS and arbitrary code execution',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Cisco ASA', 'Cisco FTD'],
    publishedDate: '2024-04-24',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-20353'],
    mitigations: 'Apply Cisco security advisory update immediately.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-20198',
    description: 'Cisco IOS XE Web UI privilege escalation — active exploitation in the wild',
    severity: RiskLevel.CRITICAL,
    cvssScore: 10.0,
    affectedProducts: ['Cisco IOS XE'],
    publishedDate: '2023-10-16',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-20198'],
    mitigations: 'Disable HTTP/HTTPS server feature, apply patches.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-20359',
    description: 'Cisco ASA and FTD persistent local code execution via boot process',
    severity: RiskLevel.HIGH,
    cvssScore: 7.2,
    affectedProducts: ['Cisco ASA', 'Cisco FTD'],
    publishedDate: '2024-04-24',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-20359'],
    mitigations: 'Apply Cisco advisory patches. Verify boot image integrity.',
    attackVector: 'local',
  },
  {
    id: 'CVE-2024-3400',
    description: 'Palo Alto PAN-OS GlobalProtect command injection (active exploitation)',
    severity: RiskLevel.CRITICAL,
    cvssScore: 10.0,
    affectedProducts: ['Palo Alto PAN-OS'],
    publishedDate: '2024-04-12',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-3400'],
    mitigations: 'Apply hotfix, enable Threat Prevention signatures.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-27997',
    description: 'Fortinet FortiOS SSL VPN heap-based buffer overflow — pre-auth RCE',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['FortiOS', 'FortiProxy'],
    publishedDate: '2023-06-12',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-27997'],
    mitigations: 'Upgrade to patched FortiOS version.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-21762',
    description: 'FortiOS out-of-bound write in SSL VPN — remote code execution',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.6,
    affectedProducts: ['FortiOS', 'FortiProxy'],
    publishedDate: '2024-02-08',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-21762'],
    mitigations: 'Update FortiOS to latest patched release. Disable SSL VPN as workaround.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-46805',
    description: 'Ivanti Connect Secure authentication bypass via web component',
    severity: RiskLevel.CRITICAL,
    cvssScore: 8.2,
    affectedProducts: ['Ivanti Connect Secure', 'Ivanti Policy Secure'],
    publishedDate: '2024-01-10',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-46805'],
    mitigations: 'Apply Ivanti patches. Use external integrity checking tool.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-21887',
    description: 'Ivanti Connect Secure command injection in web components',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.1,
    affectedProducts: ['Ivanti Connect Secure', 'Ivanti Policy Secure'],
    publishedDate: '2024-01-12',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-21887'],
    mitigations: 'Apply patches, factory reset affected appliances.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-38035',
    description: 'Ivanti Sentry authentication bypass on admin portal',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Ivanti Sentry (MobileIron)'],
    publishedDate: '2023-08-21',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-38035'],
    mitigations: 'Update Sentry, restrict access to admin portal.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-42793',
    description: 'JetBrains TeamCity authentication bypass — used by state actors',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['JetBrains TeamCity'],
    publishedDate: '2023-09-19',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-42793'],
    mitigations: 'Update to TeamCity 2023.05.4+.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-47575',
    description: 'Fortinet FortiManager missing authentication in fgfmsd daemon',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['FortiManager'],
    publishedDate: '2024-10-23',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-47575'],
    mitigations: 'Apply FortiManager patches. Restrict fgfm access via firewall rules.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-20073',
    description: 'Cisco RV340/RV345 routers arbitrary file upload to root',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Cisco RV340', 'Cisco RV345'],
    publishedDate: '2023-04-05',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-20073'],
    mitigations: 'Apply Cisco firmware update. Disable remote management.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-0012',
    description: 'Palo Alto PAN-OS management interface authentication bypass',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.3,
    affectedProducts: ['Palo Alto PAN-OS'],
    publishedDate: '2024-11-18',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-0012'],
    mitigations: 'Restrict management interface access, apply PAN-OS patches.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-1389',
    description: 'TP-Link Archer AX21 command injection — actively exploited by Mirai',
    severity: RiskLevel.HIGH,
    cvssScore: 8.8,
    affectedProducts: ['TP-Link Archer AX21'],
    publishedDate: '2023-03-15',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-1389'],
    mitigations: 'Update router firmware to latest version.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2023-35078',
    description: 'Ivanti EPMM / MobileIron Core remote unauthenticated API access',
    severity: RiskLevel.CRITICAL,
    cvssScore: 10.0,
    affectedProducts: ['Ivanti EPMM', 'MobileIron Core'],
    publishedDate: '2023-07-24',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-35078'],
    mitigations: 'Apply Ivanti EPMM patches immediately.',
    attackVector: 'network',
  },

  // ═══════════════════════════════════════════════════════════
  // WiFi / WIRELESS CVEs
  // ═══════════════════════════════════════════════════════════
  {
    id: 'CVE-2023-52424',
    description: 'SSID Confusion Attack — allows downgrade of WiFi connection security',
    severity: RiskLevel.HIGH,
    cvssScore: 7.4,
    affectedProducts: ['WPA2', 'WPA3', 'All WiFi clients'],
    publishedDate: '2024-05-15',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-52424'],
    mitigations: 'Include SSID in 4-way handshake key derivation, use unique credentials per network.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2020-24588',
    description: 'FragAttacks — aggregation attack allowing injection in protected WiFi',
    severity: RiskLevel.MEDIUM,
    cvssScore: 6.5,
    affectedProducts: ['All WiFi devices'],
    publishedDate: '2021-05-11',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2020-24588'],
    mitigations: 'Apply vendor firmware patches for WiFi stack.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2020-24587',
    description: 'FragAttacks — mixed key attack reassembling fragments encrypted under different keys',
    severity: RiskLevel.MEDIUM,
    cvssScore: 5.4,
    affectedProducts: ['All WiFi devices'],
    publishedDate: '2021-05-11',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2020-24587'],
    mitigations: 'Patch WiFi drivers. Avoid networks where attack is possible.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2020-26139',
    description: 'FragAttacks — forwarding EAPOL frames even when sender not yet authenticated',
    severity: RiskLevel.MEDIUM,
    cvssScore: 5.3,
    affectedProducts: ['Linux WiFi stack', 'FreeBSD WiFi stack'],
    publishedDate: '2021-05-11',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2020-26139'],
    mitigations: 'Update kernel WiFi drivers.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2017-13077',
    description: 'KRACK — Key Reinstallation Attack against WPA2 protocol',
    severity: RiskLevel.HIGH,
    cvssScore: 8.1,
    affectedProducts: ['WPA2', 'All WiFi clients and APs'],
    publishedDate: '2017-10-16',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2017-13077'],
    mitigations: 'Update all WiFi clients and APs to patched firmware.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2019-15126',
    description: 'Kr00k — WiFi chip vulnerability leaking data from encrypted sessions (Broadcom/Cypress)',
    severity: RiskLevel.HIGH,
    cvssScore: 7.5,
    affectedProducts: ['Broadcom WiFi chips', 'Cypress WiFi chips', 'Apple devices', 'Samsung devices'],
    publishedDate: '2020-02-26',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2019-15126'],
    mitigations: 'Apply firmware/driver update from device manufacturer.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2024-30078',
    description: 'Windows WiFi Driver remote code execution — zero-click attack',
    severity: RiskLevel.CRITICAL,
    cvssScore: 8.8,
    affectedProducts: ['Windows 10', 'Windows 11', 'Windows Server'],
    publishedDate: '2024-06-11',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-30078'],
    mitigations: 'Apply Microsoft June 2024 Patch Tuesday updates.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2022-47522',
    description: 'WiFi power-save queue manipulation — allows plaintext frame exfiltration',
    severity: RiskLevel.MEDIUM,
    cvssScore: 6.5,
    affectedProducts: ['IEEE 802.11', 'All WiFi APs'],
    publishedDate: '2023-03-27',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2022-47522'],
    mitigations: 'Apply AP firmware patches. Use WPA3-SAE where possible.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2023-20025',
    description: 'Cisco small business routers auth bypass — RV016/RV042/RV082',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.0,
    affectedProducts: ['Cisco RV016', 'Cisco RV042', 'Cisco RV042G', 'Cisco RV082'],
    publishedDate: '2023-01-20',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-20025'],
    mitigations: 'No patch available — EoL product. Restrict management access.',
    attackVector: 'network',
  },

  // ═══════════════════════════════════════════════════════════
  // IoT / CAMERA / NAS CVEs
  // ═══════════════════════════════════════════════════════════
  {
    id: 'CVE-2023-28771',
    description: 'Zyxel firewall unauthenticated remote command injection',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Zyxel ATP', 'Zyxel USG FLEX', 'Zyxel VPN'],
    publishedDate: '2023-04-25',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-28771'],
    mitigations: 'Update to patched firmware version.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2021-36260',
    description: 'Hikvision IP camera command injection — unauthenticated RCE',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Hikvision IP Cameras'],
    publishedDate: '2021-09-18',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2021-36260'],
    mitigations: 'Update camera firmware. Restrict network access to camera.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-29973',
    description: 'Zyxel NAS command injection via setCookie parameter',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Zyxel NAS326', 'Zyxel NAS542'],
    publishedDate: '2024-06-04',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-29973'],
    mitigations: 'Apply firmware patch or isolate device from internet.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-22809',
    description: 'Synology DSM privilege escalation via sudoedit bypass',
    severity: RiskLevel.HIGH,
    cvssScore: 7.8,
    affectedProducts: ['Synology DSM', 'Synology NAS'],
    publishedDate: '2023-01-18',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-22809'],
    mitigations: 'Update DSM to latest version.',
    attackVector: 'local',
  },
  {
    id: 'CVE-2023-25717',
    description: 'Ruckus Wireless AP remote code execution via web interface',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Ruckus Wireless APs'],
    publishedDate: '2023-02-08',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-25717'],
    mitigations: 'Apply firmware patches from Ruckus/CommScope.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-33009',
    description: 'Zyxel firewall buffer overflow allowing unauthenticated RCE/DoS',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Zyxel ATP', 'Zyxel USG FLEX', 'Zyxel VPN', 'Zyxel ZyWALL'],
    publishedDate: '2023-05-24',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-33009'],
    mitigations: 'Update Zyxel firmware immediately.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2021-44228',
    description: 'Log4Shell — Apache Log4j2 JNDI RCE (affects IoT and network appliance management)',
    severity: RiskLevel.CRITICAL,
    cvssScore: 10.0,
    affectedProducts: ['Apache Log4j2', 'UniFi Network', 'VMware vCenter', 'Various IoT management consoles'],
    publishedDate: '2021-12-10',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2021-44228'],
    mitigations: 'Update Log4j to 2.17.1+. Remove JndiLookup class.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-3080',
    description: 'ASUS routers authentication bypass allowing unauthorized access',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['ASUS RT-AX55', 'ASUS RT-AX56U_V2', 'ASUS RT-AC86U', 'ASUS RT-AX58U'],
    publishedDate: '2024-06-14',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-3080'],
    mitigations: 'Apply ASUS firmware updates.  Disable remote management.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2022-20699',
    description: 'Cisco RV340/345 routers — SSL VPN double free leading to RCE',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Cisco RV340', 'Cisco RV345'],
    publishedDate: '2022-02-02',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2022-20699'],
    mitigations: 'Update router firmware. Disable SSL VPN if not needed.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-48795',
    description: 'Terrapin Attack — SSH prefix truncation weakening session integrity',
    severity: RiskLevel.MEDIUM,
    cvssScore: 5.9,
    affectedProducts: ['OpenSSH', 'PuTTY', 'libssh', 'All SSH implementations'],
    publishedDate: '2023-12-18',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-48795'],
    mitigations: 'Update SSH clients/servers. Disable chacha20-poly1305 and CBC-EtM ciphers.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-26801',
    description: 'LB-Link wireless routers command injection in multiple models',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['LB-Link BL-AC1900', 'LB-Link BL-WR9000', 'LB-Link BL-X26'],
    publishedDate: '2023-03-26',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-26801'],
    mitigations: 'Update firmware. Replace with supported hardware if no patch.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-12356',
    description: 'BeyondTrust Privileged Remote Access command injection — actively exploited',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['BeyondTrust PRA', 'BeyondTrust RS'],
    publishedDate: '2024-12-16',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-12356'],
    mitigations: 'Apply BeyondTrust security patches immediately.',
    attackVector: 'network',
  },

  // ═══════════════════════════════════════════════════════════
  // BLUETOOTH / BLE CVEs
  // ═══════════════════════════════════════════════════════════
  {
    id: 'CVE-2020-10135',
    description: 'BIAS — Bluetooth Impersonation Attack on BR/EDR',
    severity: RiskLevel.HIGH,
    cvssScore: 8.8,
    affectedProducts: ['Bluetooth BR/EDR devices'],
    publishedDate: '2020-05-19',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2020-10135'],
    mitigations: 'Apply manufacturer firmware updates.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2020-0556',
    description: 'BleedingTooth — Linux BLE zero-click RCE',
    severity: RiskLevel.HIGH,
    cvssScore: 8.3,
    affectedProducts: ['Linux Kernel < 5.10'],
    publishedDate: '2020-03-12',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2020-0556'],
    mitigations: 'Update Linux kernel to 5.10+.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2023-24023',
    description: 'BLUFFS — Bluetooth session key downgrade to brute-forceable strength',
    severity: RiskLevel.HIGH,
    cvssScore: 7.1,
    affectedProducts: ['Bluetooth 4.2-5.4'],
    publishedDate: '2023-11-28',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-24023'],
    mitigations: 'Reject connections with weak session keys. Apply BT stack patches.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2022-25836',
    description: 'Bluetooth passkey entry protocol confusion allowing MitM',
    severity: RiskLevel.HIGH,
    cvssScore: 7.5,
    affectedProducts: ['Bluetooth BR/EDR', 'Bluetooth LE'],
    publishedDate: '2022-12-12',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2022-25836'],
    mitigations: 'Pair only in secure environments. Use NFC OOB pairing.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2021-31616',
    description: 'BrakTooth — ESP32 Bluetooth Classic firmware crash and RCE',
    severity: RiskLevel.HIGH,
    cvssScore: 8.8,
    affectedProducts: ['ESP32', 'Intel AX200', 'Qualcomm Bluetooth chips'],
    publishedDate: '2021-09-01',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2021-31616'],
    mitigations: 'Apply chip vendor firmware updates. Disable Bluetooth if unused.',
    attackVector: 'adjacent',
  },

  // ═══════════════════════════════════════════════════════════
  // PRINTER / PERIPHERAL CVEs
  // ═══════════════════════════════════════════════════════════
  {
    id: 'CVE-2023-4863',
    description: 'HP LaserJet / MFP — information disclosure via SNMP',
    severity: RiskLevel.MEDIUM,
    cvssScore: 5.3,
    affectedProducts: ['HP LaserJet Pro', 'HP MFP'],
    publishedDate: '2023-09-12',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-4863'],
    mitigations: 'Disable SNMP or apply HP firmware update.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2022-3942',
    description: 'HP printers — remote code execution via link-local IPP',
    severity: RiskLevel.HIGH,
    cvssScore: 8.4,
    affectedProducts: ['HP LaserJet', 'HP OfficeJet', 'HP PageWide'],
    publishedDate: '2022-03-21',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2022-3942'],
    mitigations: 'Apply HP firmware update. Restrict IPP access via VLAN.',
    attackVector: 'adjacent',
  },
  {
    id: 'CVE-2021-3438',
    description: 'HP printer driver privilege escalation — 16-year-old bug in SSPORT.SYS',
    severity: RiskLevel.HIGH,
    cvssScore: 7.8,
    affectedProducts: ['HP LaserJet', 'Samsung printers', 'Xerox printers'],
    publishedDate: '2021-07-19',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2021-3438'],
    mitigations: 'Update printer drivers from manufacturer website.',
    attackVector: 'local',
  },

  // ═══════════════════════════════════════════════════════════
  // ACCESS POINT / WIRELESS INFRASTRUCTURE CVEs
  // ═══════════════════════════════════════════════════════════
  {
    id: 'CVE-2024-31497',
    description: 'Aruba AP PAPI protocol buffer overflow — unauthenticated RCE',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Aruba APs', 'Aruba Instant'],
    publishedDate: '2024-05-01',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-31497'],
    mitigations: 'Apply Aruba firmware patches. Restrict PAPI port access.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-22779',
    description: 'Aruba ArubaOS-Switch buffer overflow in PAPI allowing RCE',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['ArubaOS', 'Aruba Switches'],
    publishedDate: '2023-05-09',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-22779'],
    mitigations: 'Update ArubaOS. Segment management VLAN.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-45886',
    description: 'Ubiquiti UniFi AP firmware injection via STUN protocol',
    severity: RiskLevel.HIGH,
    cvssScore: 7.5,
    affectedProducts: ['Ubiquiti UniFi APs'],
    publishedDate: '2023-10-15',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-45886'],
    mitigations: 'Update UniFi firmware. Block STUN on untrusted interfaces.',
    attackVector: 'network',
  },

  // ═══════════════════════════════════════════════════════════
  // VPN / REMOTE ACCESS CVEs
  // ═══════════════════════════════════════════════════════════
  {
    id: 'CVE-2024-24919',
    description: 'Check Point Security Gateway information disclosure — actively exploited',
    severity: RiskLevel.HIGH,
    cvssScore: 8.6,
    affectedProducts: ['Check Point Security Gateway', 'Check Point CloudGuard'],
    publishedDate: '2024-05-28',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-24919'],
    mitigations: 'Apply Check Point hotfix. Reset all local account passwords.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-46747',
    description: 'F5 BIG-IP configuration utility authentication bypass allowing RCE',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['F5 BIG-IP'],
    publishedDate: '2023-10-26',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-46747'],
    mitigations: 'Apply F5 security patches. Restrict management access.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-4966',
    description: 'Citrix Bleed — NetScaler ADC session token leak (active exploitation)',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.4,
    affectedProducts: ['Citrix NetScaler ADC', 'Citrix NetScaler Gateway'],
    publishedDate: '2023-10-10',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-4966'],
    mitigations: 'Apply Citrix patches. Kill all active/persistent sessions.',
    attackVector: 'network',
  },

  // ═══════════════════════════════════════════════════════════
  // INFRASTRUCTURE / GENERAL CVEs
  // ═══════════════════════════════════════════════════════════
  {
    id: 'CVE-2024-6387',
    description: 'RegreSSHion — OpenSSH unauthenticated RCE via signal race condition',
    severity: RiskLevel.CRITICAL,
    cvssScore: 8.1,
    affectedProducts: ['OpenSSH < 9.8'],
    publishedDate: '2024-07-01',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-6387'],
    mitigations: 'Update OpenSSH to 9.8 or later.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-1709',
    description: 'ConnectWise ScreenConnect authentication bypass — actively exploited',
    severity: RiskLevel.CRITICAL,
    cvssScore: 10.0,
    affectedProducts: ['ConnectWise ScreenConnect'],
    publishedDate: '2024-02-19',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-1709'],
    mitigations: 'Update ScreenConnect to 23.9.8+.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-44487',
    description: 'HTTP/2 Rapid Reset DDoS attack — record-breaking 387M rps',
    severity: RiskLevel.HIGH,
    cvssScore: 7.5,
    affectedProducts: ['Nginx', 'Apache', 'All HTTP/2 servers'],
    publishedDate: '2023-10-10',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-44487'],
    mitigations: 'Apply web server patches. Configure HTTP/2 stream limits.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-4577',
    description: 'PHP-CGI argument injection — remote code execution on Windows',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['PHP', 'XAMPP', 'Windows web servers'],
    publishedDate: '2024-06-06',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-4577'],
    mitigations: 'Update PHP. Migrate from CGI to PHP-FPM.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2024-23897',
    description: 'Jenkins CLI arbitrary file read leading to RCE',
    severity: RiskLevel.CRITICAL,
    cvssScore: 9.8,
    affectedProducts: ['Jenkins'],
    publishedDate: '2024-01-24',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-23897'],
    mitigations: 'Update Jenkins. Disable CLI if not needed.',
    attackVector: 'network',
  },
  {
    id: 'CVE-2023-36884',
    description: 'Microsoft Office/Windows HTML RCE — Storm-0978 exploitation',
    severity: RiskLevel.HIGH,
    cvssScore: 8.3,
    affectedProducts: ['Microsoft Office', 'Windows'],
    publishedDate: '2023-07-11',
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2023-36884'],
    mitigations: 'Apply Microsoft security updates. Block Office child process creation.',
    attackVector: 'network',
  },
];

/**
 * Look up CVEs by product name (partial match)
 */
export function lookupCVE(product: string): CVEEntry[] {
  const lower = product.toLowerCase();
  return CVE_DATABASE.filter((cve) =>
    cve.affectedProducts.some((p) => p.toLowerCase().includes(lower))
  );
}

/**
 * Look up a specific CVE by ID
 */
export function getCVEById(id: string): CVEEntry | null {
  return CVE_DATABASE.find((cve) => cve.id === id) ?? null;
}

/**
 * Get CVEs by severity
 */
export function getCVEsBySeverity(severity: RiskLevel): CVEEntry[] {
  return CVE_DATABASE.filter((cve) => cve.severity === severity);
}

/**
 * Get CVEs by attack vector
 */
export function getCVEsByVector(vector: CVEEntry['attackVector']): CVEEntry[] {
  return CVE_DATABASE.filter((cve) => cve.attackVector === vector);
}
