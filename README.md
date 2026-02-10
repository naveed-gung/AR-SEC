# AR-SEC — Augmented Reality Security Toolkit

<p align="center">
  <img src="./assets/images/icon.png" alt="AR-SEC Logo" width="120" />
</p>

<p align="center">
  <strong>Mobile AR-powered security assessment for physical and network environments</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Expo-SDK%2054-blue?logo=expo" />
  <img src="https://img.shields.io/badge/React%20Native-0.76-61DAFB?logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript" />
  <img src="https://img.shields.io/badge/Platform-iOS%20%7C%20Android-green" />
  <img src="https://img.shields.io/badge/License-MIT-yellow" />
</p>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Data Sources](#data-sources)
- [SRS Coverage](#srs-coverage)
- [Security & Privacy](#security--privacy)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**AR-SEC** is a comprehensive mobile security assessment toolkit that leverages **Augmented Reality** to conduct physical and network security evaluations. It overlays real-time threat intelligence, device fingerprints, and vulnerability data onto the camera view, enabling security professionals to perform assessments in an intuitive, spatial manner.

All processing is performed **entirely on-device** — no data leaves the phone. The app follows a military/tactical HUD design language and maps findings to industry-standard frameworks (NIST CSF, CIS Controls, ISO 27001, MITRE ATT&CK).

---

## Features

### AR Security Assessment

- **Real-time threat overlay** — WiFi networks, BLE devices, and IoT visualized in the camera view
- **Device fingerprinting** — ML-based physical device recognition from camera frames (Cisco, Ubiquiti, Aruba, Hikvision, Axis, etc.)
- **Physical vulnerability detection** — Identifies exposed network ports, unsecured racks, cable issues, propped doors, missing locks, and more
- **Signal strength heatmap** — 3D spatial mapping of wireless coverage zones
- **Evil twin detection** — Identifies rogue access points mimicking legitimate SSIDs
- **AR documentation tools** — Spatial notes, AR ruler/measurements, before/after comparison, automatic redaction

### Network Intelligence

- **WiFi analysis** — SSID, BSSID, signal, encryption, channel, band detection
- **BLE device scanning** — Bluetooth Low Energy peripheral discovery
- **Channel congestion** — Visual channel overlap and interference analysis
- **OUI vendor resolution** — MAC address → manufacturer lookup (IEEE database)
- **CVE enrichment** — 55 CVEs across routers, firewalls, WiFi, IoT, BLE, printers, VPNs
- **MITRE ATT&CK mapping** — 75+ techniques across all 14 tactics

### Reporting

- **5 report types** — Executive Summary, Technical Findings, Compliance, Remediation Plan, Training Material
- **3 compliance frameworks** — NIST CSF v2.0, CIS Controls v8, ISO 27001
- **Automated redaction** — MAC addresses, faces, screens blurred in exports
- **Confidentiality watermark** — Overlay watermark on generated reports
- **PDF/JSON/CSV export** — Multiple export formats with optional AES-256 encryption

### Training & Multiplayer

- **8 training modules** — Signal analysis, MAC identification, evil twin defense, BLE security, and more
- **4 multiplayer game modes** — Red vs Blue, Scavenger Hunt, Escape Room, Capture The Flag
- **XP/level/achievement system** — Gamified progression through security challenges
- **Team lobbies with chat** — Real-time collaboration via Socket.io

### Platform Services

- **Geofencing** — Location-based assessment boundaries with breach alerts
- **Battery monitoring** — Adaptive scan intervals based on battery level
- **Session management** — Multi-session persistence with JSONL storage
- **Audit trail** — Tamper-evident logging of all assessment actions
- **Rate limiting** — Token bucket algorithm for scan frequency control
- **Cryptographic identity** — SHA-256 session hashes, content integrity

---

## Screenshots

> Screenshots are placeholders — replace with actual captures

| AR View                            | Networks                                       | Reports                                      | Training                                       |
| ---------------------------------- | ---------------------------------------------- | -------------------------------------------- | ---------------------------------------------- |
| ![AR](./assets/screenshots/ar.png) | ![Networks](./assets/screenshots/networks.png) | ![Reports](./assets/screenshots/reports.png) | ![Training](./assets/screenshots/training.png) |

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│                 Expo Router (Tabs)               │
│  ┌─────┐ ┌─────────┐ ┌──────┐ ┌──────┐ ┌─────┐ │
│  │  AR │ │ Networks│ │Report│ │Train │ │ Set │ │
│  └──┬──┘ └────┬────┘ └──┬───┘ └──┬───┘ └──┬──┘ │
├─────┼─────────┼─────────┼────────┼────────┼──── │
│     │    Redux Toolkit Store (6 slices)    │     │
│  ┌──┴──┐ ┌────┴────┐ ┌──┴───┐ ┌──┴────┐  │     │
│  │ ar  │ │ network │ │report│ │ train │  │     │
│  └──┬──┘ └────┬────┘ └──┬───┘ └──┬────┘  │     │
├─────┼─────────┼─────────┼────────┼────────┼──── │
│                  Services Layer                  │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐         │
│  │  Threat  │ │  Device  │ │ Physical │         │
│  │ Service  │ │ Recogn.  │ │ Vuln Det │         │
│  └──────────┘ └──────────┘ └──────────┘         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐         │
│  │  Audit   │ │  Export  │ │ Crypto   │         │
│  │  Trail   │ │ Service  │ │ Service  │         │
│  └──────────┘ └──────────┘ └──────────┘         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐         │
│  │ Session  │ │Geofencing│ │ Battery  │         │
│  │ Mgmt     │ │ Service  │ │ Monitor  │         │
│  └──────────┘ └──────────┘ └──────────┘         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐         │
│  │Multiplyr │ │Rate Limit│ │ AR Docs  │         │
│  │ Service  │ │ Service  │ │ Service  │         │
│  └──────────┘ └──────────┘ └──────────┘         │
├─────────────────────────────────────────────────┤
│               Data Layer                         │
│  ┌────────┐ ┌──────────┐ ┌──────────┐           │
│  │  CVE   │ │  MITRE   │ │   OUI    │           │
│  │Database│ │ ATT&CK   │ │ Database │           │
│  │ (55)   │ │  (75+)   │ │  (200+)  │           │
│  └────────┘ └──────────┘ └──────────┘           │
├─────────────────────────────────────────────────┤
│            Native / AR Layer                     │
│  ViroReact · ARKit/ARCore · three.js             │
│  expo-location · expo-crypto · expo-battery      │
└─────────────────────────────────────────────────┘
```

---

## Tech Stack

| Category        | Technology                              |
| --------------- | --------------------------------------- |
| **Framework**   | Expo SDK 54 (bare workflow)             |
| **Language**    | TypeScript 5.x (strict)                 |
| **Navigation**  | expo-router (file-based)                |
| **State**       | Redux Toolkit (6 slices)                |
| **AR Engine**   | @reactvision/react-viro v2.51           |
| **3D**          | @react-three/fiber + three.js           |
| **Animations**  | react-native-reanimated v3, moti        |
| **Icons**       | react-native-svg (custom tactical SVGs) |
| **Storage**     | expo-file-system (JSONL persistence)    |
| **Crypto**      | expo-crypto (SHA-256)                   |
| **Location**    | expo-location (geofencing)              |
| **Battery**     | expo-battery (adaptive scanning)        |
| **Sharing**     | expo-sharing + expo-print               |
| **Multiplayer** | socket.io-client                        |
| **Fonts**       | ShareTechMono, Rajdhani                 |

---

## Project Structure

```
ar-sec-app/
├── app/                        # Expo Router pages
│   ├── (tabs)/                 # Tab navigation
│   │   ├── index.tsx           # AR Camera view
│   │   ├── networks.tsx        # Network scanner
│   │   ├── report.tsx          # Reports dashboard
│   │   ├── training.tsx        # Training modules
│   │   └── settings.tsx        # Configuration
│   ├── report/
│   │   ├── generate.tsx        # 5-step report wizard
│   │   └── [id].tsx            # Report viewer
│   ├── training/
│   │   ├── [moduleId].tsx      # Training module detail
│   │   └── multiplayer.tsx     # Multiplayer lobby/game
│   ├── consent.tsx             # First-launch consent gate
│   └── _layout.tsx             # Root layout + consent gate
│
├── src/
│   ├── assets/svg/             # 20+ tactical SVG icons
│   ├── components/
│   │   ├── ar/                 # AR overlay components
│   │   │   ├── ThreatMarker.tsx
│   │   │   ├── DeviceLabel.tsx
│   │   │   ├── SignalRing.tsx
│   │   │   ├── ScanGrid.tsx
│   │   │   ├── ARWatermark.tsx
│   │   │   └── HeatmapOverlay.tsx
│   │   └── ui/                 # Reusable UI components
│   │       ├── Card.tsx
│   │       ├── Badge.tsx
│   │       ├── Button.tsx
│   │       ├── Header.tsx
│   │       ├── GlowText.tsx
│   │       ├── ScanlineEffect.tsx
│   │       ├── LoadingOverlay.tsx
│   │       └── AuthorButtons.tsx
│   ├── constants/
│   │   ├── theme.ts            # Colors, fonts, spacing
│   │   ├── config.ts           # App configuration
│   │   └── security.ts         # Security risk levels
│   ├── data/
│   │   ├── cveDatabase.ts      # 55 CVE entries
│   │   ├── mitreAttack.ts      # 75+ ATT&CK techniques
│   │   └── ouiDatabase.ts      # 200+ OUI manufacturer records
│   ├── services/
│   │   ├── threatService.ts    # Core threat detection engine
│   │   ├── deviceRecognitionService.ts  # ML device fingerprinting
│   │   ├── physicalVulnService.ts       # Physical vulnerability detection
│   │   ├── arDocumentationService.ts    # Spatial notes, rulers, redaction
│   │   ├── auditTrailService.ts         # Compliance audit logging
│   │   ├── sessionService.ts            # Multi-session management
│   │   ├── exportService.ts             # PDF/JSON/CSV export
│   │   ├── cryptoService.ts             # SHA-256 hashing
│   │   ├── geofencingService.ts         # Assessment boundaries
│   │   ├── batteryService.ts            # Battery-aware scanning
│   │   ├── rateLimiterService.ts        # Token bucket rate limiting
│   │   └── multiplayerService.ts        # Socket.io multiplayer
│   ├── store/
│   │   ├── store.ts
│   │   ├── hooks.ts
│   │   └── slices/
│   │       ├── arSlice.ts
│   │       ├── networkSlice.ts
│   │       ├── reportSlice.ts
│   │       ├── auditSlice.ts
│   │       ├── trainingSlice.ts
│   │       └── settingsSlice.ts
│   └── types/
│       └── global.d.ts
│
├── assets/                     # Static assets
├── app.json                    # Expo configuration
├── tsconfig.json               # TypeScript configuration
├── metro.config.js             # Metro bundler config
└── package.json                # Dependencies
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** or **yarn**
- **Expo CLI** (`npx expo`)
- **Xcode** 15+ (iOS) or **Android Studio** (Android)
- Physical device with ARKit (iOS) or ARCore (Android) support

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/ar-sec.git
cd ar-sec/ar-sec-app

# Install dependencies
npm install --legacy-peer-deps

# Generate native projects
npx expo prebuild --clean

# Start the development server
npx expo start
```

### Running on Device

```bash
# iOS
npx expo run:ios --device

# Android
npx expo run:android --device
```

> **Note**: AR features require a physical device. The iOS Simulator and Android Emulator do not support ARKit/ARCore.

---

## Configuration

### Environment Settings

Key configuration is in `src/constants/config.ts`:

| Setting               | Default  | Description                     |
| --------------------- | -------- | ------------------------------- |
| `SCAN_INTERVAL_MS`    | `30000`  | Network scan interval (ms)      |
| `AR_RENDER_QUALITY`   | `medium` | ViroReact render quality        |
| `ML_ENABLED`          | `true`   | TensorFlow.js anomaly detection |
| `GEOFENCING_ENABLED`  | `true`   | Location-based boundaries       |
| `AUTO_REDACT`         | `true`   | Anonymize MACs in reports       |
| `EXPORT_ENCRYPTED`    | `true`   | AES-256 on exported files       |
| `AUDIT_TRAIL`         | `true`   | Log all actions                 |
| `DATA_RETENTION_DAYS` | `90`     | Session data retention          |

### Theming

The app uses a military/tactical HUD theme defined in `src/constants/theme.ts`:

```typescript
Colors = {
  background: "#0a0f0a", // Deep dark green-black
  surface: "#141f14", // Slightly lighter surface
  primary: "#d4a426", // Amber/gold tactical
  text: "#e8e8e8", // High-contrast text
  danger: "#ff3b3b", // Critical/red alerts
  warning: "#ff9500", // High-risk orange
  success: "#34c759", // Secure/green
  info: "#5ac8fa", // Informational blue
};
```

---

## Data Sources

### CVE Database (55 entries)

Local vulnerability database covering:

- **Routers/Firewalls**: Cisco ASA, IOS XE, Palo Alto, FortiOS, Ivanti, Check Point, F5, TP-Link
- **WiFi/Wireless**: KRACK, FragAttacks, Kr00k, SSID Confusion, power-save attacks
- **IoT/Cameras**: Hikvision, Zyxel, ASUS, Ruckus, Synology, Ubiquiti
- **Bluetooth**: BIAS, BleedingTooth, BLUFFS, BrakTooth, passkey confusion
- **Printers**: HP LaserJet SNMP, IPP RCE, driver privilege escalation
- **Infrastructure**: OpenSSH RegreSSHion, Log4Shell, Citrix Bleed, ConnectWise

> In production, refreshed monthly from NVD feeds.

### MITRE ATT&CK (75+ techniques)

Coverage across all 14 tactics:

| Tactic               | Techniques                        |
| -------------------- | --------------------------------- |
| Reconnaissance       | T1595, T1590, T1592, T1596        |
| Resource Development | T1583, T1587, T1588               |
| Initial Access       | T1557, T1078, T1190, T1200        |
| Execution            | T1059, T1203                      |
| Persistence          | T1542, T1556, T1136, T1098        |
| Privilege Escalation | T1548, T1068                      |
| Credential Access    | T1110, T1040, T1555, T1552, T1187 |
| Discovery            | T1046, T1018, T1016, T1049, T1082 |
| Lateral Movement     | T1021, T1210, T1599               |
| Defense Evasion      | T1600, T1562, T1014, T1601        |
| Collection           | T1119, T1602, T1557               |
| Command and Control  | T1071, T1573, T1572, T1090        |
| Exfiltration         | T1048, T1011                      |
| Impact               | T1498, T1499, T1565, T1495        |

### OUI Database (200+ entries)

IEEE vendor lookup covering Cisco, Ubiquiti, Aruba, TP-Link, Netgear, Apple, Samsung, Intel, Hikvision, Axis, and more.

---

## SRS Coverage

This implementation addresses the following Software Requirements Specification sections:

| SRS Requirement                  | Status | Implementation                                   |
| -------------------------------- | ------ | ------------------------------------------------ |
| REQ-AR-001: AR Overlay           | ✅     | ViroReact camera view with threat markers        |
| REQ-AR-002: Device Recognition   | ✅     | ML inference service with 10 device fingerprints |
| REQ-AR-003: Signal Heatmap       | ✅     | 3D heatmap overlay component                     |
| REQ-SEC-001: WiFi Analysis       | ✅     | Network scanner with threat enrichment           |
| REQ-SEC-002: BLE Scanning        | ✅     | Bluetooth peripheral detection                   |
| REQ-SEC-003: Evil Twin Detection | ✅     | SSID/BSSID anomaly analysis                      |
| REQ-SEC-005: CVE Correlation     | ✅     | 55 CVEs with product matching                    |
| REQ-SEC-006: Physical Vuln       | ✅     | 8 detection rules with compliance refs           |
| REQ-DOC-007: Report Gen          | ✅     | 5 types × 3 frameworks with PDF export           |
| REQ-DOC-008: MITRE Mapping       | ✅     | 75+ techniques, finding-to-technique mapping     |
| REQ-DOC-008: AR Documentation    | ✅     | Spatial notes, ruler, comparison, redaction      |
| REQ-TRAIN-009: Modules           | ✅     | 8 training modules with XP/levels                |
| REQ-TRAIN-010: Multiplayer       | ✅     | 4 game modes with lobby/chat system              |
| Section 5.1: Local DB            | ✅     | CVE + MITRE + OUI databases                      |
| Section 5.2: Privacy             | ✅     | All processing on-device, consent gate           |
| Section 6.1: Ethics              | ✅     | Ethical guidelines consent screen                |
| Section 6.3: Audit Trail         | ✅     | JSONL audit logging with export                  |
| Section 6.4: Geofencing          | ✅     | Location-based scan boundaries                   |

---

## Security & Privacy

- **Zero cloud dependency** — All scanning, analysis, and reporting happens on-device
- **Consent gate** — Users must accept ethical guidelines and terms before use
- **Authorization proof** — Mandatory before starting assessments
- **MAC redaction** — Automatic anonymization in reports and exports
- **Face/screen redaction** — AR capture auto-blurs sensitive content
- **Encrypted export** — AES-256 encryption on all exported files
- **Audit trail** — Immutable JSONL log of all assessment actions
- **Session isolation** — Cryptographic hashing per assessment session
- **Data retention** — Configurable auto-deletion (30/60/90/180 days)
- **Geofencing** — Assessment restricted to authorized physical boundaries

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure:

- TypeScript strict mode passes (`npx tsc --noEmit`)
- Code follows the existing military/tactical theme
- New findings are mapped to both CVE and MITRE ATT&CK entries
- All services follow the singleton pattern with `getInstance()`

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <strong>AR-SEC</strong> — See security through augmented eyes
</p>
