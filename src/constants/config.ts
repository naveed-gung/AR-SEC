/**
 * App-wide configuration
 */

export const Config = {
  APP_NAME: 'AR-SEC',
  APP_FULL_NAME: 'Augmented Reality Security Toolkit',
  APP_VERSION: '1.0.0',
  APP_CODENAME: 'SENTINEL',

  // Author
  AUTHOR_NAME: 'naveed-gung',
  AUTHOR_GITHUB: 'https://github.com/naveed-gung',
  AUTHOR_PORTFOLIO: 'https://naveed-gung.dev',

  // AR Configuration 
  AR_FPS_TARGET: 30,
  AR_ML_FPS: 1,
  AR_TRACKING_DRIFT_MAX_CM: 1,

  // Network scanning
  WIFI_SCAN_INTERVAL: 30_000,
  BLE_SCAN_INTERVAL: 30_000,
  PORT_SCAN_TIMEOUT: 5_000,

  // Storage
  DB_NAME: 'arsec.db',
  AUTO_BACKUP_INTERVAL: 300_000,
  MAX_REPORT_AGE_DAYS: 365,

  // Performance
  MAX_AR_DEVICES: 50,
  MAX_NETWORK_LINES: 100,
  LOD_NEAR_DISTANCE: 2,
  LOD_FAR_DISTANCE: 10,

  // Battery management
  LOW_POWER_THRESHOLD: 20,
  CRITICAL_POWER_THRESHOLD: 10,

  // Safety
  LEGAL_WATERMARK: 'SECURITY ASSESSMENT MODE',
  GEOFENCE_RESTRICTED_RADIUS: 500,

  // Aliases
  VERSION: '1.0.0',
} as const;
