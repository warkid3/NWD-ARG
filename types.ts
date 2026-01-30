export enum ModuleType {
  OVERVIEW = 'MISSION OVERVIEW',
  VESSEL = 'VESSEL TRACKING',
  COMMS = 'COMMUNICATION LOGS',
  MEDICAL = 'MEDICAL & BIOLOGICAL',
  ARCHIVES = 'ARCHIVAL RECORDS',
  ANOMALY = 'ANOMALY WATCH',
  ACCESS = 'SYSTEM ACCESS',
}

export interface LogEntry {
  id: string;
  timestamp: string;
  sender: string;
  clearance: string;
  subject: string;
  body: string;
  status: 'read' | 'unread' | 'corrupted';
  thread: LogReply[];
}

export interface LogReply {
  id: string;
  sender: string;
  timestamp: string;
  body: string;
}

export interface TelemetryPoint {
  time: string;
  velocity: number;
  integrity: number;
  radiation: number;
}

export interface PatientRecord {
  id: string;
  name: string;
  status: 'Active' | 'Cryo' | 'Deceased' | 'Unknown';
  heartRate: number;
  oxygen: number;
  notes: string[];
}
