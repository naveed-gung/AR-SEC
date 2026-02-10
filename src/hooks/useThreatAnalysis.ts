import { useMemo } from 'react';
import { useAppSelector } from '../store/hooks';
import { threatService } from '../services/threatService';
import { RiskLevel } from '../constants/security';
import type { Finding } from '../types';

interface UseThreatAnalysisReturn {
  overallScore: number;
  riskLevel: RiskLevel;
  allFindings: Finding[];
  criticalCount: number;
  highCount: number;
}

export function useThreatAnalysis(): UseThreatAnalysisReturn {
  const wifiNetworks = useAppSelector((s) => s.network.wifiNetworks);
  const bleDevices = useAppSelector((s) => s.network.bleDevices);

  return useMemo(() => {
    const networkScore = threatService.analyzeNetworks(wifiNetworks as any);
    const bleFindings = threatService.analyzeBLEDevices(bleDevices as any);
    const combined = threatService.computeOverallRisk(networkScore, bleFindings);

    const allFindings = [...networkScore.findings, ...bleFindings];

    return {
      overallScore: combined.score,
      riskLevel: combined.level,
      allFindings,
      criticalCount: allFindings.filter((f) => f.severity === 'critical').length,
      highCount: allFindings.filter((f) => f.severity === 'high').length,
    };
  }, [wifiNetworks, bleDevices]);
}
