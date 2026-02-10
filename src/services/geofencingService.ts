/**
 * Geofencing Service
 *
 * Restricts AR-SEC functionality in sensitive locations (airports, government buildings).
 * Uses expo-location for geofence monitoring.
 */
import * as Location from 'expo-location';
import { Config } from '../constants/config';

export interface GeofenceZone {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radius: number; // meters
  restrictionLevel: 'full' | 'scan_only' | 'passive';
}

// Known restricted zones (extendable)
const RESTRICTED_ZONES: GeofenceZone[] = [
  // Example restricted zones — expand via local config or OTA update
  { id: 'demo-gov-1', name: 'Government Building (Demo)', latitude: 0, longitude: 0, radius: 500, restrictionLevel: 'full' },
];

class GeofencingService {
  private static instance: GeofencingService;
  private enabled = false;
  private currentLocation: Location.LocationObject | null = null;
  private watchSubscription: Location.LocationSubscription | null = null;
  private onRestrictionChange?: (restricted: boolean, zone?: GeofenceZone) => void;

  private constructor() {}

  static getInstance(): GeofencingService {
    if (!GeofencingService.instance) {
      GeofencingService.instance = new GeofencingService();
    }
    return GeofencingService.instance;
  }

  async start(onChange?: (restricted: boolean, zone?: GeofenceZone) => void): Promise<boolean> {
    this.onRestrictionChange = onChange;

    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.warn('[Geofence] Location permission denied');
      return false;
    }

    this.enabled = true;

    this.watchSubscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.Balanced,
        distanceInterval: 50, // check every 50m movement
        timeInterval: 30000, // or every 30s
      },
      (location) => {
        this.currentLocation = location;
        this.checkGeofences(location);
      }
    );

    return true;
  }

  stop(): void {
    this.enabled = false;
    this.watchSubscription?.remove();
    this.watchSubscription = null;
  }

  private checkGeofences(location: Location.LocationObject): void {
    const { latitude, longitude } = location.coords;

    for (const zone of RESTRICTED_ZONES) {
      const distance = this.haversineDistance(latitude, longitude, zone.latitude, zone.longitude);
      if (distance <= zone.radius) {
        this.onRestrictionChange?.(true, zone);
        return;
      }
    }

    this.onRestrictionChange?.(false);
  }

  /**
   * Check if a coordinate falls within any restricted zone
   */
  isRestricted(latitude: number, longitude: number): { restricted: boolean; zone?: GeofenceZone } {
    for (const zone of RESTRICTED_ZONES) {
      const distance = this.haversineDistance(latitude, longitude, zone.latitude, zone.longitude);
      if (distance <= zone.radius) {
        return { restricted: true, zone };
      }
    }
    return { restricted: false };
  }

  getCurrentLocation(): Location.LocationObject | null {
    return this.currentLocation;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * Add a custom restricted zone
   */
  addRestrictedZone(zone: GeofenceZone): void {
    RESTRICTED_ZONES.push(zone);
  }

  /**
   * Haversine formula — distance between two lat/lng in meters
   */
  private haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371000; // Earth radius in meters
    const dLat = this.degToRad(lat2 - lat1);
    const dLon = this.degToRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.degToRad(lat1)) * Math.cos(this.degToRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private degToRad(deg: number): number {
    return deg * (Math.PI / 180);
  }
}

export const geofencingService = GeofencingService.getInstance();
