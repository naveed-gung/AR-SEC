/**
 * Device Recognition Service (ML Inference)
 *
 * SRS REQ-AR-001: Physical Device Recognition
 * Uses TensorFlow.js + MobileNetV2 to classify devices from camera frames.
 *
 * In production, loads a custom-trained model for security devices.
 * This scaffold provides the full pipeline interface with simulated inference.
 */
import { DeviceType } from '../constants/security';

export interface RecognitionResult {
  deviceType: DeviceType;
  confidence: number; // 0-1
  label: string;
  boundingBox?: { x: number; y: number; width: number; height: number };
  manufacturer?: string;
  riskScore?: number;
}

export interface FrameCaptureConfig {
  fps: number;         // target frames per second (default 1)
  resolution: 'low' | 'medium' | 'high';
  enableGPU: boolean;
}

const DEFAULT_CONFIG: FrameCaptureConfig = {
  fps: 1,
  resolution: 'medium',
  enableGPU: true,
};

/**
 * Device fingerprint entry for local matching
 */
export interface DeviceFingerprint {
  id: string;
  category: DeviceType;
  patterns: string[];      // visual pattern descriptors
  manufacturer: string;
  commonModels: string[];
  riskBaseline: number;    // 0-100
}

/** Pre-loaded device fingerprint database */
const DEVICE_FINGERPRINTS: DeviceFingerprint[] = [
  {
    id: 'fp-router-cisco',
    category: DeviceType.ROUTER,
    patterns: ['rectangular', 'antennas', 'led-array', 'rack-mount'],
    manufacturer: 'Cisco',
    commonModels: ['ISR 4000', 'ASR 1000', 'Catalyst 8000'],
    riskBaseline: 20,
  },
  {
    id: 'fp-router-ubiquiti',
    category: DeviceType.ROUTER,
    patterns: ['dome-shape', 'white-circular', 'ceiling-mount'],
    manufacturer: 'Ubiquiti',
    commonModels: ['UniFi Dream Machine', 'EdgeRouter'],
    riskBaseline: 25,
  },
  {
    id: 'fp-ap-aruba',
    category: DeviceType.ACCESS_POINT,
    patterns: ['square-flat', 'ceiling-mount', 'led-ring'],
    manufacturer: 'Aruba',
    commonModels: ['AP-505', 'AP-515', 'AP-535'],
    riskBaseline: 15,
  },
  {
    id: 'fp-switch-cisco',
    category: DeviceType.SWITCH,
    patterns: ['rack-mount', 'port-dense', 'led-row'],
    manufacturer: 'Cisco',
    commonModels: ['Catalyst 9300', 'Nexus 9000'],
    riskBaseline: 15,
  },
  {
    id: 'fp-camera-hikvision',
    category: DeviceType.IOT_DEVICE,
    patterns: ['dome-camera', 'bullet-shape', 'ir-leds'],
    manufacturer: 'Hikvision',
    commonModels: ['DS-2CD2143', 'DS-2CD2085'],
    riskBaseline: 60,
  },
  {
    id: 'fp-camera-axis',
    category: DeviceType.IOT_DEVICE,
    patterns: ['dome-camera', 'pan-tilt', 'outdoor-housing'],
    manufacturer: 'Axis',
    commonModels: ['P3245', 'M3057', 'Q6135'],
    riskBaseline: 35,
  },
  {
    id: 'fp-server-dell',
    category: DeviceType.SERVER,
    patterns: ['rack-mount', '1u-2u', 'front-bezel', 'drive-bays'],
    manufacturer: 'Dell',
    commonModels: ['PowerEdge R740', 'PowerEdge R640'],
    riskBaseline: 30,
  },
  {
    id: 'fp-printer-hp',
    category: DeviceType.PRINTER,
    patterns: ['large-box', 'paper-tray', 'display-panel'],
    manufacturer: 'HP',
    commonModels: ['LaserJet Pro MFP', 'Color LaserJet'],
    riskBaseline: 45,
  },
  {
    id: 'fp-nas-synology',
    category: DeviceType.SERVER,
    patterns: ['desktop-tower', 'drive-bays', 'small-led'],
    manufacturer: 'Synology',
    commonModels: ['DS920+', 'DS1621+'],
    riskBaseline: 40,
  },
  {
    id: 'fp-iot-raspberrypi',
    category: DeviceType.IOT_DEVICE,
    patterns: ['small-board', 'exposed-pcb', 'gpio-pins'],
    manufacturer: 'Raspberry Pi',
    commonModels: ['Pi 4', 'Pi 5', 'Pi Zero'],
    riskBaseline: 70,
  },
];

class DeviceRecognitionService {
  private static instance: DeviceRecognitionService;
  private isModelLoaded = false;
  private config: FrameCaptureConfig = DEFAULT_CONFIG;
  private frameInterval: ReturnType<typeof setInterval> | null = null;
  private onResultCallback: ((results: RecognitionResult[]) => void) | null = null;

  static getInstance(): DeviceRecognitionService {
    if (!DeviceRecognitionService.instance) {
      DeviceRecognitionService.instance = new DeviceRecognitionService();
    }
    return DeviceRecognitionService.instance;
  }

  /**
   * Load the ML model (TensorFlow.js MobileNetV2).
   * In production, this loads a custom-trained model from bundled assets.
   */
  async loadModel(): Promise<void> {
    if (this.isModelLoaded) return;

    // In production:
    // const tf = require('@tensorflow/tfjs');
    // await tf.ready();
    // this.model = await tf.loadGraphModel(bundleResourceIO(modelJSON, modelWeights));

    // Simulated load delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    this.isModelLoaded = true;
  }

  /**
   * Start frame capture pipeline at configured FPS.
   */
  startCapture(
    onResult: (results: RecognitionResult[]) => void,
    config?: Partial<FrameCaptureConfig>
  ): void {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.onResultCallback = onResult;

    const intervalMs = Math.round(1000 / this.config.fps);
    this.frameInterval = setInterval(() => {
      this.captureAndClassify();
    }, intervalMs);
  }

  /** Stop the frame capture pipeline */
  stopCapture(): void {
    if (this.frameInterval) {
      clearInterval(this.frameInterval);
      this.frameInterval = null;
    }
    this.onResultCallback = null;
  }

  /**
   * Capture a single frame and run classification.
   * In production, this grabs a camera frame and runs it through the model.
   */
  private async captureAndClassify(): Promise<void> {
    if (!this.isModelLoaded || !this.onResultCallback) return;

    // In production:
    // const frame = await cameraRef.current.takePictureAsync({ quality: 0.5, base64: true });
    // const imageTensor = tf.browser.fromPixels(frame);
    // const predictions = await this.model.predict(imageTensor);
    // const results = this.mapPredictionsToResults(predictions);

    // Simulated: randomly select 1-3 device fingerprints
    const count = 1 + Math.floor(Math.random() * 3);
    const shuffled = [...DEVICE_FINGERPRINTS].sort(() => Math.random() - 0.5);
    const results: RecognitionResult[] = shuffled.slice(0, count).map((fp) => ({
      deviceType: fp.category,
      confidence: 0.65 + Math.random() * 0.3,
      label: `${fp.manufacturer} ${fp.commonModels[0]}`,
      boundingBox: {
        x: Math.random() * 0.6,
        y: Math.random() * 0.6,
        width: 0.15 + Math.random() * 0.2,
        height: 0.15 + Math.random() * 0.2,
      },
      manufacturer: fp.manufacturer,
      riskScore: fp.riskBaseline + Math.floor(Math.random() * 20),
    }));

    this.onResultCallback(results);
  }

  /**
   * Match a recognized device against the fingerprint database.
   */
  matchFingerprint(
    label: string,
    confidence: number
  ): DeviceFingerprint | null {
    if (confidence < 0.5) return null;

    const lower = label.toLowerCase();
    return (
      DEVICE_FINGERPRINTS.find(
        (fp) =>
          fp.manufacturer.toLowerCase().includes(lower) ||
          fp.commonModels.some((m) => lower.includes(m.toLowerCase()))
      ) ?? null
    );
  }

  /** Get all known device fingerprints */
  getFingerprints(): DeviceFingerprint[] {
    return [...DEVICE_FINGERPRINTS];
  }

  /** Check model status */
  isReady(): boolean {
    return this.isModelLoaded;
  }

  /** Get current config */
  getConfig(): FrameCaptureConfig {
    return { ...this.config };
  }
}

export const deviceRecognitionService = DeviceRecognitionService.getInstance();
