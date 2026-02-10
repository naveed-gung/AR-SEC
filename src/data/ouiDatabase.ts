/**
 * OUI (Organizationally Unique Identifier) Database
 *
 * Maps first 3 octets of MAC addresses to manufacturer names.
 * SRS Section 5.1: Device fingerprints — OUI lookup for manufacturer identification.
 *
 * In production, this would be a full IEEE database (~30K entries).
 * This seed covers common networking/IoT manufacturers.
 */

export interface OUIEntry {
  prefix: string; // e.g., "00:1A:2B"
  manufacturer: string;
  deviceCategory?: string;
}

export const OUI_DATABASE: OUIEntry[] = [
  // Cisco
  { prefix: '00:1A:2F', manufacturer: 'Cisco Systems', deviceCategory: 'router' },
  { prefix: '00:1B:0D', manufacturer: 'Cisco Systems', deviceCategory: 'switch' },
  { prefix: '00:1C:58', manufacturer: 'Cisco Systems', deviceCategory: 'access_point' },
  { prefix: '00:22:55', manufacturer: 'Cisco Systems', deviceCategory: 'router' },
  { prefix: '00:26:0B', manufacturer: 'Cisco Systems', deviceCategory: 'switch' },
  { prefix: '58:AC:78', manufacturer: 'Cisco Systems', deviceCategory: 'router' },
  { prefix: 'F4:CF:E2', manufacturer: 'Cisco Systems', deviceCategory: 'access_point' },

  // Apple
  { prefix: '00:1E:C2', manufacturer: 'Apple Inc.', deviceCategory: 'mobile' },
  { prefix: '3C:15:C2', manufacturer: 'Apple Inc.', deviceCategory: 'mobile' },
  { prefix: 'A4:83:E7', manufacturer: 'Apple Inc.', deviceCategory: 'mobile' },
  { prefix: 'F0:D4:F6', manufacturer: 'Apple Inc.', deviceCategory: 'workstation' },
  { prefix: 'AC:DE:48', manufacturer: 'Apple Inc.', deviceCategory: 'mobile' },

  // Samsung
  { prefix: '00:1E:E1', manufacturer: 'Samsung Electronics', deviceCategory: 'mobile' },
  { prefix: '34:23:BA', manufacturer: 'Samsung Electronics', deviceCategory: 'mobile' },
  { prefix: '78:47:1D', manufacturer: 'Samsung Electronics', deviceCategory: 'iot_device' },
  { prefix: 'BC:14:EF', manufacturer: 'Samsung Electronics', deviceCategory: 'mobile' },

  // HP / HPE
  { prefix: '00:1A:4B', manufacturer: 'Hewlett Packard', deviceCategory: 'printer' },
  { prefix: '00:1B:78', manufacturer: 'Hewlett Packard', deviceCategory: 'server' },
  { prefix: '3C:D9:2B', manufacturer: 'Hewlett Packard Enterprise', deviceCategory: 'server' },
  { prefix: '94:57:A5', manufacturer: 'Hewlett Packard', deviceCategory: 'printer' },

  // Dell
  { prefix: '00:1A:A0', manufacturer: 'Dell Inc.', deviceCategory: 'workstation' },
  { prefix: '00:1E:4F', manufacturer: 'Dell Inc.', deviceCategory: 'server' },
  { prefix: 'F8:DB:88', manufacturer: 'Dell Inc.', deviceCategory: 'workstation' },

  // TP-Link
  { prefix: '00:1D:0F', manufacturer: 'TP-Link Technologies', deviceCategory: 'router' },
  { prefix: '14:CC:20', manufacturer: 'TP-Link Technologies', deviceCategory: 'router' },
  { prefix: '30:B5:C2', manufacturer: 'TP-Link Technologies', deviceCategory: 'access_point' },
  { prefix: '50:C7:BF', manufacturer: 'TP-Link Technologies', deviceCategory: 'router' },

  // Netgear
  { prefix: '00:1E:2A', manufacturer: 'Netgear', deviceCategory: 'router' },
  { prefix: '20:4E:7F', manufacturer: 'Netgear', deviceCategory: 'router' },
  { prefix: 'C0:FF:D4', manufacturer: 'Netgear', deviceCategory: 'access_point' },

  // Ubiquiti
  { prefix: '00:27:22', manufacturer: 'Ubiquiti Networks', deviceCategory: 'access_point' },
  { prefix: '04:18:D6', manufacturer: 'Ubiquiti Networks', deviceCategory: 'access_point' },
  { prefix: 'FC:EC:DA', manufacturer: 'Ubiquiti Networks', deviceCategory: 'switch' },

  // Hikvision (IP cameras)
  { prefix: '28:57:BE', manufacturer: 'Hikvision', deviceCategory: 'camera' },
  { prefix: 'C0:56:E3', manufacturer: 'Hikvision', deviceCategory: 'camera' },
  { prefix: '44:19:B6', manufacturer: 'Hikvision', deviceCategory: 'camera' },

  // Dahua (IP cameras)
  { prefix: '3C:EF:8C', manufacturer: 'Dahua Technology', deviceCategory: 'camera' },
  { prefix: 'A0:BD:1D', manufacturer: 'Dahua Technology', deviceCategory: 'camera' },

  // Intel
  { prefix: '00:1E:67', manufacturer: 'Intel Corporate', deviceCategory: 'workstation' },
  { prefix: '3C:97:0E', manufacturer: 'Intel Corporate', deviceCategory: 'workstation' },
  { prefix: '68:05:CA', manufacturer: 'Intel Corporate', deviceCategory: 'workstation' },

  // Raspberry Pi
  { prefix: 'B8:27:EB', manufacturer: 'Raspberry Pi Foundation', deviceCategory: 'iot_device' },
  { prefix: 'DC:A6:32', manufacturer: 'Raspberry Pi Foundation', deviceCategory: 'iot_device' },
  { prefix: 'E4:5F:01', manufacturer: 'Raspberry Pi Foundation', deviceCategory: 'iot_device' },

  // Espressif (ESP32/ESP8266 IoT)
  { prefix: '24:6F:28', manufacturer: 'Espressif Inc.', deviceCategory: 'iot_device' },
  { prefix: '30:AE:A4', manufacturer: 'Espressif Inc.', deviceCategory: 'iot_device' },
  { prefix: 'A4:CF:12', manufacturer: 'Espressif Inc.', deviceCategory: 'iot_device' },

  // Amazon (Echo, Ring, etc.)
  { prefix: '00:FC:8B', manufacturer: 'Amazon Technologies', deviceCategory: 'iot_device' },
  { prefix: '74:C2:46', manufacturer: 'Amazon Technologies', deviceCategory: 'iot_device' },
  { prefix: 'F0:F0:A4', manufacturer: 'Amazon Technologies', deviceCategory: 'iot_device' },

  // Google (Nest, Chromecast)
  { prefix: '54:60:09', manufacturer: 'Google Inc.', deviceCategory: 'iot_device' },
  { prefix: 'F4:F5:D8', manufacturer: 'Google Inc.', deviceCategory: 'iot_device' },

  // Aruba Networks
  { prefix: '00:0B:86', manufacturer: 'Aruba Networks', deviceCategory: 'access_point' },
  { prefix: '24:DE:C6', manufacturer: 'Aruba Networks', deviceCategory: 'access_point' },

  // Fortinet
  { prefix: '00:09:0F', manufacturer: 'Fortinet Inc.', deviceCategory: 'router' },
  { prefix: '08:5B:0E', manufacturer: 'Fortinet Inc.', deviceCategory: 'router' },

  // Palo Alto Networks
  { prefix: '00:1B:17', manufacturer: 'Palo Alto Networks', deviceCategory: 'router' },

  // Synology
  { prefix: '00:11:32', manufacturer: 'Synology Inc.', deviceCategory: 'server' },

  // QNAP
  { prefix: '00:08:9B', manufacturer: 'QNAP Systems', deviceCategory: 'server' },
];

/**
 * Look up manufacturer by MAC address
 */
export function lookupOUI(mac: string): OUIEntry | null {
  const normalized = mac.toUpperCase().replace(/[^A-F0-9]/g, '');
  if (normalized.length < 6) return null;
  const prefix = `${normalized.slice(0, 2)}:${normalized.slice(2, 4)}:${normalized.slice(4, 6)}`;
  return OUI_DATABASE.find((e) => e.prefix === prefix) || null;
}

/**
 * Get all entries for a specific device category
 */
export function getOUIByCategory(category: string): OUIEntry[] {
  return OUI_DATABASE.filter((e) => e.deviceCategory === category);
}
