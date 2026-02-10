/**
 * MITRE ATT&CK Framework Mappings
 *
 * SRS Section 3.4 (REQ-DOC-008): Map findings to MITRE ATT&CK techniques.
 * Provides structured mapping from security findings to ATT&CK tactics,
 * techniques, and sub-techniques for professional reporting.
 */

export interface ATTACKTechnique {
  id: string;           // e.g., "T1557"
  name: string;
  tactic: ATTACKTactic;
  description: string;
  detectionHints: string[];
  platforms: string[];
  url: string;
}

export type ATTACKTactic =
  | 'Reconnaissance'
  | 'Resource Development'
  | 'Initial Access'
  | 'Execution'
  | 'Persistence'
  | 'Privilege Escalation'
  | 'Defense Evasion'
  | 'Credential Access'
  | 'Discovery'
  | 'Lateral Movement'
  | 'Collection'
  | 'Command and Control'
  | 'Exfiltration'
  | 'Impact';

/**
 * Mapping of AR-SEC finding types to ATT&CK techniques.
 */
export const ATTACK_TECHNIQUES: ATTACKTechnique[] = [
  // ═══════════════════════════════════════════════════════════
  // RECONNAISSANCE (TA0043)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1595',
    name: 'Active Scanning',
    tactic: 'Reconnaissance',
    description: 'Adversaries scan victim IP/port ranges to identify running services.',
    detectionHints: ['Unusual port scan patterns', 'Rapid connection attempts from single source'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1595/',
  },
  {
    id: 'T1595.001',
    name: 'Active Scanning: Scanning IP Blocks',
    tactic: 'Reconnaissance',
    description: 'Adversaries scan IP blocks to gather victim network information.',
    detectionHints: ['Sequential IP access patterns', 'High volume ICMP/ARP requests'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1595/001/',
  },
  {
    id: 'T1595.002',
    name: 'Active Scanning: Vulnerability Scanning',
    tactic: 'Reconnaissance',
    description: 'Adversaries scan for vulnerabilities in victim systems.',
    detectionHints: ['Known vuln-scanner user agents', 'Probe patterns matching CVE exploits'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1595/002/',
  },
  {
    id: 'T1592',
    name: 'Gather Victim Host Information',
    tactic: 'Reconnaissance',
    description: 'Adversaries gather information about victim hosts such as hardware, software, firmware.',
    detectionHints: ['SNMP enumeration', 'Banner grabbing on open ports', 'HTTP header analysis'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1592/',
  },
  {
    id: 'T1590',
    name: 'Gather Victim Network Information',
    tactic: 'Reconnaissance',
    description: 'Adversaries gather information about the victim network topology and configuration.',
    detectionHints: ['DNS zone transfer attempts', 'WHOIS lookups', 'Traceroute mapping from external'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1590/',
  },
  {
    id: 'T1590.005',
    name: 'Gather Victim Network Information: IP Addresses',
    tactic: 'Reconnaissance',
    description: 'Adversaries gather IP address ranges used by the victim organization.',
    detectionHints: ['External IP enumeration', 'BGP route analysis'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1590/005/',
  },
  {
    id: 'T1592.001',
    name: 'Gather Victim Host Information: Hardware',
    tactic: 'Reconnaissance',
    description: 'Adversaries gather hardware information including device types, models, and firmware.',
    detectionHints: ['SNMP OID queries for sysDescr', 'CDP/LLDP sniffing', 'mDNS service enumeration'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1592/001/',
  },
  {
    id: 'T1596',
    name: 'Search Open Technical Databases',
    tactic: 'Reconnaissance',
    description: 'Adversaries search Shodan, Censys, or similar for victim-owned internet-facing assets.',
    detectionHints: ['Access from known scanner IPs', 'Queries matching org IP ranges'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1596/',
  },

  // ═══════════════════════════════════════════════════════════
  // RESOURCE DEVELOPMENT (TA0042)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1583.001',
    name: 'Acquire Infrastructure: Domains',
    tactic: 'Resource Development',
    description: 'Adversaries register look-alike domains for phishing or C2 infrastructure.',
    detectionHints: ['Newly registered domains similar to org name', 'Typosquat domain alerts'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1583/001/',
  },
  {
    id: 'T1588.005',
    name: 'Obtain Capabilities: Exploits',
    tactic: 'Resource Development',
    description: 'Adversaries obtain exploits for known CVEs targeting network infrastructure.',
    detectionHints: ['Exploit traffic signatures matching public PoCs', 'IoT exploit scanning'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1588/005/',
  },
  {
    id: 'T1587.001',
    name: 'Develop Capabilities: Malware',
    tactic: 'Resource Development',
    description: 'Adversaries develop custom malware tailored for specific IoT or network devices.',
    detectionHints: ['Unknown firmware modifications', 'Unusual binary on embedded device'],
    platforms: ['IoT'],
    url: 'https://attack.mitre.org/techniques/T1587/001/',
  },

  // ═══════════════════════════════════════════════════════════
  // INITIAL ACCESS (TA0001)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1557',
    name: 'Adversary-in-the-Middle',
    tactic: 'Initial Access',
    description: 'Adversaries position themselves between two targets to intercept traffic.',
    detectionHints: ['ARP spoofing', 'Unexpected gateway MAC changes', 'SSL certificate mismatches'],
    platforms: ['Network', 'WiFi'],
    url: 'https://attack.mitre.org/techniques/T1557/',
  },
  {
    id: 'T1557.002',
    name: 'ARP Cache Poisoning',
    tactic: 'Initial Access',
    description: 'Adversaries poison ARP caches to redirect network traffic.',
    detectionHints: ['Duplicate IP-MAC mappings', 'Gratuitous ARP from unknown source'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1557/002/',
  },
  {
    id: 'T1078',
    name: 'Valid Accounts',
    tactic: 'Initial Access',
    description: 'Adversaries may use stolen credentials to gain initial access.',
    detectionHints: ['Default credentials on devices', 'Shared admin passwords across APs'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1078/',
  },
  {
    id: 'T1078.001',
    name: 'Valid Accounts: Default Accounts',
    tactic: 'Initial Access',
    description: 'Adversaries use default manufacturer credentials on network devices and IoT.',
    detectionHints: ['Login with admin/admin', 'Factory default usernames on exposed services'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1078/001/',
  },
  {
    id: 'T1190',
    name: 'Exploit Public-Facing Application',
    tactic: 'Initial Access',
    description: 'Adversaries exploit vulnerabilities in internet-facing services for initial access.',
    detectionHints: ['Known CVE exploit payloads', 'Abnormal web requests to management portals'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1190/',
  },
  {
    id: 'T1200',
    name: 'Hardware Additions',
    tactic: 'Initial Access',
    description: 'Adversaries introduce rogue hardware (drop boxes, WiFi pineapple, LAN turtle) into the network.',
    detectionHints: ['Unknown MAC on switch port', 'Rogue AP detection', 'New device on management VLAN'],
    platforms: ['Network', 'WiFi', 'Physical'],
    url: 'https://attack.mitre.org/techniques/T1200/',
  },

  // ═══════════════════════════════════════════════════════════
  // EXECUTION (TA0002)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1059.008',
    name: 'Command and Scripting Interpreter: Network Device CLI',
    tactic: 'Execution',
    description: 'Adversaries abuse the CLI of network devices (Cisco IOS, JunOS) to execute commands.',
    detectionHints: ['Unusual CLI commands on switches/routers', 'Config changes outside maintenance window'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1059/008/',
  },
  {
    id: 'T1203',
    name: 'Exploitation for Client Execution',
    tactic: 'Execution',
    description: 'Adversaries exploit software vulnerabilities in client-side applications.',
    detectionHints: ['Crash dumps', 'Unexpected process execution after visiting captive portal'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1203/',
  },

  // ═══════════════════════════════════════════════════════════
  // PERSISTENCE (TA0003)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1542.001',
    name: 'Pre-OS Boot: System Firmware',
    tactic: 'Persistence',
    description: 'Adversaries modify device firmware for persistence across reboots.',
    detectionHints: ['Firmware hash mismatch', 'Unexpected firmware version string'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1542/001/',
  },
  {
    id: 'T1556',
    name: 'Modify Authentication Process',
    tactic: 'Persistence',
    description: 'Adversaries modify RADIUS/TACACS+ or local auth to maintain access to network devices.',
    detectionHints: ['RADIUS config changes', 'New local accounts on switches', 'Auth server redirect'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1556/',
  },
  {
    id: 'T1136',
    name: 'Create Account',
    tactic: 'Persistence',
    description: 'Adversaries create local or domain accounts on network appliances for persistent access.',
    detectionHints: ['New admin accounts appearing', 'SNMP community string changes'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1136/',
  },
  {
    id: 'T1098',
    name: 'Account Manipulation',
    tactic: 'Persistence',
    description: 'Adversaries manipulate existing accounts to maintain and/or elevate access.',
    detectionHints: ['Password resets for service accounts', 'SSH key additions on network devices'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1098/',
  },

  // ═══════════════════════════════════════════════════════════
  // PRIVILEGE ESCALATION (TA0004)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1548',
    name: 'Abuse Elevation Control Mechanism',
    tactic: 'Privilege Escalation',
    description: 'Adversaries bypass access controls to gain elevated privileges on network devices.',
    detectionHints: ['Enable mode access from non-admin accounts', 'Privilege level changes in running config'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1548/',
  },
  {
    id: 'T1068',
    name: 'Exploitation for Privilege Escalation',
    tactic: 'Privilege Escalation',
    description: 'Adversaries exploit software vulnerabilities to escalate privileges on network infrastructure.',
    detectionHints: ['Unexpected root/admin access', 'Privilege escalation exploit signatures'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1068/',
  },

  // ═══════════════════════════════════════════════════════════
  // CREDENTIAL ACCESS (TA0006)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1110',
    name: 'Brute Force',
    tactic: 'Credential Access',
    description: 'Adversaries use brute force to obtain account credentials.',
    detectionHints: ['Multiple failed login attempts', 'Admin portal login rate spikes'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1110/',
  },
  {
    id: 'T1110.001',
    name: 'Brute Force: Password Guessing',
    tactic: 'Credential Access',
    description: 'Adversaries guess passwords using common/default credential lists.',
    detectionHints: ['Login attempts with known default passwords', 'Dictionary attack patterns'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1110/001/',
  },
  {
    id: 'T1110.003',
    name: 'Brute Force: Password Spraying',
    tactic: 'Credential Access',
    description: 'Adversaries try a small set of passwords against many accounts to avoid lockout.',
    detectionHints: ['Same password against many user accounts', 'Distributed login failures'],
    platforms: ['Network', 'WiFi'],
    url: 'https://attack.mitre.org/techniques/T1110/003/',
  },
  {
    id: 'T1040',
    name: 'Network Sniffing',
    tactic: 'Credential Access',
    description: 'Adversaries sniff network traffic to capture credentials sent in-the-clear.',
    detectionHints: ['Promiscuous mode on NIC', 'Open WiFi without encryption'],
    platforms: ['Network', 'WiFi'],
    url: 'https://attack.mitre.org/techniques/T1040/',
  },
  {
    id: 'T1555',
    name: 'Credentials from Password Stores',
    tactic: 'Credential Access',
    description: 'Adversaries extract credentials from device configuration files and password stores.',
    detectionHints: ['Config file downloads via TFTP/SCP', 'Decrypted enable passwords'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1555/',
  },
  {
    id: 'T1552.001',
    name: 'Unsecured Credentials: Credentials In Files',
    tactic: 'Credential Access',
    description: 'Adversaries search device configs for plaintext or weakly encrypted credentials.',
    detectionHints: ['Type 0/7 passwords in Cisco config', 'Plaintext PSK in AP config backups'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1552/001/',
  },
  {
    id: 'T1187',
    name: 'Forced Authentication',
    tactic: 'Credential Access',
    description: 'Adversaries force authentication via LLMNR/NBT-NS poisoning or captive portal abuse.',
    detectionHints: ['LLMNR/NBNS responses from non-DNS servers', 'NTLM relay attempts'],
    platforms: ['Network', 'WiFi'],
    url: 'https://attack.mitre.org/techniques/T1187/',
  },

  // ═══════════════════════════════════════════════════════════
  // DISCOVERY (TA0007)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1046',
    name: 'Network Service Discovery',
    tactic: 'Discovery',
    description: 'Adversaries attempt to discover services running on remote hosts.',
    detectionHints: ['Port scanning activity', 'Service enumeration probes'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1046/',
  },
  {
    id: 'T1018',
    name: 'Remote System Discovery',
    tactic: 'Discovery',
    description: 'Adversaries attempt to discover other systems on the network.',
    detectionHints: ['ARP sweep', 'mDNS/SSDP enumeration', 'SNMP walks'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1018/',
  },
  {
    id: 'T1016',
    name: 'System Network Configuration Discovery',
    tactic: 'Discovery',
    description: 'Adversaries look for network settings and configurations.',
    detectionHints: ['DHCP fingerprinting', 'DNS server enumeration'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1016/',
  },
  {
    id: 'T1016.001',
    name: 'System Network Configuration Discovery: Internet Connection Discovery',
    tactic: 'Discovery',
    description: 'Adversaries check for internet connectivity to plan exfiltration routes.',
    detectionHints: ['DNS queries to known connectivity check domains', 'HTTP requests to captive portal detection URLs'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1016/001/',
  },
  {
    id: 'T1049',
    name: 'System Network Connections Discovery',
    tactic: 'Discovery',
    description: 'Adversaries enumerate active network connections on compromised devices.',
    detectionHints: ['show connections / netstat commands', 'Connection table dumps'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1049/',
  },
  {
    id: 'T1082',
    name: 'System Information Discovery',
    tactic: 'Discovery',
    description: 'Adversaries gather detailed system information from network appliances.',
    detectionHints: ['show version commands', 'SNMP sysDescr queries', 'LLDP/CDP neighbor dumps'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1082/',
  },

  // ═══════════════════════════════════════════════════════════
  // LATERAL MOVEMENT (TA0008)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1021',
    name: 'Remote Services',
    tactic: 'Lateral Movement',
    description: 'Adversaries use valid accounts to interact with remote services.',
    detectionHints: ['SSH from unexpected sources', 'Telnet connections on IoT'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1021/',
  },
  {
    id: 'T1021.004',
    name: 'Remote Services: SSH',
    tactic: 'Lateral Movement',
    description: 'Adversaries use SSH to move laterally between network devices.',
    detectionHints: ['SSH connections between switches', 'Key-based auth from compromised host'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1021/004/',
  },
  {
    id: 'T1210',
    name: 'Exploitation of Remote Services',
    tactic: 'Lateral Movement',
    description: 'Adversaries exploit vulnerabilities in remote services for lateral movement.',
    detectionHints: ['Exploit traffic signatures', 'Crash/restart of network services'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1210/',
  },
  {
    id: 'T1599',
    name: 'Network Boundary Bridging',
    tactic: 'Lateral Movement',
    description: 'Adversaries bridge network segments by modifying network device configs.',
    detectionHints: ['VLAN changes on trunk ports', 'ACL removals', 'Routing table modifications'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1599/',
  },
  {
    id: 'T1599.001',
    name: 'Network Boundary Bridging: Network Address Translation Traversal',
    tactic: 'Lateral Movement',
    description: 'Adversaries modify NAT rules to bridge internal and external network segments.',
    detectionHints: ['NAT rule changes', 'Port forwarding additions on firewall'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1599/001/',
  },

  // ═══════════════════════════════════════════════════════════
  // DEFENSE EVASION (TA0005)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1600',
    name: 'Weaken Encryption',
    tactic: 'Defense Evasion',
    description: 'Adversaries may weaken / downgrade the encryption used by network devices.',
    detectionHints: ['WPA→WEP downgrade', 'TLS version rollback'],
    platforms: ['Network', 'WiFi'],
    url: 'https://attack.mitre.org/techniques/T1600/',
  },
  {
    id: 'T1600.001',
    name: 'Weaken Encryption: Reduce Key Space',
    tactic: 'Defense Evasion',
    description: 'Adversaries reduce encryption key strength to make brute-force attacks feasible.',
    detectionHints: ['Shortened key negotiations', 'Weak cipher suite selection in TLS handshake'],
    platforms: ['Network', 'WiFi'],
    url: 'https://attack.mitre.org/techniques/T1600/001/',
  },
  {
    id: 'T1562',
    name: 'Impair Defenses',
    tactic: 'Defense Evasion',
    description: 'Adversaries disable or modify security tools to avoid detection.',
    detectionHints: ['Firewall rules changed', 'IDS/IPS disabled on AP'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1562/',
  },
  {
    id: 'T1562.001',
    name: 'Impair Defenses: Disable or Modify Tools',
    tactic: 'Defense Evasion',
    description: 'Adversaries disable security monitoring features on network appliances.',
    detectionHints: ['Syslog forwarding disabled', 'SNMP trap config removed', 'NetFlow disabled'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1562/001/',
  },
  {
    id: 'T1562.004',
    name: 'Impair Defenses: Disable or Modify System Firewall',
    tactic: 'Defense Evasion',
    description: 'Adversaries modify firewall rules to allow malicious traffic.',
    detectionHints: ['ACL changes permitting all traffic', 'Firewall rule additions outside change window'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1562/004/',
  },
  {
    id: 'T1014',
    name: 'Rootkit',
    tactic: 'Defense Evasion',
    description: 'Adversaries install rootkits on network infrastructure devices for stealth.',
    detectionHints: ['Firmware integrity check failures', 'Hidden processes on network OS'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1014/',
  },
  {
    id: 'T1601',
    name: 'Modify System Image',
    tactic: 'Defense Evasion',
    description: 'Adversaries modify the OS image of network devices (e.g., IOS implants).',
    detectionHints: ['Image hash mismatch', 'Unexpected IOS binary size', 'Boot variable changes'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1601/',
  },

  // ═══════════════════════════════════════════════════════════
  // COLLECTION (TA0009)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1119',
    name: 'Automated Collection',
    tactic: 'Collection',
    description: 'Adversaries use automated mechanisms for data harvesting.',
    detectionHints: ['Bulk data transfer spikes', 'Recurring exfil patterns'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1119/',
  },
  {
    id: 'T1602',
    name: 'Data from Configuration Repository',
    tactic: 'Collection',
    description: 'Adversaries collect device configuration data via SNMP or management protocols.',
    detectionHints: ['SNMP GetBulk for running-config', 'TFTP config download requests'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1602/',
  },
  {
    id: 'T1602.001',
    name: 'Data from Configuration Repository: SNMP (MIB Dump)',
    tactic: 'Collection',
    description: 'Adversaries dump network device configurations via SNMP community strings.',
    detectionHints: ['SNMP walk/bulk on config MIBs', 'Read access with default community strings'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1602/001/',
  },
  {
    id: 'T1557.001',
    name: 'Adversary-in-the-Middle: LLMNR/NBT-NS Poisoning',
    tactic: 'Collection',
    description: 'Adversaries poison LLMNR/NBT-NS responses to intercept credentials on the LAN.',
    detectionHints: ['Unexpected LLMNR responder', 'NTLM hash captures on wire'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1557/001/',
  },

  // ═══════════════════════════════════════════════════════════
  // COMMAND AND CONTROL (TA0011)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1071',
    name: 'Application Layer Protocol',
    tactic: 'Command and Control',
    description: 'Adversaries communicate over common application layer protocols to blend in.',
    detectionHints: ['DNS tunneling', 'HTTP beaconing patterns', 'Unusual DNS query volume'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1071/',
  },
  {
    id: 'T1071.001',
    name: 'Application Layer Protocol: Web Protocols',
    tactic: 'Command and Control',
    description: 'Adversaries use HTTP/HTTPS for C2 communications to blend with web traffic.',
    detectionHints: ['Periodic HTTPS beacons', 'Long-lived HTTP connections to unusual domains'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1071/001/',
  },
  {
    id: 'T1071.004',
    name: 'Application Layer Protocol: DNS',
    tactic: 'Command and Control',
    description: 'Adversaries use DNS queries and responses for C2 / data tunneling.',
    detectionHints: ['High-entropy DNS subdomain queries', 'TXT record queries to unusual domains', 'DNS query volume anomalies'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1071/004/',
  },
  {
    id: 'T1573',
    name: 'Encrypted Channel',
    tactic: 'Command and Control',
    description: 'Adversaries use encrypted channels to conceal C2 traffic.',
    detectionHints: ['Certificate pinning bypass', 'Self-signed certs on unusual ports'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1573/',
  },
  {
    id: 'T1572',
    name: 'Protocol Tunneling',
    tactic: 'Command and Control',
    description: 'Adversaries tunnel C2 traffic within legitimate protocols (DNS, ICMP, HTTP).',
    detectionHints: ['Oversized ICMP packets', 'Unusual DNS TXT record responses', 'HTTP with encoded payloads'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1572/',
  },
  {
    id: 'T1090',
    name: 'Proxy',
    tactic: 'Command and Control',
    description: 'Adversaries use compromised network devices as proxies / pivots.',
    detectionHints: ['NAT/PAT changes on routers', 'SOCKS proxy on IoT device', 'Port forwarding rules added'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1090/',
  },

  // ═══════════════════════════════════════════════════════════
  // EXFILTRATION (TA0010)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1048',
    name: 'Exfiltration Over Alternative Protocol',
    tactic: 'Exfiltration',
    description: 'Adversaries exfil data using protocols such as DNS, ICMP, or BLE to avoid detection.',
    detectionHints: ['Large DNS TXT responses', 'Unusual ICMP payload sizes', 'BLE data burst from server room'],
    platforms: ['Network', 'WiFi'],
    url: 'https://attack.mitre.org/techniques/T1048/',
  },
  {
    id: 'T1048.003',
    name: 'Exfiltration Over Alternative Protocol: Exfiltration Over Unencrypted Non-C2 Protocol',
    tactic: 'Exfiltration',
    description: 'Adversaries use unencrypted protocols like FTP, TFTP to exfiltrate data.',
    detectionHints: ['TFTP transfers to external IPs', 'FTP uploads from network appliances'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1048/003/',
  },
  {
    id: 'T1011',
    name: 'Exfiltration Over Other Network Medium',
    tactic: 'Exfiltration',
    description: 'Adversaries exfiltrate data over WiFi, BLE, or cellular when the primary network is monitored.',
    detectionHints: ['Rogue WiFi AP near sensitive areas', 'BLE beacons with unusual data payloads'],
    platforms: ['WiFi', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1011/',
  },

  // ═══════════════════════════════════════════════════════════
  // IMPACT (TA0040)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'T1498',
    name: 'Network Denial of Service',
    tactic: 'Impact',
    description: 'Adversaries perform network DoS to degrade or block availability.',
    detectionHints: ['WiFi deauth flood', 'SYN flood on AP management port'],
    platforms: ['Network', 'WiFi'],
    url: 'https://attack.mitre.org/techniques/T1498/',
  },
  {
    id: 'T1498.001',
    name: 'Network Denial of Service: Direct Network Flood',
    tactic: 'Impact',
    description: 'Adversaries directly flood network bandwidth to cause service disruption.',
    detectionHints: ['Bandwidth saturation', 'UDP flood from internal host', 'Broadcast storm'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1498/001/',
  },
  {
    id: 'T1499',
    name: 'Endpoint Denial of Service',
    tactic: 'Impact',
    description: 'Adversaries degrade or block services on endpoints.',
    detectionHints: ['AP management interface unavailable', 'IoT device reboot loops'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1499/',
  },
  {
    id: 'T1565',
    name: 'Data Manipulation',
    tactic: 'Impact',
    description: 'Adversaries modify data in transit or on network devices to affect operations.',
    detectionHints: ['DNS response tampering', 'DHCP lease manipulation', 'Routing table poisoning'],
    platforms: ['Network'],
    url: 'https://attack.mitre.org/techniques/T1565/',
  },
  {
    id: 'T1565.002',
    name: 'Data Manipulation: Transmitted Data Manipulation',
    tactic: 'Impact',
    description: 'Adversaries alter data in transit to corrupt integrity of network communications.',
    detectionHints: ['Packet integrity failures', 'TLS downgrade detected', 'Modified HTTP responses'],
    platforms: ['Network', 'WiFi'],
    url: 'https://attack.mitre.org/techniques/T1565/002/',
  },
  {
    id: 'T1495',
    name: 'Firmware Corruption',
    tactic: 'Impact',
    description: 'Adversaries corrupt network device firmware rendering them inoperable.',
    detectionHints: ['Device boot failure', 'Firmware flash during attack', 'Recovery mode activation'],
    platforms: ['Network', 'IoT'],
    url: 'https://attack.mitre.org/techniques/T1495/',
  },
];

// ── Mapping helpers ──

/** AR-SEC finding types mapped to relevant ATT&CK technique IDs */
export type FindingType =
  | 'evil_twin'
  | 'rogue_ap'
  | 'open_network'
  | 'wep_encryption'
  | 'weak_password'
  | 'default_credentials'
  | 'hidden_ssid'
  | 'deauth_attack'
  | 'arp_spoofing'
  | 'dns_tunneling'
  | 'unknown_device'
  | 'open_ports'
  | 'outdated_firmware'
  | 'ble_tracking'
  | 'signal_anomaly'
  | 'rogue_hardware'
  | 'snmp_exposure'
  | 'firmware_tampering'
  | 'vlan_hopping'
  | 'credential_leak'
  | 'captive_portal_abuse'
  | 'physical_access';

const FINDING_TO_ATTACK: Record<FindingType, string[]> = {
  evil_twin:            ['T1557', 'T1040', 'T1600', 'T1200'],
  rogue_ap:             ['T1557', 'T1078', 'T1562', 'T1200'],
  open_network:         ['T1040', 'T1600', 'T1600.001'],
  wep_encryption:       ['T1600', 'T1040', 'T1600.001'],
  weak_password:        ['T1110', 'T1078', 'T1110.001'],
  default_credentials:  ['T1078', 'T1078.001', 'T1110.001'],
  hidden_ssid:          ['T1016', 'T1562'],
  deauth_attack:        ['T1498', 'T1499', 'T1498.001'],
  arp_spoofing:         ['T1557.002', 'T1557', 'T1187'],
  dns_tunneling:        ['T1071', 'T1071.004', 'T1572', 'T1573'],
  unknown_device:       ['T1018', 'T1595', 'T1592'],
  open_ports:           ['T1046', 'T1210', 'T1190'],
  outdated_firmware:    ['T1210', 'T1562', 'T1190', 'T1588.005'],
  ble_tracking:         ['T1119', 'T1040', 'T1011'],
  signal_anomaly:       ['T1498', 'T1595', 'T1498.001'],
  rogue_hardware:       ['T1200', 'T1557', 'T1090'],
  snmp_exposure:        ['T1602', 'T1602.001', 'T1552.001'],
  firmware_tampering:   ['T1601', 'T1542.001', 'T1495', 'T1014'],
  vlan_hopping:         ['T1599', 'T1599.001', 'T1210'],
  credential_leak:      ['T1555', 'T1552.001', 'T1040'],
  captive_portal_abuse: ['T1187', 'T1557', 'T1203'],
  physical_access:      ['T1200', 'T1078.001', 'T1136'],
};

/**
 * Get ATT&CK techniques relevant to a finding type.
 */
export function getTechniquesForFinding(finding: FindingType): ATTACKTechnique[] {
  const ids = FINDING_TO_ATTACK[finding] ?? [];
  return ids
    .map((id) => ATTACK_TECHNIQUES.find((t) => t.id === id))
    .filter((t): t is ATTACKTechnique => t != null);
}

/**
 * Get ATT&CK techniques by tactic.
 */
export function getTechniquesByTactic(tactic: ATTACKTactic): ATTACKTechnique[] {
  return ATTACK_TECHNIQUES.filter((t) => t.tactic === tactic);
}

/**
 * Get a single technique by ID.
 */
export function getTechniqueById(id: string): ATTACKTechnique | null {
  return ATTACK_TECHNIQUES.find((t) => t.id === id) ?? null;
}

/**
 * Generate a human-readable ATT&CK summary for a set of findings.
 */
export function generateAttackSummary(findings: FindingType[]): string {
  const seen = new Set<string>();
  const techniques: ATTACKTechnique[] = [];

  for (const finding of findings) {
    for (const tech of getTechniquesForFinding(finding)) {
      if (!seen.has(tech.id)) {
        seen.add(tech.id);
        techniques.push(tech);
      }
    }
  }

  if (techniques.length === 0) return 'No MITRE ATT&CK mappings identified.';

  const byTactic: Record<string, ATTACKTechnique[]> = {};
  for (const t of techniques) {
    (byTactic[t.tactic] ??= []).push(t);
  }

  let summary = '## MITRE ATT&CK Mapping\n\n';
  for (const [tactic, techs] of Object.entries(byTactic)) {
    summary += `### ${tactic}\n`;
    for (const t of techs) {
      summary += `- **${t.id}** ${t.name}: ${t.description}\n`;
    }
    summary += '\n';
  }

  return summary;
}
