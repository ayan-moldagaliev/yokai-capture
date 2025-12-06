export type ThreatLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type SpiritStatus = 'Active' | 'Captured';

export interface Spirit {
  id: string;
  name: string;
  threatLevel: ThreatLevel;
  location: string;
  status: SpiritStatus;
}

export interface SSEMessage {
  type: 'threat_update';
  spiritId: string;
  newThreatLevel: ThreatLevel;
}
